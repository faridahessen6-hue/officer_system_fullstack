import { getAllUsers, getUserById, createUser, updateUser, deleteUser, login } from '../services/userservices.js';

export default function userAPI(app) {
    app.get('/users', (req, res) => {
        try {
            const users = getAllUsers();
            res.json(users);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    });

    app.get('/users/:id', (req, res) => {
        try {
            const user = getUserById(req.params.id);
            res.json(user);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    });

    app.post('/users', (req, res) => {
        try {
            const user = createUser(req.body);
            res.json(user);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    });

    app.put('/users/:id', (req, res) => {
        try {
            const user = updateUser(req.params.id, req.body);
            res.json(user);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    });

    app.delete('/users/:id', (req, res) => {
        try {
            const user = deleteUser(req.params.id);
            res.json(user);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    });

    app.post('/login', (req, res) => {
        try {
            const user = login(req.body);
            if (user) {
                res.json(user);
            } else {
                res.status(401).json({ error: 'Invalid email or password' });
            }
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    });
}

