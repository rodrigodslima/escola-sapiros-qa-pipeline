describe('CRUD de Aluno via API - Cypress', () => {
  const apiUrl = 'http://localhost:3000';
  const timestamp = Date.now();

  let token;
  let alunoId;

  before(() => {
    cy.request({
      method: 'POST',
      url: `${apiUrl}/auth/login`,
      failOnStatusCode: false,
      body: {
        identificador: 'coordenacao@sapiros.com',
        senha: '12345678'
      }
    }).then((res) => {
      cy.log(JSON.stringify(res.body));

      expect(res.status).to.eq(201);

      token = res.body.access_token || res.body.token;
      expect(token).to.exist;
    });
  });

  it('deve criar aluno via API', () => {
    cy.request({
      method: 'POST',
      url: `${apiUrl}/alunos`,
      headers: {
        Authorization: `Bearer ${token}`
      },
      failOnStatusCode: false,
      body: {
        nome: 'Aluno QA Cypress',
        cpf: `98134${String(timestamp).slice(-6)}`,
        email: `aluno.qa.${timestamp}@sapiros.com`,
        senha: '12345678',
        telefone: '81999999999',
        celular: '81999999999',
        sexo: 'MASCULINO',
        dataNascimento: '2005-05-10',

        enderecoLogradouro: 'Rua QA',
        enderecoNumero: '100',
        enderecoCep: '50000000',
        enderecoBairro: 'Centro',
        enderecoCidade: 'Recife',
        enderecoEstado: 'PE',

        serieAno: '1º ANO',
        escolaOrigem: 'Escola QA',

        rgNumero: '1234567',
        rgDataEmissao: '2018-01-01',
        rgOrgaoEmissor: 'SDS',

        nacionalidade: 'Brasileiro',
        naturalidade: 'Recife',

        responsavelNome: 'Responsável QA',
        responsavelCpf: `12345${String(timestamp).slice(-6)}`,
        responsavelTelefone: '81988888888',
        responsavelEmail: `responsavel.qa.${timestamp}@sapiros.com`,

        role: 'aluno'
      }
    }).then((res) => {
      cy.log(JSON.stringify(res.body));

      expect(res.status).to.eq(201);

      alunoId = res.body.id;
      expect(alunoId).to.exist;
    });
  });

  it('deve alterar aluno via API', () => {
    cy.request({
      method: 'PATCH',
      url: `${apiUrl}/alunos/${alunoId}`,
      headers: {
        Authorization: `Bearer ${token}`
      },
      failOnStatusCode: false,
      body: {
        telefone: '81977777777',
        enderecoNumero: '200'
      }
    }).then((res) => {
      cy.log(JSON.stringify(res.body));
      expect(res.status).to.eq(200);
    });
  });

  it('deve excluir aluno via API', () => {
    cy.request({
      method: 'DELETE',
      url: `${apiUrl}/alunos/${alunoId}`,
      headers: {
        Authorization: `Bearer ${token}`
      },
      failOnStatusCode: false
    }).then((res) => {
      cy.log(JSON.stringify(res.body));
      expect([200, 204]).to.include(res.status);
    });
  });
});