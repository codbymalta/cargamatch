import { Router } from "express";
import { createInterest, listInterestsByFreight, listMyInterests } from "../controllers/interestController";
import authMiddleware from "../middlewares/authMiddleware";
import roleMiddleware from "../middlewares/roleMiddleware";

const router = Router();
router.post("/",
    authMiddleware,
    roleMiddleware("motorista"),
    createInterest);


router.get(
    "/my",
    authMiddleware,
    roleMiddleware("motorista"),
    listMyInterests,
);
router.get("/freight/:id",
    authMiddleware,
    roleMiddleware("despachante"),
    listInterestsByFreight);

export default router;
