import express from 'express';
import cors from 'cors';
import user from './api/user-api.js';
import mession from './api/mession-api.js';
import attandance from './api/attandance-api.js';

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

user(app);
mession(app);
attandance(app);

app.get('/', (req, res) => {
  res.json({ message: 'Officer system backend is running' });
});

app.listen(PORT, () => {
  console.log(`Backend running on http://localhost:${PORT}`);
});

export default app;