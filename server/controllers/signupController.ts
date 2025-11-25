import { Request, Response } from "express";
import { signupSchema, SignUpType } from "../models/signupSchema.js";
import { insertNewStudent } from "../utils/sql/insertQueries.js";
import jwt from "jsonwebtoken";
import { assignQuestionType } from "../utils/functions/assignQuestionType.js";
import { JWT_SECRET } from "../config.js";

export async function signupController(req: Request, res: Response) {
  try {
    const signupData: SignUpType = req.body;
    const { error, data } = signupSchema.safeParse(signupData);

    if (error)
      return res
        .status(400)
        .json({ success: false, message: error.issues[0].message });

    const queryRes = await insertNewStudent(
      data.last_name,
      data.matric_no,
      data.department,
      data.email
    );

    const questionType = assignQuestionType();
    console.log(questionType);

    const token = jwt.sign(
      { user: { matricNO: data.matric_no, testType: questionType } },
      JWT_SECRET,
      { expiresIn: "1h" }
    );

    return res
      .status(201)
      .json({
        success: true,
        message: "Student data saved",
        questionType,
        token,
      });
  } catch (error) {
    console.log(error);
  }
}
