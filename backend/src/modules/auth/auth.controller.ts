import { Response } from "express";
import { asyncHandler } from "../../utils/asyncHandler";
import { AuthRequest } from "../../middleware/auth";
import { loginSchema, registerSchema } from "./auth.validation";
import * as authService from "./auth.service";

export const register = asyncHandler(async (req, res: Response) => {
  const input = registerSchema.parse(req.body);
  const result = await authService.registerUser(input);
  res.status(201).json({
    success: true,
    message: "Registration successful",
    data: result,
  });
});

export const login = asyncHandler(async (req, res: Response) => {
  const input = loginSchema.parse(req.body);
  const result = await authService.loginUser(input);
  res.json({
    success: true,
    message: "Login successful",
    data: result,
  });
});

export const getMe = asyncHandler(async (req: AuthRequest, res: Response) => {
  const user = await authService.getProfile(req.user!.userId);
  res.json({ success: true, data: user });
});
