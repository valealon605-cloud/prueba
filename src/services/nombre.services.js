// Servicio importa desde eñ factory el modelo correspondiente
import Factory from "../models/DAO/dao.factory.js"

const productsModel = await Factory("FS")


// PARA TENER DE EJEMPLO

/*const getProducts = async () => {
    const = await ()
    return products
}

const getProductsByType = async (type) => {
    const products = await productsModel.getProductsByType(type)
    return products
}

const postProducts = async (prod) => {
    const products = await productsModel.postProducts(prod)
    return products
}

const patchProducts = async (id, prod) => {
    const products = await productsModel.patchProducts(id, prod)
    return products
}

const deleteProducts = async (id) => {
    const products = await productsModel.deleteProducts(id)
    return products
}
*/

export default {
    getProducts,
    getProductsByType,
    postProducts,
    patchProducts,
    deleteProducts
}