import { PrismaClient } from "@prisma/client";
import NotFoundError from "../../errors/NotFoundError.js";

const deleteReviewById = async (id) => {
  const prisma = new PrismaClient();
  const result = await prisma.review.deleteMany({ where: { id } });

  if (result.count === 0) {
    throw new NotFoundError("Review", id);
  }

  return id;
};

export default deleteReviewById;
