import { Router } from "express";

import {
  updateRequestStatus,
  createStudentRequest,
  getRequestByTrackingId,
  getAllRequestsWithLatestStatus,
  updateRequestDetails,
  getAllNonAdminUsers,
  createUser,
  updateUserDetails,
  resetPassword,
  deleteRequest
} from "../controllers/registrarRequestController";

import { requireAuth, requireRole } from "../../middleware/authmiddleware";

const router = Router();

router.use(requireAuth); 

router.post("/createRequest", createStudentRequest);
router.post("/view_request/:trackingId", getRequestByTrackingId);


router.put("/:trackingId", updateRequestStatus);
router.get("/requests", getAllRequestsWithLatestStatus);
router.patch("/requests/:id", updateRequestDetails);
router.delete("/requests/delete/:id", deleteRequest);



router.get("/user-management", requireRole("SUPER_ADMIN"), getAllNonAdminUsers);
router.post("/user-management/create-user", requireRole("SUPER_ADMIN"), createUser);
router.patch("/user-management/edit-user/:id", requireRole("SUPER_ADMIN"), updateUserDetails);
router.patch("/user-management/reset-pass/:id", requireRole("SUPER_ADMIN"), resetPassword);

export default router;