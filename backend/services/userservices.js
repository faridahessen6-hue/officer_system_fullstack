import { DatabaseSync } from 'node:sqlite';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const db = new DatabaseSync(path.join(__dirname, '..', 'database', 'database.db'));

export function getAllUsers() {
    const users = db.prepare('SELECT * FROM users');
    return users.all();
}

export function getUserById(id) {
    const user = db.prepare('SELECT * FROM users WHERE id = ?');
    return user.get(id);
}

export function createUser(user) {
    const query = db.prepare('INSERT INTO users (name, email, password, location, history, created_at, date) VALUES (?, ?, ?, ?, ?, ?, ?)');
    const location = user.location || '';
    const history = user.history || '';
    const createdAt = user.created_at || new Date().toISOString();
    const dateStr = user.date || new Date().toISOString().split('T')[0];
    return query.run(user.name, user.email, user.password, location, history, createdAt, dateStr);
}

export function updateUser(id, user) {
    const query = db.prepare('UPDATE users SET name = ?, email = ?, password = ?, location = ?, history = ?, created_at = ?, date = ? WHERE id = ?');
    return query.run(user.name, user.email, user.password, user.location, user.history, user.created_at, user.date, id);
}

export function deleteUser(id) {
    const query = db.prepare('DELETE FROM users WHERE id = ?');
    return query.run(id);
}

export function deleteUserById(id) {
    const query = db.prepare('DELETE FROM users WHERE id = ?');
    return query.run(id);
}

export function login(credentials) {
    const query = db.prepare('SELECT * FROM users WHERE email = ? AND password = ?');
    return query.get(credentials.email, credentials.password);
}

