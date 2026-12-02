import { PrismaClient } from "@prisma/client";
import BadRequestError from "../../errors/BadRequestError.js";
import recordExists from "../../utils/recordExists.js";

const createBooking = async (
  userId,
  propertyId,
  checkinDate,
  checkoutDate,
  numberOfGuests,
  totalPrice,
  bookingStatus,
) => {
  await recordExists("user", userId, "User");
  const property = await recordExists("property", propertyId, "Property");

  if (new Date(checkoutDate) <= new Date(checkinDate)) {
    throw new BadRequestError("Checkout date must be after checkin date");
  }
  if (numberOfGuests > property.maxGuestCount) {
    throw new BadRequestError(
      `Number of guests (${numberOfGuests}) is more than what the property allows (${property.maxGuestCount})`,
    );
  }

  const prisma = new PrismaClient();

  return prisma.booking.create({
    data: {
      checkinDate: new Date(checkinDate),
      checkoutDate: new Date(checkoutDate),
      numberOfGuests,
      totalPrice,
      bookingStatus,
      user: { connect: { id: userId } },
      property: { connect: { id: propertyId } },
    },
  });
};

export default createBooking;
