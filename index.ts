// require('dotenv').config();

import "dotenv/config";

import express from 'express'
import { prisma } from './src/db'
import { select } from "framer-motion/m";

const app = express();
const PORT = process.env.PORT || 8080;


// GET: Fetch all users Names 
app.get('/candidates-names', async (req, res) => {
    try {
        const candidates = await prisma.candidateForm.findMany({
            select: {
                firstName: true,
                lastName: true,
            }
        });
        res.json(candidates);
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch candidates' });
    }
});

// GET: Fetch all candidates data 
app.get('/all', async (req, res) => {
    try {
        const candidates = await prisma.candidateForm.findMany();
        res.json(candidates);
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch candidates' });
    }
});








// APIs:
// GET /candidates  -> Read
// POST /candidate -> Create
// PUT /candidate/:candidateId -> Update  
// DELETE /candidate/:candidateId -> Delete
// PATCH

app.listen(PORT, () => {
    console.log(`Listening to http://localhost:${PORT}`);
});



