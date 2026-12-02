import { PrismaClient } from "@prisma/client";
import checkUsernameAvailability from "../../utils/checkUsernameAvailability.js";
import omitPassword from "../../utils/omitPassword.js";

const createHost = async (
  username,
  password,
  name,
  email,
  phoneNumber,
  pictureUrl,
  aboutMe,
) => {
  await checkUsernameAvailability("host", username);

  const prisma = new PrismaClient();
  const host = await prisma.host.create({
    data: { username, password, name, email, phoneNumber, pictureUrl, aboutMe },
  });

  return omitPassword(host);
};

export default createHost;
