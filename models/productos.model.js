const productos = [
    {id: 1, nombre: 'Laptop', precio: 3500},
    {id: 2, nombre: 'Teclado', precio: 250},
    {id: 3, nombre: 'Mouse', precio: 80},
    {id: 4, nombre: 'Monitor', precio: 1500},
    {id: 5, nombre: 'Celular', precio: 250},
];

function obtenerProductos() {
    return productos;
}

module.exports={
    obtenerProductos,
};