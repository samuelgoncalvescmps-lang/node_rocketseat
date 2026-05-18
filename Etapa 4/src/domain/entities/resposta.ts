import { Entidade } from "@/core/entities/Entidade"
import type { IdUnicoEntidade } from "@/core/entities/id-unico-entidade"
import type { Opcional } from "@/core/types/opcional"

interface PropriedadesResposta {
    idAutor: IdUnicoEntidade
    idPergunta: IdUnicoEntidade
    conteudo: string
    criadoEm: Date
    AtualizadoEm?: Date
}

export class Resposta extends Entidade<PropriedadesResposta>{
    get idAutor() {
        return this.propriedades.conteudo
    }

    get idPergunta() {
        return this.propriedades.conteudo
    }

    get conteudo() {
        return this.propriedades.conteudo
    }

    get criadoEm() {
        return this.propriedades.conteudo
    }

    get AtualizadoEm() {
        return this.propriedades.conteudo
    }

    get Resumo() {
        return  this.conteudo
        .substring(0, 120)
        .trimEnd()
        .concat('...')
    }

    private alterou() {
        this.propriedades.AtualizadoEm = new Date()
    }

    set conteudo(conteudo: string) {
        this.propriedades.conteudo = conteudo
        this.alterou()
    }
    
    static create(propriedades: Opcional<PropriedadesResposta, 'criadoEm'>, id?: IdUnicoEntidade) {
            const resposta = new Resposta({
                ...propriedades,
                criadoEm: new Date()
            }, id)
    
            return resposta
        }
}
