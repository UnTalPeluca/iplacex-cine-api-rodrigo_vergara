import express from "express";
import cors from "cors";
import actorController from "./actorController.js";

const ActorRoutes = express.Router();

ActorRoutes.post("/actor", actorController.handleInsertActorRequest);
ActorRoutes.get("/actores", actorController.handleGetActoresRequest);
ActorRoutes.get("/actor/:id", actorController.handleGetActorByIdRequest);

// El instructivo pide /actor/:pelicula, pero esto no funcionaria porque se confundiría con
// la ruta /actor/:id, no hay manera de diferenciar si el parámetro es un id de actor o un id
// de pelicula, por lo que cambié la ruta a /actores/:pelicula
ActorRoutes.get("/actores/:pelicula", actorController.handleGetActoresByPeliculaIdRequest);

export default ActorRoutes;
