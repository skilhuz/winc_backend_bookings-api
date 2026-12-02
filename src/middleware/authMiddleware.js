import jwt from "jsonwebtoken";

const authMiddleware = (req, res, next) => {
  const token = req.headers.authorization;
  const secretKey = process.env.AUTH_SECRET_KEY || "my-secret-key";

  // If there is no token
  if (!token) {
    return res
      .status(401)
      .json({ message: "You can't access this without a token" });
  }

  jwt.verify(token, secretKey, (err, decoded) => {
    if (err) {
      return res.status(401).json({ message: "The token provided is invalid" });
    }

    req.user = decoded;
    next();
  });
};

export default authMiddleware;
