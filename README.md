# Backend GraphQL con Apollo Server

Este proyecto contiene un servidor GraphQL configurado con Apollo Server, listo para ser consumido desde React.

## 🚀 ¿Qué es GraphQL?

GraphQL es un lenguaje de consulta para APIs que te permite:
- **Pedir solo los datos que necesitas** (no más, no menos)
- **Una sola solicitud** para obtener múltiples recursos
- **Tipado fuerte** - sabes exactamente qué datos puedes pedir
- **Documentación automática** - el schema es tu documentación

## 📦 Instalación

1. Instala las dependencias:
```bash
npm install
```

2. Inicia el servidor:
```bash
npm start
```

O en modo desarrollo (se recarga automáticamente):
```bash
npm run dev
```

El servidor estará disponible en: `http://localhost:4000`

## 🎯 Estructura del Proyecto

```
graphql/
├── src/
│   ├── index.js              # Punto de entrada del servidor
│   └── schema/
│       ├── typeDefs.js       # Definición del schema GraphQL
│       └── resolvers.js      # Lógica que resuelve las queries/mutations
├── package.json
└── README.md
```

## 📚 Conceptos Básicos

### 1. **Schema (typeDefs.js)**
Define los tipos de datos y operaciones disponibles:
- **Types**: Estructuras de datos (Usuario, Producto, etc.)
- **Queries**: Operaciones de lectura (GET)
- **Mutations**: Operaciones de escritura (POST, PUT, DELETE)

### 2. **Resolvers (resolvers.js)**
Funciones que implementan la lógica de cada operación:
- Cada query/mutation tiene su resolver
- Aquí irías a la base de datos en una app real

## 🔍 Ejemplos de Uso

### Probar en GraphQL Playground

Al iniciar el servidor, puedes acceder a GraphQL Playground en:
`http://localhost:4000`

### Queries (Leer datos)

#### Obtener todos los usuarios:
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

#### Obtener un usuario por ID:
```graphql
query {
  usuario(id: "1") {
    id
    nombre
    email
  }
}
```

#### Obtener solo usuarios activos:
```graphql
query {
  usuariosActivos {
    id
    nombre
    email
  }
}
```

#### Pedir solo los campos que necesitas:
```graphql
query {
  usuarios {
    nombre
    email
  }
}
```

### Mutations (Crear/Actualizar/Eliminar)

#### Crear un nuevo usuario:
```graphql
mutation {
  crearUsuario(input: {
    nombre: "Ana Martínez"
    email: "ana@example.com"
    edad: 28
  }) {
    id
    nombre
    email
    activo
  }
}
```

#### Actualizar un usuario:
```graphql
mutation {
  actualizarUsuario(id: "1", input: {
    nombre: "Juan Carlos Pérez"
    edad: 31
  }) {
    id
    nombre
    edad
  }
}
```

#### Eliminar un usuario:
```graphql
mutation {
  eliminarUsuario(id: "2")
}
```

#### Activar/Desactivar un usuario:
```graphql
mutation {
  toggleUsuario(id: "3") {
    id
    nombre
    activo
  }
}
```

## 🔗 Consumir desde React (Apollo Client)

Cuando estés listo para conectar esto con React, necesitarás:

1. **Instalar Apollo Client**:
```bash
npm install @apollo/client graphql
```

2. **Configurar el cliente** (en tu app React):
```javascript
import { ApolloClient, InMemoryCache, ApolloProvider } from '@apollo/client';

const client = new ApolloClient({
  uri: 'http://localhost:4000',
  cache: new InMemoryCache(),
});

// Envolver tu app con ApolloProvider
function App() {
  return (
    <ApolloProvider client={client}>
      {/* Tu aplicación aquí */}
    </ApolloProvider>
  );
}
```

3. **Usar queries en componentes**:
```javascript
import { useQuery } from '@apollo/client';
import { gql } from '@apollo/client';

const GET_USUARIOS = gql`
  query {
    usuarios {
      id
      nombre
      email
    }
  }
`;

function UsuariosList() {
  const { loading, error, data } = useQuery(GET_USUARIOS);
  
  if (loading) return <p>Cargando...</p>;
  if (error) return <p>Error: {error.message}</p>;
  
  return (
    <ul>
      {data.usuarios.map(usuario => (
        <li key={usuario.id}>{usuario.nombre} - {usuario.email}</li>
      ))}
    </ul>
  );
}
```

## 💡 Ventajas de GraphQL vs REST

| GraphQL | REST |
|---------|------|
| Una sola URL para todo | Múltiples endpoints |
| Pides solo lo que necesitas | Obtienes todo o nada |
| Tipado fuerte | Sin tipado |
| Documentación automática | Documentación separada |
| Menos over-fetching | Más over-fetching |

## 🎓 Próximos Pasos

1. ✅ Prueba las queries y mutations en GraphQL Playground
2. ✅ Experimenta pidiendo diferentes campos
3. 🔄 Conecta con React usando Apollo Client
4. 🔄 Conecta con una base de datos real (MongoDB, PostgreSQL, etc.)
5. 🔄 Agrega autenticación y autorización

## 📖 Recursos Útiles

- [Documentación de Apollo Server](https://www.apollographql.com/docs/apollo-server/)
- [GraphQL Documentation](https://graphql.org/learn/)
- [Apollo Client para React](https://www.apollographql.com/docs/react/)

## ❓ ¿Preguntas?

Si tienes dudas sobre cómo funciona algo, revisa los comentarios en los archivos:
- `src/schema/typeDefs.js` - Schema y tipos
- `src/schema/resolvers.js` - Lógica de las operaciones

