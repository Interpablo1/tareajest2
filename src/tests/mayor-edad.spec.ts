import { esMayorDeEdad } from '../domain/mayor-edad';

describe('esMayorDeEdad', () => {
  test('edad menor a 18 retorna false', () => {
    expect(esMayorDeEdad(17)).toBe(false);
  });

  test('edad igual a 18 retorna true', () => {
    expect(esMayorDeEdad(18)).toBe(true);
  });

  test('edad mayor a 18 retorna true', () => {
    expect(esMayorDeEdad(30)).toBe(true);
  });

  test('edad negativa lanza error', () => {
    expect(() => esMayorDeEdad(-1)).toThrow('Edad no puede ser negativa');
  });

  test('NaN lanza error', () => {
    expect(() => esMayorDeEdad(NaN)).toThrow('Edad debe ser un número válido');
  });
});
