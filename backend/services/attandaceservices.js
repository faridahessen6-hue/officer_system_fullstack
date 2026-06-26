import Database from "better-sqlite3";

const db = new Database("database.db");

export function getAllAttandace() {
    const attandace = db.prepare("SELECT * FROM attandace");
    const result = attandace.all();
    return result;
}
    
export function getAttandaceById(id) {
    const attandace = db.prepare("SELECT * FROM attandace WHERE id = ?");
    const result = attandace.get(id);
    return result;
}

export function createAttandace(attandace) {
    const query = db.prepare("INSERT INTO attandace (user_id,mession_id, check_in,check_out,date, status) VALUES (?, ?, ?, ?, ?, ?)");
    const result = db.run(query, attandace.user_id, attandace.mession_id, attandace.check_in, attandace.check_out, attandace.date, attandace.status);
    return result;
}

export function updateAttandace(id, attandace) {
    const query = db.prepare("UPDATE attandace SET user_id = ?, mession_id = ?, check_in = ?, check_out = ?, date = ?, status = ? WHERE id = ?");
    const result = db.run(query, attandace.user_id, attandace.mession_id, attandace.check_in, attandace.check_out, attandace.date, attandace.status, id);
    return result;
}

export function deleteAttandace(id) {
    const query = db.prepare("DELETE FROM attandace WHERE id = ?");
    const result = db.run(query, id);
    return result;
}

export function deleteAttandaceById(id) {
    const query = db.prepare("DELETE FROM attandace WHERE id = ?");
    const result = db.run(query, id);
    return result;
}