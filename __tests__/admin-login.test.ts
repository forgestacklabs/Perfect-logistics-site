import { describe, it, expect, vi, beforeEach } from 'vitest';
import { NextRequest } from 'next/server';
import { POST } from '../app/api/admin/login/route';

describe('Admin Login API', () => {
  beforeEach(() => {
    vi.unstubAllEnvs();
  });

  it('should return 200 success with valid password', async () => {
    vi.stubEnv('ADMIN_SECRET', 'supersecret');
    const req = new NextRequest('http://localhost/api/admin/login', {
      method: 'POST',
      body: JSON.stringify({ password: 'supersecret' }),
    });

    const res = await POST(req);
    expect(res.status).toBe(200);
    const data = await res.json();
    expect(data.success).toBe(true);
  });

  it('should return 401 Unauthorized with invalid password', async () => {
    vi.stubEnv('ADMIN_SECRET', 'supersecret');
    const req = new NextRequest('http://localhost/api/admin/login', {
      method: 'POST',
      body: JSON.stringify({ password: 'wrongpassword' }),
    });

    const res = await POST(req);
    expect(res.status).toBe(401);
    const data = await res.json();
    expect(data.error).toBe('Unauthorized');
  });

  it('should return 401 Unauthorized when secret is missing', async () => {
    vi.stubEnv('ADMIN_SECRET', '');
    const req = new NextRequest('http://localhost/api/admin/login', {
      method: 'POST',
      body: JSON.stringify({ password: 'supersecret' }),
    });

    const res = await POST(req);
    expect(res.status).toBe(401);
    const data = await res.json();
    expect(data.error).toBe('Unauthorized');
  });

  it('should return 400 Invalid request when body is invalid', async () => {
    vi.stubEnv('ADMIN_SECRET', 'supersecret');
    const req = new NextRequest('http://localhost/api/admin/login', {
      method: 'POST',
      body: 'invalid json',
    });

    const res = await POST(req);
    expect(res.status).toBe(400);
    const data = await res.json();
    expect(data.error).toBe('Invalid request');
  });
});
