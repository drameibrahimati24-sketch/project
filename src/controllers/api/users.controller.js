// Users API controller 
import { readJSON, writeJSON } from '../../services/json.service.js';

export async function getUsers(req, res, next) {
    try {
        const users = await readJSON('users.json');
        res.json(users);
    } catch (err) {
        next(err);
    }
}

export async function getUserById(req, res, next) {
    try {
        const users = await readJSON('users.json');
        const user = users.find(u => u.id == req.params.id);
        if (!user) return res.status(404).json({ message: 'User not found' });
        res.json(user);
    } catch (err) {
        next(err);
    }
}

export async function createUser(req, res, next) {
    try {
        const users = await readJSON('users.json');
        const newUser = { id: Date.now(), ...req.body };
        users.push(newUser);
        await writeJSON('users.json', users);
        res.status(201).json(newUser);
    } catch (err) {
        next(err);
    }
}
