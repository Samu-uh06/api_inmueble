import mongoose from "mongoose";

const inmuebleSchema = new mongoose.Schema({
  tipo: { type: String, required: true },
  direccion: { type: String, required: true },
  ciudad: { type: String, required: true },
  valorArriendo: { type: Number, required: true }
}, { timestamps: true });

export default mongoose.model("Inmueble", inmuebleSchema);











/*import mongoose from "mongoose";

const inmuebleSchema = new mongoose.Schema({
  tipo: { type: String, required: true },
  direccion: { type: String, required: true },
  ciudad: { type: String, required: true },
  valorArriendo: { type: Number, required: true }
}, { timestamps: true });

export default mongoose.model("Inmueble", inmuebleSchema);*/