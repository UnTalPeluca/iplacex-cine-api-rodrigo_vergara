import Pelicula from "./pelicula.js";
import client from "../common/db.js";
import { ObjectId } from "mongodb";

const peliculaCollection = client.db("cine-db").collection("peliculas");

const handleInsertPeliculaRequest = async (req, res) => {
  let data = req.body;
  let nuevaPelicula = Pelicula;
  nuevaPelicula.nombre = data.nombre;
  nuevaPelicula.generos = data.generos;
  nuevaPelicula.anioEstreno = data.anioEstreno;

  await peliculaCollection
    .insertOne(nuevaPelicula)
    .then((data) => {
      if (data === null) return res.status(400).send(data);

      return res.status(201).send(data);
    })
    .catch((e) => {
      console.log(e);
      return res.status(500).send({ code: e });
    });
};

const handleGetPeliculasRequest = async (req, res) => {
  await peliculaCollection
    .find({})
    .toArray()
    .then((data) => {
      return res.status(200).send(data);
    })
    .catch((e) => {
      return res.status(500).send({ code: e.code });
    });
};

const handleGetPeliculaByIdRequest = async (req, res) => {
  let id = req.params.id;

  try {
    let oid = ObjectId.createFromHexString(id);

    await peliculaCollection.findOne({ _id: oid }).then((data) => {
      if (data === null) return res.status(404).send(data);
      return res.status(200).send(data);
    });
  } catch (e) {
    return res.status(400).send("Id mal formado");
  }
};

const handleUpdatePeliculaByIdRequest = async (req, res) => {
  let id = req.params.id;

  try {
    let oid = ObjectId.createFromHexString(id);
    let data = req.body;

    let query = { $set: data };

    await peliculaCollection
      .updateOne({ _id: oid }, query)
      .then((p) => {
        if (p === null) return res.status(404).send(p);

        return res.status(200).send(p);
      })
      .catch((e) => {
        return res.status(500).send({ code: e.code });
      });
  } catch (e) {
    return res.status(400).send("Id mal formado");
  }
};

const handleDeletePeliculaByIdRequest = async (req, res) => {
  let id = req.params.id;

  try {
    let oid = ObjectId.createFromHexString(id);

    await peliculaCollection
      .deleteOne({ _id: oid })
      .then((p) => {
        if (p === null) return res.status(404).send(p);

        return res.status(200).send(p);
      })
      .catch((e) => {
        return res.status(500).send({ code: e.code });
      });
  } catch (e) {
    return res.status(400).send("Id mal formado");
  }
};

export default {
  handleInsertPeliculaRequest,
  handleGetPeliculasRequest,
  handleGetPeliculaByIdRequest,
  handleUpdatePeliculaByIdRequest,
  handleDeletePeliculaByIdRequest,
};
