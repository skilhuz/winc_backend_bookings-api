const validateHost = (req, res, next) => {
  const { username, password, name, email, phoneNumber, pictureUrl, aboutMe } =
    req.body;
  const isUpdated = req.method === "PUT";
  const problems = [];

  if (username === undefined) {
    if (!isUpdated) problems.push("username is required");
  } else if (typeof username !== "string" || username.trim() === "") {
    problems.push("username must be filled in with text");
  }

  if (password === undefined) {
    if (!isUpdated) problems.push("password is required");
  } else if (typeof password !== "string" || password.trim() === "") {
    problems.push("Please fill in password with text");
  }

  if (name === undefined) {
    if (!isUpdated) problems.push("name is required");
  } else if (typeof name !== "string" || name.trim() === "") {
    problems.push("Please fill in name with text");
  }

  if (email === undefined) {
    if (!isUpdated) problems.push("email is required");
  } else if (typeof email !== "string" || email.trim() === "") {
    problems.push("Please fill in email with text");
  }

  if (phoneNumber === undefined) {
    if (!isUpdated) problems.push("phone number is required");
  } else if (typeof phoneNumber !== "string" || phoneNumber.trim() === "") {
    problems.push("Please fill in phone number with text");
  }

  if (pictureUrl === undefined) {
    if (!isUpdated) problems.push("Adding a picture url is required");
  } else if (typeof pictureUrl !== "string" || pictureUrl.trim() === "") {
    problems.push("Please fill in the picture url with text");
  }

  if (aboutMe === undefined) {
    if (!isUpdated) problems.push("An about me is required");
  } else if (typeof aboutMe !== "string" || aboutMe.trim() === "") {
    problems.push("Please fill in your about me with text");
  }

  const provided = [
    username,
    password,
    name,
    email,
    phoneNumber,
    pictureUrl,
    aboutMe,
  ].filter((value) => value !== undefined);
  if (isUpdated && provided.length === 0) {
    problems.push(
      "Please fill in the required information: username, password, name, email, phone number, picture URL, about me",
    );
  }

  if (problems.length > 0) {
    return res.status(400).json({ message: problems.join("; ") });
  }

  next();
};

export default validateHost;
