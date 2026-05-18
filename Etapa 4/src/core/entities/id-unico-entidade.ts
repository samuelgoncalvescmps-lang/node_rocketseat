import { randomUUID } from "node:crypto"

export class IdUnicoEntidade {
    private valor: string

    toString() {
        return this.valor
    }

    toValue() {
        return this.valor
    }

    constructor(valor?: string) {
        this.valor = valor ?? randomUUID()
    }
}
