import { PrismaClient } from "@prisma/client";
import NotFoundError from "../../errors/NotFoundError.js";
import BadRequestError from "../../errors/BadRequestError.js";
import recordExists from "../../utils/recordExists.js";

const updateBookingByID = async (id, updatedBooking) => {
  const { checkinDate, checkoutDate } = updatedBooking;

  if (updatedBooking.userId)
    await recordExists("user", updatedBooking.userId, "User");
  if (updatedBooking.propertyId)
    await recordExists("property", updatedBooking.propertyId, "Property");
  if (
    checkinDate &&
    checkoutDate &&
    new Date(checkoutDate) <= new Date(checkinDate)
  ) {
    throw new BadRequestError(
      "The check out date must be after the check in date",
    );
  }

  const prisma = new PrismaClient();
  const result = await prisma.booking.updateMany({
    where: { id },
    data: {
      ...updatedBooking,
      checkinDate: checkinDate ? new Date(checkinDate) : undefined,
      checkoutDate: checkoutDate ? new Date(checkoutDate) : undefined,
    },
  });

  if (result.count === 0) {
    throw new NotFoundError("Booking", id);
  }

  return id;
};

export default updateBookingByID;
