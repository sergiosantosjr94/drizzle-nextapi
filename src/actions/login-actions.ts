"use server"; // don't forget to add this!

import { z } from "zod";
import { returnValidationErrors } from "next-safe-action";
import { actionClient } from "@/lib/safe-action";

// This schema is used to validate input from client.
const inputSchema = z.object({
  username: z.string().min(3).max(10),
  password: z.string().min(6).max(100),
});

export const loginUser = actionClient
  .inputSchema(inputSchema)
  .action(async ({ parsedInput: { username, password } }) => {
    if (username === "johndoe" && password === "123456") {
      return {
        success: "Successfully logged in",
      };
    }
    return returnValidationErrors(inputSchema, {
      _errors: ["Incorrect credentials"],
    });
  });
