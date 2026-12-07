import { Injectable, OnModuleDestroy } from '@nestjs/common';
import { createPool, type Pool } from 'mysql2/promise';

@Injectable()
export class DatabaseService implements OnModuleDestroy {
  private pool: Pool | undefined;

  async checkConnection(): Promise<void> {
    const pool = (this.pool ??= createPool({
      host: this.requiredEnvironmentVariable('MYSQL_HOST'),
      port: this.getPort(),
      user: this.requiredEnvironmentVariable('MYSQL_USER'),
      password: process.env.MYSQL_PASSWORD ?? '',
      database: this.requiredEnvironmentVariable('MYSQL_DATABASE'),
      waitForConnections: true,
      connectionLimit: 10,
    }));

    await pool.query('SELECT 1');
  }

  async onModuleDestroy(): Promise<void> {
    await this.pool?.end();
  }

  private requiredEnvironmentVariable(name: string): string {
    const value = process.env[name];

    if (!value) {
      throw new Error(`Missing required environment variable: ${name}`);
    }

    return value;
  }

  private getPort(): number {
    const port = Number(process.env.MYSQL_PORT ?? '3306');

    if (!Number.isInteger(port) || port < 1 || port > 65535) {
      throw new Error('MYSQL_PORT must be an integer between 1 and 65535');
    }

    return port;
  }
}
