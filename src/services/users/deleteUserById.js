import { PrismaClient } from "@prisma/client";
import NotFoundError from "../../errors/NotFoundError.js";

const deleteUserById = async (id) => {
  const prisma = new PrismaClient();
  const result = await prisma.user.deleteMany({ where: { id } });

  if (result.count === 0) {
    throw new NotFoundError("User", id);
  }

  return id;
};

export default deleteUserById;
