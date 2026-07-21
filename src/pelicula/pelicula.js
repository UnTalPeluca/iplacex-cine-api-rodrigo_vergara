import { ObjectId, BSONType } from "mongodb";

const Pelicula = {
  _id: ObjectId,
  nombre: BSONType.string,
  generos: BSONType.array,
  anioEstreno: BSONType.int,
};

export default Pelicula;
