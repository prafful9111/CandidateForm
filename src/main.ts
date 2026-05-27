import { prisma } from './db'

async function main() {
    // CREATE
    const newUser = await prisma.candidateForm.create({
        data: {
            firstName: 'Alice',
            lastName: 'Smith',
            email: `alice-${Date.now()}@example.com`,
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
    console.log('Created user:', newUser)

    // READ
    const foundUser = await prisma.candidateForm.findUnique({ where: { id: newUser.id } })
    console.log('Found user:', foundUser)

    // UPDATE
    const updatedUser = await prisma.candidateForm.update({
        where: { id: newUser.id },
        data: { firstName: 'Alice Smith' },
    })
    console.log('Updated user:', updatedUser)

    // DELETE
    await prisma.candidateForm.delete({ where: { id: newUser.id } })
    console.log('Deleted user.')
}

main()
    .catch((error) => {
        console.error(error)
        process.exit(1)
    })
    .finally(async () => {
        await prisma.$disconnect()
    })