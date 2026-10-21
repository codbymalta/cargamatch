import { Router } from "express";
import { createDispatcher } from "../controllers/dispatcherController.js";

const router = Router();

router.post("/", createDispatcher);


export default router;
