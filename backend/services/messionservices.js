import Database from "better-sqlite3";

const db = new Database("database/database.db");

export function getAllMessions() {
    const mession = db.prepare("SELECT * FROM mession");
    const result = mession.all();
    return result;
}
    
export function getMessionById(id) {
    const mession = db.prepare("SELECT * FROM mession WHERE id = ?");
    const result = mession.get(id);
    return result;
}

export function createMession(mession) {
    const query = db.prepare("INSERT INTO mession (title, description, status,created_at , date) VALUES (?, ?, ?, ?, ?)");
    const result = db.run(query, mession.title, mession.description, mession.status, mession.created_at, mession.date);
    return result;
}

export function updateMession(id, mession) {
    const query = db.prepare("UPDATE mession SET title = ?, description = ?, status = ?, date = ? WHERE id = ?");
    const result = db.run(query, mession.title, mession.description, mession.status, mession.date, id);
    return result;
}

export function deleteMession(id) {
    const query = db.prepare("DELETE FROM mession WHERE id = ?");
    const result = db.run(query, id);
    return result;
}

export function deleteMessionById(id) {
    const query = db.prepare("DELETE FROM mession WHERE id = ?");
    const result = db.run(query, id);
    return result;
}