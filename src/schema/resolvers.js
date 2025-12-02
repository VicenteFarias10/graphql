// Datos de ejemplo en memoria (en una app real, vendría de una base de datos)
let departments = [
  {
    id: '1',
    name: 'Engineering',
    description: 'Software development and infrastructure',
  },
  {
    id: '2',
    name: 'Marketing',
    description: 'Marketing and communications',
  },
];

let users = [
  {
    id: '1',
    name: 'Alice Johnson',
    email: 'alice@example.com',
    role: 'admin',
    departmentId: '1',
  },
  {
    id: '2',
    name: 'Bob Smith',
    email: 'bob@example.com',
    role: 'user',
    departmentId: '1',
  },
  {
    id: '3',
    name: 'Carol Davis',
    email: 'carol@example.com',
    role: 'user',
    departmentId: '2',
  },
];

let projects = [
  {
    id: '1',
    title: 'Internal Dashboard',
    status: 'active',
    departmentId: '1',
  },
  {
    id: '2',
    title: 'Website Redesign',
    status: 'paused',
    departmentId: '1',
  },
  {
    id: '3',
    title: 'Brand Awareness Campaign',
    status: 'completed',
    departmentId: '2',
  },
];

// Funciones auxiliares
const findDepartmentById = (id) => departments.find((d) => d.id === id) || null;
const findUserById = (id) => users.find((u) => u.id === id) || null;
const findProjectById = (id) => projects.find((p) => p.id === id) || null;

// Resolvers: funciones que resuelven las queries, mutations y relaciones
export const resolvers = {
  // Resolvers para Queries
  Query: {
    // User
    users: () => users,
    user: (_, { id }) => findUserById(id),

    // Department
    departments: () => departments,
    department: (_, { id }) => findDepartmentById(id),

    // Project
    projects: () => projects,
    project: (_, { id }) => findProjectById(id),
  },

  // Resolvers para Mutations
  Mutation: {
    // User CRUD
    createUser: (_, { name, email, role, departmentId }) => {
      const newUser = {
        id: String(users.length + 1),
        name,
        email,
        role,
        departmentId,
      };
      users.push(newUser);
      return newUser;
    },

    updateUser: (_, { id, name, email, role, departmentId }) => {
      const user = findUserById(id);
      if (!user) return null;

      if (name !== undefined) user.name = name;
      if (email !== undefined) user.email = email;
      if (role !== undefined) user.role = role;
      if (departmentId !== undefined) user.departmentId = departmentId;

      return user;
    },

    deleteUser: (_, { id }) => {
      const index = users.findIndex((u) => u.id === id);
      if (index === -1) return false;
      users.splice(index, 1);
      return true;
    },

    // Department CRUD
    createDepartment: (_, { name, description }) => {
      const newDepartment = {
        id: String(departments.length + 1),
        name,
        description: description || null,
      };
      departments.push(newDepartment);
      return newDepartment;
    },

    updateDepartment: (_, { id, name, description }) => {
      const department = findDepartmentById(id);
      if (!department) return null;

      if (name !== undefined) department.name = name;
      if (description !== undefined) department.description = description;

      return department;
    },

    deleteDepartment: (_, { id }) => {
      const index = departments.findIndex((d) => d.id === id);
      if (index === -1) return false;
      departments.splice(index, 1);

      // Opcional: también podríamos "limpiar" users y projects relacionados
      users = users.filter((u) => u.departmentId !== id);
      projects = projects.filter((p) => p.departmentId !== id);

      return true;
    },

    // Project CRUD
    createProject: (_, { title, status, departmentId }) => {
      const newProject = {
        id: String(projects.length + 1),
        title,
        status,
        departmentId,
      };
      projects.push(newProject);
      return newProject;
    },

    updateProject: (_, { id, title, status, departmentId }) => {
      const project = findProjectById(id);
      if (!project) return null;

      if (title !== undefined) project.title = title;
      if (status !== undefined) project.status = status;
      if (departmentId !== undefined) project.departmentId = departmentId;

      return project;
    },

    deleteProject: (_, { id }) => {
      const index = projects.findIndex((p) => p.id === id);
      if (index === -1) return false;
      projects.splice(index, 1);
      return true;
    },
  },

  // Resolvers para relaciones
  User: {
    department: (user) => findDepartmentById(user.departmentId),
  },

  Department: {
    users: (department) => users.filter((u) => u.departmentId === department.id),
    projects: (department) =>
      projects.filter((p) => p.departmentId === department.id),
  },

  Project: {
    department: (project) => findDepartmentById(project.departmentId),
  },
};

