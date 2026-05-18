import { test, expect } from "vitest";
import { Slug } from "./slug";

test('Deve ser capaz de converter um texto em slug', () => {
    const slug = Slug.createFromText('Píndalolas e pindamonhangaba kkkkkkkkkk')

    expect(slug.text).toEqual('pindalolas-e-pindamonhangaba-kkkkkkkkkk')
})