import { client } from "../../connect.js";
import { sqlQueries } from "./queryConstants.js";

async function baseInsertQuery(sql: string, ...arg: any[]) {
  try {
    await client.query(sql, arg);
  } catch (error) {
    console.log(error);
  }
}

export async function insertNewStudent(
  lastName: string,
  matricNo: string,
  department: string,
  email: string
) {
  await baseInsertQuery(
    sqlQueries.inserts.student,
    matricNo,
    email,
    lastName,
    department
  );
  //matric_no, email, last_name, department
}
