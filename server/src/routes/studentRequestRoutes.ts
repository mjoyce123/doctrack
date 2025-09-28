import { Router } from "express";
import { getStudentRequest, getStudentRequestData } from "../controllers/studentReuestController";

const router = Router();

router.get("/:trackingId", getStudentRequest);
router.get("/student/:trackingId", getStudentRequestData);

export default router;