# Convenciones — {{project_name}}

> **Stack:** {{stack}} · **Idioma docs:** {{docs_language}} · **Autor:** {{author}} · **Generado:** {{date}}

> Las reglas que definen "se ve como si fuera nuestro código".

## Stack y versión objetivo

- **Stack:** {{stack}}
- **Idioma de documentación:** {{docs_language}}

> TODO: Especifica aquí la versión mínima del lenguaje/runtime requerida.
> Ejemplo: Node.js >= 18, Python 3.11+, Go 1.22+

## Nombres

- Módulos y funciones: `snake_case` (Python) / `camelCase` (JS/TS)
- Clases y tipos: `PascalCase`
- Constantes: `UPPER_SNAKE_CASE`
- Privados: prefijo `_`
- Archivos: `kebab-case`

## Estructura de archivo

Cada módulo en `src/`:
1. Comentario de módulo (si el nombre no es auto-explicativo)
2. Imports (stdlib/runtime primero, luego dependencias, luego locales)
3. Constantes del módulo
4. Código

## Tests

- Espejo: `tests/test_<module>.ext`
- Fixtures: usa directorios temporales reales, no mocks de sistema de ficheros
- Nombres: auto-explicativos (`test_add_with_empty_title_fails`, no `test1`)

## Excepciones / Errores

- Los errores de dominio tienen su propia clase/tipo
- Se capturan en la capa de interfaz, no en el dominio
- Se escriben a stderr con exit code != 0
- Nunca se expone stack trace al usuario final

## Documentación

Por defecto **no** se escriben comentarios. Código auto-explicativo.
Comentarios solo para:
- Decisiones de diseño no obvias
- Workarounds con referencia al bug original
- Invariantes que un lector futuro podría romper accidentalmente

## Commits

```
<tipo>: <id-feature> <descripción corta>

Tipos: feat | fix | docs | test | refactor | chore
```

## Líneas

Máximo 100 caracteres por línea. Sin compromisos.
