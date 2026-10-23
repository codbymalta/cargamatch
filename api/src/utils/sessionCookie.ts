import type { CookieOptions } from "express";

export const sessionCookieName = "cargamatch_session";
const isProduction = process.env.NODE_ENV === "production";
const sessionCookieSameSite: CookieOptions["sameSite"] =
  isProduction && process.env.SESSION_COOKIE_SAME_SITE === "none"
    ? "none"
    : "lax";

export const sessionCookieOptions: CookieOptions = {
  httpOnly: true,
  secure: isProduction,
  sameSite: sessionCookieSameSite,
  path: "/",
  maxAge: 24 * 60 * 60 * 1000,
};

export const clearSessionCookieOptions: CookieOptions = {
  httpOnly: true,
  secure: isProduction,
  sameSite: sessionCookieSameSite,
  path: "/",
};
