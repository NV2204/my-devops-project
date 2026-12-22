
const { describe, it } = require('node:test');
const assert = require('node:assert');
const request = require('supertest');
const app = require('../src/app');

describe('DevOps Demo Application', () => {

    it('should return homepage successfully', async () => {
        const response = await request(app).get('/');

        assert.strictEqual(response.status, 200);
        assert.match(response.text, /DevOps Hub/);
        assert.match(response.text, /GitHub Actions/);
        assert.match(response.text, /Docker/);
        assert.match(response.text, /Kubernetes/);
    });

    it('should return healthy status', async () => {
        const response = await request(app).get('/health');

        assert.strictEqual(response.status, 200);
        assert.strictEqual(response.body.status, 'healthy');
        assert.strictEqual(response.body.application, 'devops-demo');
    });

});
