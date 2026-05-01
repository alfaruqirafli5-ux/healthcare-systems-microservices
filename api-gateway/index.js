const express = require('express');
const proxy = require('express-http-proxy');
const cors = require('cors');

const app = express();
app.use(cors());

// Konfigurasi Alamat Service
const PATIENT_SERVICE = 'http://localhost:3001';
const RECORD_SERVICE = 'http://localhost:3002';

/**
 * Routing Logic:
 * Semua request ke /patients akan diarahkan ke Patient Service
 * Semua request ke /records akan diarahkan ke Medical Record Service
 */

app.use('/patients', proxy(PATIENT_SERVICE, {
    proxyReqPathResolver: (req) => {
        // Meneruskan path lengkap (misal: /patients/1 -> http://localhost:3001/patients/1)
        return `/patients${req.url}`;
    }
}));

app.use('/records', proxy(RECORD_SERVICE, {
    proxyReqPathResolver: (req) => {
        return `/records${req.url}`;
    }
}));

// Health Check Gateway
app.get('/health', (req, res) => {
    res.json({ status: 'Gateway is running', timestamp: new Date() });
});

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`🚀 API Gateway acting as Single Entry Point on port ${PORT}`);
});