import { Router } from "express";
import {
    createFreight,
    listFreights,
    selectDriver,
    confirmFreight,
    rejectFreight,
    listMyFreights,
    listAssignedFreights,
} from "../controllers/freightController";
import authMiddleware from "../middlewares/authMiddleware";
import roleMiddleware from "../middlewares/roleMiddleware";

const router = Router();
router.post("/", authMiddleware,
    roleMiddleware("despachante"),
    createFreight
);
router.patch("/:id/select-driver",
    authMiddleware,
    roleMiddleware("despachante"),
    selectDriver,
);
router.patch(
    "/:id/confirm",
    authMiddleware,
    roleMiddleware("motorista"),
    confirmFreight,
);

router.patch(
    "/:id/reject",
    authMiddleware,
    roleMiddleware("motorista"),
    rejectFreight,
)
router.get(
    "/my",
    authMiddleware,
    roleMiddleware("despachante"),
    listMyFreights,
);

router.get(
    "/assigned",
    authMiddleware,
    roleMiddleware("motorista"),
    listAssignedFreights,
);

router.get(
    "/",
    authMiddleware,
    roleMiddleware("motorista"),
    listFreights,
);

export default router;
