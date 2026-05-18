import { RepositorioDePerguntas } from '../repositories/repositório-perguntas'
import { Pergunta } from '../../enterprise/entities/pergunta'
import { CriarPergunta } from './criar-pergunta'

const repositorioFalsoDePerguntas: RepositorioDePerguntas = {
  create: async (pergunta: Pergunta) => {
    console.log(pergunta)
  },
}

test('criar uma Pergunta', async () => {
  const responderPergunta = new CriarPergunta(repositorioFalsoDePerguntas)

  const { pergunta } = await responderPergunta.execute({
    idAutor: "1",
    titulo: "Nova pergunta",
    conteudo: "porque naci?",
  })

  expect(pergunta.id).toBeTruthy()
})
