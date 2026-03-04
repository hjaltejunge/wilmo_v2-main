/**
 * Email HTML Generator
 * Creates email-compatible HTML with inline styles for use in email providers.
 * These emails are responsive and work across most email clients.
 */

// Brand colors converted to hex for email compatibility
export const emailColors = {
  primary: "#2d8a8a", // Wilmo teal
  primaryForeground: "#ffffff",
  background: "#fafaf9",
  foreground: "#1c1c22",
  muted: "#f3f3f2",
  mutedForeground: "#6b6b76",
  border: "#e5e5e3",
  cardBackground: "#ffffff",
  green: "#22c55e",
}

// Common email styles
const fontFamily =
  "'Inter', 'Helvetica Neue', Helvetica, Arial, sans-serif"
const serifFontFamily =
  "'Georgia', 'Times New Roman', Times, serif"

/**
 * Base email wrapper with responsive styles
 */
function emailWrapper(content: string, title: string): string {
  return `<!DOCTYPE html>
<html lang="en" xmlns="http://www.w3.org/1999/xhtml" xmlns:v="urn:schemas-microsoft-com:vml" xmlns:o="urn:schemas-microsoft-com:office:office">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta http-equiv="X-UA-Compatible" content="IE=edge">
  <meta name="x-apple-disable-message-reformatting">
  <title>${title}</title>
  <!--[if mso]>
  <noscript>
    <xml>
      <o:OfficeDocumentSettings>
        <o:PixelsPerInch>96</o:PixelsPerInch>
      </o:OfficeDocumentSettings>
    </xml>
  </noscript>
  <![endif]-->
  <style>
    /* Reset styles */
    body, table, td, a { -webkit-text-size-adjust: 100%; -ms-text-size-adjust: 100%; }
    table, td { mso-table-lspace: 0pt; mso-table-rspace: 0pt; }
    img { -ms-interpolation-mode: bicubic; border: 0; height: auto; line-height: 100%; outline: none; text-decoration: none; }
    body { height: 100% !important; margin: 0 !important; padding: 0 !important; width: 100% !important; }
    a[x-apple-data-detectors] { color: inherit !important; text-decoration: none !important; font-size: inherit !important; font-family: inherit !important; font-weight: inherit !important; line-height: inherit !important; }

    /* Responsive styles */
    @media only screen and (max-width: 620px) {
      .email-container { width: 100% !important; max-width: 100% !important; }
      .fluid { max-width: 100% !important; height: auto !important; margin-left: auto !important; margin-right: auto !important; }
      .stack-column, .stack-column-center { display: block !important; width: 100% !important; max-width: 100% !important; direction: ltr !important; }
      .stack-column-center { text-align: center !important; }
      .center-on-narrow { text-align: center !important; display: block !important; margin-left: auto !important; margin-right: auto !important; float: none !important; }
      table.center-on-narrow { display: inline-block !important; }
      .mobile-padding { padding-left: 24px !important; padding-right: 24px !important; }
    }
  </style>
</head>
<body style="margin: 0; padding: 0; background-color: ${emailColors.background}; font-family: ${fontFamily};">
  <center style="width: 100%; background-color: ${emailColors.background};">
    <!--[if mso | IE]>
    <table role="presentation" border="0" cellpadding="0" cellspacing="0" width="100%" style="background-color: ${emailColors.background};">
    <tr>
    <td>
    <![endif]-->

    <!-- Email Container -->
    <table align="center" role="presentation" cellspacing="0" cellpadding="0" border="0" width="600" style="margin: auto;" class="email-container">
      ${content}
    </table>

    <!--[if mso | IE]>
    </td>
    </tr>
    </table>
    <![endif]-->
  </center>
</body>
</html>`
}

/**
 * Logo placeholder - in production, replace with hosted image URL
 */
function logoHtml(size: number = 48, inverted: boolean = false): string {
  const bgColor = inverted ? "rgba(255,255,255,0.2)" : emailColors.primary + "15"
  const textColor = inverted ? emailColors.primaryForeground : emailColors.primary
  return `<div style="width: ${size}px; height: ${size}px; border-radius: 8px; background-color: ${bgColor}; display: inline-flex; align-items: center; justify-content: center;">
    <span style="font-family: ${serifFontFamily}; font-size: ${Math.round(size * 0.5)}px; font-weight: bold; color: ${textColor};">W</span>
  </div>`
}

/**
 * Icon placeholder - creates a simple circular icon
 */
function iconHtml(name: string, size: number = 20, color: string = emailColors.primary): string {
  const icons: Record<string, string> = {
    check: "&#10003;",
    arrow: "&#8594;",
    star: "&#9733;",
    heart: "&#9829;",
    zap: "&#9889;",
    mail: "&#9993;",
    clock: "&#9200;",
    shield: "&#128737;",
    gift: "&#127873;",
    users: "&#128101;",
    trending: "&#8599;",
    bell: "&#128276;",
    settings: "&#9881;",
    rocket: "&#128640;",
    calendar: "&#128197;",
    award: "&#127942;",
    message: "&#128172;",
    alert: "&#9888;",
  }
  return `<span style="font-size: ${size}px; color: ${color}; line-height: 1;">${icons[name] || "&#8226;"}</span>`
}

/**
 * Primary button
 */
function buttonHtml(text: string, href: string = "#", fullWidth: boolean = true): string {
  const widthStyle = fullWidth ? "width: 100%;" : "display: inline-block;"
  return `<table role="presentation" cellspacing="0" cellpadding="0" border="0" style="${widthStyle}">
    <tr>
      <td style="border-radius: 4px; background: ${emailColors.primary};">
        <a href="${href}" target="_blank" style="background: ${emailColors.primary}; border: 1px solid ${emailColors.primary}; font-family: ${fontFamily}; font-size: 14px; font-weight: 600; line-height: 1.5; text-decoration: none; padding: 12px 24px; color: ${emailColors.primaryForeground}; display: block; border-radius: 4px; text-align: center;">
          ${text}
        </a>
      </td>
    </tr>
  </table>`
}

/**
 * Secondary/outline button
 */
function outlineButtonHtml(text: string, href: string = "#"): string {
  return `<table role="presentation" cellspacing="0" cellpadding="0" border="0" style="width: 100%;">
    <tr>
      <td style="border-radius: 4px; border: 1px solid ${emailColors.border};">
        <a href="${href}" target="_blank" style="background: ${emailColors.cardBackground}; font-family: ${fontFamily}; font-size: 14px; font-weight: 500; line-height: 1.5; text-decoration: none; padding: 10px 24px; color: ${emailColors.foreground}; display: block; border-radius: 4px; text-align: center;">
          ${text}
        </a>
      </td>
    </tr>
  </table>`
}

/**
 * Check item row
 */
function checkItemHtml(text: string): string {
  return `<tr>
    <td style="padding: 12px 16px; background-color: ${emailColors.muted}; border-radius: 4px;">
      <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%">
        <tr>
          <td width="24" valign="top" style="color: ${emailColors.primary}; font-size: 16px;">&#10003;</td>
          <td style="font-family: ${fontFamily}; font-size: 14px; color: ${emailColors.foreground}; padding-left: 12px;">${text}</td>
        </tr>
      </table>
    </td>
  </tr>
  <tr><td height="8"></td></tr>`
}

/**
 * Stat box
 */
function statBoxHtml(value: string, label: string): string {
  return `<td style="background-color: ${emailColors.muted}; border-radius: 4px; padding: 16px; text-align: center;">
    <p style="font-family: ${serifFontFamily}; font-size: 28px; font-weight: 500; color: ${emailColors.primary}; margin: 0;">${value}</p>
    <p style="font-family: ${fontFamily}; font-size: 12px; color: ${emailColors.mutedForeground}; margin: 4px 0 0 0;">${label}</p>
  </td>`
}

// ============================================
// WELCOME EMAIL TEMPLATES
// ============================================

