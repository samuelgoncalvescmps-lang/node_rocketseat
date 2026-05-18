export class Slug {
    public text: string

    constructor(text: string) {
        this.text = text
    }

    /**
     * Recebe uma string e converte ela em um slug.
     * 
     * Exemplo: "Um título de exemplo" => "um-titulo-de-exemplo"
     * 
     * @param text {string}
     */
    static createFromText(text: string) {
        const textoEmSlug = text.normalize("NFKD") //remove acentos
        .toLowerCase()
        .trim()
        .replace(/\s+/g, '-') //remove espaços (\s -> espaço)
        .replace(/[^\w-]+/g, '') //remove tudo que não seja palavras ou hifens (/w -> words, \w -> not words) 
        .replace(/_/g, '-')// transforma underlines em hifens
        .replace(/--/g, '-')// transforma hifens duplicados em apenas um hifen
        .replace(/-$/, '')// caso o slug termine em hifen, ele é removido ($ marca o fim)

        return new Slug(textoEmSlug)
    }
}