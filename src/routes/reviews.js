import { Router } from "express";
import authMiddleware from "../middleware/authMiddleware.js";
import validateReview from "../middleware/validateReview.js";
import getReviews from "../services/reviews/getReviews.js";
import getReviewById from "../services/reviews/getReviewById.js";
import createReview from "../services/reviews/createReview.js";
import updateReviewById from "../services/reviews/updateReviewById.js";
import deleteReviewById from "../services/reviews/deleteReviewById.js";

const router = Router();

router.get("/", async (req, res, next) => {
  try {
    const reviews = await getReviews();
    res.status(200).json(reviews);
  } catch (error) {
    next(error);
  }
});

router.post("/", authMiddleware, validateReview, async (req, res, next) => {
  try {
    const { userId, propertyId, rating, comment } = req.body;
    const newReview = await createReview(userId, propertyId, rating, comment);
    res.status(201).json(newReview);
  } catch (error) {
    next(error);
  }
});

router.get("/:id", async (req, res, next) => {
  try {
    const { id } = req.params;
    const review = await getReviewById(id);
    res.status(200).json(review);
  } catch (error) {
    next(error);
  }
});

router.put("/:id", authMiddleware, validateReview, async (req, res, next) => {
  try {
    const { id } = req.params;
    const { userId, propertyId, rating, comment } = req.body;
    await updateReviewById(id, { userId, propertyId, rating, comment });
    res.status(200).json({ message: `Review with id ${id} has been updated` });
  } catch (error) {
    next(error);
  }
});

router.delete("/:id", authMiddleware, async (req, res, next) => {
  try {
    const { id } = req.params;
    await deleteReviewById(id);
    res.status(200).json({ message: `Review with id ${id} has been deleted` });
  } catch (error) {
    next(error);
  }
});

export default router;
