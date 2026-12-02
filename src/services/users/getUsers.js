import { PrismaClient } from "@prisma/client";
import omitPassword from "../../utils/omitPassword.js";

const getUsers = async (username, email) => {
  const prisma = new PrismaClient();
  const users = await prisma.user.findMany({ where: { username, email } });
  //sentry test
  //throw new Error("sentry test");
  return users.map(omitPassword);
};

export default getUsers;
