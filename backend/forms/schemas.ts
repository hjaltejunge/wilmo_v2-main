import { z } from "zod";

export const investmentSchema = z.object({
  email: z.string().email("Invalid email address"),
  investment_amount: z.number().positive("Investment amount must be positive"),
  website: z.string().min(1, "Website is required"),
  context: z
    .object({
      hutk: z.string().optional(),
      pageUri: z.string().optional(),
      pageName: z.string().optional(),
    })
    .optional(),
});

export type InvestmentInput = z.infer<typeof investmentSchema>;
