import app from './app';
import { config } from './config';
import { connectDB } from './config/database';

const startServer = async () => {
  await connectDB();

  app.listen(config.port, () => {
    console.log(`Server running on port ${config.port} in ${config.env} mode`);
    console.log(`API Docs: http://localhost:${config.port}/api/${config.apiVersion}/docs`);
  });
};

startServer();
