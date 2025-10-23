

const products = [

    {id: 1, name: 'Producto 1', color:"negro"},
    {id: 2, name: 'Producto 2', color:"violeta"},
    {id: 3, name: 'Producto 3', color:"gris"},
    {id: 4, name: 'Producto 4', color:"verde"},
]

/*/ Logica de negocio y acceso a datos

const getProducts = async() => {
    // en la capa de modelo se utiliza Return para devolver datos
    return await products
} 

const postProducts = async(prod) => {
    products.push(prod)
    return await prod
} 

const putProducts = async (id, prod) => {
    const index = products.findIndex((e) => e.id == id)
    if(index == -1){
        return "Error. No se encontró el id."
    } else {
        prod.id = Number(id)
        products.splice(index, 1, prod)
        return prod
    }
}

const patchProducts = async (id, prod) => {
    const index = products.findIndex((e) => e.id == id)
    if(index == -1){
        return "Error. No se encontró el id."
    } else {
        const newProd = {...products[index], ...prod}
        products.splice(index, 1, newProd)
        return newProd
    }
}
const deleteProducts = async (id) => {
    const index = products.findIndex((e) => e.id == id)
    if (index != -1) {
        products.splice(index, 1)
        return "El elemento fue eliminado correctamente."
    }
    return "El índice no existe."
}
*/
export default {
    getProducts,
    postProducts,
    putProducts,
    patchProducts,
    deleteProducts    
}
