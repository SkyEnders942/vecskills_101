import { Router } from "express";
import { CreateUser, DeleteUser, EditUser, GetUsers } from "../controllers/user.controller.js";
import { UpdateUserModel, UserModel } from "../model/schema.js";

export const UserRoute = Router()
    .get("/", (req, res) => GetUsers(req, res))
    .post("/", UserModel, (req, res) => CreateUser(req, res))
    .put("/:userId", UpdateUserModel, (req, res) => EditUser(req, res))
    .delete("/:userId", (req, res) => DeleteUser(req, res))