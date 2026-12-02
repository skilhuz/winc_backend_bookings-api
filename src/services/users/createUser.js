import { PrismaClient } from "@prisma/client";
import checkUsernameAvailability from "../../utils/checkUsernameAvailability.js";
import omitPassword from "../../utils/omitPassword.js";

const createUser = async (
  username,
  password,
  name,
  email,
  phoneNumber,
  pictureUrl,
) => {
  await checkUsernameAvailability("user", username);

  const prisma = new PrismaClient();
  const user = await prisma.user.create({
    data: { username, password, name, email, phoneNumber, pictureUrl },
  });

  return omitPassword(user);
};

export default createUser;
