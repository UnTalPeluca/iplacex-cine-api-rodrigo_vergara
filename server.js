import express from "express";
import cors from "cors";
import ActorRoutes from "./src/actor/routes.js";
import PeliculaRoutes from "./src/pelicula/routes.js";
import client from "./src/common/db.js";

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());

app.get("/", (req, res) => res.send("Bienvenido al cine Iplacex"));

app.use("/api", ActorRoutes);
app.use("/api", PeliculaRoutes);

const PORT = 3000;

client.connect()
  .then(() => {
    console.log("Conexión exitosa a MongoDB Atlas");
    app.listen(PORT, () => {
      console.log("Servidor corriendo en: http://localhost:" + PORT);
    });
  })
  .catch((e) => {
    console.error("Error crítico: No se pudo conectar a Atlas. Servidor no iniciado.", e);
  });
