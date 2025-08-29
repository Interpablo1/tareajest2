import { puedeAprobarPrestamo } from '../domain/prestamo';
import { Persona } from '../domain/types';

describe('puedeAprobarPrestamo', () => {
  test('estudiante con deudas no se aprueba', () => {
    const persona: Persona = { edad: 20, ocupacion: 'estudiante', tieneDeudas: true };
    expect(puedeAprobarPrestamo(persona)).toBe(false);
  });

  test('estudiante sin deudas no se aprueba', () => {
    const persona: Persona = { edad: 20, ocupacion: 'estudiante', tieneDeudas: false };
    expect(puedeAprobarPrestamo(persona)).toBe(false);
  });

  test('empleado con deudas se aprueba', () => {
    const persona: Persona = { edad: 30, ocupacion: 'empleado', tieneDeudas: true };
    expect(puedeAprobarPrestamo(persona)).toBe(true);
  });

  test('empleado sin deudas se aprueba', () => {
    const persona: Persona = { edad: 30, ocupacion: 'empleado', tieneDeudas: false };
    expect(puedeAprobarPrestamo(persona)).toBe(true);
  });

  test('retirado sin deudas se aprueba', () => {
    const persona: Persona = { edad: 65, ocupacion: 'retirado', tieneDeudas: false };
    expect(puedeAprobarPrestamo(persona)).toBe(true);
  });

  test('retirado con deudas no se aprueba', () => {
    const persona: Persona = { edad: 65, ocupacion: 'retirado', tieneDeudas: true };
    expect(puedeAprobarPrestamo(persona)).toBe(false);
  });

  // Test adicional para cubrir la línea del throw
  test('ocupación inválida lanza error', () => {
    const persona: Persona = {
      edad: 40,
      ocupacion: 'desconocido' as any, // forzamos ocupación inválida
      tieneDeudas: false
    };
    expect(() => puedeAprobarPrestamo(persona)).toThrow('Ocupación inválida');
  });
});
