import { Router } from "express";
import login from "../services/auth/login.js";

const router = Router();

router.post("/", async (req, res, next) => {
  try {
    const { username, password } = req.body;

    // Wrong type of credentials or not inputing a username/pw returns 400
    if (
      typeof username !== "string" ||
      typeof password !== "string" ||
      !username ||
      !password
    ) {
      return res
        .status(400)
        .json({ message: "A username and password are required." });
    }

    const token = await login(username, password);

    if (!token) {
      return res.status(401).json({ message: "Invalid credentials" });
    }
    res.status(200).json({ message: "Successfully logged in!", token });
  } catch (error) {
    next(error);
  }
});

export default router;
