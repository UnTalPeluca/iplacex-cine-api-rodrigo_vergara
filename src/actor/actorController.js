import Pelicula from "../pelicula/pelicula.js";
import Actor from "./actor.js";
import client from "../common/db.js";
import { ObjectId } from "mongodb";

const actorCollection = client.db("cine-db").collection("actores");
const peliculaCollection = client.db("cine-db").collection("peliculas");

const handleInsertActorRequest = async (req, res) => {
  let data = req.body;

  try {
    let peliculaOid = ObjectId.createFromHexString(data.idPelicula);

    await peliculaCollection
      .findOne({ _id: peliculaOid })
      .then(async (p) => {
        if (p === null)
          return res.status(404).send({ mensaje: "La película no existe" });

        let nuevoActor = Actor;
        nuevoActor.idPelicula = data.idPelicula;
        nuevoActor.nombre = data.nombre;
        nuevoActor.edad = data.edad;
        nuevoActor.estaRetirado = data.estaRetirado;
        nuevoActor.premios = data.premios;

        await actorCollection
          .insertOne(nuevoActor)
          .then((resultado) => {
            if (resultado === null) return res.status(400).send(resultado);
            return res.status(201).send(resultado);
          })
          .catch((e) => {
            console.log(e);
            return res.status(500).send({ code: e.message || e });
          });
      })
      .catch((e) => {
        return res.status(500).send({ code: e.message || e });
      });
  } catch (e) {
    return res.status(400).send("Id de película mal formado");
  }
};

const handleGetActoresRequest = async (req, res) => {
  await actorCollection
    .find({})
    .toArray()
    .then((data) => {
      return res.status(200).send(data);
    })
    .catch((e) => {
      return res.status(500).send({ code: e.code });
    });
};

const handleGetActorByIdRequest = async (req, res) => {
  let id = req.params.id;

  try {
    let oid = ObjectId.createFromHexString(id);

    await actorCollection.findOne({ _id: oid }).then((data) => {
      if (data === null) return res.status(404).send(data);
      return res.status(200).send(data);
    });
  } catch (e) {
    return res.status(400).send("Id mal formado");
  }
};

const handleGetActoresByPeliculaIdRequest = async (req, res) => {
  let id = req.params.pelicula;

  try {
    let oid = ObjectId.createFromHexString(id);

    await actorCollection
      .find({ idPelicula: id })
      .toArray()
      .then((data) => {
        if (data === null || data.length === 0)
          return res.status(404).send(data);
        return res.status(200).send(data);
      });
  } catch (e) {
    return res.status(400).send("Id mal formado");
  }
};

export default {
  handleInsertActorRequest,
  handleGetActoresRequest,
  handleGetActorByIdRequest,
  handleGetActoresByPeliculaIdRequest,
};
