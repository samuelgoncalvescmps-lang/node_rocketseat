import { Entidade } from "@/core/entities/Entidade"
import type { IdUnicoEntidade } from "@/core/entities/id-unico-entidade"

interface PropriedadesProfessor {
    nome: string
}

export class Professor extends Entidade<PropriedadesProfessor> {
        static create(propriedades: PropriedadesProfessor, id?: IdUnicoEntidade) {
                const professor = new Professor({
                   ...propriedades,
                }, id)
        
                return professor
            }
}
