const validateReview = (req, res, next) => {
  const { userId, propertyId, rating, comment } = req.body;
  const isUpdated = req.method === "PUT";
  const problems = [];

  if (userId === undefined) {
    if (!isUpdated) problems.push("A user ID is required");
  } else if (typeof userId !== "string" || userId.trim() === "") {
    problems.push("Please fill in a user id with text");
  }

  if (propertyId === undefined) {
    if (!isUpdated) problems.push("A property ID is required");
  } else if (typeof propertyId !== "string" || propertyId.trim() === "") {
    problems.push("Please fill in a property ID with text");
  }

  if (rating === undefined) {
    if (!isUpdated) problems.push("A rating is required");
  } else if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
    problems.push("Please choose rating number from 1 to 5");
  }

  if (comment === undefined) {
    if (!isUpdated) problems.push("A comment is required");
  } else if (typeof comment !== "string" || comment.trim() === "") {
    problems.push("Please fill in a comment with text");
  }

  const provided = [userId, propertyId, rating, comment].filter(
    (value) => value !== undefined,
  );
  if (isUpdated && provided.length === 0) {
    problems.push(
      "Please fill in the required information: userId, propertyId, rating, comment",
    );
  }

  if (problems.length > 0) {
    return res.status(400).json({ message: problems.join("; ") });
  }

  next();
};

export default validateReview;
