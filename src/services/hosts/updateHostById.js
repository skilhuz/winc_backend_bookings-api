import { PrismaClient } from "@prisma/client";
import NotFoundError from "../../errors/NotFoundError";
import assertUsernameAvailable from "../../utils/assertUsernameAvailable";

const updateHostById = async (id, updatedHost) => {
  if (updatedHost.username) {
    await assertUsernameAvailable("host", updatedHost.username, id);
  }

  const prisma = new PrismaClient();
  const result = await prisma.host.updateMany({
    where: { id },
    data: updatedHost,
  });

  if (result.count === 0) {
    throw new NotFoundError("Host", id);
  }

  return id;
};

export default updateHostById;
