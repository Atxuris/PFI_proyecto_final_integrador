import express from "express";
import cors from "cors";
import bodyParser from "body-parser";
import dotenv from "dotenv";
import productsRoutes from "./routes/products.routes.js";
import authRoutes from "./routes/auth.routes.js";


dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware global
app.use(cors());
app.use(bodyParser.json());

app.use((req, res, next) => {
    console.log(`Datos recibidos: ${req.method} ${req.url}`);
    next();
})

// Aquí irán las rutas de la API
app.use("/api/products", productsRoutes);
app.use("/auth", authRoutes);

// Debe quedar después de las rutas para responder
// cuando ninguna coincida
app.use((req, res, next) => {
    res.status(404).json({
        error: "404 ruta no encontrada",
        message: `Ruta no encontrada: ${req.method} ${req.originalUrl}`
    });
});

app.use((err, req, res, next) => {
    console.error(err);

    if (res.headersSent) {
        return next(err);
    }

    const errorStatus = err.status ?? err.statusCode;
    const statusCode =
        Number.isInteger(errorStatus) && errorStatus >= 400 && errorStatus < 500
            ? errorStatus
            : 500;

    res.status(statusCode).json({
        error:
            statusCode === 500
                ? "Error interno del servidor"
                : "Solicitud inválida",
        message:
            statusCode === 400
                ? "El cuerpo de la solicitud debe ser JSON válido"
                : statusCode === 500
                    ? "No se pudo completar la solicitud"
                    : "No se pudo procesar la solicitud",
    });
});

app.listen(PORT, () => {
    console.log(`Servidor en http://localhost:${PORT}`);
});