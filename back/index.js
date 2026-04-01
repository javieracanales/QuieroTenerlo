const dotenv = require('dotenv');
dotenv.config();

const express = require('express');
const cors = require('cors');
const userRoutes = require('./src/routes/userRoute');
const seguimientoRoute = require('./src/routes/seguimientoRoute');

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

app.use('/api/usuarios', userRoutes);
app.use('/api/seguimientos', seguimientoRoute);

app.get('/', (req, res) => {
  res.send('API de QuieroTenerlo funcionando');
});

app.listen(PORT, () => {
  console.log(`Servidor backend escuchando en http://localhost:${PORT}`);
});
