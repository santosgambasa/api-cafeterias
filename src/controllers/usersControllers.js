import bcrypt from "bcryptjs"
import { User } from "../models/userModel.js"
import { successResponse, errorResponse } from "../utils/index.js"
import jwt from "jsonwebtoken"
import { registerSchema, loginSchema } from "../validators/userValidators.js"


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
const loginUser = async (req, res, next) => {
  try {
    const result = loginSchema.safeParse(req.body)

    if (!result.success) {
      const errors = result.error.issues.map((issue) => issue.message)
      return res.status(400).json(errorResponse("Datos inválidos", errors))
    }

    const { email, password } = result.data

    const user = await User.findOne({ email })
    if (!user) {
      return res.status(401).json(errorResponse("Credenciales incorrectas"))
    }

    const passwordMatches = await bcrypt.compare(password, user.password)
    if (!passwordMatches) {
      return res.status(401).json(errorResponse("Credenciales incorrectas"))
    }

    const token = jwt.sign(
      { id: user._id, email: user.email },
      process.env.JWT_SECRET,
      { expiresIn: "1h" }
    )

    res.json(successResponse({ token }, "Inicio de sesión exitoso"))
  } catch (error) {
    next(error)
  }
}
export { registerUser, loginUser }