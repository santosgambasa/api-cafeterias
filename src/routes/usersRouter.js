import { Router } from "express"
import { registerUser, loginUser } from "../controllers/usersControllers.js"
const usersRouter = Router()

usersRouter.post("/register", registerUser)
usersRouter.post("/login", loginUser)
export { usersRouter }