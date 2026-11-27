const express = require("express")
const fs = require(fs)
const pc = require(picocolors)

const port = 5082
const app = express()

const incidencias = require("./DATOS_API/incidencias.json")
const clientes = require("./DATOS_API/clientes.json")

app.use(express.json())

app.use((req, res, next ) => {
    res.on('finish', () =>{
        const status = res.statusCode()
        const statusColors = status < 400 ? pc.green(status) : pc.red(status);
        const metodo = pc.bold(pc.cyan(req.method));
        const url = pc.white(req.url)

        console.log(`[${metodo}] ${url} -> Estado : ${statusColors}`)

        next()
    });
});

app.get('/api/clientes', (req, res) =>{
    res.json(clientes)
})

app.get('/api/clientes/:id', (req, res) =>{
    const id = Number(req.params.id);
    const cliente = clientes.find(c => c.id === id)

    if(!cliente){
        res.status(404).json({error:"El cliente no existe"})
    };

    res.json(cliente)
})

app.post('/api/clientes', (req,res) =>{
    const nuevoCliente = {
        id: clientes.length +1,
        nombre: req.body.nombre,
        email: req.body.email,
        telefono: req.body.telefono
    }

    clientes.push(nuevoCliente);

    fs.writeFileSync("./DATOS_API/clientes.json"),JSON.stringify(clientes,null,2);

    res.status(201).json(nuevoCliente);
})

app.get('/api/incidencias', (req,res)=>{
    res.json(incidencias)
})

app.get('/api/incidencias/:id', (req,res)=>{
    const id = req.params.id;
    const incidencia = incidencias.find(c => c.id === id);
    if(!incidencia){
        res.status(404).json({error:"La incidencia no existe"})
    }

    res.json(incidencia)
})

app.post('/api/incidencias', (req,res)=>{
    const nuevaIncidencia = {
        codigo: 'H' + String(incidencias.length +1).padStart(3, '0'),
        titulo: req.body.titulo,
        prioridad:req.body.prioridad
    }
    
    incidencias.push(nuevaIncidencia);

    fs.writeFileSync("./DATOS_API/incidencias.json").JSON.stringify(incidencias, null, 2)

    res.status(201).json(nuevaIncidencia);

})

app.put('/api/clientes/:id', (req,res)=>{
    const id = Number(req.params.id);
    const index = clientes.findIndex(c => c.id === id);

    if(!index){
        res.status(404).json({error:"cliente no encontrado"})
    }

    clientes[index] = {
        id: id,
        nombre: req.body.nombre || clientes[index].nombre
    }

    fs.writeFileSync("./DATOS_API/clientes.json", JSON.stringify(clientes, null, 2))

    res.json(clientes[index])
})

app.delete('/api/clientes/:id', (req, res)=>{
    const id = Number(req.params.id);
    const index = clientes.findIndex(c => c.id === id);

    if(!index){
        res.status(404).json({error:"cliente no encontrado"})
    }
    clientes.splice(index, 1)

    fs.writeFileSync("./DATOS_API/clientes.json", JSON.stringify(clientes, null, 2))

    res.json({mensaje: "cliente eliminado"})

})

app.use((res) => {
    res.status(404).send("<h1> Error 404 </h1>")
})

app.listen(port, () =>{
    console.log(pc.green('Servidor listo escuchando en: ${port})'))
})