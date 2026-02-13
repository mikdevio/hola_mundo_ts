import express from "express";
import userRoute from "./user/index.ts"

console.log("0601 Typescript integration with NodeJS.");



// Creando una aplicación
const app = express();

// Middleware para comprender el cuerpo de un request
app.use(express.json());

// Cargando rutas de la app
app.use('/', userRoute);

// Inicializando app en puerto 3000
app.listen(3000, () => {
    console.log("Listening on port: 3000");
});