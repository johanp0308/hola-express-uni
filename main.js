const express = require('express')
const app = express()

const PORT = process.env.PORT || 4000;
const mensaje = process.env.MENSAJE || "HELLO WORLD."; 

require('dotenv').config();

app.get('/', (req, res) => {
  res.send(mensaje)
})

app.listen(PORT, () => {
  console.log(`Example app listening on port ${PORT}`)
})

