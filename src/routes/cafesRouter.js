import { Router } from "express"
import { getCafes, getCafeById, postCafe } from "../controllers/cafesControllers.js"

const cafesRouter = Router()


cafesRouter.get("/", getCafes)
cafesRouter.get("/:id", getCafeById)
cafesRouter.post("/", postCafe)

export { cafesRouter }