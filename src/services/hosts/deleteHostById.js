import { PrismaClient } from "@prisma/client";
import NotFoundError from "../../errors/NotFoundError.js";

const deleteHostById = async (id) => {
  const prisma = new PrismaClient();
  const result = await prisma.host.deleteMany({ where: { id } });

  if (result.count === 0) {
    throw new NotFoundError("Host", id);
  }

  return id;
};

export default deleteHostById;
