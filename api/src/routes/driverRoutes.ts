import { Router } from "express";
import { createDriver } from "../controllers/driverController.js";

const router = Router();

router.post("/", createDriver);


export default router;
