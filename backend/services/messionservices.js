import { DatabaseSync } from 'node:sqlite';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const db = new DatabaseSync(path.join(__dirname, '..', 'database', 'database.db'));

export function getAllMessions(officerName) {
    if (officerName) {
        const query = db.prepare('SELECT * FROM missions WHERE officerName LIKE ?');
        return query.all(`%${officerName}%`);
    } else {
        const query = db.prepare('SELECT * FROM missions');
        return query.all();
    }
}

export function getMessionById(id) {
    const query = db.prepare('SELECT * FROM missions WHERE id = ?');
    return query.get(id);
}

export function createMession(mession) {
    const query = db.prepare('INSERT INTO missions (title, description, status, officerName, missionLocation, missionDate, missionTime) VALUES (?, ?, ?, ?, ?, ?, ?)');
    return query.run(mession.title, mession.description, mession.status, mession.officerName, mession.missionLocation, mession.missionDate, mession.missionTime);
}

export function updateMession(id, mession) {
    const query = db.prepare('UPDATE missions SET title = ?, description = ?, status = ?, officerName = ?, missionLocation = ?, missionDate = ?, missionTime = ? WHERE id = ?');
    return query.run(mession.title, mession.description, mession.status, mession.officerName, mession.missionLocation, mession.missionDate, mession.missionTime, id);
}

export function deleteMession(id) {
    const query = db.prepare('DELETE FROM missions WHERE id = ?');
    return query.run(id);
}

export function deleteMessionById(id) {
    const query = db.prepare('DELETE FROM missions WHERE id = ?');
    return query.run(id);
}