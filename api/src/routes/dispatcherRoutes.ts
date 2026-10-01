import { Router } from "express";
import { createDispatcher, listDispatchers } from "../controllers/dispatcherController";

const router = Router();
router.post("/", createDispatcher);
router.get("/", listDispatchers);

export default router;