export function generateWelcomeEmailHtml(): string {
  const content = `
    <!-- Header -->
    <tr>
      <td style="background-color: ${emailColors.primary}; padding: 32px; text-align: center;">
        ${logoHtml(48, true)}
        <h1 style="font-family: ${serifFontFamily}; font-size: 28px; font-weight: 500; color: ${emailColors.primaryForeground}; margin: 16px 0 0 0;">
          Welcome to Wilmo
        </h1>
      </td>
    </tr>

    <!-- Body -->
    <tr>
      <td style="background-color: ${emailColors.cardBackground}; padding: 32px;" class="mobile-padding">
        <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%">
          <!-- Icon -->
          <tr>
            <td align="center" style="padding-bottom: 24px;">
              <div style="width: 64px; height: 64px; border-radius: 32px; background-color: ${emailColors.primary}15; display: inline-block; text-align: center; line-height: 64px;">
                ${iconHtml("zap", 32)}
              </div>
            </td>
          </tr>

          <!-- Title -->
          <tr>
            <td style="text-align: center; padding-bottom: 16px;">
              <h2 style="font-family: ${serifFontFamily}; font-size: 20px; font-weight: 500; color: ${emailColors.foreground}; margin: 0;">
                You're All Set!
              </h2>
            </td>
          </tr>

          <!-- Description -->
          <tr>
            <td style="text-align: center; padding-bottom: 24px;">
              <p style="font-family: ${fontFamily}; font-size: 14px; color: ${emailColors.mutedForeground}; line-height: 1.6; margin: 0;">
                Thanks for signing up. Your AI-powered support team is ready to handle customer inquiries 24/7.
              </p>
            </td>
          </tr>

          <!-- Check list -->
          <tr>
            <td style="padding-bottom: 24px;">
              <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%">
                ${checkItemHtml("Account created successfully")}
                ${checkItemHtml("AI agent ready to deploy")}
                ${checkItemHtml("Dashboard access enabled")}
              </table>
            </td>
          </tr>

          <!-- CTA Button -->
          <tr>
            <td>
              ${buttonHtml("Get Started &rarr;")}
            </td>
          </tr>
        </table>
      </td>
    </tr>

    <!-- Footer -->
    <tr>
      <td style="background-color: ${emailColors.cardBackground}; border-top: 1px solid ${emailColors.border}; padding: 24px; text-align: center;">
        <p style="font-family: ${fontFamily}; font-size: 12px; color: ${emailColors.mutedForeground}; margin: 0;">
          Questions? Reply to this email or visit wilmo.ai/help
        </p>
      </td>
    </tr>
  `
  return emailWrapper(content, "Welcome to Wilmo")
}

export function generateQuickStartEmailHtml(): string {
  const content = `
    <!-- Header -->
    <tr>
      <td style="background: linear-gradient(135deg, ${emailColors.primary} 0%, ${emailColors.primary}cc 100%); padding: 32px; text-align: center;">
        ${logoHtml(48, true)}
        <h1 style="font-family: ${serifFontFamily}; font-size: 28px; font-weight: 500; color: ${emailColors.primaryForeground}; margin: 16px 0 0 0;">
          Ready in 5 Minutes
        </h1>
        <p style="font-family: ${fontFamily}; font-size: 14px; color: rgba(255,255,255,0.8); margin: 8px 0 0 0;">
          Your quick start guide
        </p>
      </td>
    </tr>

    <!-- Body -->
    <tr>
      <td style="background-color: ${emailColors.cardBackground}; padding: 32px;" class="mobile-padding">
        <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%">
          <!-- Section header -->
          <tr>
            <td style="padding-bottom: 24px;">
              <table role="presentation" cellspacing="0" cellpadding="0" border="0">
                <tr>
                  <td width="40" valign="middle">
                    <div style="width: 40px; height: 40px; border-radius: 4px; background-color: ${emailColors.primary}15; text-align: center; line-height: 40px;">
                      ${iconHtml("rocket", 20)}
                    </div>
                  </td>
                  <td style="padding-left: 12px;">
                    <p style="font-family: ${fontFamily}; font-size: 16px; font-weight: 600; color: ${emailColors.foreground}; margin: 0;">Quick Setup Checklist</p>
                    <p style="font-family: ${fontFamily}; font-size: 12px; color: ${emailColors.mutedForeground}; margin: 2px 0 0 0;">Complete these 4 steps to go live</p>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Steps -->
          <tr>
            <td style="padding-bottom: 24px;">
              <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%">
                ${stepItemHtml(1, true, "Connect your inbox", "Link your support email in 1 click")}
                ${stepItemHtml(2, false, "Upload your FAQ", "Drag & drop your help docs")}
                ${stepItemHtml(3, false, "Set your tone", "Customize how Wilmo responds")}
                ${stepItemHtml(4, false, "Go live", "Start automating support")}
              </table>
            </td>
          </tr>

          <!-- CTA Button -->
          <tr>
            <td>
              ${buttonHtml("Start Setup &rarr;")}
            </td>
          </tr>

          <!-- Help text -->
          <tr>
            <td style="text-align: center; padding-top: 16px;">
              <p style="font-family: ${fontFamily}; font-size: 12px; color: ${emailColors.mutedForeground}; margin: 0;">
                Need help? Book a free onboarding call
              </p>
            </td>
          </tr>
        </table>
      </td>
    </tr>

    <!-- Footer -->
    <tr>
      <td style="background-color: ${emailColors.muted}; border-top: 1px solid ${emailColors.border}; padding: 16px; text-align: center;">
        <p style="font-family: ${fontFamily}; font-size: 12px; color: ${emailColors.mutedForeground}; margin: 0;">
          Average setup time: 4 minutes
        </p>
      </td>
    </tr>
  `
  return emailWrapper(content, "Quick Start Guide - Wilmo")
}

function stepItemHtml(number: number, active: boolean, title: string, description: string): string {
  const bgColor = active ? emailColors.primary : emailColors.muted
  const textColor = active ? emailColors.primaryForeground : emailColors.mutedForeground
  return `<tr>
    <td style="padding-bottom: 16px;">
      <table role="presentation" cellspacing="0" cellpadding="0" border="0">
        <tr>
          <td width="32" valign="top">
            <div style="width: 32px; height: 32px; border-radius: 16px; background-color: ${bgColor}; text-align: center; line-height: 32px; font-family: ${fontFamily}; font-size: 14px; font-weight: 600; color: ${textColor};">${number}</div>
          </td>
          <td style="padding-left: 12px; padding-top: 4px;">
            <p style="font-family: ${fontFamily}; font-size: 14px; font-weight: 500; color: ${emailColors.foreground}; margin: 0;">${title}</p>
            <p style="font-family: ${fontFamily}; font-size: 12px; color: ${emailColors.mutedForeground}; margin: 2px 0 0 0;">${description}</p>
          </td>
        </tr>
      </table>
    </td>
  </tr>`
}

export function generateVipWelcomeEmailHtml(): string {
  const content = `
    <!-- Header -->
    <tr>
      <td style="background: linear-gradient(135deg, ${emailColors.primary} 0%, ${emailColors.primary}cc 100%); padding: 32px; text-align: center;">
        <div style="width: 48px; height: 48px; border-radius: 24px; background-color: rgba(255,255,255,0.2); display: inline-block; text-align: center; line-height: 48px; margin-bottom: 12px;">
          ${iconHtml("award", 24, emailColors.primaryForeground)}
        </div>
        <h1 style="font-family: ${serifFontFamily}; font-size: 28px; font-weight: 500; color: ${emailColors.primaryForeground}; margin: 0;">
          Welcome, VIP
        </h1>
        <p style="font-family: ${fontFamily}; font-size: 14px; color: rgba(255,255,255,0.8); margin: 8px 0 0 0;">
          Enterprise Plan Activated
        </p>
      </td>
    </tr>

    <!-- Body -->
    <tr>
      <td style="background-color: ${emailColors.cardBackground}; padding: 32px;" class="mobile-padding">
        <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%">
          <!-- Dedicated Team Box -->
          <tr>
            <td style="padding-bottom: 24px;">
              <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%" style="background-color: ${emailColors.primary}08; border: 1px solid ${emailColors.primary}20; border-radius: 4px;">
                <tr>
                  <td style="padding: 16px;">
                    <p style="font-family: ${fontFamily}; font-size: 16px; font-weight: 600; color: ${emailColors.foreground}; margin: 0 0 12px 0;">Your Dedicated Team</p>
                    <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%">
                      <tr>
                        <td style="padding: 4px 0;">
                          <table role="presentation" cellspacing="0" cellpadding="0" border="0">
                            <tr>
                              <td width="20" style="color: ${emailColors.primary};">${iconHtml("users", 14)}</td>
                              <td style="font-family: ${fontFamily}; font-size: 14px; color: ${emailColors.mutedForeground}; padding-left: 8px;">Sarah Chen - Account Manager</td>
                            </tr>
                          </table>
                        </td>
                      </tr>
                      <tr>
                        <td style="padding: 4px 0;">
                          <table role="presentation" cellspacing="0" cellpadding="0" border="0">
                            <tr>
                              <td width="20" style="color: ${emailColors.primary};">${iconHtml("settings", 14)}</td>
                              <td style="font-family: ${fontFamily}; font-size: 14px; color: ${emailColors.mutedForeground}; padding-left: 8px;">Mike Johnson - Technical Lead</td>
                            </tr>
                          </table>
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Benefits -->
          <tr>
            <td style="padding-bottom: 24px;">
              <p style="font-family: ${fontFamily}; font-size: 16px; font-weight: 600; color: ${emailColors.foreground}; margin: 0 0 12px 0;">Your Enterprise Benefits</p>
              <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%">
                ${benefitItemHtml("shield", "Priority 24/7 support")}
                ${benefitItemHtml("star", "Custom AI training")}
                ${benefitItemHtml("users", "Dedicated success manager")}
                ${benefitItemHtml("trending", "Advanced analytics")}
              </table>
            </td>
          </tr>

          <!-- CTA Buttons -->
          <tr>
            <td style="padding-bottom: 12px;">
              ${buttonHtml("Schedule Kickoff Call &rarr;")}
            </td>
          </tr>
          <tr>
            <td>
              ${outlineButtonHtml("Access Dashboard")}
            </td>
          </tr>
        </table>
      </td>
    </tr>

    <!-- Footer -->
    <tr>
      <td style="background-color: ${emailColors.cardBackground}; border-top: 1px solid ${emailColors.border}; padding: 16px; text-align: center;">
        <p style="font-family: ${fontFamily}; font-size: 12px; color: ${emailColors.mutedForeground}; margin: 0;">
          Direct line: enterprise@wilmo.ai
        </p>
      </td>
    </tr>
  `
  return emailWrapper(content, "Welcome VIP - Wilmo Enterprise")
}

