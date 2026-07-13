const express = require('express');
const path = require('path');
const app = express();
const productosRouter = require('./routes/productos.routes');

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use('/', productosRouter);
app.listen(3000, ()=> {
    console.log('Servidor corriendo en el http://localhost:3000')}
);