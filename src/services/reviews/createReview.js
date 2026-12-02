import { PrismaClient } from "@prisma/client";
import recordExists from "../../utils/recordExists.js";

const createReview = async (userId, propertyId, rating, comment) => {
  await recordExists("user", userId, "User");
  await recordExists("property", propertyId, "Property");

  const prisma = new PrismaClient();

  return prisma.review.create({
    data: {
      rating,
      comment,
      user: { connect: { id: userId } },
      property: { connect: { id: propertyId } },
    },
  });
};

export default createReview;
