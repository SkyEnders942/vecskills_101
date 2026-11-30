import { Router } from "express";
import { GetIOT } from "../controllers/iot.controller.js";

export const IOTRoute = Router()
    .get("/", (req, res) => GetIOT(req, res))