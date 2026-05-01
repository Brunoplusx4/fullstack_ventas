const express = require('express');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json());

// rutas
const distritoRoutes = require('./routes/distrito.routes');
const vendedorRoutes = require('./routes/vendedor.routes');

app.use('/api/distritos', distritoRoutes);
app.use('/api/vendedores', vendedorRoutes);

app.listen(3000, () => {
    console.log('Servidor corriendo en http://localhost:3000');
});