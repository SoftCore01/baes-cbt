import { signupSchema } from "../middlewares/validators.js";
import { insertNewStudent } from "../utils/sql/insertQueries.js";
export async function signupController(req, res) {
    const signupData = req.body;
    const { error, data } = signupSchema.safeParse(signupData);
    if (error)
        res.status(400).json({ success: false, message: error.issues[0].message });
    if (data)
        await insertNewStudent(data.last_name, data.matric_no, data.department, data.email);
}
