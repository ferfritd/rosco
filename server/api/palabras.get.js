import Palabra from "../models/Palabra"

export default defineEventHandler(async (event) => {
  try {
    const query = getQuery(event)
    const skip = Number(query.skip) || 0
    const limit = Number(query.limit) || 20

    // Orden aleatorio una vez y enviar "ventana" de resultados
    const docs = await Palabra.aggregate([
      { $addFields: { random: { $rand: {} } } }, // valor random fijo en esta query
      { $sort: { random: 1 } },
      { $skip: skip },
      { $limit: limit }
    ])

    return docs
  } catch (err) {
    console.error("❌ Error en /api/palabras:", err.message)
    return []
  }
})
