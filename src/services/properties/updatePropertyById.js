import { PrismaClient } from "@prisma/client";
import NotFoundError from "../../errors/NotFoundError.js";
import recordExists from "../../utils/recordExists.js";

const updatePropertyById = async (id, updatedProperty) => {
  if (updatedProperty.hostId) {
    await recordExists("host", updatedProperty.hostId, "Host");
  }

  const prisma = new PrismaClient();
  const result = await prisma.property.updateMany({
    where: { id },
    data: updatedProperty,
  });

  if (result.count === 0) {
    throw new NotFoundError("Property", id);
  }

  return id;
};

export default updatePropertyById;
