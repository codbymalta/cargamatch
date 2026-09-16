import { Router } from "express";
import { createInterest, listInterests, listInterestsByFreight } from "../controllers/interestController";
import authMiddleware from "../middlewares/authMiddleware";
import roleMiddleware from "../middlewares/roleMiddleware";

const router = Router();
router.post("/", authMiddleware, roleMiddleware("motorista"), createInterest);
router.get("/", listInterests);
router.get("/freight/:id", listInterestsByFreight);

export default router;
