import { PrismaClient } from "@prisma/client";
import BadRequestError from "../errors/badRequestError";

const assertUsernameAvailable = async (module, username, ignoreId) => {
  const prisma = new PrismaClient();
  const existing = await prisma[model].findUnique({ where: { username } });

  if (existing && existing.id !== ignoreId) {
    throw new BadRequestError(`The username ${username} is already taken.`);
  }
};

export default assertUsernameAvailable;
