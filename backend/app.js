import express from 'express';
import user from './api/user-api.js';
import mession from "./api/mession-api.js";
import attandance from './attandance-api.js';


const app = express();

app.use(express.json());

user(app);
mession(app);
attandance(app);
export default app;

//farida