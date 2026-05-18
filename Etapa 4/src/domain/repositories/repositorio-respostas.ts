import type { Resposta } from "../entities/resposta";

export interface RepositorioDeRespostas {
    create(resposta: Resposta): Promise<void>
}
