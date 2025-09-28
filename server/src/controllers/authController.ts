import { PrismaClient } from "@prisma/client";
import { Request, Response } from "express";
import { signAccessToken, signRefreshToken, setTokensCookies, verifyRefreshToken, clearAuthCookies, verifyAccessToken } from "./auth";
import bcrypt from "bcrypt";


const prisma = new PrismaClient();

export const login = async (
  req: Request, 
  res: Response
):Promise<void> => {
  try {
    const { username, password } = req.body;
    if (!username || !password) {
      res.status(400).json({ message: "Missing credentials" });
      return;
    }

    const user = await prisma.user.findUnique({
      where: { username },
    });

    if (!user) {
      res.status(401).json({ message: "Invalid credentials" });
      return;
    }
    const isValid = await bcrypt.compare(password, user.passwordHash);
    if (!isValid) {
      res.status(401).json({ message: "Invalid credentials" });
      return ;
    }

    const payload = { sub: user.id, username: user.username, role: user.role };

    const accessToken = await signAccessToken(payload);
    const refreshToken = await signRefreshToken(payload);

    setTokensCookies(res, accessToken, refreshToken);

    res.status(200).json({ ok: true, user: { id: user.id, username: user.username, role: user.role } });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

export const refresh = async (req: Request, res: Response): Promise<void> => {
  const token = req.cookies.refresh_token;
  if (!token) {
    res.status(401).json({ message: "No refresh token" });
    return;
  }

  try {
    const decoded = await verifyRefreshToken(token); 
    const { sub, username, role } = decoded as any;

    const newAccess = await signAccessToken({ sub, username, role });
    const newRefresh = await signRefreshToken({ sub, username, role });

    setTokensCookies(res, newAccess, newRefresh);

    res.json({ ok: true });
  } catch (err) {
    console.error(err);
    res.status(401).json({ message: "Invalid refresh token" });
  }
};

export const logout = async (
  req: Request, 
  res: Response
):Promise<void> => {
  clearAuthCookies(res);
  res.json({ ok: true });
};



export const meAko = async (
  req: Request,
  res: Response
):Promise<void> => {
  try {
    const token = req.cookies.access_token;
    if (!token) { 
      res.status(401).json({ message: "Not logged in" });
      return;
    }

    const payload = await verifyAccessToken(token);
    res.json({ ok: true, user: payload });
  } catch (err) {
    res.status(401).json({ message: "Invalid token" });
  }
}

export const changePassword = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params; 
    const { currPassword, newPassword } = req.body;

    if (!currPassword || !newPassword) {
      res.status(400).json({ message: "Missing required fields" });
      return;
    }

    const user = await prisma.user.findUnique({ where: { id } });
    if (!user) {
      res.status(404).json({ message: `User not found ${id}` });
      return;
    }
    const isMatch = await bcrypt.compare(currPassword, user.passwordHash);
    if (!isMatch){
      res.status(401).json({ message: "Current password is incorrect" });
      return;
    }
    const hashedPassword = await bcrypt.hash(newPassword, 10);

    await prisma.user.update({
      where: { id },
      data: { passwordHash: hashedPassword },
    });

    res.json({ message: "Password updated successfully" });
  } catch (error) {
    console.error("Error changing password:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};