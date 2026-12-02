import { Router } from "express";
import authMiddleware from "../middleware/authMiddleware.js";
import validateUser from "../middleware/validateUser.js";
import getUsers from "../services/users/getUsers.js";
import getUserById from "../services/users/getUserById.js";
import createUser from "../services/users/createUser.js";
import updateUserById from "../services/users/updateUserById.js";
import deleteUserById from "../services/users/deleteUserById.js";

const router = Router();

router.get("/", async (req, res, next) => {
  try {
    const { username, email } = req.query;
    const users = await getUsers(username, email);
    res.status(200).json(users);
  } catch (error) {
    next(error);
  }
});

router.post("/", authMiddleware, validateUser, async (req, res, next) => {
  try {
    const { username, password, name, email, phoneNumber, pictureUrl } =
      req.body;
    const newUser = await createUser(
      username,
      password,
      name,
      email,
      phoneNumber,
      pictureUrl,
    );
    res.status(201).json(newUser);
  } catch (error) {
    next(error);
  }
});

router.get("/:id", async (req, res, next) => {
  try {
    const { id } = req.params;
    const user = await getUserById(id);
    res.status(200).json(user);
  } catch (error) {
    next(error);
  }
});

router.put("/:id", authMiddleware, validateUser, async (req, res, next) => {
  try {
    const { id } = req.params;
    const { username, password, name, email, phoneNumber, pictureUrl } =
      req.body;
    await updateUserById(id, {
      username,
      password,
      name,
      email,
      phoneNumber,
      pictureUrl,
    });
    res.status(200).json({ message: `User with id ${id} has been updated` });
  } catch (error) {
    next(error);
  }
});

router.delete("/:id", authMiddleware, async (req, res, next) => {
  try {
    const { id } = req.params;
    await deleteUserById(id);
    res.status(200).json({ message: `User with id ${id} has been deleted` });
  } catch (error) {
    next(error);
  }
});

export default router;
