require('dotenv').config(); 

const express = require('express');
const app = express();
const  sequelize = require('./config/database');
const provinciasRoutes = require('./routes/provincias');

// Middleware para parsear JSON
app.use(express.json());

// Rutas
app.use('/provincias', provinciasRoutes);
const PORT = process.env.PORT || 3000;

app.get('/', (req, res) => {
    res.send('¡Hola, mundo!');
});

sequelize.sync()
    .then(() => {
        console.log('Base de datos sincronizada');
        app.listen(PORT, () => {
            console.log(`Servidor corriendo en http://localhost:${PORT}`);
        });
    })
    .catch((error) => {
        console.error('Error al sincronizar la base de datos:', error);
    });