import { getAllAttandace, getAttandaceById, createAttandace, updateAttandace, deleteAttandace } from "../services/attandaceservice.js";

export default function attandaceAPI(app) {
    app.get("/attandace", (req, res) => {
        try {
            const attandace = getAllAttandace();
            res.json(attandace);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    });

    app.get("/attandace/:id", (req, res) => {
        try {
            const attandace = getAttandaceById(req.params.id);
            if (attandace) {
                res.json(attandace);
            } else {
                res.status(404).json({ error: "Attandace not found" });
            }
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    });

    app.post("/attandace"), (req, res) => {
        try {
            const attandace = createAttandace(req.body);
            if (attandace) {
                res.json(attandace);
            } else {
                res.status(400).json({ error: "Failed to create attandace" });
            }
        } catch (error) {
            res.status(500).json({ error: error.message });
        }

    app.put("/attandace/:id", (req, res) => {
        try {
            const attandace = updateAttandace(req.params.id, req.body);
            if (attandace) {
                res.json(attandace);
            } else {
                res.status(400).json({ error: "Failed to update attandace" });
            }
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    });

    app.delete("/attandace/:id", (req, res) => {
        try {
            const attandace = deleteAttandace(req.params.id);
            if (attandace) {
                res.json(attandace);
            } else {
                res.status(400).json({ error: "Failed to delete attandace" });
            }
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    });

   
    }
}
