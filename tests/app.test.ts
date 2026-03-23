import { describe, it, expect } from 'vitest';
import request from 'supertest';
import { createApp } from '../src/app.js';

const app = createApp();

describe('App Health Check', () => {
  it('should return health status', async () => {
    const response = await request(app).get('/health').expect(200);

    expect(response.body).toHaveProperty('status', 'ok');
    expect(response.body).toHaveProperty('timestamp');
  });

  it('should expose security headers', async () => {
    const response = await request(app).get('/health').expect(200);

    expect(response.headers).toHaveProperty('x-content-type-options', 'nosniff');
  });
});
