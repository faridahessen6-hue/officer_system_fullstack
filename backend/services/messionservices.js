import { DatabaseSync } from 'node:sqlite';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const db = new DatabaseSync(path.join(__dirname, '..', 'database', 'database.db'));

export function getAllMessions() {
    const mession = db.prepare('SELECT * FROM mession');
    return mession.all();
}

export function getMessionById(id) {
    const mession = db.prepare('SELECT * FROM mession WHERE id = ?');
    return mession.get(id);
}

export function createMession(mession) {
    const query = db.prepare('INSERT INTO mession (title, description, status, created_at, date) VALUES (?, ?, ?, ?, ?)');
    return query.run(mession.title, mession.description, mession.status, mession.created_at, mession.date);
}

export function updateMession(id, mession) {
    const query = db.prepare('UPDATE mession SET title = ?, description = ?, status = ?, date = ? WHERE id = ?');
    return query.run(mession.title, mession.description, mession.status, mession.date, id);
}

export function deleteMession(id) {
    const query = db.prepare('DELETE FROM mession WHERE id = ?');
    return query.run(id);
}

export function deleteMessionById(id) {
    const query = db.prepare('DELETE FROM mession WHERE id = ?');
    return query.run(id);
}