function benefitItemHtml(icon: string, text: string): string {
  return `<tr>
    <td style="padding: 4px 0;">
      <table role="presentation" cellspacing="0" cellpadding="0" border="0">
        <tr>
          <td width="20" style="color: ${emailColors.primary};">${iconHtml(icon, 14)}</td>
          <td style="font-family: ${fontFamily}; font-size: 14px; color: ${emailColors.foreground}; padding-left: 8px;">${text}</td>
        </tr>
      </table>
    </td>
  </tr>`
}

// ============================================
// ONBOARDING SERIES TEMPLATES
// ============================================

export function generateOnboardingDay1EmailHtml(): string {
  const content = `
    <!-- Header -->
    <tr>
      <td style="background: linear-gradient(135deg, ${emailColors.primary} 0%, ${emailColors.primary}cc 100%); padding: 24px;">
        <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%">
          <tr>
            <td>
              ${logoHtml(32, true)}
            </td>
            <td align="right">
              <span style="font-family: ${fontFamily}; font-size: 12px; color: rgba(255,255,255,0.8); background-color: rgba(255,255,255,0.2); padding: 4px 8px; border-radius: 4px;">Day 1 of 7</span>
            </td>
          </tr>
          <tr>
            <td colspan="2" style="padding-top: 16px;">
              <h1 style="font-family: ${serifFontFamily}; font-size: 24px; font-weight: 500; color: ${emailColors.primaryForeground}; margin: 0;">
                Let's Get You Started
              </h1>
            </td>
          </tr>
        </table>
      </td>
    </tr>

    <!-- Body -->
    <tr>
      <td style="background-color: ${emailColors.cardBackground}; padding: 32px;" class="mobile-padding">
        <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%">
          <!-- Icon -->
          <tr>
            <td style="padding-bottom: 16px;">
              <div style="width: 48px; height: 48px; border-radius: 4px; background-color: ${emailColors.primary}15; text-align: center; line-height: 48px;">
                ${iconHtml("rocket", 24)}
              </div>
            </td>
          </tr>

          <!-- Title -->
          <tr>
            <td style="padding-bottom: 8px;">
              <h2 style="font-family: ${fontFamily}; font-size: 16px; font-weight: 600; color: ${emailColors.foreground}; margin: 0;">Connect Your First Channel</h2>
            </td>
          </tr>

          <!-- Description -->
          <tr>
            <td style="padding-bottom: 16px;">
              <p style="font-family: ${fontFamily}; font-size: 14px; color: ${emailColors.mutedForeground}; line-height: 1.6; margin: 0;">
                Start automating support by connecting your email, chat, or helpdesk.
              </p>
            </td>
          </tr>

          <!-- Steps -->
          <tr>
            <td style="padding-bottom: 24px;">
              <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%">
                ${onboardingStepHtml(1, true, "Go to Settings → Channels")}
                ${onboardingStepHtml(2, false, "Select your platform")}
                ${onboardingStepHtml(3, false, "Follow the setup wizard")}
              </table>
            </td>
          </tr>

          <!-- CTA -->
          <tr>
            <td>
              ${buttonHtml("Connect Channel")}
            </td>
          </tr>
        </table>
      </td>
    </tr>

    <!-- Footer -->
    <tr>
      <td style="background-color: ${emailColors.cardBackground}; border-top: 1px solid ${emailColors.border}; padding: 16px;">
        <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%">
          <tr>
            <td>
              <span style="font-family: ${fontFamily}; font-size: 12px; color: ${emailColors.mutedForeground};">Step 1 of 3</span>
            </td>
            <td align="right">
              ${progressDotsHtml(1, 3)}
            </td>
          </tr>
        </table>
      </td>
    </tr>
  `
  return emailWrapper(content, "Day 1: Connect Your Channel - Wilmo")
}

export function generateOnboardingDay3EmailHtml(): string {
  const content = `
    <!-- Header -->
    <tr>
      <td style="background: linear-gradient(135deg, ${emailColors.primary} 0%, ${emailColors.primary}cc 100%); padding: 24px;">
        <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%">
          <tr>
            <td>
              ${logoHtml(32, true)}
            </td>
            <td align="right">
              <span style="font-family: ${fontFamily}; font-size: 12px; color: rgba(255,255,255,0.8); background-color: rgba(255,255,255,0.2); padding: 4px 8px; border-radius: 4px;">Day 3 of 7</span>
            </td>
          </tr>
          <tr>
            <td colspan="2" style="padding-top: 16px;">
              <h1 style="font-family: ${serifFontFamily}; font-size: 24px; font-weight: 500; color: ${emailColors.primaryForeground}; margin: 0;">
                Train Your AI Agent
              </h1>
            </td>
          </tr>
        </table>
      </td>
    </tr>

    <!-- Body -->
    <tr>
      <td style="background-color: ${emailColors.cardBackground}; padding: 32px;" class="mobile-padding">
        <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%">
          <!-- Icon -->
          <tr>
            <td style="padding-bottom: 16px;">
              <div style="width: 48px; height: 48px; border-radius: 4px; background-color: ${emailColors.primary}15; text-align: center; line-height: 48px;">
                ${iconHtml("zap", 24)}
              </div>
            </td>
          </tr>

          <!-- Title -->
          <tr>
            <td style="padding-bottom: 8px;">
              <h2 style="font-family: ${fontFamily}; font-size: 16px; font-weight: 600; color: ${emailColors.foreground}; margin: 0;">Add Your Knowledge Base</h2>
            </td>
          </tr>

          <!-- Description -->
          <tr>
            <td style="padding-bottom: 16px;">
              <p style="font-family: ${fontFamily}; font-size: 14px; color: ${emailColors.mutedForeground}; line-height: 1.6; margin: 0;">
                Help Wilmo understand your products, policies, and common questions.
              </p>
            </td>
          </tr>

          <!-- Quick Wins Box -->
          <tr>
            <td style="padding-bottom: 24px;">
              <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%" style="background-color: ${emailColors.muted}; border-radius: 4px;">
                <tr>
                  <td style="padding: 16px;">
                    <p style="font-family: ${fontFamily}; font-size: 14px; font-weight: 600; color: ${emailColors.foreground}; margin: 0 0 12px 0;">Quick Wins</p>
                    <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%">
                      ${simpleCheckItem("Upload FAQ documents")}
                      ${simpleCheckItem("Import past conversations")}
                      ${simpleCheckItem("Connect product catalog")}
                    </table>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- CTA -->
          <tr>
            <td>
              ${buttonHtml("Train Your Agent")}
            </td>
          </tr>
        </table>
      </td>
    </tr>

    <!-- Footer -->
    <tr>
      <td style="background-color: ${emailColors.cardBackground}; border-top: 1px solid ${emailColors.border}; padding: 16px;">
        <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%">
          <tr>
            <td>
              <span style="font-family: ${fontFamily}; font-size: 12px; color: ${emailColors.mutedForeground};">Step 2 of 3</span>
            </td>
            <td align="right">
              ${progressDotsHtml(2, 3)}
            </td>
          </tr>
        </table>
      </td>
    </tr>
  `
  return emailWrapper(content, "Day 3: Train Your Agent - Wilmo")
}

