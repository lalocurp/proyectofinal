const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());
// Servir los archivos HTML de forma local
app.use(express.static(__dirname));

// 🔌 CADENA DE CONEXIÓN A MONGO DB ATLAS (Coloca tu contraseña real aquí)
const mongoURI = 'mongodb+srv://lalocuro:Candia128proyecto@cluster0.f8zkznh.mongodb.net/veterinaria?appName=Cluster0';

mongoose.connect(mongoURI)
  .then(() => console.log('🚀 ¡Conectado exitosamente a MongoDB Atlas!'))
  .catch(err => console.error('❌ Error de conexión:', err));

// ==================== DEFINICIÓN DE MODELOS (SCHEMAS) ====================
const Cliente = mongoose.model('Cliente', new mongoose.Schema({
    nombre: String, dni: String, telefono: String, email: String
}), 'clientes');

const Paciente = mongoose.model('Paciente', new mongoose.Schema({
    nombre: String, especie: String, raza: String, dueno: String
}), 'pacientes');

const Historial = mongoose.model('Historial', new mongoose.Schema({
    mascota: String, fecha: String, motivo: String, diagnostico: String
}), 'historial');

const Vacunacion = mongoose.model('Vacunacion', new mongoose.Schema({
    paciente: String, producto: String, fecha: String
}), 'prevencion');

// ==================== RUTAS COMPLETA (API GET y POST) ====================

// --- CLIENTES ---
app.get('/api/clientes', async (req, res) => { res.json(await Cliente.find()); });
app.post('/api/clientes', async (req, res) => {
    const nuevo = new Cliente(req.body);
    await nuevo.save();
    res.json({ status: 'ok' });
});

// --- PACIENTES ---
app.get('/api/pacientes', async (req, res) => { res.json(await Paciente.find()); });
app.post('/api/pacientes', async (req, res) => {
    const nuevo = new Paciente(req.body);
    await nuevo.save();
    res.json({ status: 'ok' });
});

// --- HISTORIAL ---
app.get('/api/historial', async (req, res) => { res.json(await Historial.find()); });
app.post('/api/historial', async (req, res) => {
    const nuevo = new Historial(req.body);
    await nuevo.save();
    res.json({ status: 'ok' });
});

// --- VACUNACIÓN ---
app.get('/api/vacunacion', async (req, res) => { res.json(await Vacunacion.find()); });
app.post('/api/vacunacion', async (req, res) => {
    const nuevo = new Vacunacion(req.body);
    await nuevo.save();
    res.json({ status: 'ok' });
});

// Iniciar el Servidor en el puerto 3000
app.listen(3000, () => {
    console.log('🌍 Servidor funcionando en: http://localhost:3000');
});
