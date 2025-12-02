# Ejemplos para Consumir GraphQL desde React

Este archivo contiene ejemplos completos de cómo consumir la API GraphQL desde React usando Apollo Client.

## 1. Configuración Inicial de Apollo Client

### Instalación de dependencias:
```bash
npm install @apollo/client graphql
```

### Configurar Apollo Client (App.js o index.js):

```javascript
import React from 'react';
import ReactDOM from 'react-dom/client';
import { ApolloClient, InMemoryCache, ApolloProvider } from '@apollo/client';
import App from './App';

// Crear el cliente Apollo
const client = new ApolloClient({
  uri: 'http://localhost:4000', // URL de tu servidor GraphQL
  cache: new InMemoryCache(),
});

// Envolver la aplicación con ApolloProvider
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <ApolloProvider client={client}>
    <App />
  </ApolloProvider>
);
```

## 2. Query - Obtener Todos los Usuarios

```javascript
import { useQuery } from '@apollo/client';
import { gql } from '@apollo/client';

const GET_USUARIOS = gql`
  query GetUsuarios {
    usuarios {
      id
      nombre
      email
      edad
      activo
    }
  }
`;

function ListaUsuarios() {
  const { loading, error, data } = useQuery(GET_USUARIOS);

  if (loading) return <p>Cargando usuarios...</p>;
  if (error) return <p>Error: {error.message}</p>;

  return (
    <div>
      <h2>Lista de Usuarios</h2>
      <ul>
        {data.usuarios.map((usuario) => (
          <li key={usuario.id}>
            <strong>{usuario.nombre}</strong> - {usuario.email}
            {usuario.activo ? ' ✅' : ' ❌'}
          </li>
        ))}
      </ul>
    </div>
  );
}
```

## 3. Query - Obtener un Usuario por ID

```javascript
import { useQuery } from '@apollo/client';
import { gql } from '@apollo/client';

const GET_USUARIO = gql`
  query GetUsuario($id: ID!) {
    usuario(id: $id) {
      id
      nombre
      email
      edad
      activo
    }
  }
`;

function DetalleUsuario({ usuarioId }) {
  const { loading, error, data } = useQuery(GET_USUARIO, {
    variables: { id: usuarioId },
  });

  if (loading) return <p>Cargando...</p>;
  if (error) return <p>Error: {error.message}</p>;
  if (!data.usuario) return <p>Usuario no encontrado</p>;

  return (
    <div>
      <h2>Detalle del Usuario</h2>
      <p><strong>Nombre:</strong> {data.usuario.nombre}</p>
      <p><strong>Email:</strong> {data.usuario.email}</p>
      <p><strong>Edad:</strong> {data.usuario.edad || 'No especificada'}</p>
      <p><strong>Estado:</strong> {data.usuario.activo ? 'Activo' : 'Inactivo'}</p>
    </div>
  );
}
```

## 4. Mutation - Crear Usuario

```javascript
import { useState } from 'react';
import { useMutation } from '@apollo/client';
import { gql } from '@apollo/client';

const CREAR_USUARIO = gql`
  mutation CrearUsuario($input: UsuarioInput!) {
    crearUsuario(input: $input) {
      id
      nombre
      email
      edad
      activo
    }
  }
`;

function FormularioCrearUsuario() {
  const [nombre, setNombre] = useState('');
  const [email, setEmail] = useState('');
  const [edad, setEdad] = useState('');

  const [crearUsuario, { loading, error }] = useMutation(CREAR_USUARIO, {
    refetchQueries: ['GetUsuarios'], // Recargar la lista después de crear
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await crearUsuario({
        variables: {
          input: {
            nombre,
            email,
            edad: edad ? parseInt(edad) : null,
          },
        },
      });
      // Limpiar formulario
      setNombre('');
      setEmail('');
      setEdad('');
      alert('Usuario creado exitosamente!');
    } catch (err) {
      console.error('Error al crear usuario:', err);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Crear Nuevo Usuario</h2>
      {error && <p style={{ color: 'red' }}>Error: {error.message}</p>}
      
      <div>
        <label>Nombre:</label>
        <input
          type="text"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
          required
        />
      </div>
      
      <div>
        <label>Email:</label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
      </div>
      
      <div>
        <label>Edad:</label>
        <input
          type="number"
          value={edad}
          onChange={(e) => setEdad(e.target.value)}
        />
      </div>
      
      <button type="submit" disabled={loading}>
        {loading ? 'Creando...' : 'Crear Usuario'}
      </button>
    </form>
  );
}
```

## 5. Mutation - Actualizar Usuario

```javascript
import { useState } from 'react';
import { useMutation } from '@apollo/client';
import { gql } from '@apollo/client';

const ACTUALIZAR_USUARIO = gql`
  mutation ActualizarUsuario($id: ID!, $input: UsuarioUpdateInput!) {
    actualizarUsuario(id: $id, input: $input) {
      id
      nombre
      email
      edad
      activo
    }
  }
