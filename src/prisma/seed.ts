import { PrismaMariaDb } from '@prisma/adapter-mariadb';
import 'dotenv/config'
import { Prisma, PrismaClient } from '../generated/prisma/client.js';
import { faker } from '@faker-js/faker';


const adapter = new PrismaMariaDb({
    host: process.env.DATABASE_HOST,
    user: process.env.DATABASE_USER,
    password: process.env.DATABASE_PASSWORD,
    port: Number(process.env.DATABASE_PORT),
    database: process.env.DATABASE_DB,
});

const db = new PrismaClient({ adapter })

async function main() {
    try {
        console.log('seeding...')

        for (let i = 0; i < 100; i++) {
            await db.beteg.create({
                data: {
                    nev: faker.person.fullName(),
                    szuletesiDatum: faker.date.birthdate(),
                    tajSzam: faker.number.octal({ min: 100000000, max: 999999999 })
                }
            })
        }

    } finally {
        db.$disconnect()
    }

}

main()