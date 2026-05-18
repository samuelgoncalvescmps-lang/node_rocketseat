import { IdUnicoEntidade } from "./id-unico-entidade"

export class Entidade<Propriedades> {
    private _id: IdUnicoEntidade
    protected propriedades: Propriedades

    get id() {
        return this._id
    }

    constructor(propriedades: Propriedades, id?: IdUnicoEntidade) {
        this.propriedades = propriedades
        this._id = id ?? new IdUnicoEntidade()
    }

}