`;

function FormularioEditarUsuario({ usuario, onClose }) {
  const [nombre, setNombre] = useState(usuario.nombre);
  const [email, setEmail] = useState(usuario.email);
  const [edad, setEdad] = useState(usuario.edad || '');

  const [actualizarUsuario, { loading, error }] = useMutation(ACTUALIZAR_USUARIO, {
    refetchQueries: ['GetUsuarios'],
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await actualizarUsuario({
        variables: {
          id: usuario.id,
          input: {
            nombre,
            email,
            edad: edad ? parseInt(edad) : null,
          },
        },
      });
      onClose();
    } catch (err) {
      console.error('Error al actualizar:', err);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Editar Usuario</h2>
      {error && <p style={{ color: 'red' }}>Error: {error.message}</p>}
      
      <input
        type="text"
        value={nombre}
        onChange={(e) => setNombre(e.target.value)}
        required
      />
      
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
      />
      
      <input
        type="number"
        value={edad}
        onChange={(e) => setEdad(e.target.value)}
      />
      
      <button type="submit" disabled={loading}>
        {loading ? 'Guardando...' : 'Guardar'}
      </button>
      <button type="button" onClick={onClose}>Cancelar</button>
    </form>
  );
}
```

## 6. Mutation - Eliminar Usuario

```javascript
import { useMutation } from '@apollo/client';
import { gql } from '@apollo/client';

const ELIMINAR_USUARIO = gql`
  mutation EliminarUsuario($id: ID!) {
    eliminarUsuario(id: $id)
  }
`;

function BotonEliminarUsuario({ usuarioId }) {
  const [eliminarUsuario, { loading, error }] = useMutation(ELIMINAR_USUARIO, {
    refetchQueries: ['GetUsuarios'],
    onCompleted: () => {
      alert('Usuario eliminado exitosamente');
    },
  });

  const handleEliminar = async () => {
    if (window.confirm('¿Estás seguro de eliminar este usuario?')) {
      try {
        await eliminarUsuario({
          variables: { id: usuarioId },
        });
      } catch (err) {
        console.error('Error al eliminar:', err);
      }
    }
  };

  if (error) return <p style={{ color: 'red' }}>Error: {error.message}</p>;

  return (
    <button onClick={handleEliminar} disabled={loading}>
      {loading ? 'Eliminando...' : 'Eliminar'}
    </button>
  );
}
```

## 7. Ejemplo Completo - Componente con CRUD

```javascript
import { useState } from 'react';
import { useQuery, useMutation } from '@apollo/client';
import { gql } from '@apollo/client';

const GET_USUARIOS = gql`
  query GetUsuarios {
    usuarios {
      id
      nombre
      email
      edad
      activo
    }
  }
`;

const CREAR_USUARIO = gql`
  mutation CrearUsuario($input: UsuarioInput!) {
    crearUsuario(input: $input) {
      id
      nombre
      email
    }
  }
`;

const TOGGLE_USUARIO = gql`
  mutation ToggleUsuario($id: ID!) {
    toggleUsuario(id: $id) {
      id
      activo
    }
  }
`;

function GestionUsuarios() {
  const [mostrarFormulario, setMostrarFormulario] = useState(false);
  const { loading, error, data } = useQuery(GET_USUARIOS);
  const [crearUsuario] = useMutation(CREAR_USUARIO, {
    refetchQueries: ['GetUsuarios'],
  });
  const [toggleUsuario] = useMutation(TOGGLE_USUARIO, {
    refetchQueries: ['GetUsuarios'],
  });

  if (loading) return <p>Cargando...</p>;
  if (error) return <p>Error: {error.message}</p>;

  return (
    <div>
      <h1>Gestión de Usuarios</h1>
      
      <button onClick={() => setMostrarFormulario(!mostrarFormulario)}>
        {mostrarFormulario ? 'Ocultar' : 'Crear'} Usuario
      </button>

      {mostrarFormulario && (
        <FormularioCrearUsuario
          crearUsuario={crearUsuario}
          onClose={() => setMostrarFormulario(false)}
        />
      )}

      <ul>
        {data.usuarios.map((usuario) => (
          <li key={usuario.id}>
            <strong>{usuario.nombre}</strong> - {usuario.email}
            <button
              onClick={() =>
                toggleUsuario({ variables: { id: usuario.id } })
              }
            >
              {usuario.activo ? 'Desactivar' : 'Activar'}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
```

## 💡 Consejos Importantes

1. **refetchQueries**: Usa `refetchQueries` en las mutations para actualizar automáticamente las queries relacionadas.

2. **Variables**: Las variables en GraphQL se pasan con el objeto `variables` en las mutations/queries.

3. **Loading y Error States**: Siempre maneja los estados de carga y error para mejor UX.

4. **Cache**: Apollo Client maneja el cache automáticamente. Puedes usar `refetchQueries` o actualizar el cache manualmente si lo necesitas.

5. **Optimistic UI**: Para una mejor experiencia, puedes usar updates optimistas.

## 🔗 Próximos Pasos

Una vez que tengas esto funcionando:
- Agrega autenticación con tokens
- Implementa paginación para grandes listas
- Agrega filtros y búsqueda
- Implementa subscriptions para actualizaciones en tiempo real

