import { Router } from "express";
import { createDriver, listDrivers } from "../controllers/driverController";

const router = Router();
router.post("/", createDriver);
router.get("/", listDrivers);

export default router;