export function generateOnboardingDay7EmailHtml(): string {
  const content = `
    <!-- Header -->
    <tr>
      <td style="background: linear-gradient(135deg, ${emailColors.primary} 0%, ${emailColors.primary}cc 100%); padding: 24px;">
        <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%">
          <tr>
            <td>
              ${logoHtml(32, true)}
            </td>
            <td align="right">
              <span style="font-family: ${fontFamily}; font-size: 12px; color: rgba(255,255,255,0.8); background-color: rgba(255,255,255,0.2); padding: 4px 8px; border-radius: 4px;">Day 7 of 7</span>
            </td>
          </tr>
          <tr>
            <td colspan="2" style="padding-top: 16px;">
              <h1 style="font-family: ${serifFontFamily}; font-size: 24px; font-weight: 500; color: ${emailColors.primaryForeground}; margin: 0;">
                You're Ready to Go Live!
              </h1>
            </td>
          </tr>
        </table>
      </td>
    </tr>

    <!-- Body -->
    <tr>
      <td style="background-color: ${emailColors.cardBackground}; padding: 32px;" class="mobile-padding">
        <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%">
          <!-- Icon -->
          <tr>
            <td style="padding-bottom: 16px;">
              <div style="width: 48px; height: 48px; border-radius: 4px; background-color: ${emailColors.primary}15; text-align: center; line-height: 48px;">
                ${iconHtml("star", 24)}
              </div>
            </td>
          </tr>

          <!-- Title -->
          <tr>
            <td style="padding-bottom: 8px;">
              <h2 style="font-family: ${fontFamily}; font-size: 16px; font-weight: 600; color: ${emailColors.foreground}; margin: 0;">Launch Your AI Support</h2>
            </td>
          </tr>

          <!-- Description -->
          <tr>
            <td style="padding-bottom: 16px;">
              <p style="font-family: ${fontFamily}; font-size: 14px; color: ${emailColors.mutedForeground}; line-height: 1.6; margin: 0;">
                Your agent is trained and ready. Enable automation to start resolving tickets.
              </p>
            </td>
          </tr>

          <!-- Expected Results Box -->
          <tr>
            <td style="padding-bottom: 24px;">
              <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%" style="background-color: ${emailColors.primary}08; border: 1px solid ${emailColors.primary}20; border-radius: 4px;">
                <tr>
                  <td style="padding: 16px;">
                    <p style="font-family: ${fontFamily}; font-size: 14px; font-weight: 600; color: ${emailColors.foreground}; margin: 0 0 12px 0;">
                      ${iconHtml("trending", 14)} Expected Results
                    </p>
                    <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%">
                      <tr>
                        <td width="50%" style="text-align: center; padding: 8px;">
                          <p style="font-family: ${serifFontFamily}; font-size: 28px; font-weight: 500; color: ${emailColors.primary}; margin: 0;">90%</p>
                          <p style="font-family: ${fontFamily}; font-size: 12px; color: ${emailColors.mutedForeground}; margin: 4px 0 0 0;">Auto-resolved</p>
                        </td>
                        <td width="50%" style="text-align: center; padding: 8px;">
                          <p style="font-family: ${serifFontFamily}; font-size: 28px; font-weight: 500; color: ${emailColors.primary}; margin: 0;">&lt;30s</p>
                          <p style="font-family: ${fontFamily}; font-size: 12px; color: ${emailColors.mutedForeground}; margin: 4px 0 0 0;">Response time</p>
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- CTA -->
          <tr>
            <td>
              ${buttonHtml("Go Live Now ⚡")}
            </td>
          </tr>
        </table>
      </td>
    </tr>

    <!-- Footer -->
    <tr>
      <td style="background-color: ${emailColors.cardBackground}; border-top: 1px solid ${emailColors.border}; padding: 16px;">
        <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%">
          <tr>
            <td>
              <span style="font-family: ${fontFamily}; font-size: 12px; color: ${emailColors.mutedForeground};">Step 3 of 3</span>
            </td>
            <td align="right">
              ${progressDotsHtml(3, 3)}
            </td>
          </tr>
        </table>
      </td>
    </tr>
  `
  return emailWrapper(content, "Day 7: Go Live! - Wilmo")
}

function onboardingStepHtml(number: number, active: boolean, text: string): string {
  const bgColor = active ? emailColors.primary : emailColors.muted
  const textColor = active ? emailColors.primaryForeground : emailColors.mutedForeground
  return `<tr>
    <td style="padding: 4px 0;">
      <table role="presentation" cellspacing="0" cellpadding="0" border="0">
        <tr>
          <td width="24" valign="middle">
            <div style="width: 24px; height: 24px; border-radius: 12px; background-color: ${bgColor}; text-align: center; line-height: 24px; font-family: ${fontFamily}; font-size: 12px; font-weight: 600; color: ${textColor};">${number}</div>
          </td>
          <td style="padding-left: 8px; font-family: ${fontFamily}; font-size: 14px; color: ${emailColors.foreground};">${text}</td>
        </tr>
      </table>
    </td>
  </tr>`
}

function progressDotsHtml(current: number, total: number): string {
  let dots = ""
  for (let i = 1; i <= total; i++) {
    const bgColor = i <= current ? emailColors.primary : emailColors.muted
    dots += `<td width="32" style="padding: 0 2px;"><div style="height: 4px; background-color: ${bgColor}; border-radius: 2px;"></div></td>`
  }
  return `<table role="presentation" cellspacing="0" cellpadding="0" border="0"><tr>${dots}</tr></table>`
}

// ============================================
// FEATURE ANNOUNCEMENT TEMPLATES
// ============================================

export function generateFeatureAnnouncementHtml(): string {
  const content = `
    <!-- Header -->
    <tr>
      <td style="background-color: ${emailColors.cardBackground}; padding: 24px; border-bottom: 1px solid ${emailColors.border};">
        <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%">
          <tr>
            <td>
              ${logoHtml(40)}
            </td>
            <td align="right">
              <span style="font-family: ${fontFamily}; font-size: 12px; font-weight: 500; color: ${emailColors.primary}; background-color: ${emailColors.primary}15; padding: 4px 8px; border-radius: 4px;">New Feature</span>
            </td>
          </tr>
        </table>
      </td>
    </tr>

    <!-- Hero -->
    <tr>
      <td style="background-color: ${emailColors.cardBackground}; padding: 32px;" class="mobile-padding">
        <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%">
          <tr>
            <td style="background: linear-gradient(135deg, ${emailColors.primary} 0%, ${emailColors.primary}cc 100%); border-radius: 4px; padding: 32px; text-align: center;">
              <div style="font-size: 48px; margin-bottom: 16px;">${iconHtml("gift", 48, emailColors.primaryForeground)}</div>
              <h1 style="font-family: ${serifFontFamily}; font-size: 24px; font-weight: 500; color: ${emailColors.primaryForeground}; margin: 0 0 8px 0;">
                Introducing Smart Escalation
              </h1>
              <p style="font-family: ${fontFamily}; font-size: 14px; color: rgba(255,255,255,0.8); margin: 0;">
                AI-powered routing to the right team member
              </p>
            </td>
          </tr>
        </table>
      </td>
    </tr>

    <!-- Content -->
    <tr>
      <td style="background-color: ${emailColors.cardBackground}; padding: 0 32px 32px 32px;" class="mobile-padding">
        <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%">
          <tr>
            <td>
              <h2 style="font-family: ${fontFamily}; font-size: 18px; font-weight: 600; color: ${emailColors.foreground}; margin: 0 0 12px 0;">What's New</h2>
              <p style="font-family: ${fontFamily}; font-size: 14px; color: ${emailColors.mutedForeground}; line-height: 1.6; margin: 0 0 24px 0;">
                Wilmo now intelligently routes complex tickets to your human agents with full context and suggested responses.
              </p>
            </td>
          </tr>

          <!-- Feature list -->
          <tr>
            <td style="padding-bottom: 24px;">
              <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%">
                ${featureItemHtml("zap", "Instant Handoff", "Seamless transition with full conversation history")}
                ${featureItemHtml("users", "Team Routing", "Route to specialized teams based on issue type")}
                ${featureItemHtml("star", "AI Suggestions", "Get draft responses for faster resolution")}
              </table>
            </td>
          </tr>

          <!-- CTA -->
          <tr>
            <td>
              ${buttonHtml("Try It Now &rarr;")}
            </td>
          </tr>
        </table>
      </td>
    </tr>

    <!-- Footer -->
    <tr>
      <td style="background-color: ${emailColors.cardBackground}; border-top: 1px solid ${emailColors.border}; padding: 16px; text-align: center;">
        <p style="font-family: ${fontFamily}; font-size: 12px; color: ${emailColors.mutedForeground}; margin: 0;">
          Available on Pro and Enterprise plans
        </p>
      </td>
    </tr>
  `
  return emailWrapper(content, "New Feature: Smart Escalation - Wilmo")
}

function featureItemHtml(icon: string, title: string, description: string): string {
  return `<tr>
    <td style="padding-bottom: 16px;">
      <table role="presentation" cellspacing="0" cellpadding="0" border="0">
        <tr>
          <td width="32" valign="top">
            <div style="width: 32px; height: 32px; border-radius: 4px; background-color: ${emailColors.primary}15; text-align: center; line-height: 32px;">
              ${iconHtml(icon, 16)}
            </div>
          </td>
          <td style="padding-left: 12px;">
            <p style="font-family: ${fontFamily}; font-size: 14px; font-weight: 600; color: ${emailColors.foreground}; margin: 0;">${title}</p>
            <p style="font-family: ${fontFamily}; font-size: 12px; color: ${emailColors.mutedForeground}; margin: 2px 0 0 0;">${description}</p>
          </td>
        </tr>
      </table>
    </td>
  </tr>`
}

