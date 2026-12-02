import { PrismaClient } from "@prisma/client";
import NotFoundError from "../../errors/NotFoundError.js";

const deleteBookingById = async (id) => {
  const prisma = new PrismaClient();
  const result = await prisma.booking.deleteMany({ where: { id } });

  if (result.count === 0) {
    throw new NotFoundError("Booking", id);
  }

  return id;
};

export default deleteBookingById;
