# VAMIREO-Projekthomepage: statische Website in einem schlanken nginx-Container.
# Der Container spricht nur HTTP auf Port 8080; TLS (Let's Encrypt) übernimmt der
# vorgelagerte nginx-Reverse-Proxy.
FROM nginxinc/nginx-unprivileged:1.30-alpine

COPY docker/nginx.conf /etc/nginx/conf.d/default.conf
COPY docker/security-headers.inc /etc/nginx/conf.d/security-headers.inc
COPY --chown=nginx:nginx site/ /usr/share/nginx/html/

EXPOSE 8080

HEALTHCHECK --interval=30s --timeout=3s --retries=3 \
  CMD wget -q -O /dev/null http://127.0.0.1:8080/healthz || exit 1
