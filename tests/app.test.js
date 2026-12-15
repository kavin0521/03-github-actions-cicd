const { test } = require('node:test');
const assert = require('node:assert/strict');
const request = require('supertest');

const app = require('../src/app');
const packageInfo = require('../package.json');

test('GET / - Application is running', async () => {
    const res = await request(app).get('/');

    assert.equal(res.statusCode, 200);
    assert.equal(res.body.status, 'running');
    assert.equal(res.body.developer, 'Kavin S');
});

test('GET /health - Health check', async () => {
    const res = await request(app).get('/health');

    assert.equal(res.statusCode, 200);
    assert.equal(res.body.status, 'healthy');
    assert.ok(res.body.timestamp);
});

test('GET /api/version - Application version', async () => {
    const res = await request(app).get('/api/version');

    assert.equal(res.statusCode, 200);
    assert.equal(res.body.version, packageInfo.version);
    assert.ok(res.body.runtime);
});

test('GET /api/info - Project information', async () => {
    const res = await request(app).get('/api/info');

    assert.equal(res.statusCode, 200);
    assert.ok(res.body.technologies.includes('GitHub Actions'));
});

test('GET /invalid - Handle unknown routes', async () => {
    const res = await request(app).get('/invalid');

    assert.equal(res.statusCode, 404);
    assert.equal(res.body.success, false);
});

test('Security headers are enabled', async () => {
    const res = await request(app).get('/');

    assert.equal(res.headers['x-content-type-options'], 'nosniff');
    assert.equal(res.headers['x-powered-by'], undefined);
});

test('GET /api/status - Service status', async () => {
    const res = await request(app).get('/api/status');

    assert.equal(res.statusCode, 200);
    assert.equal(res.body.service, 'cicd-pipeline-api');
    assert.equal(res.body.status, 'operational');
    assert.ok(res.body.timestamp);
});
