const express = require('express');
const app = express();
app.use(express.json());
app.use('/users', require('./routes/users'));
if (require.main === module) {
  app.listen(3001, () => {
    console.log('Servidor corriendo en el puerto 3000');
  });
}

module.exports = app;

