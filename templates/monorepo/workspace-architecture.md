# Arquitectura — {{project_name}} / {{workspace}}

> **Stack:** {{stack}} · **Autor:** {{author}} · **Generado:** {{date}}

> Este documento define el estándar de calidad para el workspace `{{workspace}}`.
> Los agentes revisores evalúan código contra este archivo.

## Stack de este workspace

**Framework / Runtime:** {{stack}}

## Principios

1. **Capas claras.** Define las capas de `{{workspace}}` y mantenlas separadas.
   No introducir capas adicionales sin documentarlas aquí primero.

2. **Sin dependencias no documentadas.** Toda dependencia externa debe estar
   justificada en este archivo antes de añadirse.

3. **Errores explícitos.** Las funciones que pueden fallar lanzan excepciones
   nombradas, no devuelven `null` / `undefined` silenciosamente.

4. **Atomicidad en disco.** Toda escritura crítica se hace en un archivo
   temporal y luego con una operación atómica.

## Capas del workspace

> TODO: Define las capas de `{{workspace}}` aquí.

| Capa | Ruta | Responsabilidad |
|------|------|-----------------|
| Dominio | `apps/{{workspace}}/src/domain/` | Lógica de negocio pura, sin IO |
| Infraestructura | `apps/{{workspace}}/src/infra/` | BD, APIs externas, ficheros |
| Interfaz | `apps/{{workspace}}/src/api/` o `src/ui/` | Punto de entrada |

## Flujo de datos

> TODO: Describe el flujo de datos entre capas.

```
entrada → interfaz → dominio → infraestructura → almacenamiento
```

## Qué NO hacer

- No mezclar IO con lógica de dominio.
- No leer/escribir en bucles. Carga al inicio, modifica en memoria, guarda al final.
- No usar `console.log` / `print()` para errores. Usa stderr y exit codes.
- No añadir dependencias cross-workspace sin documentarlo en la arquitectura raíz.
