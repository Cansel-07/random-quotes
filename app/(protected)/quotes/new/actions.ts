"use server";

import { z } from "zod";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { auth0 } from "@/lib/auth0";
import { createQuote } from "@/lib/quotes-store";

type QuoteFields = {
  quote: string;
  author: string;
};

export type ActionState = {
  message: string;
  errors?: Partial<Record<keyof QuoteFields, string[]>>;
  fields?: QuoteFields;
};

// The field names match the Quote model in app/quotes.ts ({ quote, author, likeCount }).
// The server sets likeCount, so the client cannot send it.
const quoteSchema = z.object({
  quote: z
    .string()
    .min(1, { error: "Quote is required." })
    .min(10, { error: "Quote must be at least 10 characters." })
    .max(500, { error: "Quote must be at most 500 characters." }),
  author: z
    .string()
    .min(1, { error: "Author is required." })
    .min(3, { error: "Author must be at least 3 characters." })
    .max(100, { error: "Author must be at most 100 characters." }),
});

// Trim the value and collapse repeated whitespace before validation.
function normalize(value: FormDataEntryValue | null): string {
  return typeof value === "string" ? value.replace(/\s+/g, " ").trim() : "";
}

export async function createQuoteAction(
  _prevState: ActionState,
  formData: FormData,
): Promise<ActionState> {
  // 1. Check the session on the server. Reject the request before saving anything.
  const session = await auth0.getSession();
  const userId = session?.user?.sub;
  if (!userId) {
    return { message: "Unauthorized: please log in to create a quote." };
  }

  // 2. Normalize the input, then validate it.
  const fields: QuoteFields = {
    quote: normalize(formData.get("quote")),
    author: normalize(formData.get("author")),
  };

  const parsed = quoteSchema.safeParse(fields);
  if (!parsed.success) {
    return {
      message: "Please fix the errors below.",
      errors: z.flattenError(parsed.error).fieldErrors,
      fields,
    };
  }

  // 3. Save the quote on the server, linked to the user id from the session.
  try {
    await createQuote(parsed.data, userId);
  } catch (error) {
    console.error("createQuote failed:", error);
    return { message: "Failed to create the quote. Please try again.", fields };
  }

  revalidatePath("/");
  redirect("/");
}
