import { PrismaClient } from "@prisma/client";
import NotFoundError from "../../errors/NotFoundError.js";
import recordExists from "../../utils/recordExists.js";

const updateReviewById = async (id, updatedReview) => {
  if (updatedReview.userId)
    await recordExists("user", updatedReview.userId, "User");
  if (updatedReview.propertyId)
    await recordExists("property", updatedReview.propertyId, "Property");

  const prisma = new PrismaClient();
  const result = await prisma.review.updateMany({
    where: { id },
    data: updatedReview,
  });

  if (result.count === 0) {
    throw new NotFoundError("Review", id);
  }

  return id;
};

export default updateReviewById;
