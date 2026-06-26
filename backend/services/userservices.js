import Database from "better-sqlite3";

const db = new Database("database.db");

export function getAllUsers() {
    const users = db.prepare("SELECT * FROM users");
    const result = users.all();
    return result;
}
    
export function getUserById(id) {
    const user = db.prepare("SELECT * FROM users WHERE id = ?");
    const result = user.get(id);
    return result;
}

export function createUser(user) {
    const query = db.prepare("INSERT INTO users (name,location,history,created_at,date) VALUES (?, ?, ?, ?, ?)");
    const result = db.run(query, user.name, user.location, user.history, user.created_at, user.date);
    return result;
}

export function updateUser(id, user) {
    const query = db.prepare("UPDATE users SET name = ?, location = ?, history = ?, created_at = ?, date = ? WHERE id = ?");
    const result = db.run(query, user.name, user.location, user.history, user.created_at, user.date, id);
    return result;
}

export function deleteUser(id) {
    const query = db.prepare("DELETE FROM users WHERE id = ?");
    const result = db.run(query, id);
    return result;
}

export function deleteUserById(id) {
    const query = db.prepare("DELETE FROM users WHERE id = ?");
    const result = db.run(query, id);
    return result;
}

export function login(credentials) {
    const user = db.prepare("SELECT * FROM users WHERE name = ? AND location = ?");
    const result = user.get(credentials.name, credentials.location);
    return result;
}