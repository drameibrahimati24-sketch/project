import { readJSON } from '../../services/json.service.js';

export async function getProducts(req, res, next) {
    try {
        const products = await readJSON('products.json');
        res.json(products);
    } catch (err) {
        next(err);
    }
}

export async function getProductById(req, res, next) {
    try {
        const { id } = req.params;
        const products = await readJSON('products.json');
        const product = products.find(p => p.id == id);
        if (!product) return res.status(404).json({ message: 'Product not found' });
        res.json(product);
    } catch (err) {
        next(err);
    }
}
