const express = require('express');
const axios = require('axios');
const db = require('./database');
const { swaggerUi, specs } = require('./swagger');

const app = express();
app.use(express.json());
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(specs));

const PATIENT_SERVICE_URL = 'http://localhost:3001/patients';

/**
 * @openapi
 * /records:
 *   post:
 *     summary: Tambah rekam medis baru
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               patient_id:
 *                 type: integer
 *               diagnosa:
 *                 type: string
 *     responses:
 *       201:
 *         description: Berhasil simpan
 *       404:
 *         description: Pasien tidak valid
 *       503:
 *         description: Patient Service sedang mati
 */
app.post('/records', async (req, res) => {
  const { patient_id, diagnosa } = req.body;

  try {
    // Inter-service call: Validasi Pasien
    const response = await axios.get(`${PATIENT_SERVICE_URL}/${patient_id}`);
    
    if (response.status === 200) {
      const query = "INSERT INTO records (patient_id, diagnosa, tanggal) VALUES (?, ?, ?)";
      const params = [patient_id, diagnosa, new Date().toISOString()];
      
      db.run(query, params, function(err) {
        if (err) return res.status(500).json({ error: err.message });
        res.status(201).json({ id: this.lastID, message: "Rekam medis berhasil dibuat" });
      });
    }
  } catch (error) {
    if (error.response && error.response.status === 404) {
      return res.status(404).json({ error: "Gagal: Pasien tidak terdaftar di sistem" });
    }
    res.status(503).json({ error: "Layanan Patient Service tidak tersedia" });
  }
});

app.listen(3002, () => console.log('Medical Record Service running on port 3002'));