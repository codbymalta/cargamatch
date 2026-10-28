import { Router } from "express";
import {
    createInterest,
    listInterestsByFreight,
    listMyInterests,
    removeCancelledInterest,
} from "../controllers/interestController.js";
import authMiddleware from "../middlewares/authMiddleware.js";
import roleMiddleware from "../middlewares/roleMiddleware.js";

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
router.delete(
    "/:id",
    authMiddleware,
    roleMiddleware("motorista"),
    removeCancelledInterest,
);
router.get("/freight/:id",
    authMiddleware,
    roleMiddleware("despachante"),
    listInterestsByFreight);

export default router;
