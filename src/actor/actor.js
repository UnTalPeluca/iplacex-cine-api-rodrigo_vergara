import { ObjectId, BSONType } from "mongodb";

const Actor = {
  _id: ObjectId,
  idPelicula: BSONType.string,
  nombre: BSONType.string,
  edad: BSONType.int,
  estaRetirado: BSONType.bool,
  premios: BSONType.array,
};

export default Actor;
