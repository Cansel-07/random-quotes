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
  quoteText: z.string().trim().min(10, { message: "Must be at least 10 chars" }),
  author: z.string().trim().min(3, { message: "Must be at least 3 chars" }),
});

export async function createQuoteAction(prevState: ActionState, formData: FormData): Promise<ActionState> {
  const rawData = {
    quoteText: formData.get("quoteText"),
    author: formData.get("author"),
  };

  const validatedData = quoteSchema.safeParse(rawData);

  if (!validatedData.success) {
    return {
      errors: validatedData.error.flatten().fieldErrors,
      message: "Missing Fields. Failed to Create Quote.",
    };
  }

  try {
    const response = await fetch(`${process.env.AUTH0_BASE_URL}/api/quotes`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(validatedData.data),
    });

    if (!response.ok) {
      throw new Error("Failed to save quote");
    }
  } catch (error) {
    console.error(error);
    return {
      message: "Database Error: Failed to Create Quote.",
      errors: {},
    };
  }

  redirect("/");
}