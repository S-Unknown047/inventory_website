import {getProducts,getProductById,addProduct,updateProduct,deleteProduct} from '../Database/db.js';
async function fetchProducts(req, res) {
    try {
        const products = await getProducts();
        return products; // Return the products instead of sending a response
    } catch (err) {
        console.error("Error fetching products:", err.message);
        throw err; // Throw the error to handle it in the router
    }
}

async function fetchProductById(req, res) {
    const id = req.params.id; // UUID is a string
    try {
        const product = await getProductById(id); // Fetch product by ID
        if (!product) {
            return null; // Return null if no product is found
        }
        return product[0]; // Return the first product
    } catch (err) {
        throw err; // Throw error to be handled in the routerh
    }
}

async function createProduct(req,res){
    const {name,discription,price,avaliable,quantity} = req.body;
    try{
        const newProduct = await addProduct(name,discription,price,avaliable,quantity);
        return newProduct;
    }catch(err){
        res.status(500).json({error:err.message});
    }
}

async function modifyProduct(req,res){
    const id= req.params.id;
    const {price,discription,quantity,avaliable}=req.body;
    try{
        const updatedProduct = await updateProduct(id,price,discription,quantity,avaliable);
        return updatedProduct;
    }catch(err){
        throw err;
    }
}

async function removeProduct(req,res){
    const id = req.params.id;
    try{
        const deletedProduct = await deleteProduct(id);
        if(!deletedProduct){
            return null;
        }
        return deletedProduct;
    }catch(err){
        throw err;
    }
}
export {fetchProducts,fetchProductById,createProduct,modifyProduct,removeProduct};