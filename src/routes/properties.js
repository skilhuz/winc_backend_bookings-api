import { Router } from "express";
import authMiddleware from "../middleware/authMiddleware.js";
import validateProperty from "../middleware/validateProperty.js";
import getProperties from "../services/properties/getProperties.js";
import getPropertyById from "../services/properties/getPropertyById.js";
import createProperty from "../services/properties/createProperty.js";
import updatePropertyById from "../services/properties/updatePropertyById.js";
import deletePropertyById from "../services/properties/deletePropertyById.js";

const router = Router();

router.get("/", async (req, res, next) => {
  try {
    const { location, pricePerNight } = req.query;

    //Convert pricePerNight to number if the price is defined
    const price =
      pricePerNight === undefined ? undefined : Number(pricePerNight);
    //Return error if input is empty or not a number
    if (pricePerNight === "" || Number.isNaN(price)) {
      return res
        .status(400)
        .json({ message: "The price per night must be number" });
    }

    const properties = await getProperties(location, price);
    res.status(200).json(properties);
  } catch (error) {
    next(error); // goes to error-handling
  }
});

router.post("/", authMiddleware, validateProperty, async (req, res, next) => {
  try {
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
    const newProperty = await createProperty(
      title,
      description,
      location,
      pricePerNight,
      bedroomCount,
      bathRoomCount,
      maxGuestCount,
      hostId,
      rating,
    );
    res.status(201).json(newProperty);
  } catch (error) {
    next(error);
  }
});

router.get("/:id", async (req, res, next) => {
  try {
    const { id } = req.params;
    const property = await getPropertyById(id);
    res.status(200).json(property);
  } catch (error) {
    next(error);
  }
});

router.put("/:id", authMiddleware, validateProperty, async (req, res, next) => {
  try {
    const { id } = req.params;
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
    await updatePropertyById(id, {
      title,
      description,
      location,
      pricePerNight,
      bedroomCount,
      bathRoomCount,
      maxGuestCount,
      hostId,
      rating,
    });
    res
      .status(200)
      .json({ message: `Property with id ${id} has been updated` });
  } catch (error) {
    next(error);
  }
});

router.delete("/:id", authMiddleware, async (req, res, next) => {
  try {
    const { id } = req.params;
    await deletePropertyById(id);
    res
      .status(200)
      .json({ message: `Property with id ${id} has been deleted` });
  } catch (error) {
    next(error);
  }
});

export default router;
