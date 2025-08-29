import { PrismaClient } from '../app/generated/prisma'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  const username = 'admin'
  const password = '123456'

  const existing = await prisma.admin.findUnique({ where: { username } })
  if (existing) {
    console.log('Admin already exists, skipping')
    return
  }

  const hash = await bcrypt.hash(password, 12)
  await prisma.admin.create({ data: { username, passwordHash: hash } })
  console.log('Admin created:', username)
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })