import 'dotenv/config';
import { DataSource } from 'typeorm';
import { Task } from './src/tasks/task.entity';
import { User } from './src/auth/user.entity';

export default new DataSource({
  type: 'postgres',
  host: process.env.DB_HOST,
  port: +(process.env.DB_PORT || 5432),
  username: process.env.DB_USER,
  password: process.env.DB_PASS,
  database: process.env.DB_NAME,
  entities: [User, Task],
  migrations: ['src/migrations/*.ts'],
});
