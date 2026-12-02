const validateBooking = (req, res, next) => {
  const {
    userId,
    propertyId,
    checkinDate,
    checkoutDate,
    numberOfGuests,
    totalPrice,
    bookingStatus,
  } = req.body;
  const isUpdated = req.method === "PUT";
  const problems = [];

  if (userId === undefined) {
    if (!isUpdated) problems.push("A user ID is required");
  } else if (typeof userId !== "string" || userId.trim() === "") {
    problems.push("Please fill in a user ID with text");
  }

  if (propertyId === undefined) {
    if (!isUpdated) problems.push("A property ID is required");
  } else if (typeof propertyId !== "string" || propertyId.trim() === "") {
    problems.push("Please fill in property ID with text");
  }

  if (checkinDate === undefined) {
    if (!isUpdated) problems.push("A check in date is required");
  } else if (
    typeof checkinDate !== "string" ||
    Number.isNaN(Date.parse(checkinDate))
  ) {
    problems.push("Please fill in check in date like 2026-11-29T18:00:00.000Z");
  }

  if (checkoutDate === undefined) {
    if (!isUpdated) problems.push("A check out date is required");
  } else if (
    typeof checkoutDate !== "string" ||
    Number.isNaN(Date.parse(checkoutDate))
  ) {
    problems.push(
      "Please fill in a checkout date like 2026-11-30T19:15:00.000Z",
    );
  }

  if (numberOfGuests === undefined) {
    if (!isUpdated) problems.push("A number of guests is required");
  } else if (!Number.isInteger(numberOfGuests) || numberOfGuests < 1) {
    problems.push("Number of guests must be a number greater than 0");
  }

  if (totalPrice === undefined) {
    if (!isUpdated) problems.push("A total price is required");
  } else if (
    typeof totalPrice !== "number" ||
    !Number.isFinite(totalPrice) ||
    totalPrice < 0
  ) {
    problems.push("The total price must be a number greater than 0");
  }

  if (bookingStatus === undefined) {
    if (!isUpdated) problems.push("A booking status is required");
  } else if (typeof bookingStatus !== "string" || bookingStatus.trim() === "") {
    problems.push("Please fill in booking status with text");
  }

  const provided = [
    userId,
    propertyId,
    checkinDate,
    checkoutDate,
    numberOfGuests,
    totalPrice,
    bookingStatus,
  ].filter((value) => value !== undefined);
  if (isUpdated && provided.length === 0) {
    problems.push(
      "Please fill in the required information: userId, propertyId, checkinDate, checkoutDate, numberOfGuests, totalPrice, bookingStatus",
    );
  }

  if (problems.length > 0) {
    return res.status(400).json({ message: problems.join("; ") });
  }

  next();
};

export default validateBooking;
