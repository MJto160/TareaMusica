const express = require('express');
const app = express();
const db = require ('./app/models/index.model');

app.use(express.json()); 


app.use('/api/canciones', require('./app/routes/cancion.routes')); 

db.sequelize.sync({ force: false })
  .then(() => {
    console.log(' Base de datos sincronizada');
  
    app.listen(8081, () => {
      console.log('Servidor corriendo en localhost:8081');
    });
  })
  .catch((err) => {
    console.error(' Error al sincronizar la base de datos:', err);
  });