export function generateSlackIntegrationEmailHtml(): string {
  const content = `
    <!-- Header -->
    <tr>
      <td style="background-color: ${emailColors.cardBackground}; padding: 24px; border-bottom: 1px solid ${emailColors.border};">
        <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%">
          <tr>
            <td>
              ${logoHtml(40)}
            </td>
            <td align="right">
              <span style="font-family: ${fontFamily}; font-size: 12px; font-weight: 500; color: ${emailColors.primary}; background-color: ${emailColors.primary}15; padding: 4px 8px; border-radius: 4px;">Integration</span>
            </td>
          </tr>
        </table>
      </td>
    </tr>

    <!-- Hero -->
    <tr>
      <td style="background-color: ${emailColors.cardBackground}; padding: 24px;" class="mobile-padding">
        <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%">
          <tr>
            <td style="background: linear-gradient(135deg, ${emailColors.primary} 0%, ${emailColors.primary}cc 100%); border-radius: 4px; padding: 32px; text-align: center;">
              <div style="width: 56px; height: 56px; border-radius: 28px; background-color: rgba(255,255,255,0.2); display: inline-block; text-align: center; line-height: 56px; margin-bottom: 16px;">
                ${iconHtml("message", 28, emailColors.primaryForeground)}
              </div>
              <h1 style="font-family: ${serifFontFamily}; font-size: 24px; font-weight: 500; color: ${emailColors.primaryForeground}; margin: 0 0 8px 0;">
                New: Slack Integration
              </h1>
              <p style="font-family: ${fontFamily}; font-size: 14px; color: rgba(255,255,255,0.8); margin: 0;">
                Handle support tickets right from Slack
              </p>
            </td>
          </tr>
        </table>
      </td>
    </tr>

    <!-- Content -->
    <tr>
      <td style="background-color: ${emailColors.cardBackground}; padding: 0 24px 24px 24px;" class="mobile-padding">
        <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%">
          <tr>
            <td>
              <h2 style="font-family: ${fontFamily}; font-size: 16px; font-weight: 600; color: ${emailColors.foreground}; margin: 0 0 8px 0;">Connect Your Workspace</h2>
              <p style="font-family: ${fontFamily}; font-size: 14px; color: ${emailColors.mutedForeground}; line-height: 1.6; margin: 0 0 24px 0;">
                Get instant notifications, respond to tickets, and collaborate with your team without leaving Slack.
              </p>
            </td>
          </tr>

          <!-- Features Box -->
          <tr>
            <td style="padding-bottom: 24px;">
              <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%" style="background-color: ${emailColors.muted}; border-radius: 4px;">
                <tr>
                  <td style="padding: 16px;">
                    <p style="font-family: ${fontFamily}; font-size: 14px; font-weight: 600; color: ${emailColors.foreground}; margin: 0 0 12px 0;">Key Features</p>
                    <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%">
                      ${benefitItemHtml("bell", "Real-time ticket alerts")}
                      ${benefitItemHtml("message", "Reply directly from channels")}
                      ${benefitItemHtml("users", "Team collaboration tools")}
                    </table>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- CTA -->
          <tr>
            <td>
              ${buttonHtml("Connect Slack &rarr;")}
            </td>
          </tr>
        </table>
      </td>
    </tr>

    <!-- Footer -->
    <tr>
      <td style="background-color: ${emailColors.cardBackground}; border-top: 1px solid ${emailColors.border}; padding: 16px; text-align: center;">
        <p style="font-family: ${fontFamily}; font-size: 12px; color: ${emailColors.mutedForeground}; margin: 0;">
          Takes less than 2 minutes to set up
        </p>
      </td>
    </tr>
  `
  return emailWrapper(content, "New: Slack Integration - Wilmo")
}

export function generateSecurityUpdateEmailHtml(): string {
  const content = `
    <!-- Header -->
    <tr>
      <td style="background-color: ${emailColors.cardBackground}; padding: 24px; border-bottom: 1px solid ${emailColors.border};">
        <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%">
          <tr>
            <td>
              ${logoHtml(40)}
            </td>
            <td align="right">
              <span style="font-family: ${fontFamily}; font-size: 12px; font-weight: 500; color: ${emailColors.primary}; background-color: ${emailColors.primary}15; padding: 4px 8px; border-radius: 4px;">Security</span>
            </td>
          </tr>
        </table>
      </td>
    </tr>

    <!-- Hero -->
    <tr>
      <td style="background-color: ${emailColors.cardBackground}; padding: 24px;" class="mobile-padding">
        <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%">
          <tr>
            <td style="background: linear-gradient(135deg, ${emailColors.primary} 0%, ${emailColors.primary}cc 100%); border-radius: 4px; padding: 32px; text-align: center;">
              <div style="width: 56px; height: 56px; border-radius: 28px; background-color: rgba(255,255,255,0.2); display: inline-block; text-align: center; line-height: 56px; margin-bottom: 16px;">
                ${iconHtml("shield", 28, emailColors.primaryForeground)}
              </div>
              <h1 style="font-family: ${serifFontFamily}; font-size: 24px; font-weight: 500; color: ${emailColors.primaryForeground}; margin: 0 0 8px 0;">
                Enhanced Security Suite
              </h1>
              <p style="font-family: ${fontFamily}; font-size: 14px; color: rgba(255,255,255,0.8); margin: 0;">
                Enterprise-grade protection for your data
              </p>
            </td>
          </tr>
        </table>
      </td>
    </tr>

    <!-- Content -->
    <tr>
      <td style="background-color: ${emailColors.cardBackground}; padding: 0 24px 24px 24px;" class="mobile-padding">
        <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%">
          <tr>
            <td>
              <h2 style="font-family: ${fontFamily}; font-size: 16px; font-weight: 600; color: ${emailColors.foreground}; margin: 0 0 8px 0;">Your Data, Protected</h2>
              <p style="font-family: ${fontFamily}; font-size: 14px; color: ${emailColors.mutedForeground}; line-height: 1.6; margin: 0 0 24px 0;">
                We've upgraded our security infrastructure with new features to keep your customer data safe.
              </p>
            </td>
          </tr>

          <!-- Security Items -->
          <tr>
            <td style="padding-bottom: 24px;">
              <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%">
                ${securityItemHtml("SOC 2 Type II Certified", "Verified by independent auditors")}
                ${securityItemHtml("End-to-End Encryption", "All data encrypted at rest and in transit")}
                ${securityItemHtml("Single Sign-On (SSO)", "SAML 2.0 and OAuth support")}
              </table>
            </td>
          </tr>

          <!-- CTA -->
          <tr>
            <td>
              ${buttonHtml("View Security Center &rarr;")}
            </td>
          </tr>
        </table>
      </td>
    </tr>

    <!-- Footer -->
    <tr>
      <td style="background-color: ${emailColors.cardBackground}; border-top: 1px solid ${emailColors.border}; padding: 16px; text-align: center;">
        <p style="font-family: ${fontFamily}; font-size: 12px; color: ${emailColors.mutedForeground}; margin: 0;">
          Questions? Contact security@wilmo.ai
        </p>
      </td>
    </tr>
  `
  return emailWrapper(content, "Enhanced Security Suite - Wilmo")
}

function securityItemHtml(title: string, description: string): string {
  return `<tr>
    <td style="padding-bottom: 12px;">
      <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%" style="background-color: ${emailColors.primary}08; border: 1px solid ${emailColors.primary}20; border-radius: 4px;">
        <tr>
          <td style="padding: 12px;">
            <table role="presentation" cellspacing="0" cellpadding="0" border="0">
              <tr>
                <td width="20" valign="top" style="padding-top: 2px;">
                  <span style="color: ${emailColors.green};">&#10003;</span>
                </td>
                <td style="padding-left: 12px;">
                  <p style="font-family: ${fontFamily}; font-size: 14px; font-weight: 500; color: ${emailColors.foreground}; margin: 0;">${title}</p>
                  <p style="font-family: ${fontFamily}; font-size: 12px; color: ${emailColors.mutedForeground}; margin: 2px 0 0 0;">${description}</p>
                </td>
              </tr>
            </table>
          </td>
        </tr>
      </table>
    </td>
  </tr>`
}

// ============================================
// RE-ENGAGEMENT TEMPLATES
// ============================================

