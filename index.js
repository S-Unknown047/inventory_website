import express from 'express';
import path from 'path';
import ejs from 'ejs';
import productRouter from './Backend/router/productRouter.js';
const app = express();

app.set('view engine', 'ejs');
app.set('views', path.resolve('./views'));
const asset_path = path.resolve('./public');
app.use(express.static(asset_path));
const PORT = process.env.PORT || 8000;
app.use('/', productRouter);
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});

