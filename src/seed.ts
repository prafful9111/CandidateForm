import { data } from 'framer-motion/client'
import { prisma } from './db'

async function seed() {
    await prisma.candidateForm.create({
        data: {
            firstName: 'aditya',
            lastName: 'pateriya',
            email: 'adit@gmail.com',
            resumeUrl: 'https://example.com/resume.pdf',
            city: 'Mumbai',
            state: 'Maharashtra',
            address: '123 Main St',
            country: 'India',
            experience: '2 years',
            startDate: new Date('2022-01-01'),
            endDate: new Date('2024-01-01'),
            description: 'Software Engineer',

        }
    })

    console.log('✅ Database seeded')
}

seed()
    .catch(console.error)
    .finally(() => prisma.$disconnect())