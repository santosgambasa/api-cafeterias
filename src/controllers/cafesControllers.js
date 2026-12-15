import mongoose from "mongoose"
import { Cafe } from "../models/cafeModel.js"
import { HTTP_MESSAGES } from "../constants/index.js"
import { successResponse, errorResponse } from "../utils/index.js"
import { cafeSchema } from "../validators/cafeValidators.js"

const getCafes = async (req, res) => {
  try {
    const cafes = await Cafe.find()

    return res.json(
      successResponse(cafes, "Cafeterías recuperadas con éxito")
    )
  } catch (error) {
    console.log(error)

    return res.status(500).json(
      errorResponse(HTTP_MESSAGES.getErrorCafes, error.message)
    )
  }
}


const getCafeById = async (req, res) => {
  try {
    const { id } = req.params

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json(
        errorResponse("ID inválido, debería ser en formato ObjectId")
      )
    }

    const cafe = await Cafe.findById(id)

    if (!cafe) {
      return res.status(404).json(
        errorResponse("La cafetería no se encuentra en nuestra base de datos")
      )
    }

    return res.json(
      successResponse(cafe, "Cafetería recuperada con éxito")
    )
  } catch (error) {
    console.log(error)

    return res.status(500).json(
      errorResponse(HTTP_MESSAGES.getErrorCafes, error.message)
    )
  }
}


const postCafe = async (req, res) => {
  try {
    const validation = cafeSchema.safeParse(req.body)

    if (!validation.success) {
      const errors = validation.error.issues.map(e => ({
        origin: e.path[0],
        message: e.message
      }))

      return res.status(400).json(
        errorResponse("Error de validación", errors)
      )
    }

    const foundCafe = await Cafe.findOne({ name: validation.data.name })

    if (foundCafe) {
      return res.status(409).json(
        errorResponse("La cafetería ya existe en la base de datos")
      )
    }

    const newCafe = await Cafe.create(validation.data)

    return res.status(201).json(
      successResponse(newCafe, "Cafetería creada exitosamente")
    )
  } catch (error) {
    console.log(error)

    if (error.name === "ValidationError") {
      return res.status(400).json(
        errorResponse("Error de validación de Mongoose", error.message)
      )
    }

    if (error.code === 11000) {
      return res.status(409).json(
        errorResponse("La cafetería ya existe en la base de datos")
      )
    }

    return res.status(500).json(
      errorResponse(HTTP_MESSAGES.createErrorCafe, error.message)
    )
  }
}
const patchCafe = async (req, res) => {
  try {
    const { id } = req.params

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json(
        errorResponse("ID inválido, debería ser en formato ObjectId")
      )
    }

    const validation = cafeSchema.partial().safeParse(req.body)

    if (!validation.success) {
      const errors = validation.error.issues.map(e => ({
        origin: e.path[0],
        message: e.message
      }))

      return res.status(400).json(
        errorResponse("Error de validación", errors)
      )
    }

    if (Object.keys(validation.data).length === 0) {
      return res.status(400).json(
        errorResponse("Debes enviar al menos un campo para actualizar")
      )
    }

    if (validation.data.name) {
      const foundCafe = await Cafe.findOne({
        name: validation.data.name,
        _id: { $ne: id }
      })

      if (foundCafe) {
        return res.status(409).json(
          errorResponse("Ya existe otra cafetería con ese nombre")
        )
      }
    }

    const updatedCafe = await Cafe.findByIdAndUpdate(
      id,
      validation.data,
      { new: true, runValidators: true }
    )

    if (!updatedCafe) {
      return res.status(404).json(
        errorResponse("La cafetería no se encuentra en nuestra base de datos")
      )
    }

    return res.json(
      successResponse(updatedCafe, "Cafetería actualizada con éxito")
    )
  } catch (error) {
    console.log(error)

    if (error.name === "ValidationError") {
      return res.status(400).json(
        errorResponse("Error de validación de Mongoose", error.message)
      )
    }

    return res.status(500).json(
      errorResponse(HTTP_MESSAGES.patchErrorCafe, error.message)
    )
  }
}
const deleteCafe = async (req, res) => {
  try {
    const { id } = req.params

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json(
        errorResponse("ID inválido, debería ser en formato ObjectId")
      )
    }

    const deletedCafe = await Cafe.findByIdAndDelete(id)

    if (!deletedCafe) {
      return res.status(404).json(
        errorResponse("La cafetería no se encuentra en nuestra base de datos")
      )
    }

    return res.json(
      successResponse(deletedCafe, "Cafetería borrada con éxito")
    )
  } catch (error) {
    console.log(error)

    return res.status(500).json(
      errorResponse(HTTP_MESSAGES.deleteErrorCafe, error.message)
    )
  }
}
export { getCafes, getCafeById, postCafe, patchCafe, deleteCafe }