import { PrismaClient } from "@prisma/client";
import assertUsernameAvailable from "../../utils/assertUsernameAvailable";
import omitPassword from "../../utils/omitPassword";

const createHost = async (
  username,
  password,
  name,
  email,
  phoneNumber,
  pictureUrl,
  aboutMe,
) => {
  await assertUsernameAvailable("host", username);

  const prisma = new PrismaClient();
  const host = await prisma.host.create({
    data: { username, password, name, email, phoneNumber, pictureUrl, aboutMe },
  });

  return omitPassword(host);
};

export default createHost;
