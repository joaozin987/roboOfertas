"""Autorização OAuth iniciada por um operador autenticado."""

import base64
import hashlib
import hmac
import os
import secrets
import time
from pathlib import Path
from urllib.parse import parse_qs, urlencode, urlsplit

from app.mercado_livre_api import MercadoLivreAPI

INICIO = "/oauth/ml/iniciar"
RETORNO = "/oauth/ml/retorno"
VALIDADE = 600


class AutorizacaoML:
    def __init__(self, chave, cliente, redirect_uri):
        self.chave = chave.encode()
        self.cliente = cliente
        self.redirect_uri = redirect_uri
        self.pendente = None

    @classmethod
    def configurar(cls):
        chave = os.getenv("ML_OAUTH_SETUP_KEY", "").strip()
        redirect = os.getenv("ML_REDIRECT_URI", "").strip()
        destino = urlsplit(redirect)
        client = os.getenv("ML_CLIENT_ID", "").strip()
        segredo = os.getenv("ML_CLIENT_SECRET", "").strip()
        arquivo = os.getenv("ML_TOKEN_PATH", "").strip()
        if not (
            len(chave) >= 32 and client and segredo and arquivo and Path(arquivo).is_absolute()
            and destino.scheme == "https" and destino.hostname and not destino.username
            and destino.path == RETORNO and not destino.query and not destino.fragment
        ):
            return None
        return cls(chave, MercadoLivreAPI(client, segredo, redirect), redirect)

    def iniciar(self, authorization):
        if not hmac.compare_digest(authorization.encode(), b"Bearer " + self.chave):
            return None
        estado, verificador = secrets.token_urlsafe(32), secrets.token_urlsafe(48)
        digest = hashlib.sha256(verificador.encode()).digest()
        desafio = base64.urlsafe_b64encode(digest).rstrip(b"=").decode()
        self.pendente = (estado, verificador, time.monotonic() + VALIDADE)
        return "https://auth.mercadolivre.com.br/authorization?" + urlencode({
            "response_type": "code", "client_id": self.cliente.client_id,
            "redirect_uri": self.redirect_uri, "state": estado,
            "code_challenge": desafio, "code_challenge_method": "S256",
        })

    def concluir(self, query):
        parametros = parse_qs(query, max_num_fields=10)
        estados = parametros.get("state", [])
        if len(estados) != 1 or self.pendente is None:
            return False
        estado, verificador, vence = self.pendente
        if time.monotonic() >= vence:
            self.pendente = None
            return False
        if not hmac.compare_digest(estados[0].encode(), estado.encode()):
            return False
        self.pendente = None
        codigos = parametros.get("code", [])
        if len(codigos) != 1 or len(codigos[0]) > 512 or "error" in parametros:
            return False
        return self.cliente.inicializar_com_code(
            codigos[0], code_verifier=verificador, exigir_renovacao=True,
        )
