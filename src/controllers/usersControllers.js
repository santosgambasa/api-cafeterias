import bcrypt from "bcryptjs"
import { User } from "../models/userModel.js"
import { registerSchema } from "../validators/userValidators.js"
import { successResponse, errorResponse } from "../utils/index.js"

const registerUser = async (req, res, next) => {
  try {
    const result = registerSchema.safeParse(req.body)

    if (!result.success) {
      const errors = result.error.issues.map((issue) => issue.message)
      return res.status(400).json(errorResponse("Datos inválidos", errors))
    }

    const { name, email, password } = result.data

    const existingUser = await User.findOne({ email })
    if (existingUser) {
      return res.status(409).json(errorResponse("El correo ya está registrado"))
    }

    const hashedPassword = await bcrypt.hash(password, 10)

    const newUser = await User.create({ name, email, password: hashedPassword })

    res.status(201).json(
      successResponse(
        { id: newUser._id, name: newUser.name, email: newUser.email },
        "Usuario registrado correctamente"
      )
    )
  } catch (error) {
    next(error)
  }
}

export { registerUser }