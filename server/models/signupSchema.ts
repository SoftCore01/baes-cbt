import z from "zod";

export const signupSchema = z.object({
  matric_no: z
    .string("Matric No must be string")
    .max(11, "Matric no must be 11 characters long"),
  email: z.email("Enter a valid email address"),
  last_name: z
    .string("Last name must be string")
    .max(20, "Last name must me less than 20 characters"),
  department: z.literal(["EEE", "MCT"]),
});

export type SignUpType = z.infer<typeof signupSchema>;
