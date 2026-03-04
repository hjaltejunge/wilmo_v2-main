import { redirect } from "next/navigation";

const CONFERENCE_SLIDES = [
  "conf-title",
  "conf-villads",
  "conf-wilmo-intro",
  "conf-traction",
  "conf-viamaja-intro",
  "conf-tickets-problem",
  "conf-expectations",
  "conf-costs",
  "conf-manual-ticket",
  "conf-chatgpt-problem",
  "conf-viamaja-results",
  "conf-wilmo-ticket",
  "conf-draft-mode",
  "conf-autopilot-timeline",
  "conf-live-demo-intro",
  "conf-qr",
  "conf-order-confirmation",
  "conf-send-message",
  "conf-countdown",
  "conf-backup",
  "conf-why-chatbots-fail",
  "conf-disclaimer",
  "conf-thank-you",
];

export default function ConferencePage() {
  redirect(`/showcase/slides/view?slides=${CONFERENCE_SLIDES.join(",")}`);
}
