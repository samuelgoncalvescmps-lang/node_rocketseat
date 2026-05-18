import { Slug } from "./objetos-de-valor/slug"
import { Entidade } from "@/core/entities/Entidade"
import type { IdUnicoEntidade } from "@/core/entities/id-unico-entidade"
import type { Opcional } from "@/core/types/opcional"
import dayjs from "dayjs"

interface PropriedadesPergunta {
    idAutor: IdUnicoEntidade
    idMelhorResposta?: IdUnicoEntidade
    titulo: string
    conteudo: string
    slug: Slug
    criadoEm: Date
    AtualizadoEm?: Date
}

export class Pergunta extends Entidade<PropriedadesPergunta> {
     get idAutor() {
        return this.propriedades.idAutor
    }

    get idMelhorResposta() {
        return this.propriedades.idMelhorResposta
    }

    get titulo() {
        return this.propriedades.titulo
    }

    get conteudo() {
        return this.propriedades.conteudo
    }

    get slug() {
        return this.propriedades.slug
    }

    get criadoEm() {
        return this.propriedades.criadoEm
    }

    get AtualizadoEm() {
        return this.propriedades.AtualizadoEm
    }

    get isNew(): boolean {
        return dayjs().diff(this.criadoEm, 'days') <= 3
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

    set titulo(titulo: string) {
        this.propriedades.titulo = titulo
        this.propriedades.slug = Slug.createFromText(this.propriedades.titulo)

        this.alterou()
    }

    set conteudo(conteudo: string) {
        this.propriedades.conteudo = conteudo
        this.alterou()
    }

    set idMelhorResposta(idMelhorResposta: IdUnicoEntidade | undefined) {
        this.propriedades.idMelhorResposta = idMelhorResposta
        this.alterou()
    }

    static create(propriedades: Opcional<PropriedadesPergunta, 'criadoEm' | 'slug'>, id?: IdUnicoEntidade) {
        const pergunta = new Pergunta({
            ...propriedades,
            slug: propriedades.slug ?? Slug.createFromText(propriedades.titulo),
            criadoEm: new Date()
        }, id)

        return pergunta
    }
}
