export function esMayorDeEdad(edad: number): boolean {
  if (typeof edad !== 'number' || isNaN(edad)) {
    throw new Error('Edad debe ser un número válido');
  }
  if (edad < 0) {
    throw new Error('Edad no puede ser negativa');
  }
  return edad >= 18;
}
