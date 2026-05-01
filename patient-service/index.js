const express = require('express');
const db = require('./database');
const { swaggerUi, specs } = require('./swagger');

const app = express();
app.use(express.json());
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(specs));

/**
 * @openapi
 * /patients/{id}:
 *   get:
 *     summary: Ambil data pasien berdasarkan ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Data ditemukan
 *       404:
 *         description: Pasien tidak ditemukan
 */
app.get('/patients/:id', (req, res) => {
  db.get("SELECT * FROM patients WHERE id = ?", [req.params.id], (err, row) => {
    if (err) return res.status(500).json({ error: err.message });
    if (!row) return res.status(404).json({ message: "Pasien tidak ditemukan" });
    res.json(row);
  });
});

app.listen(3001, () => console.log('Patient Service running on port 3001'));