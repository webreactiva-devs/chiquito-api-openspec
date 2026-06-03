import app from './app';

const DEFAULT_PORT = process.env.PORT ? parseInt(process.env.PORT) : 3000;
const MAX_PORT = 3005;

const getStartupMessages = (port: number): string[] => [
  '',
  'Chiquito API server is running!',
  `URL: http://localhost:${port}`,
  '',
  'Available endpoints:',
  `  - GET http://localhost:${port}/api/jokes/random`,
  `  - GET http://localhost:${port}/api/catchphrases/random`,
  `  - GET http://localhost:${port}/api/content`,
  `  - GET http://localhost:${port}/api/content/search?q=<query>`,
  `  - GET http://localhost:${port}/api/content/:id`,
  ''
];

const logStartup = (port: number): void => {
  for (const message of getStartupMessages(port)) {
    console.log(message);
  }
};

const logPortRetry = (port: number): void => {
  console.log(`Port ${port} is in use, trying ${port + 1}...`);
};

const startServer = (port: number) => {
  app.listen(port)
    .on('listening', () => {
      logStartup(port);
    })
    .on('error', (err: NodeJS.ErrnoException) => {
      if (err.code === 'EADDRINUSE') {
        if (port < MAX_PORT) {
          logPortRetry(port);
          startServer(port + 1);
        } else {
          console.error(`\n❌ Error: All ports from ${DEFAULT_PORT} to ${MAX_PORT} are in use.`);
          console.error('Please free up a port or specify a different PORT environment variable.\n');
          process.exit(1);
        }
      } else {
        console.error('Server error:', err);
        process.exit(1);
      }
    });
};

startServer(DEFAULT_PORT);

export { app };
