import { ApolloServer } from '@apollo/server';
import { startStandaloneServer } from '@apollo/server/standalone';
import { typeDefs } from './schema/typeDefs.js';
import { resolvers } from './schema/resolvers.js';

// Crear instancia de Apollo Server
const server = new ApolloServer({
  typeDefs,
  resolvers,
});

// Iniciar el servidor
const { url } = await startStandaloneServer(server, {
  listen: { port: 4000 },
});

console.log(`🚀 Servidor GraphQL listo en: ${url}`);
console.log(`📊 GraphQL Playground disponible en: ${url}`);

