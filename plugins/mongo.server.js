// plugins/mongo.js
import mongoose from "mongoose";

export default defineNuxtPlugin(async () => {
  const config = useRuntimeConfig();

  if (!mongoose.connection.readyState) {
    await mongoose.connect(config.mongoUri);
    console.log("✅ Conectado a MongoDB Atlas");
  }

  return {
    provide: {
      mongoose
    }
  };
});
