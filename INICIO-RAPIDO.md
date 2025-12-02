# 🚀 Inicio Rápido - GraphQL Backend

## Paso 1: Instalar dependencias

```bash
npm install
```

## Paso 2: Iniciar el servidor

```bash
npm start
```

Verás un mensaje que dice:
```
🚀 Servidor GraphQL listo en: http://localhost:4000
📊 GraphQL Playground disponible en: http://localhost:4000
```

## Paso 3: Abrir GraphQL Playground

Abre tu navegador en: `http://localhost:4000`

Verás una interfaz gráfica donde puedes probar las queries y mutations.

## Paso 4: Probar tu primera Query

Copia y pega esto en el panel izquierdo:

```graphql
query {
  usuarios {
    id
    nombre
    email
    edad
    activo
  }
}
```

Presiona el botón de "Play" (▶️) y verás los 3 usuarios de ejemplo.

## Paso 5: Probar tu primera Mutation

Crea un nuevo usuario:

```graphql
mutation {
  crearUsuario(input: {
    nombre: "Pedro Gómez"
    email: "pedro@example.com"
    edad: 27
  }) {
    id
    nombre
    email
    activo
  }
}
```

Luego vuelve a ejecutar la query del paso 4 y verás el nuevo usuario.

## 📝 Operaciones Disponibles

### Queries (Leer):
- `usuarios` - Todos los usuarios
- `usuario(id: ID!)` - Un usuario por ID
- `usuariosActivos` - Solo usuarios activos

### Mutations (Escribir):
- `crearUsuario(input: UsuarioInput!)` - Crear usuario
- `actualizarUsuario(id: ID!, input: UsuarioUpdateInput!)` - Actualizar usuario
- `eliminarUsuario(id: ID!)` - Eliminar usuario
- `toggleUsuario(id: ID!)` - Activar/desactivar usuario

## 🎯 Próximo Paso

Cuando estés listo para conectar con React, revisa el archivo `ejemplos-react.md` para ver cómo usar Apollo Client.

## ❓ ¿Problemas?

- **Puerto ocupado?** Cambia el puerto en `src/index.js` línea 14
- **Error de módulos?** Ejecuta `npm install` de nuevo
- **¿Cómo funciona?** Lee los comentarios en `src/schema/typeDefs.js` y `src/schema/resolvers.js`

