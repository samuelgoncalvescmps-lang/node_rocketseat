import { IdUnicoEntidade } from '@/core/entities/id-unico-entidade'
import { Resposta } from '../../enterprise/entities/resposta'
import type { RepositorioDeRespostas } from '../repositories/repositorio-respostas'
import type { RepositorioDePerguntas } from '../repositories/repositório-perguntas'
import { Pergunta } from '../../enterprise/entities/pergunta'

interface CriarPerguntaRequest {
  idAutor: string
  titulo: string
  conteudo: string
}

interface CriarPerguntaResponse {
  pergunta: Pergunta
}

export class CriarPergunta {
  constructor(private repositorioDePerguntas: RepositorioDePerguntas) {}

  async execute({
    idAutor,
    titulo,
    conteudo
  }: CriarPerguntaRequest): Promise<CriarPerguntaResponse> {
    const pergunta = Pergunta.create({
      idAutor: new IdUnicoEntidade(idAutor),
      titulo,
      conteudo,
      })

    await this.repositorioDePerguntas.create(pergunta)

    return {
        pergunta
    }
  }
}
