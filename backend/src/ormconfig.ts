// src/ormconfig.ts
import 'reflect-metadata';
import { DataSource } from 'typeorm';
import * as dotenv from 'dotenv';

dotenv.config();

const AppDataSource = new DataSource({
  type: 'postgres',

  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT || 5432),
  username: process.env.DB_USER,
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME,

  ssl: {
    rejectUnauthorized: false, // REQUIRED for AWS RDS
  },

  synchronize: false,
  logging: false,

  entities: ['dist/entities/*.js'],
  migrations: ['dist/migrations/*.js'],
  subscribers: [],
});

export default AppDataSource;

