import z from "zod"
import { BARRIOS_CABA, PARTIDOS_GBA } from "../constants/index.js"

const cafeSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "El nombre no puede estar vacío")
    .max(100, "El nombre no puede superar los 100 caracteres"),

   neighborhood: z.enum(
    [...BARRIOS_CABA, ...PARTIDOS_GBA],
    "El barrio o partido debe estar dentro de las posibilidades"
  ),

  address: z
    .string()
    .trim()
    .min(5, "La dirección debe tener al menos 5 caracteres")
    .max(150, "La dirección no puede superar los 150 caracteres"),

  priceRange: z
    .coerce
    .number()
    .int("El rango de precio debe ser un número entero")
    .min(1, "El rango de precio mínimo es 1")
    .max(3, "El rango de precio máximo es 3"),

  rating: z
    .coerce
    .number()
    .min(0, "El puntaje mínimo es 0")
    .max(5, "El puntaje máximo es 5")
    .optional()
})

export { cafeSchema }