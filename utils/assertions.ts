import { expect } from "@playwright/test";

export function expectTagsEqualUnordered(actual: string[], expected: string[]){
    const norm = (arr: string[]) => arr.map(s => s.trim()).filter(Boolean).sort();
    const a = norm(actual);
    const e = norm(expected)
    expect.soft(a, `Tag sets differ.\nActual: ${JSON.stringify}(a)\nExpected: ${JSON.stringify(e)}`).toEqual(e);
}