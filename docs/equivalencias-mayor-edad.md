# Clases de Equivalencia – Función `esMayorDeEdad`

La función `esMayorDeEdad(edad: number): boolean` determina si una persona es mayor de edad.

## Clases de Equivalencia

| Clase                  | Rango / Valor          | Resultado Esperado |
|------------------------|------------------------|--------------------|
| Edad inválida negativa | edad < 0               | Error              |
| Edad inválida no numérica | NaN, null, undefined, string | Error |
| Menor de edad          | 0 <= edad < 18         | false              |
| Mayor de edad          | edad >= 18             | true               |

## Pruebas de Frontera
- Edad = 17 → `false`
- Edad = 18 → `true`
