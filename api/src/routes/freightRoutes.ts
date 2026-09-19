import { Router } from "express";
import {
    createFreight,
    listFreights,
    selectDriver,
} from "../controllers/freightController";
import authMiddleware from "../middlewares/authMiddleware";
import roleMiddleware from "../middlewares/roleMiddleware";

const router = Router();
router.post("/", authMiddleware, roleMiddleware("despachante"), createFreight);
router.patch("/:id/select-driver",
    authMiddleware,
    roleMiddleware("despachante"),
    selectDriver,
);
router.get("/", listFreights);

export default router;
