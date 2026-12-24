import { describe, expect, it } from 'vitest';
import en from '../src/messages/en.json';
import es from '../src/messages/es.json';
import ru from '../src/messages/ru.json';

/** Aplana los textos: { hero: { title: 'x' } } → { 'hero.title': 'x' } */
function aplanar(nodo: unknown, ruta = ''): Record<string, unknown> {
  if (typeof nodo !== 'object' || nodo === null) return { [ruta]: nodo };
  return Object.assign({}, ...Object.entries(nodo).map(([k, v]) => aplanar(v, ruta ? `${ruta}.${k}` : k)));
}

/** Variables de un texto: 'Hola {nombre}' → ['nombre'] */
const variables = (texto: unknown) => [...String(texto).matchAll(/\{(\w+)/g)].map((m) => m[1]).sort();

const base = aplanar(es);

describe.each([['inglés', aplanar(en)], ['ruso', aplanar(ru)]])('Traducción al %s', (_idioma, textos) => {
  it('tiene los mismos textos que el español y ninguno vacío', () => {
    expect(Object.keys(textos).sort()).toEqual(Object.keys(base).sort());
    expect(Object.entries(textos).filter(([, t]) => t === '')).toEqual([]);
  });

  it('usa las mismas variables', () => {
    const distintas = Object.keys(base).filter((k) => String(variables(base[k])) !== String(variables(textos[k])));
    expect(distintas).toEqual([]);
  });
});
