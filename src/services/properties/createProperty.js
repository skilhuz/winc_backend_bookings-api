import { PrismaClient } from "@prisma/client";
import recordExists from "../../utils/recordExists.js";

const createProperty = async (
  title,
  description,
  location,
  pricePerNight,
  bedroomCount,
  bathRoomCount,
  maxGuestCount,
  hostId,
  rating,
) => {
  await recordExists("host", hostId, "Host");
  const prisma = new PrismaClient();

  return prisma.property.create({
    data: {
      title,
      description,
      location,
      pricePerNight,
      bedroomCount,
      bathRoomCount,
      maxGuestCount,
      rating,
      host: { connect: { id: hostId } },
    },
  });
};

export default createProperty;
