const express = require('express');

const app = express();

app.get('/', (req, res) => {
    res.send(`
        <h1>Hello, DevOps!</h1>
        <p>Welcome to our GitHub Actions, Docker and Kubernetes project.</p>
    `);
});

app.get('/health', (req, res) => {
    res.json({
        status: 'healthy',
        application: 'devops-demo'
    });
});

module.exports = app;