export function generateWeMissYouEmailHtml(): string {
  const content = `
    <!-- Header -->
    <tr>
      <td style="background-color: ${emailColors.cardBackground}; padding: 24px; border-bottom: 1px solid ${emailColors.border};">
        ${logoHtml(40)}
      </td>
    </tr>

    <!-- Body -->
    <tr>
      <td style="background-color: ${emailColors.cardBackground}; padding: 32px; text-align: center;" class="mobile-padding">
        <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%">
          <!-- Icon -->
          <tr>
            <td align="center" style="padding-bottom: 24px;">
              <div style="width: 64px; height: 64px; border-radius: 32px; background-color: ${emailColors.muted}; display: inline-block; text-align: center; line-height: 64px;">
                ${iconHtml("heart", 32, emailColors.mutedForeground)}
              </div>
            </td>
          </tr>

          <!-- Title -->
          <tr>
            <td style="padding-bottom: 12px;">
              <h1 style="font-family: ${serifFontFamily}; font-size: 28px; font-weight: 500; color: ${emailColors.foreground}; margin: 0;">
                We Miss You!
              </h1>
            </td>
          </tr>

          <!-- Description -->
          <tr>
            <td style="padding-bottom: 24px;">
              <p style="font-family: ${fontFamily}; font-size: 14px; color: ${emailColors.mutedForeground}; line-height: 1.6; margin: 0; max-width: 360px; margin-left: auto; margin-right: auto;">
                It's been a while since you logged in. Your AI agent is ready and waiting to help your customers.
              </p>
            </td>
          </tr>

          <!-- Updates box -->
          <tr>
            <td style="padding-bottom: 24px;">
              <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%" style="background-color: ${emailColors.muted}; border-radius: 4px;">
                <tr>
                  <td style="padding: 16px; text-align: left;">
                    <p style="font-family: ${fontFamily}; font-size: 14px; font-weight: 600; color: ${emailColors.foreground}; margin: 0 0 12px 0;">
                      ${iconHtml("clock", 14)} While you were away...
                    </p>
                    <ul style="font-family: ${fontFamily}; font-size: 14px; color: ${emailColors.mutedForeground}; margin: 0; padding-left: 20px; line-height: 1.8;">
                      <li>We improved response accuracy by 15%</li>
                      <li>Added 3 new integration options</li>
                      <li>Launched smart ticket categorization</li>
                    </ul>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- CTA -->
          <tr>
            <td>
              ${buttonHtml("Come Back")}
            </td>
          </tr>

          <!-- Help -->
          <tr>
            <td style="padding-top: 16px;">
              <p style="font-family: ${fontFamily}; font-size: 12px; color: ${emailColors.mutedForeground}; margin: 0;">
                Need help? Our team is here for you.
              </p>
            </td>
          </tr>
        </table>
      </td>
    </tr>

    <!-- Footer -->
    <tr>
      <td style="background-color: ${emailColors.muted}; border-top: 1px solid ${emailColors.border}; padding: 16px; text-align: center;">
        <p style="font-family: ${fontFamily}; font-size: 12px; color: ${emailColors.mutedForeground}; margin: 0;">
          You're receiving this because you signed up for Wilmo
        </p>
      </td>
    </tr>
  `
  return emailWrapper(content, "We Miss You! - Wilmo")
}

export function generateWinBackOfferEmailHtml(): string {
  const content = `
    <!-- Header -->
    <tr>
      <td style="background: linear-gradient(135deg, ${emailColors.primary} 0%, ${emailColors.primary}cc 100%); padding: 32px; text-align: center;">
        ${logoHtml(40, true)}
        <span style="display: inline-block; font-family: ${fontFamily}; font-size: 12px; font-weight: 500; color: ${emailColors.primaryForeground}; background-color: rgba(255,255,255,0.2); padding: 4px 12px; border-radius: 12px; margin: 12px 0;">Special Offer</span>
        <h1 style="font-family: ${serifFontFamily}; font-size: 28px; font-weight: 500; color: ${emailColors.primaryForeground}; margin: 8px 0 0 0;">
          Come Back & Save 30%
        </h1>
      </td>
    </tr>

    <!-- Body -->
    <tr>
      <td style="background-color: ${emailColors.cardBackground}; padding: 32px; text-align: center;" class="mobile-padding">
        <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%">
          <!-- Coupon -->
          <tr>
            <td style="padding-bottom: 24px;">
              <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%" style="background-color: ${emailColors.primary}08; border: 2px dashed ${emailColors.primary}40; border-radius: 4px;">
                <tr>
                  <td style="padding: 16px; text-align: center;">
                    <p style="font-family: ${fontFamily}; font-size: 12px; font-weight: 600; color: ${emailColors.primary}; margin: 0 0 4px 0; letter-spacing: 0.5px;">YOUR EXCLUSIVE CODE</p>
                    <p style="font-family: 'Courier New', monospace; font-size: 28px; font-weight: bold; color: ${emailColors.primary}; margin: 0;">COMEBACK30</p>
                    <p style="font-family: ${fontFamily}; font-size: 12px; color: ${emailColors.mutedForeground}; margin: 8px 0 0 0;">Valid for 7 days</p>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Message -->
          <tr>
            <td style="padding-bottom: 24px;">
              <h2 style="font-family: ${fontFamily}; font-size: 16px; font-weight: 600; color: ${emailColors.foreground}; margin: 0 0 8px 0;">We Want You Back</h2>
              <p style="font-family: ${fontFamily}; font-size: 14px; color: ${emailColors.mutedForeground}; line-height: 1.6; margin: 0;">
                Use this code to get 30% off your next 3 months. No strings attached.
              </p>
            </td>
          </tr>

          <!-- Benefits -->
          <tr>
            <td style="padding-bottom: 24px; text-align: left;">
              <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%">
                ${simpleCheckItem("All features included")}
                ${simpleCheckItem("Your data is still here")}
                ${simpleCheckItem("Cancel anytime")}
              </table>
            </td>
          </tr>

          <!-- CTA -->
          <tr>
            <td>
              ${buttonHtml("Claim Your Discount")}
            </td>
          </tr>
        </table>
      </td>
    </tr>

    <!-- Footer -->
    <tr>
      <td style="background-color: ${emailColors.cardBackground}; border-top: 1px solid ${emailColors.border}; padding: 16px; text-align: center;">
        <p style="font-family: ${fontFamily}; font-size: 12px; color: ${emailColors.mutedForeground}; margin: 0;">
          Offer expires in 7 days
        </p>
      </td>
    </tr>
  `
  return emailWrapper(content, "Come Back & Save 30% - Wilmo")
}

function simpleCheckItem(text: string): string {
  return `<tr>
    <td style="padding: 4px 0;">
      <table role="presentation" cellspacing="0" cellpadding="0" border="0">
        <tr>
          <td width="20" style="color: ${emailColors.primary};">&#10003;</td>
          <td style="font-family: ${fontFamily}; font-size: 14px; color: ${emailColors.foreground};">${text}</td>
        </tr>
      </table>
    </td>
  </tr>`
}

export function generateTrialExpiringEmailHtml(): string {
  const content = `
    <!-- Header -->
    <tr>
      <td style="background-color: ${emailColors.cardBackground}; padding: 24px; border-bottom: 1px solid ${emailColors.border};">
        <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%">
          <tr>
            <td>
              ${logoHtml(40)}
            </td>
            <td align="right">
              <span style="font-family: ${fontFamily}; font-size: 12px; font-weight: 500; color: ${emailColors.primary}; background-color: ${emailColors.primary}15; padding: 4px 8px; border-radius: 4px;">3 Days Left</span>
            </td>
          </tr>
        </table>
      </td>
    </tr>

    <!-- Body -->
    <tr>
      <td style="background-color: ${emailColors.cardBackground}; padding: 32px;" class="mobile-padding">
        <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%">
          <!-- Icon -->
          <tr>
            <td align="center" style="padding-bottom: 16px;">
              <div style="width: 56px; height: 56px; border-radius: 28px; background-color: ${emailColors.muted}; display: inline-block; text-align: center; line-height: 56px;">
                ${iconHtml("alert", 28, emailColors.mutedForeground)}
              </div>
            </td>
          </tr>

          <!-- Title -->
          <tr>
            <td style="text-align: center; padding-bottom: 8px;">
              <h1 style="font-family: ${serifFontFamily}; font-size: 24px; font-weight: 500; color: ${emailColors.foreground}; margin: 0;">
                Your Trial Ends Soon
              </h1>
            </td>
          </tr>

          <!-- Description -->
          <tr>
            <td style="text-align: center; padding-bottom: 24px;">
              <p style="font-family: ${fontFamily}; font-size: 14px; color: ${emailColors.mutedForeground}; line-height: 1.6; margin: 0;">
                Don't lose access to your AI support agent. Upgrade now to keep the momentum going.
              </p>
            </td>
          </tr>

          <!-- Progress Box -->
          <tr>
            <td style="padding-bottom: 24px;">
              <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%" style="background-color: ${emailColors.muted}; border-radius: 4px;">
                <tr>
                  <td style="padding: 16px;">
                    <p style="font-family: ${fontFamily}; font-size: 14px; font-weight: 600; color: ${emailColors.foreground}; margin: 0 0 12px 0;">Your Trial Progress</p>
                    <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%">
                      ${trialStatHtml("Tickets handled", "47")}
                      ${trialStatHtml("Auto-resolution rate", "89%", true)}
                      ${trialStatHtml("Time saved", "12 hours")}
                    </table>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- CTA Buttons -->
          <tr>
            <td style="padding-bottom: 12px;">
              ${buttonHtml("Upgrade Now &rarr;")}
            </td>
          </tr>
          <tr>
            <td>
              ${outlineButtonHtml("Extend My Trial")}
            </td>
          </tr>
        </table>
      </td>
    </tr>

    <!-- Footer -->
    <tr>
      <td style="background-color: ${emailColors.cardBackground}; border-top: 1px solid ${emailColors.border}; padding: 16px; text-align: center;">
        <p style="font-family: ${fontFamily}; font-size: 12px; color: ${emailColors.mutedForeground}; margin: 0;">
          Questions? Chat with us anytime
        </p>
      </td>
    </tr>
  `
  return emailWrapper(content, "Your Trial Ends Soon - Wilmo")
}

