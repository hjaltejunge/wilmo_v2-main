import { NextResponse } from "next/server";
import { z } from "zod";
import { Resend } from "resend";
import { siteConfig } from "@/lib/seo-config";

function getResend() {
  return new Resend(process.env.RESEND_API_KEY);
}

const contactFormSchema = z.object({
  name: z.string().min(1, "Name is required"),
  email: z.string().email("Invalid email address"),
  company: z.string().optional(),
  subject: z.string().min(1, "Subject is required"),
  message: z.string().min(1, "Message is required"),
});

export const POST = async (req: Request) => {
  try {
    const body = await req.json();

    const result = contactFormSchema.safeParse(body);

    if (!result.success) {
      console.error("[Contact Form] Invalid form data:", result.error.flatten());
      return NextResponse.json(
        {
          data: null,
          error: "INVALID_FORM_DATA",
          message: "Please check the form inputs.",
        },
        { status: 400 }
      );
    }

    if (!process.env.RESEND_API_KEY) {
      console.error("[Contact Form] Missing RESEND_API_KEY");
      return NextResponse.json(
        {
          data: null,
          error: "EMAIL_NOT_CONFIGURED",
          message: "Email service not configured.",
        },
        { status: 500 }
      );
    }

    const { name, email, company, subject, message } = result.data;

    console.log("[Contact Form] Sending email to:", siteConfig.contactEmail);

    const { data, error } = await getResend().emails.send({
      from: `Wilmo Contact Form <noreply@${process.env.RESEND_DOMAIN || "wilmo.ai"}>`,
      to: [siteConfig.contactEmail],
      replyTo: email,
      subject: `[Contact Form] ${subject}`,
      html: `
        <h2>New Contact Form Submission</h2>
        <p><strong>From:</strong> ${name} (${email})</p>
        ${company ? `<p><strong>Company:</strong> ${company}</p>` : ""}
        <p><strong>Subject:</strong> ${subject}</p>
        <hr />
        <h3>Message:</h3>
        <p>${message.replace(/\n/g, "<br />")}</p>
      `,
      text: `
New Contact Form Submission

From: ${name} (${email})
${company ? `Company: ${company}` : ""}
Subject: ${subject}

Message:
${message}
      `.trim(),
    });

    if (error) {
      console.error("[Contact Form] Resend API error:", error);
      return NextResponse.json(
        {
          data: null,
          error: "EMAIL_SEND_FAILED",
          message: "Failed to send message. Please try again.",
        },
        { status: 400 }
      );
    }

    console.log("[Contact Form] Email sent successfully:", data?.id);

    return NextResponse.json({
      data: { id: data?.id },
      error: null,
      message: "Message sent successfully.",
    });
  } catch (err: unknown) {
    const errorMessage = err instanceof Error ? err.message : "Internal server error";
    console.error("[Contact Form] Error:", err);
    return NextResponse.json(
      {
        data: null,
        error: "INTERNAL_SERVER_ERROR",
        message: errorMessage,
      },
      { status: 500 }
    );
  }
};
