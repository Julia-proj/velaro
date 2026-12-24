import { describe, expect, it } from 'vitest';
import { BASE_PRICE, MIN_PRICE, calculatePrice, type SurfaceKey, unitLabel } from '../src/lib/pricing';

const precio = (surface: SurfaceKey, quantity: number, urgent = false) => calculatePrice({ surface, quantity, urgent });

describe('Precio orientativo', () => {
  it('multiplica la cantidad por la tarifa de la superficie', () => {
    expect(precio('patios', 100)).toBe(500);
    expect(precio('fachadas', 100)).toBe(700);
    expect(precio('placas', 20)).toBe(200);
  });

  it.each(Object.keys(BASE_PRICE) as SurfaceKey[])('nunca baja del mínimo: %s', (surface) => {
    expect(precio(surface, 1)).toBe(MIN_PRICE);
  });

  it('suma un 20 % si es urgente, también sobre el mínimo', () => {
    expect(precio('patios', 100, true)).toBe(600);
    expect(precio('patios', 1, true)).toBe(144);
  });

  it('las placas se cobran por panel y el resto por metro cuadrado', () => {
    expect(unitLabel('placas')).toBe('10 €/panel');
    expect(unitLabel('muros')).toBe('5 €/m²');
  });
});
