import { Router } from "express";
import {
    createFreight,
    listFreights,
    selectDriver,
    confirmFreight,
    completeFreight,
    rejectFreight,
    listMyFreights,
    listAssignedFreights,
    updateFreight,
} from "../controllers/freightController.js";
import authMiddleware from "../middlewares/authMiddleware.js";
import roleMiddleware from "../middlewares/roleMiddleware.js";

const router = Router();
router.post("/", authMiddleware,
    roleMiddleware("despachante"),
    createFreight
);
router.patch("/:id", authMiddleware, roleMiddleware("despachante"), updateFreight);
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
router.patch(
    "/:id/complete",
    authMiddleware,
    roleMiddleware("motorista"),
    completeFreight,
);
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
