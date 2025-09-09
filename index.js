import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import Inmueble from "./models/Inmuebles.js";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("Conectado a MongoDB"))
  .catch(err => console.error("Error de conexión:", err));

// R.CRUD
app.get("/inmuebles", async (req, res) => {
  const inmuebles = await Inmueble.find();
  res.json(inmuebles);
});

app.post("/inmuebles", async (req, res) => {
  const nuevoInmueble = new Inmueble(req.body);
  await nuevoInmueble.save();
  res.json(nuevoInmueble);
});

app.put("/inmuebles/:id", async (req, res) => {
  const inmueble = await Inmueble.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(inmueble);
});

app.delete("/inmuebles/:id", async (req, res) => {
  await Inmueble.findByIdAndDelete(req.params.id);
  res.json({ mensaje: "Inmueble eliminado" });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(` Servidor corriendo en http://localhost:${PORT}`));