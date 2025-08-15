const express = require('express');
const app = express();
const port = 3000;

app.get('/', (req, res) => {
    res.send('Rodou!');
})

app.post('/', (req, res) => { 
    res.send('Ok!');
})

app.listen(port, () => console.log(`servidor inicializado: http://localhost:${port}`));