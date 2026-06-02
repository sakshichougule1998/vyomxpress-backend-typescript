import { Router } from "express";

import {
  signup,
  login,
  profile,
  createUserByAdmin,
} from "../controllers/authController";

import authMiddleware from "../middleware/authMiddleware";
import adminMiddleware from "../middleware/adminMiddleware";

import {
  signupValidation,
  loginValidation,
} from "../validations/authValidation";

import validateRequest from "../middleware/validateRequest";

const router = Router();

router.post(
  "/signup",
  signupValidation,
  validateRequest,
  signup
);

router.post(
  "/login",
  loginValidation,
  validateRequest,
  login
);

router.get(
  "/profile",
  authMiddleware,
  profile
);

/*
  Admin Only Route
*/
router.post(
  "/create-user",
  authMiddleware,
  adminMiddleware,
  createUserByAdmin
);

export default router;