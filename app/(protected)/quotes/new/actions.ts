"use server";

import { z } from "zod";
import { redirect } from "next/navigation";

export type ActionState = {
  message: string;
  errors?: {
    quoteText?: string[];
    author?: string[];
  };
};

const quoteSchema = z.object({
  quoteText: z.string().trim().min(10, { message: "Must be at least 10 characters long" }),
  author: z.string().trim().min(3, { message: "Must be at least 3 characters long" }),
});

export async function createQuoteAction(prevState: ActionState, formData: FormData): Promise<ActionState> {
  const rawData = {
    quoteText: formData.get("quoteText"),
    author: formData.get("author"),
  };

  const validatedData = quoteSchema.safeParse(rawData);

  if (!validatedData.success) {
    return {
      message: "Validation Error",
      errors: validatedData.error.flatten().fieldErrors,
    };
  }

  redirect("/");
}