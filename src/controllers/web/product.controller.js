import { readJSON } from '../../services/json.service.js';

export async function renderProductDetail(req, res, next) {
    try {
        const { id } = req.params;
        const products = await readJSON('products.json');
        const product = products.find(p => p.id == id);

        if (!product) {
            return res.status(404).render('404', { title: 'Product Not Found' });
        }

        res.render('product-detail', { title: product.name, product });
    } catch (err) {
        next(err);
    }
}
