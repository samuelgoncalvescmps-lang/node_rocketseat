import { Entidade } from "@/core/entities/Entidade"
import type { IdUnicoEntidade } from "@/core/entities/id-unico-entidade"

interface PropiedadesEstudante {
    nome: string
}

export class Aluno extends Entidade<PropiedadesEstudante> {
    static create(propriedades: PropiedadesEstudante, id?: IdUnicoEntidade) {
            const aluno = new Aluno({
                ...propriedades,
            }, id)
    
            return aluno
        }
}
