import multer from 'multer'
import { Router } from "express";
import { CreateSubmission, DeleteSubmission, EditSubmission, GetSubmissionId, ReplaceFile, ReviewSubmission, Submissions, UploadFile, UserSubmissions } from "../controllers/submission.controller.js";
import { SubmissionModel, ReviewSubmissionModel, AttachmentModel } from "../model/schema.js";

const upload = multer({
    storage: multer.memoryStorage()
})

export const SubmissionRoute = Router()
    .get("/me", (req, res) => UserSubmissions(req, res))
    .get("/", (req, res) => Submissions(req, res))
    .get("/id/:submissionId", (req, res) => GetSubmissionId(req, res))
    .post("/", SubmissionModel, (req, res) => CreateSubmission(req, res))
    .put("/:submissionId", SubmissionModel, (req, res) => EditSubmission(req, res))
    .delete("/:submissionId", (req, res) => DeleteSubmission(req, res))

    .patch("/review/:submissionId", ReviewSubmissionModel, (req, res) => ReviewSubmission(req, res))

    .post("/:submissionId/attachment", upload.single("file"), AttachmentModel, (req, res) => UploadFile(req, res))
    .put("/:submissionId/attachment", upload.single("file"), AttachmentModel, (req, res) => ReplaceFile(req, res))