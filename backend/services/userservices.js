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
    const query = db.prepare('INSERT INTO users (name, location, history, created_at, date) VALUES (?, ?, ?, ?, ?)');
    return query.run(user.name, user.location, user.history, user.created_at, user.date);
}

export function updateUser(id, user) {
    const query = db.prepare('UPDATE users SET name = ?, location = ?, history = ?, created_at = ?, date = ? WHERE id = ?');
    return query.run(user.name, user.location, user.history, user.created_at, user.date, id);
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
    const user = db.prepare('SELECT * FROM users WHERE name = ? AND location = ?');
    return user.get(credentials.name, credentials.location);
}