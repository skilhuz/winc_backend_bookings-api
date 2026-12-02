import { PrismaClient } from "@prisma/client";
import NotFoundError from "../../errors/NotFoundError.js";
import checkUsernameAvailability from "../../utils/checkUsernameAvailability.js";

const updateUserById = async (id, updatedUser) => {
  if (updatedUser.username) {
    await checkUsernameAvailability("user", updatedUser.username, id);
  }

  const prisma = new PrismaClient();
  const result = await prisma.user.updateMany({
    where: { id },
    data: updatedUser,
  });

  if (result.count === 0) {
    throw new NotFoundError("User", id);
  }

  return id;
};

export default updateUserById;
