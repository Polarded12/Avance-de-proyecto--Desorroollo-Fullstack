const express = require ('express');
const {error} = require('node:console');

const app = express();
const PORT  = 3000;

app.use(express.json());

let productos = [
    {
        "nombre":"",
        "precio":"",
        "stock":"",
    }
];

app.get('/productos',(req,res)=> {
    res.json(productos)
})

app.post('/productos',(req,res)=>{
    const producto = req.body
    productos.push(producto);
    res.status(201).json(producto)
})

app.put('/productos/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const nuevoDato = req.body;

    if (!productos[id]) {
        return res.status(404).json({Error:"404, No existe ese ID"});
    }

    
    if (Object.keys(req.body).length === 0) {
        return res.status(400).json({ Error: "Debes enviar datos para actualizar" });
    }

    productos[id] = nuevoDato;
    
    res.status(200).json({
        status: "200, todo chidote"
    });
});

app.delete('/productos/:id', (req, res) => {
    const id = parseInt(req.params.id);
    if (!productos[id]) {
        return res.status(404).json({Error:"404, No existe ese ID"});
    }

    productos.splice(id, 1);
    res.status(204).json({
        status: "TODO BIEN APA, ELIMINADO MI PATRON"
    });
});

app.listen (PORT, () => {
    console.log(`Servidor activo en http://localhost:${PORT}`)
})