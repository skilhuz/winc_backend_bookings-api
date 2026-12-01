import jwt from "jsonwebtoken";

const authMiddelware = (req, res, next) => {
  const token = req.headers.authorization;
  const secretKey = process.env.AUTH_SECRET_KEY || "my-secret-key";

  // If there is no token
  if (!token) {
    return res
      .status(401)
      .json({ message: "You can't access this without a token." });
  }

  jwt.verify(token, secretKey, (err, decorded) => {
    if (err) {
      return res
        .status(401)
        .json({ message: "The token provided is invalid." });
    }

    req.user = decorded;
    next();
  });
};

export default authMiddelware;
