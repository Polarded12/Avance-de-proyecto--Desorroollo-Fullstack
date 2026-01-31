const express = require ('express');
const {error} = require('node:console');

const app = express();
const PORT  = 3000;

app.use(express.json());

let productos = [
    {
        "nombre":"",
        "Marca":"",
        "precio":"",
        "stock":""
    }
];

app.get('/productos',(req,res)=> {
    res.json(productos)
})

app.post('/productos',(req,res)=>{
    const producto = req.body

    if (!producto || Object.keys(producto).length === 0) {
        return res.status(400).json({ Error: "400, Debes enviar datos para crear el producto" });
    }
    if (producto.nombre === undefined || producto.Marca === undefined || producto.precio === undefined || producto.stock === undefined) {
        return res.status(400).json({ Error: "400, Faltan campos obligatorios: nombre, marca, precio, stock" });
    }
    if (producto.Marca.length === 0 ) {
        return res.status(400).json({ Error: "400, La marca no puede estar vacía" });
    }

    if (producto.nombre.length === 0 ) {
        return res.status(400).json({ Error: "400, El nombre no puede estar vacío" });
    }
    if (producto.precio === undefined || producto.precio <= 0) {
        return res.status(400).json({ Error: "400, precio debe ser mayor que 0" });
    }
    if (producto.stock === undefined || producto.stock <= 0) {
        return res.status(400).json({ Error: "400, stock no puede ser menor que 0" });
    }

    productos.push(producto);
    res.status(201).json({
        status: "201, producto creado exitosamente"
    });
    

})

app.put('/productos/:id', (req, res) => {
    const id = parseInt(req.params.id);
    productos[id];
    const nuevoDato = req.body;

    if (!productos[id]) {
        return res.status(404).json({Error:"404, No existe ese ID"});
    }

    if (nuevoDato.nombre === undefined || nuevoDato.Marca === undefined || nuevoDato.precio === undefined || nuevoDato.stock === undefined) {
        return res.status(400).json({ Error: "400, Faltan campos obligatorios: nombre, marca, precio, stock" });
    }

    if (nuevoDato.nombre.length === 0 ) {
        return res.status(400).json({ Error: "400, El nombre no puede estar vacío" });
    }

    if (nuevoDato.Marca.length === 0 ) {
        return res.status(400).json({ Error: "400, La marca no puede estar vacía" });
    }
    
    if (nuevoDato.precio === undefined || nuevoDato.precio <= 0) {
        return res.status(400).json({ Error: "400, precio debe ser mayor que 0" });
    }

    if (nuevoDato.stock === undefined || nuevoDato.stock < 0) {
        return res.status(400).json({ Error: "400, stock no puede ser menor que 0" });
    }

    if (Object.keys(req.body).length === 0) {
        return res.status(400).json({ Error: "400, Debes enviar datos para actualizar" });
    }

        
    productos[id] = nuevoDato;
    res.status(200).json({
        status: "200, producto actualizado exitosamente"
    });
});

app.delete('/productos/:id', (req, res) => {
    const id = parseInt(req.params.id);
    if (!productos[id]) {
        return res.status(404).json({Error:"404, No existe ese ID"});
    }

    productos.splice(id, 1);
    res.status(204).send();
});

app.listen (PORT, () => {
    console.log(`Servidor activo en http://localhost:${PORT}`)
})