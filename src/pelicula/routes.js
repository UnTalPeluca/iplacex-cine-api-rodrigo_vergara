import express from "express";
import cors from "cors";
import peliculaController from "./peliculaController.js";

const PeliculaRoutes = express.Router();

PeliculaRoutes.post("/pelicula", peliculaController.handleInsertPeliculaRequest);
PeliculaRoutes.get("/peliculas", peliculaController.handleGetPeliculasRequest);
PeliculaRoutes.get("/pelicula/:id", peliculaController.handleGetPeliculaByIdRequest);
PeliculaRoutes.put("/pelicula/:id", peliculaController.handleUpdatePeliculaByIdRequest);
PeliculaRoutes.delete("/pelicula/:id", peliculaController.handleDeletePeliculaByIdRequest);

export default PeliculaRoutes;
