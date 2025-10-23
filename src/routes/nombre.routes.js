import express from "express"
//import productsController from "../controller/products.controller.js"
import validationMiddleware from "../middleware/validation.middleware.js"

const router = express.Router()

//Declaro los endpoints
//El middleware siempre está situado antes del controlador!!!
/*router.get("/", productsController.getProducts)
router.get("//:type", productsController.getProductsByType)
router.post("/", validationMiddleware.validateProduct, productsController.postProducts)
router.patch("//:id", productsController.patchProducts)
router.delete("//delete/:id", productsController.deleteProducts)*/

export default router