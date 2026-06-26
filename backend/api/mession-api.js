import { getAllMessions, getMessionsById, createMessions, updateMessions, deleteMessions } from "../services/messionsservice.js";

export default function messionsAPI(app) {
    app.get("/messions", (req, res) => {
        try {
            const messions = getAllMessions();
            res.json(messions);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    });

    app.get("/messions/:id", (req, res) => {
        try {
            const messions = getMessionsById(req.params.id);
            if (messions) {
                res.json(messions);
            } else {
                res.status(404).json({ error: "Messions not found" });
            }
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    });

    app.post("/messions"), (req, res) => {
        try {
            const messions = createMessions(req.body);
            if (messions) {
                res.json(messions);
            } else {
                res.status(400).json({ error: "Failed to create messions" });
            }
        } catch (error) {
            res.status(500).json({ error: error.message });
        }

    app.put("/messions/:id", (req, res) => {
        try {
            const messions = updateMessions(req.params.id, req.body);
            if (messions) {
                res.json(messions);
            } else {
                res.status(400).json({ error: "Failed to update messions" });
            }
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    });

    app.delete("/messions/:id", (req, res) => {
        try {
            const messions = deleteMessions(req.params.id);
            if (messions) {
                res.json(messions);
            } else {
                res.status(400).json({ error: "Failed to delete messions" });
            }
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    });

   
    }
}
