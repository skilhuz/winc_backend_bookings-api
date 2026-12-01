import { PrismaClient } from "@prisma/client";
import omitPassword from "../../utils/omitPassword";

const getUsers = async (username, email) => {
  const prisma = new PrismaClient();
  const users = await prisma.user.findMany({ where: { username, email } });

  return users.map(omitPassword);
};

export default getUsers;
