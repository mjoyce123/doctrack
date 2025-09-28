import { serialize, SerializeOptions } from "cookie";
const jwt = require("jsonwebtoken");
const isProduction = process.env.NODE_ENV === "production";

const ACCESS_EXP = 3600;
const REFRESH_EXP = 604800; 

const ACCESS_SECRET = process.env.ACCESS_TOKEN_SECRET as string;
const REFRESH_SECRET = process.env.REFRESH_TOKEN_SECRET as string;

export async function signAccessToken(payload: object) {
  return jwt.sign(payload, ACCESS_SECRET, { algorithm: "HS256", expiresIn: ACCESS_EXP });
}

export async function signRefreshToken(payload: object) {
  return jwt.sign(payload, REFRESH_SECRET, { algorithm: "HS256", expiresIn: REFRESH_EXP });
}

export async function verifyAccessToken(token: string) {
  return jwt.verify(token, ACCESS_SECRET);
}

export async function verifyRefreshToken(token: string) {
  return jwt.verify(token, REFRESH_SECRET);
}

export function setTokensCookies(res: any, accessToken: string, refreshToken: string) {
  const cookieOptions: import("cookie").SerializeOptions = {
  httpOnly: true,
  secure: isProduction,      
  sameSite: isProduction ? "none" : "lax",    
  path: "/",
  maxAge: 60 * 15,    
};

  const accessCookie = serialize("access_token", accessToken, {
    ...cookieOptions,
    maxAge: ACCESS_EXP,
  });

  const refreshCookie = serialize("refresh_token", refreshToken, {
    ...cookieOptions,
    maxAge: REFRESH_EXP,
  });

  res.setHeader("Set-Cookie", [accessCookie, refreshCookie]);
}

export function clearAuthCookies(res: any) {
  const cookieOptions: import("cookie").SerializeOptions = {
    httpOnly: true,
    secure: isProduction,    
    sameSite: isProduction ? "none" : "lax",     
    path: "/",
    maxAge: 60 * 15,   
  };

  const clearAccess = serialize("access_token", "", cookieOptions);
  const clearRefresh = serialize("refresh_token", "", cookieOptions);

  res.setHeader("Set-Cookie", [clearAccess, clearRefresh]);
}