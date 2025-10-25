import pool from './pool.js';

async function getProducts(){
    console.log("fetching products from db is it working");
    const {rows} = await pool.query('SELECT * FROM product');
    console.log("fetched products from db");
    console.log("values of database = "+rows[0]);
    return rows;
}

async function getProductById(id) {
    const { rows } = await pool.query('SELECT * FROM product WHERE pid = $1', [id]); // Use UUID as a parameter
    return rows; // Return the rows from the query
}

async function addProduct(name,discription,price,avaliable,quantity){
    const {rows} = await pool.query('INSERT INTO product (productname,productdiscription,productprice,avaliability,quantity) VALUES ($1,$2,$3,$4,$5) RETURNING *',[name,discription,price,avaliable,quantity]);
    return rows[0];
}

async function updateProduct(id,price,discription,quantity,avaliable){
     const {rows} = await pool.query('UPDATE product SET productprice=$1,productdiscription=$2,quantity=$3,avaliability=$4 WHERE pid=$5 RETURNING *',[price,discription,quantity,avaliable,id]);
     return rows[0];
}

async function deleteProduct(id){
    const {rows} = await pool.query('DELETE FROM product WHERE pid=$1 RETURNING *',[id]);
    return rows[0];
}

export {getProducts,getProductById,addProduct,updateProduct,deleteProduct};
