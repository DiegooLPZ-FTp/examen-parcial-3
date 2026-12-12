import { Router } from "express"
import { BrandController } from "../controllers/brands.controller.ts"
import { generateSixDigitCode } from "../utils/generateCode.util.ts"
import { paginationValidator } from "../validators/pagination.ts"
import { brandIdValidator, createBrandValidator } from "../validators/brand.ts"
import { validate } from "../middlewares/validateData.ts"
import { isAuthMiddleware } from "../middlewares/auth.ts"
import { isAdmin } from "../middlewares/isAdmin.ts"

export class BrandRoutes {
    static get router(): Router {
        const router = Router()
        const brandController = new BrandController(generateSixDigitCode)

        router.get("/", paginationValidator, validate, brandController.getBrands)
        router.post("/", createBrandValidator, validate, brandController.createBrand)

        router.delete("/:id", isAuthMiddleware, isAdmin, brandIdValidator, validate, brandController.deleteBrand)

        return router
    }
}
