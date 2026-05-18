import type { Resposta } from '../../enterprise/entities/resposta'

export interface RepositorioDeRespostas {
  create(resposta: Resposta): Promise<void>
}
