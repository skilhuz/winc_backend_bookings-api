import { PrismaClient } from "@prisma/client";
import omitPassword from "../../utils/omitPassword.js";

const getUserById = async (id) => {
  const prisma = new PrismaClient();
  const user = await prisma.user.findUnique({ where: { id } });

  if (!user) {
    throw new NotFoundError("User", id);
  }

  return omitPassword(user);
};

export default getUserById;
