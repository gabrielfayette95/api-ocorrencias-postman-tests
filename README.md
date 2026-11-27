# Testes Automatizados de API REST — Gestão de Ocorrências (Postman)

Coleção de cenários e scripts de asserção automatizada em JavaScript para validação de endpoints REST de um sistema de gestão de ocorrências e consulta operacional.

## Cenários Cobertos

- **Autenticação (`POST /auth/login`):** Validação de retorno `200 OK` com token JWT e rejeição `401 Unauthorized` para credenciais inválidas.
- **Criação de Ocorrência (`POST /ocorrencias`):** Validação de criação (`201 Created`), persistência de protocolo e bloqueio (`400 Bad Request`) quando campos obrigatórios estão ausentes.
- **Consulta por Protocolo (`GET /ocorrencias/{protocolo}`):** Conferência de schema JSON, tipos de dados e tratamento `404 Not Found` para protocolo inexistente.

## Tecnologias e Práticas
- Postman | REST APIs | JSON | JavaScript (Postman `pm.test` assertions) | HTTP Status Codes
