import jwt from "jsonwebtoken"
import { errorResponse } from "../utils/index.js"

const authMiddleware = (req, res, next) => {
  const authHeader = req.headers.authorization

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json(errorResponse("Token no proporcionado"))
  }

  const token = authHeader.split(" ")[1]

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET)
    req.user = decoded
    next()
  } catch (error) {
    return res.status(401).json(errorResponse("Token inválido o expirado"))
  }
}

export { authMiddleware }