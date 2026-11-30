import { Router } from "express";
import { GetMe, Login, Logout } from "../controllers/auth.controller.js";
import { LoginModel } from "../model/schema.js"

export const AuthRoute = Router()
    .get("/me", (req, res) => GetMe(req, res))
    .post("/login", LoginModel, (req, res) => Login(req, res))
    .post("/logout", (req, res) => Logout(req, res))