
import * as bcrypt from 'bcrypt';
import { Usuario, Role, Sexo } from '../usuario/entities/usuario.entity';
import { AppDataSource } from '../data-source';

async function createUser() {
  await AppDataSource.initialize();

  const repo = AppDataSource.getRepository(Usuario);

  const exists = await repo.findOne({
    where: { email: 'coordenacao@sapiros.com' },
  });

  if (!exists) {
    const senha = await bcrypt.hash('12345678', 10);

    const usuario = repo.create({
      nome: 'Coordenação',
      cpf: '52998224725',
      dataNascimento: new Date('1980-01-01'),
      telefone: '81999999999',
      email: 'coordenacao@sapiros.com',
      senha,
      enderecoLogradouro: 'Av. Gov. Agamenon Magalhães',
      enderecoNumero: '153',
      enderecoCep: '50110900',
      enderecoComplemento: '',
      enderecoBairro: 'Santo amarero',
      enderecoEstado: 'PE',
      enderecoCidade: 'Recife',
      role: Role.COORDENACAO,
      isBlocked: false,
      sexo: Sexo.NAO_INFORMADO,
    });

    await repo.save(usuario);

    console.log('Usuário criado');
  } else {
    console.log('Usuário já existe');
  }

  await AppDataSource.destroy();
  process.exit(0);
}

createUser();