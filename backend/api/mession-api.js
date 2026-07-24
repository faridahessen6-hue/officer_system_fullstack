import { getAllMessions, getMessionById, createMession, updateMession, deleteMession } from '../services/messionservices.js';

export default function messionsAPI(app) {
    app.get('/messions', (req, res) => {
        try {
            const messions = getAllMessions(req.query.officerName);
            res.json(messions);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    });

    app.get('/messions/:id', (req, res) => {
        try {
            const mession = getMessionById(req.params.id);
            if (mession) {
                res.json(mession);
            } else {
                res.status(404).json({ error: 'Mession not found' });
            }
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    });

    app.post('/messions', (req, res) => {
        try {
            const mession = createMession(req.body);
            if (mession) {
                res.json(mession);
            } else {
                res.status(400).json({ error: 'Failed to create mession' });
            }
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    });

    app.put('/messions/:id', (req, res) => {
        try {
            const mession = updateMession(req.params.id, req.body);
            if (mession) {
                res.json(mession);
            } else {
                res.status(400).json({ error: 'Failed to update mession' });
            }
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    });

    app.delete('/messions/:id', (req, res) => {
        try {
            const mession = deleteMession(req.params.id);
            if (mession) {
                res.json(mession);
            } else {
                res.status(400).json({ error: 'Failed to delete mession' });
            }
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    });
}
