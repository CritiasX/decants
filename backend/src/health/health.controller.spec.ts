import { HealthController } from './health.controller.js';
import { HealthService } from './health.service.js';
import { DatabaseService } from '../database/database.service.js';

describe('HealthController', () => {
  it('reports API and database health after checking the connection', async () => {
    const checkConnection = vi
      .spyOn(DatabaseService.prototype, 'checkConnection')
      .mockResolvedValue(undefined);
    const controller = new HealthController(
      new HealthService(new DatabaseService()),
    );

    await expect(controller.getHealth()).resolves.toEqual({
      api: 'ok',
      database: 'ok',
    });
    expect(checkConnection).toHaveBeenCalledOnce();

    checkConnection.mockRestore();
  });
});