function trialStatHtml(label: string, value: string, highlight: boolean = false): string {
  const valueColor = highlight ? emailColors.primary : emailColors.foreground
  return `<tr>
    <td style="padding: 4px 0;">
      <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%">
        <tr>
          <td style="font-family: ${fontFamily}; font-size: 14px; color: ${emailColors.mutedForeground};">${label}</td>
          <td align="right" style="font-family: ${fontFamily}; font-size: 14px; font-weight: 500; color: ${valueColor};">${value}</td>
        </tr>
      </table>
    </td>
  </tr>`
}

// ============================================
// REPORT TEMPLATES
// ============================================

export function generateWeeklyDigestEmailHtml(): string {
  const content = `
    <!-- Header -->
    <tr>
      <td style="background-color: ${emailColors.cardBackground}; padding: 24px; border-bottom: 1px solid ${emailColors.border};">
        <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%">
          <tr>
            <td>
              ${logoHtml(32)}
            </td>
            <td align="right">
              <span style="font-family: ${fontFamily}; font-size: 12px; color: ${emailColors.mutedForeground};">Jan 13-19, 2025</span>
            </td>
          </tr>
          <tr>
            <td colspan="2" style="padding-top: 8px;">
              <p style="font-family: ${fontFamily}; font-size: 14px; color: ${emailColors.foreground}; margin: 0;">
                ${iconHtml("calendar", 14)} <strong style="font-family: ${serifFontFamily}; font-size: 18px;">Weekly Digest</strong>
              </p>
            </td>
          </tr>
        </table>
      </td>
    </tr>

    <!-- Stats -->
    <tr>
      <td style="background-color: ${emailColors.cardBackground}; padding: 24px;" class="mobile-padding">
        <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%">
          <tr>
            ${statBoxHtml("312", "Resolved")}
            <td width="12"></td>
            ${statBoxHtml("93%", "Auto")}
            <td width="12"></td>
            ${statBoxHtml("18s", "Avg Time")}
          </tr>
        </table>
      </td>
    </tr>

    <!-- Activity -->
    <tr>
      <td style="background-color: ${emailColors.cardBackground}; padding: 0 24px 24px 24px;" class="mobile-padding">
        <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%">
          <tr>
            <td>
              <h2 style="font-family: ${fontFamily}; font-size: 14px; font-weight: 600; color: ${emailColors.foreground}; margin: 0 0 12px 0;">This Week's Activity</h2>
            </td>
          </tr>
          ${activityBarHtml("Mon", 65, 52)}
          ${activityBarHtml("Tue", 80, 64)}
          ${activityBarHtml("Wed", 55, 44)}
          ${activityBarHtml("Thu", 70, 56)}
          ${activityBarHtml("Fri", 100, 96)}

          <!-- CTA -->
          <tr>
            <td style="padding-top: 24px;">
              ${buttonHtml("View Details &rarr;")}
            </td>
          </tr>
        </table>
      </td>
    </tr>

    <!-- Footer -->
    <tr>
      <td style="background-color: ${emailColors.cardBackground}; border-top: 1px solid ${emailColors.border}; padding: 16px; text-align: center;">
        <p style="font-family: ${fontFamily}; font-size: 12px; color: ${emailColors.mutedForeground}; margin: 0;">
          Sent every Monday at 9am
        </p>
      </td>
    </tr>
  `
  return emailWrapper(content, "Weekly Digest - Wilmo")
}

function activityBarHtml(day: string, percentage: number, count: number): string {
  return `<tr>
    <td style="padding: 6px 0;">
      <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%" style="background-color: ${emailColors.muted}30; border-radius: 4px;">
        <tr>
          <td width="40" style="padding: 8px 12px; font-family: ${fontFamily}; font-size: 12px; color: ${emailColors.mutedForeground};">${day}</td>
          <td style="padding: 8px 0;">
            <div style="height: 8px; background-color: ${emailColors.muted}; border-radius: 4px; overflow: hidden;">
              <div style="width: ${percentage}%; height: 100%; background-color: ${emailColors.primary}; border-radius: 4px;"></div>
            </div>
          </td>
          <td width="40" align="right" style="padding: 8px 12px; font-family: ${fontFamily}; font-size: 14px; font-weight: 500; color: ${emailColors.foreground};">${count}</td>
        </tr>
      </table>
    </td>
  </tr>`
}

export function generateMonthlyReportEmailHtml(): string {
  const content = `
    <!-- Header -->
    <tr>
      <td style="background-color: ${emailColors.primary}; padding: 32px;">
        <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%">
          <tr>
            <td>
              ${logoHtml(40, true)}
            </td>
            <td align="right">
              <span style="font-family: ${fontFamily}; font-size: 12px; color: rgba(255,255,255,0.8);">January 2025</span>
            </td>
          </tr>
          <tr>
            <td colspan="2" style="padding-top: 16px;">
              <h1 style="font-family: ${serifFontFamily}; font-size: 28px; font-weight: 500; color: ${emailColors.primaryForeground}; margin: 0;">
                Your Monthly Report
              </h1>
              <p style="font-family: ${fontFamily}; font-size: 14px; color: rgba(255,255,255,0.8); margin: 4px 0 0 0;">
                Here's how Wilmo performed this month
              </p>
            </td>
          </tr>
        </table>
      </td>
    </tr>

    <!-- Stats Grid -->
    <tr>
      <td style="background-color: ${emailColors.cardBackground}; padding: 24px;" class="mobile-padding">
        <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%">
          <tr>
            ${statBoxHtml("1,247", "Tickets Resolved")}
            <td width="16"></td>
            ${statBoxHtml("91%", "Auto-Resolution")}
          </tr>
          <tr><td colspan="3" height="16"></td></tr>
          <tr>
            ${statBoxHtml("24s", "Avg Response")}
            <td width="16"></td>
            ${statBoxHtml("4.9", "CSAT Score")}
          </tr>
        </table>
      </td>
    </tr>

    <!-- Highlights -->
    <tr>
      <td style="background-color: ${emailColors.cardBackground}; padding: 0 24px 24px 24px;" class="mobile-padding">
        <h2 style="font-family: ${fontFamily}; font-size: 16px; font-weight: 600; color: ${emailColors.foreground}; margin: 0 0 16px 0;">Highlights</h2>
        <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%">
          ${highlightItemHtml("trending", "Resolution rate up 12%", "Compared to last month", true)}
          ${highlightItemHtml("star", "Top category: Order Status", "423 inquiries handled", false)}
          ${highlightItemHtml("clock", "142 hours saved", "For your support team", false)}
        </table>

        <!-- CTA -->
        <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%" style="padding-top: 24px;">
          <tr>
            <td>
              ${buttonHtml("View Full Report &rarr;")}
            </td>
          </tr>
        </table>
      </td>
    </tr>

    <!-- Footer -->
    <tr>
      <td style="background-color: ${emailColors.cardBackground}; border-top: 1px solid ${emailColors.border}; padding: 16px; text-align: center;">
        <p style="font-family: ${fontFamily}; font-size: 12px; color: ${emailColors.mutedForeground}; margin: 0;">
          Reports are generated on the 1st of each month
        </p>
      </td>
    </tr>
  `
  return emailWrapper(content, "Monthly Report - Wilmo")
}

