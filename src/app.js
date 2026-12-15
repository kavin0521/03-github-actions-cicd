const express = require('express');
const helmet = require('helmet');
const packageInfo = require('../package.json');

const app = express();

app.use(helmet());
app.use(express.json({ limit: '100kb' }));

app.get('/', (req, res) => {
    res.json({
        name: 'CI/CD Pipeline API',
        developer: 'Kavin S',
        version: packageInfo.version,
        status: 'running'
    });
});

app.get('/health', (req, res) => {
    res.json({
        status: 'healthy',
        uptime: process.uptime(),
        timestamp: new Date().toISOString()
    });
});

app.get('/api/version', (req, res) => {
    res.json({
        version: packageInfo.version,
        environment: process.env.NODE_ENV || 'development',
        runtime: process.version
    });
});

app.get('/api/info', (req, res) => {
    res.json({
        project: 'Automated CI/CD Pipeline',
        technologies: [
            'Node.js',
            'Express',
            'Docker',
            'GitHub Actions',
            'GitHub Container Registry'
        ],
        developer: 'Kavin S'
    });
});
app.get('/api/status', (req, res) => {
    res.json({
        service: 'cicd-pipeline-api',
        status: 'operational',
        timestamp: new Date().toISOString()
    });
});
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: 'Route not found'
    });
});

module.exports = app;
