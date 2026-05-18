# Arquitectura — {{project_name}}

> **Stack:** {{stack}} · **Autor:** {{author}} · **Generado:** {{date}}

> Este documento define el estándar de calidad. Los agentes revisores
> evalúan código contra este archivo. Si no está aquí, no es un requisito.

## Principios

1. **Capas claras.** Define las capas de tu proyecto y mantenlas separadas.
   No introducir capas adicionales hasta que haya una razón concreta
   documentada en `feature_list.json`.

2. **Sin dependencias no documentadas.** Toda dependencia externa debe estar
   justificada aquí antes de añadirse al proyecto.

3. **Errores explícitos.** Las funciones que pueden fallar lanzan excepciones
   nombradas, no devuelven `null` o `undefined` silenciosamente.

4. **Atomicidad en disco.** Toda escritura a ficheros críticos se hace en
   un archivo temporal y luego con una operación atómica. Nunca dejar
   archivos a medio escribir.

## Capas del proyecto

> TODO: Define las capas de tu proyecto aquí. Ejemplo:

| Capa | Archivo(s) | Responsabilidad |
|------|-----------|-----------------|
| Dominio | `src/models/` | Lógica de negocio pura, sin IO |
| Persistencia | `src/storage/` | Lectura/escritura a disco o BD |
| Interfaz | `src/cli/` o `src/api/` | Punto de entrada del usuario |

## Flujo de datos

> TODO: Describe cómo fluyen los datos entre capas. Ejemplo:

```
usuario → interfaz → dominio → persistencia → disco
```

## Qué NO hacer

- No mezclar IO con lógica de dominio.
- No leer/escribir ficheros en bucles. Carga al inicio, modifica en memoria,
  guarda al final.
- No añadir un sistema de configuración sin documentarlo aquí primero.
- No usar `console.log` / `print()` para errores. Usa stderr y exit codes.
