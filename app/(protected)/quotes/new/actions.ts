"use server";

import { redirect } from "next/navigation";
import { quoteSchema, type ActionState } from "@/types/quote";

export type { ActionState };

export async function createQuoteAction(
  prevState: ActionState,
  formData: FormData
): Promise<ActionState> {
  const rawData = {
    quoteText: formData.get("quoteText"),
    author: formData.get("author"),
  };

  const validatedData = quoteSchema.safeParse(rawData);

  if (!validatedData.success) {
    return {
      message: "Please fix the highlighted fields and try again.",
      errors: validatedData.error.flatten().fieldErrors,
    };
  }

  // TODO: once a server-side session check and a database layer exist,
  // (1) verify the caller is authenticated and return a form-level message
  // such as "You must be logged in to add a quote." if not, and
  // (2) persist `validatedData.data`, returning a message such as
  // "Failed to save your quote, please try again." if the write fails.

  redirect("/");
}
