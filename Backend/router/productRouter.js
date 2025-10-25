import { Router, urlencoded } from "express";
import {fetchProducts,fetchProductById,createProduct,modifyProduct,removeProduct} from "../Controller/productController.js";
const productRouter = Router();
productRouter.use(urlencoded({ extended: true }));

productRouter.get('/products', async (req, res) => {
    try {
        const products = await fetchProducts(req, res); 
        console.log("rendering products page");
        res.render('Product', { products }); 
        
    } catch (err) {
        console.error("Error rendering products page:", err.message);
        res.render('error', { message: err.message });
    }
});

productRouter.post('/products', async (req, res) => {
    try {
        const product = await createProduct(req, res);
        if (!product) {
            return res.render('error', { message: 'Failed to create product' });
        }
        console.log("Product created successfully:", product);
        const products = await fetchProducts(req, res);
        res.render('Product', { products });
    } catch (err) {  
        console.error("Error creating product:", err.message);
        res.render('error', { message: err.message });
    }
});

productRouter.get("/Delete/:id",async(req,res)=>{
    try {
        const deletedProduct = await removeProduct(req,res);
        if (deletedProduct) {
            res.redirect('/products');
        } else {
            res.status(404).redirect('/error?message=Product not found');
        }
    } catch(err) {
        console.error("Error deleting product:", err.message);
        res.status(500).redirect('/error?message=' + encodeURIComponent(err.message));
    }
})
productRouter.get('/error', async (req, res) => {
    const message = req.query.message || 'An error occurred';
    res.render('error', { message });   
});

productRouter.get('/products/:id', async (req, res) => {
    try {
        const product = await fetchProductById(req, res);
        if (!product) {
            return res.status(404).render('error', { message: 'Product not found' });
        }
        res.render('productById', { product }); // Render the productById view
    } catch (err) {
        res.status(500).render('error', { message: err.message });
    }
});
productRouter.post('/products/:id', async (req, res) => {
    const id = req.params.id;
    try{
        const product = await modifyProduct(req,res);
        if(!product){
            return res.status(404).render('error', { message: 'Product not found' });
        }
        res.render('productById', { product }); // Render the  view
    }catch(err){
        res.status(500).render('error', { message: err.message });
    }
});

productRouter.post('/product/new',async (req,res)=>{
    const val=createProduct(req,res);
    if(val.statusCode===201){
        res.redirect('/products');
    }
    else{
        res.redirect('/error',{message:val.message});
    }
});



export default productRouter;