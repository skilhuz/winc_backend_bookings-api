import { PrismaClient } from "@prisma/client";
import NotFoundError from "../../errors/NotFoundError.js";
import omitPassword from "../../utils/omitPassword.js";

const getHostById = async (id) => {
  const prisma = new PrismaClient();
  const host = await prisma.host.findUnique({
    where: { id },
    include: { listings: true },
  });

  if (!host) {
    throw new NotFoundError("Host", id);
  }

  return omitPassword(user);
};

export default getHostById;
