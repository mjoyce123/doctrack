import { Router } from "express";
import { login, refresh, logout, meAko, changePassword } from "../controllers/authController";
import { verifyAccessToken } from "../controllers/auth";

const router = Router();

router.post("/login", login);

router.post("/refresh", refresh);

router.post("/logout", logout);

router.get("/me", meAko);


router.put("/change-password/:id", changePassword);

export default router;
