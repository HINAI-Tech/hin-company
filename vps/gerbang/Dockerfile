# Image yang sama dengan basis datanya, supaya versi pg_dump selalu cocok.
FROM postgres:16-alpine
RUN apk add --no-cache nodejs
COPY gerbang.js /gerbang.js
USER postgres
ENTRYPOINT []
CMD ["node", "/gerbang.js"]
