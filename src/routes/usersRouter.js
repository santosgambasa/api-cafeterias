import { Router } from "express"
import { registerUser, loginUser } from "../controllers/usersControllers.js"
import { authMiddleware } from "../middleware/authMiddleware.js"
import { successResponse } from "../utils/index.js"
const usersRouter = Router()

usersRouter.post("/register", registerUser)
usersRouter.post("/login", loginUser)

usersRouter.get("/me", authMiddleware, (req, res) => {
  res.json(successResponse(req.user, "Token válido"))
})
export { usersRouter }