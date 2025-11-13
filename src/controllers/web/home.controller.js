import { readJSON } from '../../services/json.service.js';

export async function renderHome(req, res, next) {
    try {
        const products = await readJSON('products.json');
        res.render('home', { title: 'Welcome to Store', products });
    } catch (err) {
        next(err);
    }
}
