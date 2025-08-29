import { Persona } from './types';

export function puedeAprobarPrestamo(persona: Persona): boolean {
  if (persona.ocupacion === 'estudiante') return false;
  if (persona.ocupacion === 'empleado') return true;
  if (persona.ocupacion === 'retirado') return !persona.tieneDeudas;
  throw new Error('Ocupación inválida');
}
