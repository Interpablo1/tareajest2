# Tabla de Decisión – Función `puedeAprobarPrestamo`

La función `puedeAprobarPrestamo(persona: Persona): boolean` decide si se aprueba un préstamo según las reglas.

## Reglas

1. Si la persona es estudiante → NO se aprueba.
2. Si la persona es empleado → SÍ se aprueba.
3. Si la persona es retirado y no tiene deudas → SÍ se aprueba.
4. Si la persona es retirado y tiene deudas → NO se aprueba.
5. Si la ocupación es inválida → Error.

## Tabla de Decisión

| Ocupación   | Tiene deudas | Resultado esperado |
|-------------|--------------|--------------------|
| Estudiante  | Sí           | NO                 |
| Estudiante  | No           | NO                 |
| Empleado    | Sí           | SÍ                 |
| Empleado    | No           | SÍ                 |
| Retirado    | Sí           | NO                 |
| Retirado    | No           | SÍ                 |
| Desconocido | No aplica    | Error              |
