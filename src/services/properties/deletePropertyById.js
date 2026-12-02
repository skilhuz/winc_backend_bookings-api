import { PrismaClient } from "@prisma/client";
import NotFoundError from "../../errors/NotFoundError.js";

const deletePropertyById = async (id) => {
  const prisma = new PrismaClient();
  const result = await prisma.property.deleteMany({ where: { id } });

  if (result.count === 0) {
    throw new NotFoundError("Property", id);
  }

  return id;
};

export default deletePropertyById;
