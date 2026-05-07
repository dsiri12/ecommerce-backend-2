import { Router } from "express";
import { healthCheck } from "../controllers/health.controller";

const router = Router();

// GET http://localhost:3000/api/health
router.get("/health", healthCheck);

export default router;