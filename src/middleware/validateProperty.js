const validateProperty = (req, res, next) => {
  const {
    title,
    description,
    location,
    pricePerNight,
    bedroomCount,
    bathRoomCount,
    maxGuestCount,
    hostId,
    rating,
  } = req.body;
  const isUpdated = req.method === "PUT";
  const problems = [];

  if (title === undefined) {
    if (!isUpdated) problems.push("A title is required");
  } else if (typeof title !== "string" || title.trim() === "") {
    problems.push("Please fill in a title with text");
  }

  if (description === undefined) {
    if (!isUpdated) problems.push("A description is required");
  } else if (typeof description !== "string" || description.trim() === "") {
    problems.push("Please fill in a description with text");
  }

  if (location === undefined) {
    if (!isUpdated) problems.push("A location is required");
  } else if (typeof location !== "string" || location.trim() === "") {
    problems.push("Please fill in a location with text");
  }

  if (pricePerNight === undefined) {
    if (!isUpdated) problems.push("A price per night is required");
  } else if (
    typeof pricePerNight !== "number" ||
    !Number.isFinite(pricePerNight) ||
    pricePerNight < 0
  ) {
    problems.push("Price per night must be a number larger than 0");
  }

  if (bedroomCount === undefined) {
    if (!isUpdated) problems.push("A bedroom count is required");
  } else if (!Number.isInteger(bedroomCount) || bedroomCount < 0) {
    problems.push("The bedroom count must be a number larger than 0");
  }

  if (bathRoomCount === undefined) {
    if (!isUpdated) problems.push("A bathroom count is required");
  } else if (!Number.isInteger(bathRoomCount) || bathRoomCount < 0) {
    problems.push("The bathroom count must be a number larger than 0");
  }

  if (maxGuestCount === undefined) {
    if (!isUpdated) problems.push("A max guest count is required");
  } else if (!Number.isInteger(maxGuestCount) || maxGuestCount < 1) {
    problems.push("The max guest count must be a number greater than 0");
  }

  if (hostId === undefined) {
    if (!isUpdated) problems.push("A host ID is required");
  } else if (typeof hostId !== "string" || hostId.trim() === "") {
    problems.push("Please fill in the host id with text");
  }

  if (rating === undefined) {
    if (!isUpdated) problems.push("A rating is required");
  } else if (
    typeof rating !== "number" ||
    !Number.isFinite(rating) ||
    rating < 0 ||
    rating > 5
  ) {
    problems.push("The rating must be a number between 0 and 5");
  }

  const provided = [
    title,
    description,
    location,
    pricePerNight,
    bedroomCount,
    bathRoomCount,
    maxGuestCount,
    hostId,
    rating,
  ].filter((value) => value !== undefined);

  if (isUpdated && provided.length === 0) {
    problems.push(
      "Please fill in the required information: title, description, location, price per night, bedroom count, bathroom count, max guest count, host id, and rating",
    );
  }

  if (problems.length > 0) {
    return res.status(400).json({ message: problems.join("; ") });
  }

  next();
};

export default validateProperty;
