import { data } from 'framer-motion/client'
import { prisma } from './db'


const email = process.argv[2];

// console.log("email= ", email)

async function readCand() {
    const candidates = await prisma.candidateForm.findMany({
        where: {
            email: email
        }
    })
    console.log(candidates)
}

readCand()
    .catch(console.error)
    .finally(() => prisma.$disconnect())