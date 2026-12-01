import { PrismaClient } from "@prisma/client";
import omitPassword from "../../utils/omitPassword.js";

const getHosts = async (name) => {
  const prisma = new PrismaClient();
  const hosts = await prisma.host.findMany({
    where: { name },
    include: { listings: true },
  });

  return hosts.map(omitPassword);
};

export default getHosts;
