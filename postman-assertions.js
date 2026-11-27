// 1. Validar Status Code de criação de ocorrência (POST /ocorrencias)
pm.test("Status code deve ser 201 Created", function () {
    pm.response.to.have.status(201);
});

// 2. Validar tempo de resposta da API
pm.test("Tempo de resposta deve ser menor que 800ms", function () {
    pm.expect(pm.response.responseTime).to.be.below(800);
});

// 3. Validar campos obrigatórios no retorno JSON
pm.test("Resposta deve conter protocolo e status ATIVA", function () {
    const jsonData = pm.response.json();
    pm.expect(jsonData).to.have.property("protocolo");
    pm.expect(jsonData.protocolo).to.be.a("string").and.not.be.empty;
    pm.expect(jsonData.status).to.eql("ATIVA");
});

// 4. Cenário negativo: tentativa de envio sem campo obrigatório (400 Bad Request)
pm.test("Deve retornar 400 quando placa/identificador não for enviado", function () {
    pm.response.to.have.status(400);
    const jsonData = pm.response.json();
    pm.expect(jsonData).to.have.property("erro");
});
