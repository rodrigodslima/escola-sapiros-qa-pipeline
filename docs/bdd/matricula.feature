Funcionalidade: Matrícula de Aluno

Cenário: Cadastrar aluno com sucesso
Dado que o coordenador está na tela de matrícula
Quando preencher todos os campos obrigatórios
E salvar o cadastro
Então o aluno deverá ser cadastrado

Cenário: Preenchimento automático do endereço
Dado que o coordenador está na tela de matrícula
Quando informar um CEP válido
Então os campos de endereço deverão ser preenchidos automaticamente

Cenário: Pesquisar aluno cadastrado
Dado que existe um aluno cadastrado
Quando pesquisar pelo nome
Então o sistema deverá localizar o aluno
