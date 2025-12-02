// Definición del Schema GraphQL para User, Department y Project
export const typeDefs = `#graphql
  """
  Representa un usuario interno del sistema.
  """
  type User {
    id: ID!
    name: String!
    email: String!
    role: String!        # "admin" | "user" | "guest"
    departmentId: ID!    # relación con Department

    # Relaciones
    department: Department
  }

  """
  Representa un área o unidad dentro de la organización.
  """
  type Department {
    id: ID!
    name: String!
    description: String

    # Relaciones
    users: [User]
    projects: [Project]
  }

  """
  Representa un proyecto que pertenece a un departamento.
  """
  type Project {
    id: ID!
    title: String!
    status: String!       # "active" | "paused" | "completed"
    departmentId: ID!     # relación con Department

    # Relaciones
    department: Department
  }

  # Queries (operaciones de lectura)
  type Query {
    # User CRUD - Read
    users: [User]
    user(id: ID!): User

    # Department CRUD - Read
    departments: [Department]
    department(id: ID!): Department

    # Project CRUD - Read
    projects: [Project]
    project(id: ID!): Project
  }

  # Mutations (operaciones de escritura)
  type Mutation {
    # User CRUD
    createUser(
      name: String!
      email: String!
      role: String!
      departmentId: ID!
    ): User

    updateUser(
      id: ID!
      name: String
      email: String
      role: String
      departmentId: ID
    ): User

    deleteUser(id: ID!): Boolean

    # Department CRUD
    createDepartment(
      name: String!
      description: String
    ): Department

    updateDepartment(
      id: ID!
      name: String
      description: String
    ): Department

    deleteDepartment(id: ID!): Boolean

    # Project CRUD
    createProject(
      title: String!
      status: String!
      departmentId: ID!
    ): Project

    updateProject(
      id: ID!
      title: String
      status: String
      departmentId: ID
    ): Project

    deleteProject(id: ID!): Boolean
  }
`;

