
import { beforeEach, describe, expect, it } from 'vitest';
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
  let authToken: string;

  beforeEach(async () => {
    const user = await createTestUser(`columns-${Date.now()}@example.com`);
    authToken = getAuthToken(user);
  });

  describe('GET /api/columns', () => {
    it('should return columns ordered by position', async () => {
      await createTestColumn(`Done ${Date.now()}`, 1);
      await createTestColumn(`Todo ${Date.now()}`, 0);

      const response = await request(app)
        .get('/api/columns')
        .set('Authorization', `Bearer ${authToken}`)
        .expect(200);

      expect(response.body).toHaveProperty(
        'message',
        'Columns retrieved successfully'
      );
      expect(Array.isArray(response.body.data)).toBe(true);
      expect(response.body.data).toHaveLength(2);
      expect(response.body.data[0]).toHaveProperty('position', 0);
      expect(response.body.data[1]).toHaveProperty('position', 1);
    });

    it('should return 401 without authentication token', async () => {
      await request(app).get('/api/columns').expect(401);
    });
  });

  describe('POST /api/columns', () => {
    it('should create a new column', async () => {
      const response = await request(app)
        .post('/api/columns')
        .set('Authorization', `Bearer ${authToken}`)
        .send({ name: 'In Progress' })
        .expect(201);

      expect(response.body).toHaveProperty(
        'message',
        'Column created successfully'
      );
      expect(response.body.data).toHaveProperty('name', 'In Progress');
      expect(response.body.data).toHaveProperty('position', 0);

      const savedColumn = await Column.findOne({ name: 'In Progress' });
      expect(savedColumn).not.toBeNull();
    });

    it('should return 400 when name is missing', async () => {
      const response = await request(app)
        .post('/api/columns')
        .set('Authorization', `Bearer ${authToken}`)
        .send({})
        .expect(400);

      expect(response.body).toHaveProperty('error', 'Validation error');
      expect(Array.isArray(response.body.details)).toBe(true);
    });

    it('should return 401 without authentication token', async () => {
      await request(app).post('/api/columns').send({ name: 'Blocked' }).expect(401);
    });
  });
});
