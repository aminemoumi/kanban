
import { describe, it, expect } from 'vitest';
import request from 'supertest';
import { createApp } from '../src/app.js';
import { Column } from '../src/models/Column.js';
import {
  createTestColumn,
  createTestUser,
  getAuthToken,
} from './helpers.js';
import './setup.js';

const app = createApp();

describe('Columns Routes', () => {
  describe('GET /api/columns', () => {
    it('should return 401 without authentication', async () => {
      const response = await request(app).get('/api/columns').expect(401);

      expect(response.body).toHaveProperty('error', 'No token provided');
    });

    it('should return columns ordered by position', async () => {
      const user = await createTestUser();
      const token = getAuthToken(user);

      await createTestColumn('Done', 2);
      await createTestColumn('To Do', 0);
      await createTestColumn('In Progress', 1);

      const response = await request(app)
        .get('/api/columns')
        .set('Authorization', `Bearer ${token}`)
        .expect(200);

      expect(response.body).toHaveProperty(
        'message',
        'Columns retrieved successfully'
      );
      expect(Array.isArray(response.body.data)).toBe(true);
      expect(response.body.data).toHaveLength(3);
      expect(response.body.data.map((column: { name: string }) => column.name)).toEqual([
        'To Do',
        'In Progress',
        'Done',
      ]);
    });
  });

  describe('POST /api/columns', () => {
    it('should create a column and save it in database', async () => {
      const user = await createTestUser();
      const token = getAuthToken(user);

      const response = await request(app)
        .post('/api/columns')
        .set('Authorization', `Bearer ${token}`)
        .send({ name: 'Ready for production' })
        .expect(201);

      expect(response.body).toHaveProperty(
        'message',
        'Column created successfully'
      );
      expect(response.body.data).toMatchObject({
        name: 'Ready for production',
        position: 0,
      });
      expect(response.body.data).toHaveProperty('_id');

      const createdColumn = await Column.findOne({
        name: 'Ready for production',
      });

      expect(createdColumn).not.toBeNull();
      expect(createdColumn?.position).toBe(0);
    });

    it('should place a new column after existing columns', async () => {
      const user = await createTestUser();
      const token = getAuthToken(user);

      await createTestColumn('Backlog', 0);

      const response = await request(app)
        .post('/api/columns')
        .set('Authorization', `Bearer ${token}`)
        .send({ name: 'Review' })
        .expect(201);

      expect(response.body.data).toMatchObject({
        name: 'Review',
        position: 1,
      });
      await expect(Column.countDocuments()).resolves.toBe(2);
    });

    it('should reject an empty column name', async () => {
      const user = await createTestUser();
      const token = getAuthToken(user);

      const response = await request(app)
        .post('/api/columns')
        .set('Authorization', `Bearer ${token}`)
        .send({ name: '' })
        .expect(400);

      expect(response.body).toHaveProperty('error');
      await expect(Column.countDocuments()).resolves.toBe(0);
    });
  });
});
