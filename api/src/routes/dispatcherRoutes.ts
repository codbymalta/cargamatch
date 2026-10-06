import { Router } from "express";
import { createDispatcher } from "../controllers/dispatcherController";

const router = Router();

router.post("/", createDispatcher);


export default router;
