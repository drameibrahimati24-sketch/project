import { readJSON, writeJSON } from '../../services/json.service.js';

export async function getOrders(req, res, next) {
    try {
        const orders = await readJSON('orders.json');
        res.json(orders);
    } catch (err) {
        next(err);
    }
}

export async function getOrderById(req, res, next) {
    try {
        const orders = await readJSON('orders.json');
        const order = orders.find(o => o.id == req.params.id);
        if (!order) return res.status(404).json({ message: 'Order not found' });
        res.json(order);
    } catch (err) {
        next(err);
    }
}

export async function createOrder(req, res, next) {
    try {
        const orders = await readJSON('orders.json');
        const newOrder = { id: Date.now(), ...req.body };
        orders.push(newOrder);
        await writeJSON('orders.json', orders);
        res.status(201).json(newOrder);
    } catch (err) {
        next(err);
    }
}
