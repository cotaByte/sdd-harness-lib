# Convenciones — {{project_name}} / {{workspace}}

> **Stack:** {{stack}} · **Idioma docs:** {{docs_language}} · **Autor:** {{author}} · **Generado:** {{date}}

> Reglas específicas del workspace `{{workspace}}`. Para convenciones
> cross-workspace, ver el `AGENTS.md` raíz.

## Stack y versión objetivo

- **Framework / Runtime:** {{stack}}
- **Idioma de documentación:** {{docs_language}}

> TODO: Especifica la versión mínima requerida para {{stack}}.

## Nombres

- Módulos y funciones: `camelCase` (JS/TS) / `snake_case` (Python/Go/Rust)
- Clases y tipos: `PascalCase`
- Constantes: `UPPER_SNAKE_CASE`
- Privados: prefijo `_` o visibilidad privada del lenguaje
- Archivos: `kebab-case`

## Estructura de carpeta

```
apps/{{workspace}}/
├── src/          ← código fuente
├── tests/        ← tests (espejo de src/)
├── docs/
│   ├── architecture.md   ← este archivo y arquitectura
│   └── conventions.md
└── package.json / pyproject.toml / go.mod / ...
```

## Tests

- Espejo: `tests/` replica la estructura de `src/`
- Fixtures: usa recursos temporales reales, no mocks de sistema de ficheros
- Nombres: auto-explicativos (`test_add_with_empty_title_fails`, no `test1`)

## Errores

- Los errores de dominio tienen su propia clase/tipo
- Se capturan en la capa de interfaz
- Se escriben a stderr con exit code != 0
- Nunca se expone stack trace al usuario final

## Comunicación cross-workspace

- No importar directamente módulos de otro workspace
- Comunicación vía API (REST / gRPC / eventos), nunca import directo
- Los contratos de API se documentan en `docs/api/` del workspace que los expone

## Commits

```
<tipo>(<workspace>): <id-feature> <descripción corta>

Tipos: feat | fix | docs | test | refactor | chore
Ejemplo: feat(backend): F-001 add user authentication endpoint
```

## Líneas

Máximo 100 caracteres por línea.
