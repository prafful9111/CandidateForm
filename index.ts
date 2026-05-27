// require('dotenv').config();

import "dotenv/config";

import express from 'express'
// const postgres = require('postgres');

const app = express();
const PORT = process.env.PORT || 8080;

// const sql = postgres(process.env.DATABASE_URL);

// app.get('/', async (req, res) => {
//     try {
//         const [result] 
// = await sql`SELECT version()`;
//         const version = result?.version || 'No version found';
//         res.json({ version });
//     } catch (error) {
//         console.error('Database query failed:', error);
//         res.status(500).json({ error: 'Failed to connect to the database.' });
//     }
// });


app.get("/", (req, res) => {
    res.send("Hello world!")
})

// APIs:
// GET /candidates  -> Read
// POST /candidate -> Create
// PUT /candidate/:candidateId -> Update  
// DELETE /candidate/:candidateId -> Delete
// PATCH

app.listen(PORT, () => {
    console.log(`Listening to http://localhost:${PORT}`);
});



