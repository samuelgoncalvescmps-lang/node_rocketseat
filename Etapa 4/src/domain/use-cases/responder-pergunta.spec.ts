import {test, expect} from 'vitest'
import { ResponderPergunta } from './responder-pergunta'
import type { RepositorioDeRespostas } from '../repositories/repositorio-respostas'
import type { Resposta } from '../entities/resposta'

const repositorioFalsoDeRespostas: RepositorioDeRespostas = {
    create: async (resposta:Resposta) => {
        return;
    }
} 

test('criar uma resposta', async () => {
    const responderPergunta = new ResponderPergunta(repositorioFalsoDeRespostas)

    const resposta = await responderPergunta.execute({
        idPergunta: '1',
        idProfessor: '1',
        conteudo: 'Nova resposta'
    })

    expect(resposta.conteudo).toEqual('Nova resposta')
})
