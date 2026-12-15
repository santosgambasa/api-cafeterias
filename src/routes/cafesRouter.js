import { Router } from "express"
import { filterCafes, getCafes, getCafeById, postCafe, patchCafe, deleteCafe} from "../controllers/cafesControllers.js"

const cafesRouter = Router()

cafesRouter.get("/search", filterCafes)
cafesRouter.get("/", getCafes)
cafesRouter.get("/:id", getCafeById)
cafesRouter.post("/", postCafe)
cafesRouter.patch("/:id", patchCafe)
cafesRouter.delete("/:id", deleteCafe)
export { cafesRouter }