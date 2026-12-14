import mongoose from "mongoose"

const cafeSchema = new mongoose.Schema({
  name: { type: String, required: true, unique: true },
  neighborhood: { type: String, required: true },
  address: { type: String, required: true },
  priceRange: { type: Number, required: true, min: 1, max: 3 },
  rating: { type: Number, default: 0, min: 0, max: 5 }
}, {
  versionKey: false
})

const Cafe = mongoose.model("Cafe", cafeSchema)

export { Cafe }