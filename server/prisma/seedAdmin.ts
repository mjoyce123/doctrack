import { PrismaClient } from "@prisma/client";
// import { PrismaClient } from "../generated/prisma";
import bcrypt from "bcrypt";

const prisma = new PrismaClient();

async function main() {
  const adminUsername = "@ADMIN_PSU";
  const newPassword = "@dtpsu"; 
  const hashedPassword = await bcrypt.hash(newPassword, 10);

  const existingAdmin = await prisma.user.findUnique({
    where: { username: adminUsername },
  });

  if (existingAdmin) {
    await prisma.user.update({
      where: { username: adminUsername },
      data: { passwordHash: hashedPassword },
    });
    console.log(`Admin password has been reset to "${newPassword}"`);
  } else {
    await prisma.user.create({
      data: {
        username: adminUsername,
        firstName: "System",
        lastName: "Administrator",
        fullName: "System Administrator", 
        office: "IT Department",       
        passwordHash: hashedPassword,
        role: "SUPER_ADMIN",           
      },
    });
    console.log(`Admin account created with username: "${adminUsername}"`);
  }
}

main()
  .catch((e) => console.error(e))
  .finally(async () => await prisma.$disconnect());
