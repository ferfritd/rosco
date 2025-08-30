import mongoose from "mongoose";

const palabraSchema = new mongoose.Schema({
  palabra: String,
  letra: String,
  posicion: String,
  definiciones: [String],
  fechaRegistro: { type: Date, default: Date.now }
});

export default mongoose.models.Palabra || mongoose.model("Palabra", palabraSchema, "palabras");
