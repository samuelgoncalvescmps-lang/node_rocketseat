import { IdUnicoEntidade } from "../../core/entities/id-unico-entidade"
import { Resposta } from "../entities/resposta"
import type { RepositorioDeRespostas } from "../repositories/repositorio-respostas"

interface ResponderPerguntaRequest {
    idProfessor: string
    idPergunta: string
    conteudo: string
}

export class ResponderPergunta {
    constructor(private repositorioDeRespostas: RepositorioDeRespostas) {}

    async execute({idProfessor, conteudo, idPergunta}: ResponderPerguntaRequest) {
        const resposta = Resposta.create({
            conteudo,
            idAutor: new IdUnicoEntidade(idProfessor),
            idPergunta: new IdUnicoEntidade(idPergunta)
        })

        await this.repositorioDeRespostas.create(resposta)
        
        return resposta
    }
}
