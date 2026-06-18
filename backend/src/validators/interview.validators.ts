import { z } from "zod";

export const roleSchema = z.enum([
  "Software Engineer",
  "Frontend Developer",
  "Backend Developer",
  "Full Stack Developer",
  "Data Analyst",
]);

export const experienceSchema = z.enum(["Beginner", "Intermediate", "Advanced"]);

export const interviewTypeSchema = z.enum(["Technical", "Behavioral", "Mixed"]);

export const questionCountSchema = z.union([z.literal(5), z.literal(10), z.literal(15)]);

export const startInterviewSchema = z.object({
  role: roleSchema,
  experience: experienceSchema,
  interviewType: interviewTypeSchema,
  questionCount: questionCountSchema,
});

export const submitAnswerSchema = z.object({
  answer: z.string().trim().min(1, "Answer cannot be empty.").max(8000, "Answer is too long."),
});

export const searchHistorySchema = z.object({
  q: z.string().trim().max(200).optional(),
});
