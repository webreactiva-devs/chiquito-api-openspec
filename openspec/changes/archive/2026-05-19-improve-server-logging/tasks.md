## 1. Refactor de logging en servidor

- [x] 1.1 Extraer helpers pequenos para los mensajes de arranque y reintento en `src/server.ts`
- [x] 1.2 Actualizar `startServer` para usar esos helpers sin cambiar el comportamiento de arranque

## 2. Verificacion

- [x] 2.1 Ejecutar la suite de tests relevante para confirmar que el cambio no rompe el comportamiento existente
- [x] 2.2 Revisar el resultado para asegurar que el flujo sigue cumpliendo la spec de logging de arranque