function highlightItemHtml(icon: string, title: string, description: string, highlighted: boolean): string {
  const bgColor = highlighted ? `${emailColors.primary}08` : emailColors.muted + "50"
  const borderColor = highlighted ? `${emailColors.primary}20` : "transparent"
  return `<tr>
    <td style="padding-bottom: 12px;">
      <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%" style="background-color: ${bgColor}; border: 1px solid ${borderColor}; border-radius: 4px;">
        <tr>
          <td style="padding: 12px;">
            <table role="presentation" cellspacing="0" cellpadding="0" border="0">
              <tr>
                <td width="20" valign="top" style="padding-top: 2px;">
                  ${iconHtml(icon, 16, highlighted ? emailColors.primary : emailColors.primary)}
                </td>
                <td style="padding-left: 12px;">
                  <p style="font-family: ${fontFamily}; font-size: 14px; font-weight: 500; color: ${emailColors.foreground}; margin: 0;">${title}</p>
                  <p style="font-family: ${fontFamily}; font-size: 12px; color: ${emailColors.mutedForeground}; margin: 2px 0 0 0;">${description}</p>
                </td>
              </tr>
            </table>
          </td>
        </tr>
      </table>
    </td>
  </tr>`
}

export function generateQuarterlySummaryEmailHtml(): string {
  const content = `
    <!-- Header -->
    <tr>
      <td style="background: linear-gradient(135deg, ${emailColors.primary} 0%, ${emailColors.primary}cc 100%); padding: 32px;">
        <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%">
          <tr>
            <td>
              ${logoHtml(40, true)}
            </td>
            <td align="right">
              <span style="font-family: ${fontFamily}; font-size: 12px; color: rgba(255,255,255,0.8); background-color: rgba(255,255,255,0.2); padding: 4px 8px; border-radius: 4px;">Q4 2024</span>
            </td>
          </tr>
          <tr>
            <td colspan="2" style="padding-top: 16px;">
              <p style="font-family: ${fontFamily}; font-size: 12px; color: rgba(255,255,255,0.8); margin: 0 0 4px 0; letter-spacing: 0.5px;">
                ${iconHtml("award", 14, emailColors.primaryForeground)} QUARTERLY REVIEW
              </p>
              <h1 style="font-family: ${serifFontFamily}; font-size: 28px; font-weight: 500; color: ${emailColors.primaryForeground}; margin: 0;">
                Your Q4 Impact Report
              </h1>
            </td>
          </tr>
        </table>
      </td>
    </tr>

    <!-- Quarter Totals -->
    <tr>
      <td style="background-color: ${emailColors.cardBackground}; padding: 24px;" class="mobile-padding">
        <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%" style="background-color: ${emailColors.primary}08; border: 1px solid ${emailColors.primary}20; border-radius: 4px;">
          <tr>
            <td style="padding: 16px;">
              <p style="font-family: ${fontFamily}; font-size: 14px; font-weight: 600; color: ${emailColors.foreground}; margin: 0 0 12px 0;">Quarter Totals</p>
              <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%">
                <tr>
                  <td width="50%" style="padding: 8px;">
                    <p style="font-family: ${serifFontFamily}; font-size: 32px; font-weight: 500; color: ${emailColors.primary}; margin: 0;">4,892</p>
                    <p style="font-family: ${fontFamily}; font-size: 12px; color: ${emailColors.mutedForeground}; margin: 4px 0 0 0;">Tickets Resolved</p>
                  </td>
                  <td width="50%" style="padding: 8px;">
                    <p style="font-family: ${serifFontFamily}; font-size: 32px; font-weight: 500; color: ${emailColors.primary}; margin: 0;">$47K</p>
                    <p style="font-family: ${fontFamily}; font-size: 12px; color: ${emailColors.mutedForeground}; margin: 4px 0 0 0;">Estimated Savings</p>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
        </table>
      </td>
    </tr>

    <!-- Quarter Over Quarter -->
    <tr>
      <td style="background-color: ${emailColors.cardBackground}; padding: 0 24px 24px 24px;" class="mobile-padding">
        <p style="font-family: ${fontFamily}; font-size: 14px; font-weight: 600; color: ${emailColors.foreground}; margin: 0 0 12px 0;">Quarter Over Quarter</p>
        <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%">
          ${quarterlyTrendHtml("trending", "Resolution Rate", "+18%")}
          ${quarterlyTrendHtml("clock", "Response Time", "-35%")}
          ${quarterlyTrendHtml("star", "CSAT Score", "+0.4")}
        </table>
      </td>
    </tr>

    <!-- Achievement -->
    <tr>
      <td style="background-color: ${emailColors.cardBackground}; padding: 0 24px 24px 24px;" class="mobile-padding">
        <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%" style="background-color: ${emailColors.primary}08; border: 1px solid ${emailColors.primary}20; border-radius: 4px;">
          <tr>
            <td style="padding: 16px;">
              <table role="presentation" cellspacing="0" cellpadding="0" border="0">
                <tr>
                  <td width="40" valign="middle">
                    <div style="width: 40px; height: 40px; border-radius: 20px; background-color: ${emailColors.primary}15; text-align: center; line-height: 40px;">
                      ${iconHtml("award", 20)}
                    </div>
                  </td>
                  <td style="padding-left: 12px;">
                    <p style="font-family: ${fontFamily}; font-size: 14px; font-weight: 600; color: ${emailColors.foreground}; margin: 0;">Top Performer</p>
                    <p style="font-family: ${fontFamily}; font-size: 12px; color: ${emailColors.mutedForeground}; margin: 2px 0 0 0;">Top 10% of Wilmo users this quarter</p>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
        </table>
      </td>
    </tr>

    <!-- CTA -->
    <tr>
      <td style="background-color: ${emailColors.cardBackground}; padding: 0 24px 24px 24px;" class="mobile-padding">
        ${buttonHtml("Download Full Report &rarr;")}
      </td>
    </tr>

    <!-- Footer -->
    <tr>
      <td style="background-color: ${emailColors.cardBackground}; border-top: 1px solid ${emailColors.border}; padding: 16px; text-align: center;">
        <p style="font-family: ${fontFamily}; font-size: 12px; color: ${emailColors.mutedForeground}; margin: 0;">
          Quarterly reports available in your dashboard
        </p>
      </td>
    </tr>
  `
  return emailWrapper(content, "Q4 Impact Report - Wilmo")
}

function quarterlyTrendHtml(icon: string, label: string, value: string): string {
  return `<tr>
    <td style="padding-bottom: 8px;">
      <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%" style="background-color: ${emailColors.muted}; border-radius: 4px;">
        <tr>
          <td style="padding: 12px;">
            <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%">
              <tr>
                <td>
                  <table role="presentation" cellspacing="0" cellpadding="0" border="0">
                    <tr>
                      <td width="20" style="color: ${emailColors.green};">${iconHtml(icon, 14, emailColors.green)}</td>
                      <td style="padding-left: 8px; font-family: ${fontFamily}; font-size: 14px; color: ${emailColors.foreground};">${label}</td>
                    </tr>
                  </table>
                </td>
                <td align="right" style="font-family: ${fontFamily}; font-size: 14px; font-weight: 500; color: ${emailColors.green};">${value}</td>
              </tr>
            </table>
          </td>
        </tr>
      </table>
    </td>
  </tr>`
}

// ============================================
// TEMPLATE REGISTRY
// ============================================

export type EmailTemplateType =
  | "welcome"
  | "quickstart"
  | "vip-welcome"
  | "onboarding-day1"
  | "onboarding-day3"
  | "onboarding-day7"
  | "feature-announcement"
  | "slack-integration"
  | "security-update"
  | "we-miss-you"
  | "win-back-offer"
  | "trial-expiring"
  | "weekly-digest"
  | "monthly-report"
  | "quarterly-summary"

export const emailTemplateGenerators: Record<EmailTemplateType, () => string> = {
  "welcome": generateWelcomeEmailHtml,
  "quickstart": generateQuickStartEmailHtml,
  "vip-welcome": generateVipWelcomeEmailHtml,
  "onboarding-day1": generateOnboardingDay1EmailHtml,
  "onboarding-day3": generateOnboardingDay3EmailHtml,
  "onboarding-day7": generateOnboardingDay7EmailHtml,
  "feature-announcement": generateFeatureAnnouncementHtml,
  "slack-integration": generateSlackIntegrationEmailHtml,
  "security-update": generateSecurityUpdateEmailHtml,
  "we-miss-you": generateWeMissYouEmailHtml,
  "win-back-offer": generateWinBackOfferEmailHtml,
  "trial-expiring": generateTrialExpiringEmailHtml,
  "weekly-digest": generateWeeklyDigestEmailHtml,
  "monthly-report": generateMonthlyReportEmailHtml,
  "quarterly-summary": generateQuarterlySummaryEmailHtml,
}

/**
 * Generate email HTML by template type
 */
export function generateEmailHtml(templateType: EmailTemplateType): string {
  const generator = emailTemplateGenerators[templateType]
  if (!generator) {
    throw new Error(`Unknown email template type: ${templateType}`)
  }
  return generator()
}

/**
 * Download HTML as a file
 */
export function downloadHtmlFile(html: string, filename: string): void {
  const blob = new Blob([html], { type: "text/html;charset=utf-8" })
  const url = URL.createObjectURL(blob)
  const link = document.createElement("a")
  link.href = url
  link.download = `${filename}.html`
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  URL.revokeObjectURL(url)
}
