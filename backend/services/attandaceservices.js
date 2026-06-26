import { DatabaseSync } from 'node:sqlite';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const db = new DatabaseSync(path.join(__dirname, '..', 'database', 'database.db'));

export function getAllAttandace() {
    const attandace = db.prepare('SELECT * FROM attandace');
    return attandace.all();
}

export function getAttandaceById(id) {
    const attandace = db.prepare('SELECT * FROM attandace WHERE id = ?');
    return attandace.get(id);
}

export function createAttandace(attandace) {
    const query = db.prepare('INSERT INTO attandace (user_id, mession_id, check_in, check_out, date, status) VALUES (?, ?, ?, ?, ?, ?)');
    return query.run(attandace.user_id, attandace.mession_id, attandace.check_in, attandace.check_out, attandace.date, attandace.status);
}

export function updateAttandace(id, attandace) {
    const query = db.prepare('UPDATE attandace SET user_id = ?, mession_id = ?, check_in = ?, check_out = ?, date = ?, status = ? WHERE id = ?');
    return query.run(attandace.user_id, attandace.mession_id, attandace.check_in, attandace.check_out, attandace.date, attandace.status, id);
}

export function deleteAttandace(id) {
    const query = db.prepare('DELETE FROM attandace WHERE id = ?');
    return query.run(id);
}

export function deleteAttandaceById(id) {
    const query = db.prepare('DELETE FROM attandace WHERE id = ?');
    return query.run(id);
}