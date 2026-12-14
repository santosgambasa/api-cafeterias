import { Router } from "express"
import { registerUser } from "../controllers/usersControllers.js"

const usersRouter = Router()

usersRouter.post("/register", registerUser)

export { usersRouter }