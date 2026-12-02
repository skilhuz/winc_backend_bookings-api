import { PrismaClient } from "@prisma/client";
import BadRequestError from "../errors/BadRequestError.js";

// Checks and confirms if a record of label/id exists (or not)
// if not,  400 error is returned
const recordExists = async (model, id, label) => {
  const prisma = new PrismaClient();
  const record = await prisma[model].findUnique({ where: { id } });

  if (!record) {
    throw new BadRequestError(`${label} with id ${id} does not exist`);
  }

  return record;
};

export default recordExists;
