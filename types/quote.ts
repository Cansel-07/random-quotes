import { z } from "zod";

/**
 * Shared Zod schema for the "create quote" form.
 *
 * This lives here (not in `actions.ts`, which has `'use server'`) so that both
 * the client component (`page.tsx`, for React Hook Form + zodResolver) and the
 * server action (`actions.ts`, for server-side re-validation) import the exact
 * same validation rules instead of two copies drifting apart.
 */
export const quoteSchema = z.object({
  quoteText: z
    .string()
    .trim()
    .min(10, { message: "Quote must be at least 10 characters long." })
    .max(500, { message: "Quote must be at most 500 characters long." }),
  author: z
    .string()
    .trim()
    .min(3, { message: "Author must be at least 3 characters long." })
    .max(100, { message: "Author must be at most 100 characters long." }),
});

export type QuoteFormValues = z.infer<typeof quoteSchema>;

/**
 * Shape returned by `createQuoteAction` and consumed via `useActionState`.
 * - `message`: a form-level (non field-specific) message, e.g. for an
 *   unauthenticated user or a failed database operation.
 * - `errors`: field-level validation errors, keyed by form field name.
 */
export type ActionState = {
  message: string;
  errors?: {
    quoteText?: string[];
    author?: string[];
  };
};

export const initialActionState: ActionState = {
  message: "",
};
