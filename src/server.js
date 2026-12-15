require('dotenv').config();

const app = require('./app');
const PORT = Number(process.env.PORT || 5000);

app.listen(PORT, '0.0.0.0', () => {
    console.log('================================');
    console.log('CI/CD Pipeline API is running');
    console.log(`Server: http://localhost:${PORT}`);
    console.log(`Health: http://localhost:${PORT}/health`);
    console.log('================================');
});
