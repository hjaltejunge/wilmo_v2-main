"use client"

import { Mail, Rocket, CheckCircle2, ArrowRight, Gift, Clock, Heart, Zap, Users, Star, TrendingUp, Sparkles, Shield, Crown, Bell, MessageSquare, BarChart3, AlertCircle, Target, Settings, RefreshCw, Calendar, Award } from "lucide-react"
import { WilmoLogo } from "./wilmo-logo"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { DownloadableBanner } from "./downloadable-banner"

export function EmailTemplates() {
  return (
    <section className="py-12 lg:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-sm bg-primary/10 flex items-center justify-center">
            <Mail className="w-5 h-5 text-primary" />
          </div>
          <h2 className="text-2xl sm:text-3xl font-serif font-medium">Email Templates</h2>
        </div>

        <Accordion type="multiple" className="border border-border rounded-sm">
          {/* Welcome Emails */}
          <AccordionItem value="welcome-email">
            <AccordionTrigger className="px-4">
              <div>
                <span className="font-medium">Welcome Emails</span>
                <span className="text-muted-foreground ml-2 text-sm">3 variants</span>
              </div>
            </AccordionTrigger>
            <AccordionContent className="px-4">
              <div className="grid lg:grid-cols-3 gap-6">
                {/* Standard Welcome */}
                <DownloadableBanner filename="wilmo-email-welcome" dimensions="600 x 800" emailTemplateType="welcome">
                  <div
                    className="w-full bg-background"
                    style={{ aspectRatio: "600/800" }}
                  >
                    {/* Email Header */}
                    <div className="bg-primary p-6 text-center">
                      <WilmoLogo className="w-12 h-12 mx-auto mb-3" />
                      <h1 className="text-2xl font-serif font-medium text-primary-foreground">
                        Welcome to Wilmo
                      </h1>
                    </div>

                    {/* Email Body */}
                    <div className="p-6 lg:p-8">
                      <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
                        <Zap className="w-8 h-8 text-primary" />
                      </div>

                      <h2 className="text-xl font-serif font-medium text-center mb-4">
                        You&apos;re All Set!
                      </h2>

                      <p className="text-muted-foreground text-center text-sm mb-6 leading-relaxed">
                        Thanks for signing up. Your AI-powered support team is ready to handle customer inquiries 24/7.
                      </p>

                      <div className="space-y-3 mb-6">
                        <div className="flex items-center gap-3 p-3 rounded-sm bg-muted/50">
                          <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0" />
                          <span className="text-sm">Account created successfully</span>
                        </div>
                        <div className="flex items-center gap-3 p-3 rounded-sm bg-muted/50">
                          <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0" />
                          <span className="text-sm">AI agent ready to deploy</span>
                        </div>
                        <div className="flex items-center gap-3 p-3 rounded-sm bg-muted/50">
                          <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0" />
                          <span className="text-sm">Dashboard access enabled</span>
                        </div>
                      </div>

                      <button className="w-full bg-primary text-primary-foreground py-3 px-6 rounded-sm font-medium text-sm flex items-center justify-center gap-2">
                        Get Started
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>

                    {/* Email Footer */}
                    <div className="border-t border-border p-6 text-center">
                      <p className="text-xs text-muted-foreground">
                        Questions? Reply to this email or visit wilmo.ai/help
                      </p>
                    </div>
                  </div>
                </DownloadableBanner>

                {/* Quick Start Welcome */}
                <DownloadableBanner filename="wilmo-email-welcome-quickstart" dimensions="600 x 800" emailTemplateType="quickstart">
                  <div
                    className="w-full bg-background"
                    style={{ aspectRatio: "600/800" }}
                  >
                    <div className="bg-gradient-to-br from-primary via-primary to-primary/80 p-6 text-center">
                      <WilmoLogo className="w-12 h-12 mx-auto mb-3" />
                      <h1 className="text-2xl font-serif font-medium text-primary-foreground">
                        Ready in 5 Minutes
                      </h1>
                      <p className="text-sm text-primary-foreground/80 mt-2">
                        Your quick start guide
                      </p>
                    </div>

                    <div className="p-6">
                      <div className="flex items-center gap-3 mb-6">
                        <div className="w-10 h-10 rounded-sm bg-primary/10 flex items-center justify-center">
                          <Rocket className="w-5 h-5 text-primary" />
                        </div>
                        <div>
                          <h2 className="font-medium">Quick Setup Checklist</h2>
                          <p className="text-xs text-muted-foreground">Complete these 4 steps to go live</p>
                        </div>
                      </div>

                      <div className="space-y-4 mb-6">
                        <div className="flex items-start gap-3">
                          <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-medium flex-shrink-0">1</div>
                          <div className="flex-1 pt-1">
                            <p className="text-sm font-medium">Connect your inbox</p>
                            <p className="text-xs text-muted-foreground">Link your support email in 1 click</p>
                          </div>
                        </div>
                        <div className="flex items-start gap-3">
                          <div className="w-8 h-8 rounded-full bg-muted text-muted-foreground flex items-center justify-center text-sm font-medium flex-shrink-0">2</div>
                          <div className="flex-1 pt-1">
                            <p className="text-sm font-medium">Upload your FAQ</p>
                            <p className="text-xs text-muted-foreground">Drag & drop your help docs</p>
                          </div>
                        </div>
                        <div className="flex items-start gap-3">
                          <div className="w-8 h-8 rounded-full bg-muted text-muted-foreground flex items-center justify-center text-sm font-medium flex-shrink-0">3</div>
                          <div className="flex-1 pt-1">
                            <p className="text-sm font-medium">Set your tone</p>
                            <p className="text-xs text-muted-foreground">Customize how Wilmo responds</p>
                          </div>
                        </div>
                        <div className="flex items-start gap-3">
                          <div className="w-8 h-8 rounded-full bg-muted text-muted-foreground flex items-center justify-center text-sm font-medium flex-shrink-0">4</div>
                          <div className="flex-1 pt-1">
                            <p className="text-sm font-medium">Go live</p>
                            <p className="text-xs text-muted-foreground">Start automating support</p>
                          </div>
                        </div>
                      </div>

                      <button className="w-full bg-primary text-primary-foreground py-3 px-6 rounded-sm font-medium text-sm flex items-center justify-center gap-2">
                        Start Setup
                        <ArrowRight className="w-4 h-4" />
                      </button>

                      <p className="text-xs text-muted-foreground text-center mt-4">
                        Need help? Book a free onboarding call
                      </p>
                    </div>

                    <div className="border-t border-border p-4 text-center bg-muted/30">
                      <p className="text-xs text-muted-foreground">
                        Average setup time: 4 minutes
                      </p>
                    </div>
                  </div>
                </DownloadableBanner>

                {/* VIP Welcome */}
                <DownloadableBanner filename="wilmo-email-welcome-vip" dimensions="600 x 800" emailTemplateType="vip-welcome">
                  <div
                    className="w-full bg-background"
                    style={{ aspectRatio: "600/800" }}
                  >
                    <div className="bg-gradient-to-br from-primary to-primary/80 p-6 text-center">
                      <div className="w-12 h-12 rounded-full bg-primary-foreground/20 flex items-center justify-center mx-auto mb-3">
                        <Crown className="w-6 h-6 text-primary-foreground" />
                      </div>
                      <h1 className="text-2xl font-serif font-medium text-primary-foreground">
                        Welcome, VIP
                      </h1>
                      <p className="text-sm text-primary-foreground/80 mt-2">
                        Enterprise Plan Activated
                      </p>
                    </div>

                    <div className="p-6">
                      <div className="bg-primary/5 border border-primary/20 rounded-sm p-4 mb-6">
                        <h2 className="font-medium mb-2">Your Dedicated Team</h2>
                        <div className="space-y-2 text-sm">
                          <div className="flex items-center gap-2 text-muted-foreground">
                            <Users className="w-4 h-4 text-primary" />
                            <span>Sarah Chen - Account Manager</span>
                          </div>
                          <div className="flex items-center gap-2 text-muted-foreground">
                            <Settings className="w-4 h-4 text-primary" />
                            <span>Mike Johnson - Technical Lead</span>
                          </div>
                        </div>
                      </div>

                      <h3 className="font-medium mb-3">Your Enterprise Benefits</h3>
                      <div className="space-y-2 mb-6">
                        <div className="flex items-center gap-2 text-sm">
                          <Shield className="w-4 h-4 text-primary" />
                          <span>Priority 24/7 support</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm">
                          <Sparkles className="w-4 h-4 text-primary" />
                          <span>Custom AI training</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm">
                          <Target className="w-4 h-4 text-primary" />
                          <span>Dedicated success manager</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm">
                          <BarChart3 className="w-4 h-4 text-primary" />
                          <span>Advanced analytics</span>
                        </div>
                      </div>

                      <button className="w-full bg-primary text-primary-foreground py-3 px-6 rounded-sm font-medium text-sm flex items-center justify-center gap-2 mb-3">
                        Schedule Kickoff Call
                        <ArrowRight className="w-4 h-4" />
                      </button>

                      <button className="w-full border border-border py-2.5 px-6 rounded-sm font-medium text-sm">
                        Access Dashboard
                      </button>
                    </div>

                    <div className="border-t border-border p-4 text-center">
                      <p className="text-xs text-muted-foreground">
                        Direct line: enterprise@wilmo.ai
                      </p>
                    </div>
                  </div>
                </DownloadableBanner>
              </div>
            </AccordionContent>
          </AccordionItem>

          {/* Onboarding Series */}
          <AccordionItem value="onboarding-series">
            <AccordionTrigger className="px-4">
              <div>
                <span className="font-medium">Onboarding Series</span>
                <span className="text-muted-foreground ml-2 text-sm">Day 1, 3, 7</span>
              </div>
            </AccordionTrigger>
            <AccordionContent className="px-4">
              <div className="grid lg:grid-cols-3 gap-6">
                {/* Day 1 - Getting Started */}
                <DownloadableBanner filename="wilmo-email-onboarding-day1" dimensions="600 x 700" emailTemplateType="onboarding-day1">
                  <div
                    className="w-full bg-background"
                    style={{ aspectRatio: "600/700" }}
                  >
                    <div className="bg-gradient-to-br from-primary to-primary/80 p-6">
                      <div className="flex items-center justify-between mb-4">
                        <WilmoLogo className="w-8 h-8" />
                        <span className="text-xs text-primary-foreground/80 bg-primary-foreground/20 px-2 py-1 rounded-sm">
                          Day 1 of 7
                        </span>
                      </div>
                      <h1 className="text-xl font-serif font-medium text-primary-foreground">
                        Let&apos;s Get You Started
                      </h1>
                    </div>

                    <div className="p-6">
                      <div className="w-12 h-12 rounded-sm bg-primary/10 flex items-center justify-center mb-4">
                        <Rocket className="w-6 h-6 text-primary" />
                      </div>

                      <h2 className="font-medium mb-2">Connect Your First Channel</h2>
                      <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
                        Start automating support by connecting your email, chat, or helpdesk.
                      </p>

                      <div className="space-y-2 mb-6">
                        <div className="flex items-center gap-2 text-sm">
                          <div className="w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xs font-medium">1</div>
                          <span>Go to Settings &rarr; Channels</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm">
                          <div className="w-6 h-6 rounded-full bg-muted text-muted-foreground flex items-center justify-center text-xs font-medium">2</div>
                          <span>Select your platform</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm">
                          <div className="w-6 h-6 rounded-full bg-muted text-muted-foreground flex items-center justify-center text-xs font-medium">3</div>
                          <span>Follow the setup wizard</span>
                        </div>
                      </div>

                      <button className="w-full bg-primary text-primary-foreground py-2.5 px-4 rounded-sm font-medium text-sm">
                        Connect Channel
                      </button>
                    </div>

                    <div className="border-t border-border p-4 flex items-center justify-between">
                      <span className="text-xs text-muted-foreground">Step 1 of 3</span>
                      <div className="flex gap-1">
                        <div className="w-8 h-1 rounded-full bg-primary" />
                        <div className="w-8 h-1 rounded-full bg-muted" />
                        <div className="w-8 h-1 rounded-full bg-muted" />
                      </div>
                    </div>
                  </div>
                </DownloadableBanner>

                {/* Day 3 - Training AI */}
                <DownloadableBanner filename="wilmo-email-onboarding-day3" dimensions="600 x 700" emailTemplateType="onboarding-day3">
                  <div
                    className="w-full bg-background"
                    style={{ aspectRatio: "600/700" }}
                  >
                    <div className="bg-gradient-to-br from-primary to-primary/80 p-6">
                      <div className="flex items-center justify-between mb-4">
                        <WilmoLogo className="w-8 h-8" />
                        <span className="text-xs text-primary-foreground/80 bg-primary-foreground/20 px-2 py-1 rounded-sm">
                          Day 3 of 7
                        </span>
                      </div>
                      <h1 className="text-xl font-serif font-medium text-primary-foreground">
                        Train Your AI Agent
                      </h1>
                    </div>

                    <div className="p-6">
                      <div className="w-12 h-12 rounded-sm bg-primary/10 flex items-center justify-center mb-4">
                        <Zap className="w-6 h-6 text-primary" />
                      </div>

                      <h2 className="font-medium mb-2">Add Your Knowledge Base</h2>
                      <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
                        Help Wilmo understand your products, policies, and common questions.
                      </p>

                      <div className="bg-muted/50 rounded-sm p-4 mb-6">
                        <h3 className="text-sm font-medium mb-2">Quick Wins</h3>
                        <ul className="space-y-2 text-sm text-muted-foreground">
                          <li className="flex items-start gap-2">
                            <CheckCircle2 className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                            <span>Upload FAQ documents</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <CheckCircle2 className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                            <span>Import past conversations</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <CheckCircle2 className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                            <span>Connect product catalog</span>
                          </li>
                        </ul>
                      </div>

                      <button className="w-full bg-primary text-primary-foreground py-2.5 px-4 rounded-sm font-medium text-sm">
                        Train Your Agent
                      </button>
                    </div>

                    <div className="border-t border-border p-4 flex items-center justify-between">
                      <span className="text-xs text-muted-foreground">Step 2 of 3</span>
                      <div className="flex gap-1">
                        <div className="w-8 h-1 rounded-full bg-primary" />
                        <div className="w-8 h-1 rounded-full bg-primary" />
                        <div className="w-8 h-1 rounded-full bg-muted" />
                      </div>
                    </div>
                  </div>
                </DownloadableBanner>

                {/* Day 7 - Go Live */}
                <DownloadableBanner filename="wilmo-email-onboarding-day7" dimensions="600 x 700" emailTemplateType="onboarding-day7">
                  <div
                    className="w-full bg-background"
                    style={{ aspectRatio: "600/700" }}
                  >
                    <div className="bg-gradient-to-br from-primary to-primary/80 p-6">
                      <div className="flex items-center justify-between mb-4">
                        <WilmoLogo className="w-8 h-8" />
                        <span className="text-xs text-primary-foreground/80 bg-primary-foreground/20 px-2 py-1 rounded-sm">
                          Day 7 of 7
                        </span>
                      </div>
                      <h1 className="text-xl font-serif font-medium text-primary-foreground">
                        You&apos;re Ready to Go Live!
                      </h1>
                    </div>

                    <div className="p-6">
                      <div className="w-12 h-12 rounded-sm bg-primary/10 flex items-center justify-center mb-4">
                        <Star className="w-6 h-6 text-primary" />
                      </div>

                      <h2 className="font-medium mb-2">Launch Your AI Support</h2>
                      <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
                        Your agent is trained and ready. Enable automation to start resolving tickets.
                      </p>

                      <div className="border border-primary/20 rounded-sm p-4 mb-6 bg-primary/5">
                        <div className="flex items-center gap-3 mb-3">
                          <TrendingUp className="w-5 h-5 text-primary" />
                          <span className="font-medium text-sm">Expected Results</span>
                        </div>
                        <div className="grid grid-cols-2 gap-3">
                          <div className="text-center">
                            <p className="text-2xl font-serif font-medium text-primary">90%</p>
                            <p className="text-xs text-muted-foreground">Auto-resolved</p>
                          </div>
                          <div className="text-center">
                            <p className="text-2xl font-serif font-medium text-primary">&lt;30s</p>
                            <p className="text-xs text-muted-foreground">Response time</p>
                          </div>
                        </div>
                      </div>

                      <button className="w-full bg-primary text-primary-foreground py-2.5 px-4 rounded-sm font-medium text-sm flex items-center justify-center gap-2">
                        Go Live Now
                        <Zap className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="border-t border-border p-4 flex items-center justify-between">
                      <span className="text-xs text-muted-foreground">Step 3 of 3</span>
                      <div className="flex gap-1">
                        <div className="w-8 h-1 rounded-full bg-primary" />
                        <div className="w-8 h-1 rounded-full bg-primary" />
                        <div className="w-8 h-1 rounded-full bg-primary" />
                      </div>
                    </div>
                  </div>
                </DownloadableBanner>
              </div>
            </AccordionContent>
          </AccordionItem>

          {/* Feature Announcements */}
          <AccordionItem value="feature-announcement">
            <AccordionTrigger className="px-4">
              <div>
                <span className="font-medium">Feature Announcements</span>
                <span className="text-muted-foreground ml-2 text-sm">3 variants</span>
              </div>
            </AccordionTrigger>
            <AccordionContent className="px-4">
              <div className="grid lg:grid-cols-3 gap-6">
                {/* Smart Escalation Feature */}
                <DownloadableBanner filename="wilmo-email-feature-escalation" dimensions="600 x 750" emailTemplateType="feature-announcement">
                  <div
                    className="w-full bg-background"
                    style={{ aspectRatio: "600/750" }}
                  >
                    <div className="p-6 border-b border-border flex items-center justify-between">
                      <WilmoLogo className="w-10 h-10" />
                      <span className="text-xs font-medium text-primary bg-primary/10 px-2 py-1 rounded-sm">
                        New Feature
                      </span>
                    </div>

                    <div className="p-6 lg:p-8">
                      <div className="bg-gradient-to-br from-primary to-primary/80 rounded-sm p-6 text-center mb-6">
                        <Gift className="w-12 h-12 text-primary-foreground mx-auto mb-4" />
                        <h1 className="text-2xl font-serif font-medium text-primary-foreground mb-2">
                          Introducing Smart Escalation
                        </h1>
                        <p className="text-sm text-primary-foreground/80">
                          AI-powered routing to the right team member
                        </p>
                      </div>

                      <h2 className="font-medium text-lg mb-3">What&apos;s New</h2>
                      <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
                        Wilmo now intelligently routes complex tickets to your human agents with full context and suggested responses.
                      </p>

                      <div className="space-y-3 mb-6">
                        <div className="flex items-start gap-3">
                          <div className="w-8 h-8 rounded-sm bg-primary/10 flex items-center justify-center flex-shrink-0">
                            <Zap className="w-4 h-4 text-primary" />
                          </div>
                          <div>
                            <h3 className="font-medium text-sm">Instant Handoff</h3>
                            <p className="text-xs text-muted-foreground">Seamless transition with full conversation history</p>
                          </div>
                        </div>
                        <div className="flex items-start gap-3">
                          <div className="w-8 h-8 rounded-sm bg-primary/10 flex items-center justify-center flex-shrink-0">
                            <Users className="w-4 h-4 text-primary" />
                          </div>
                          <div>
                            <h3 className="font-medium text-sm">Team Routing</h3>
                            <p className="text-xs text-muted-foreground">Route to specialized teams based on issue type</p>
                          </div>
                        </div>
                        <div className="flex items-start gap-3">
                          <div className="w-8 h-8 rounded-sm bg-primary/10 flex items-center justify-center flex-shrink-0">
                            <Sparkles className="w-4 h-4 text-primary" />
                          </div>
                          <div>
                            <h3 className="font-medium text-sm">AI Suggestions</h3>
                            <p className="text-xs text-muted-foreground">Get draft responses for faster resolution</p>
                          </div>
                        </div>
                      </div>

                      <button className="w-full bg-primary text-primary-foreground py-3 px-6 rounded-sm font-medium text-sm flex items-center justify-center gap-2">
                        Try It Now
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="border-t border-border p-4 text-center">
                      <p className="text-xs text-muted-foreground">
                        Available on Pro and Enterprise plans
                      </p>
                    </div>
                  </div>
                </DownloadableBanner>

                {/* Integration Launch */}
                <DownloadableBanner filename="wilmo-email-feature-integration" dimensions="600 x 750" emailTemplateType="slack-integration">
                  <div
                    className="w-full bg-background"
                    style={{ aspectRatio: "600/750" }}
                  >
                    <div className="p-6 border-b border-border flex items-center justify-between">
                      <WilmoLogo className="w-10 h-10" />
                      <span className="text-xs font-medium text-primary bg-primary/10 px-2 py-1 rounded-sm">
                        Integration
                      </span>
                    </div>

                    <div className="p-6">
                      <div className="bg-gradient-to-br from-primary to-primary/80 rounded-sm p-6 text-center mb-6">
                        <div className="w-14 h-14 rounded-full bg-primary-foreground/20 flex items-center justify-center mx-auto mb-4">
                          <MessageSquare className="w-7 h-7 text-primary-foreground" />
                        </div>
                        <h1 className="text-xl font-serif font-medium text-primary-foreground mb-2">
                          New: Slack Integration
                        </h1>
                        <p className="text-sm text-primary-foreground/80">
                          Handle support tickets right from Slack
                        </p>
                      </div>

                      <h2 className="font-medium mb-3">Connect Your Workspace</h2>
                      <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
                        Get instant notifications, respond to tickets, and collaborate with your team without leaving Slack.
                      </p>

                      <div className="bg-muted/50 rounded-sm p-4 mb-6">
                        <h3 className="text-sm font-medium mb-3">Key Features</h3>
                        <div className="space-y-2">
                          <div className="flex items-center gap-2 text-sm">
                            <Bell className="w-4 h-4 text-primary" />
                            <span>Real-time ticket alerts</span>
                          </div>
                          <div className="flex items-center gap-2 text-sm">
                            <MessageSquare className="w-4 h-4 text-primary" />
                            <span>Reply directly from channels</span>
                          </div>
                          <div className="flex items-center gap-2 text-sm">
                            <Users className="w-4 h-4 text-primary" />
                            <span>Team collaboration tools</span>
                          </div>
                        </div>
                      </div>

                      <button className="w-full bg-primary text-primary-foreground py-3 px-6 rounded-sm font-medium text-sm flex items-center justify-center gap-2">
                        Connect Slack
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="border-t border-border p-4 text-center">
                      <p className="text-xs text-muted-foreground">
                        Takes less than 2 minutes to set up
                      </p>
                    </div>
                  </div>
                </DownloadableBanner>

                {/* Security Update */}
                <DownloadableBanner filename="wilmo-email-feature-security" dimensions="600 x 750" emailTemplateType="security-update">
                  <div
                    className="w-full bg-background"
                    style={{ aspectRatio: "600/750" }}
                  >
                    <div className="p-6 border-b border-border flex items-center justify-between">
                      <WilmoLogo className="w-10 h-10" />
                      <span className="text-xs font-medium text-primary bg-primary/10 px-2 py-1 rounded-sm">
                        Security
                      </span>
                    </div>

                    <div className="p-6">
                      <div className="bg-gradient-to-br from-primary to-primary/80 rounded-sm p-6 text-center mb-6">
                        <div className="w-14 h-14 rounded-full bg-primary-foreground/20 flex items-center justify-center mx-auto mb-4">
                          <Shield className="w-7 h-7 text-primary-foreground" />
                        </div>
                        <h1 className="text-xl font-serif font-medium text-primary-foreground mb-2">
                          Enhanced Security Suite
                        </h1>
                        <p className="text-sm text-primary-foreground/80">
                          Enterprise-grade protection for your data
                        </p>
                      </div>

                      <h2 className="font-medium mb-3">Your Data, Protected</h2>
                      <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
                        We&apos;ve upgraded our security infrastructure with new features to keep your customer data safe.
                      </p>

                      <div className="space-y-3 mb-6">
                        <div className="flex items-start gap-3 p-3 bg-primary/5 rounded-sm border border-primary/10">
                          <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                          <div>
                            <p className="text-sm font-medium">SOC 2 Type II Certified</p>
                            <p className="text-xs text-muted-foreground">Verified by independent auditors</p>
                          </div>
                        </div>
                        <div className="flex items-start gap-3 p-3 bg-primary/5 rounded-sm border border-primary/10">
                          <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                          <div>
                            <p className="text-sm font-medium">End-to-End Encryption</p>
                            <p className="text-xs text-muted-foreground">All data encrypted at rest and in transit</p>
                          </div>
                        </div>
                        <div className="flex items-start gap-3 p-3 bg-primary/5 rounded-sm border border-primary/10">
                          <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                          <div>
                            <p className="text-sm font-medium">Single Sign-On (SSO)</p>
                            <p className="text-xs text-muted-foreground">SAML 2.0 and OAuth support</p>
                          </div>
                        </div>
                      </div>

                      <button className="w-full bg-primary text-primary-foreground py-3 px-6 rounded-sm font-medium text-sm flex items-center justify-center gap-2">
                        View Security Center
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="border-t border-border p-4 text-center">
                      <p className="text-xs text-muted-foreground">
                        Questions? Contact security@wilmo.ai
                      </p>
                    </div>
                  </div>
                </DownloadableBanner>
              </div>
            </AccordionContent>
          </AccordionItem>

          {/* Re-engagement Emails */}
          <AccordionItem value="reengagement-email">
            <AccordionTrigger className="px-4">
              <div>
                <span className="font-medium">Re-engagement Emails</span>
                <span className="text-muted-foreground ml-2 text-sm">3 variants</span>
              </div>
            </AccordionTrigger>
            <AccordionContent className="px-4">
              <div className="grid lg:grid-cols-3 gap-6">
                {/* We Miss You */}
                <DownloadableBanner filename="wilmo-email-reengagement-miss" dimensions="600 x 700" emailTemplateType="we-miss-you">
                  <div
                    className="w-full bg-background"
                    style={{ aspectRatio: "600/700" }}
                  >
                    <div className="p-6 border-b border-border">
                      <WilmoLogo className="w-10 h-10" />
                    </div>

                    <div className="p-6 lg:p-8 text-center">
                      <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mx-auto mb-6">
                        <Heart className="w-8 h-8 text-muted-foreground" />
                      </div>

                      <h1 className="text-2xl font-serif font-medium mb-3">
                        We Miss You!
                      </h1>

                      <p className="text-muted-foreground text-sm mb-6 leading-relaxed max-w-sm mx-auto">
                        It&apos;s been a while since you logged in. Your AI agent is ready and waiting to help your customers.
                      </p>

                      <div className="bg-muted/50 rounded-sm p-4 mb-6 text-left">
                        <h3 className="font-medium text-sm mb-3 flex items-center gap-2">
                          <Clock className="w-4 h-4 text-primary" />
                          While you were away...
                        </h3>
                        <ul className="space-y-2 text-sm text-muted-foreground">
                          <li>We improved response accuracy by 15%</li>
                          <li>Added 3 new integration options</li>
                          <li>Launched smart ticket categorization</li>
                        </ul>
                      </div>

                      <button className="w-full bg-primary text-primary-foreground py-3 px-6 rounded-sm font-medium text-sm mb-3">
                        Come Back
                      </button>

                      <p className="text-xs text-muted-foreground">
                        Need help? Our team is here for you.
                      </p>
                    </div>

                    <div className="border-t border-border p-4 text-center bg-muted/30">
                      <p className="text-xs text-muted-foreground">
                        You&apos;re receiving this because you signed up for Wilmo
                      </p>
                    </div>
                  </div>
                </DownloadableBanner>

                {/* Win-Back Offer */}
                <DownloadableBanner filename="wilmo-email-reengagement-offer" dimensions="600 x 700" emailTemplateType="win-back-offer">
                  <div
                    className="w-full bg-background"
                    style={{ aspectRatio: "600/700" }}
                  >
                    <div className="bg-gradient-to-br from-primary to-primary/80 p-6 text-center">
                      <WilmoLogo className="w-10 h-10 mx-auto mb-3" />
                      <span className="inline-block text-xs font-medium text-primary-foreground bg-primary-foreground/20 px-3 py-1 rounded-full mb-3">
                        Special Offer
                      </span>
                      <h1 className="text-2xl font-serif font-medium text-primary-foreground">
                        Come Back & Save 30%
                      </h1>
                    </div>

                    <div className="p-6 text-center">
                      <div className="bg-primary/5 border-2 border-dashed border-primary/30 rounded-sm p-4 mb-6">
                        <p className="text-xs text-primary font-medium mb-1">YOUR EXCLUSIVE CODE</p>
                        <p className="text-2xl font-mono font-bold text-primary">COMEBACK30</p>
                        <p className="text-xs text-muted-foreground mt-2">Valid for 7 days</p>
                      </div>

                      <h2 className="font-medium mb-2">We Want You Back</h2>
                      <p className="text-sm text-muted-foreground mb-6 leading-relaxed">
                        Use this code to get 30% off your next 3 months. No strings attached.
                      </p>

                      <div className="space-y-2 mb-6 text-left">
                        <div className="flex items-center gap-2 text-sm">
                          <CheckCircle2 className="w-4 h-4 text-primary" />
                          <span>All features included</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm">
                          <CheckCircle2 className="w-4 h-4 text-primary" />
                          <span>Your data is still here</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm">
                          <CheckCircle2 className="w-4 h-4 text-primary" />
                          <span>Cancel anytime</span>
                        </div>
                      </div>

                      <button className="w-full bg-primary text-primary-foreground py-3 px-6 rounded-sm font-medium text-sm">
                        Claim Your Discount
                      </button>
                    </div>

                    <div className="border-t border-border p-4 text-center">
                      <p className="text-xs text-muted-foreground">
                        Offer expires in 7 days
                      </p>
                    </div>
                  </div>
                </DownloadableBanner>

                {/* Trial Expiring */}
                <DownloadableBanner filename="wilmo-email-reengagement-trial" dimensions="600 x 700" emailTemplateType="trial-expiring">
                  <div
                    className="w-full bg-background"
                    style={{ aspectRatio: "600/700" }}
                  >
                    <div className="p-6 border-b border-border flex items-center justify-between">
                      <WilmoLogo className="w-10 h-10" />
                      <span className="text-xs font-medium text-primary bg-primary/10 px-2 py-1 rounded-sm">
                        3 Days Left
                      </span>
                    </div>

                    <div className="p-6">
                      <div className="w-14 h-14 rounded-full bg-muted flex items-center justify-center mx-auto mb-4">
                        <AlertCircle className="w-7 h-7 text-muted-foreground" />
                      </div>

                      <h1 className="text-xl font-serif font-medium text-center mb-2">
                        Your Trial Ends Soon
                      </h1>

                      <p className="text-sm text-muted-foreground text-center mb-6 leading-relaxed">
                        Don&apos;t lose access to your AI support agent. Upgrade now to keep the momentum going.
                      </p>

                      <div className="bg-muted/50 rounded-sm p-4 mb-6">
                        <h3 className="font-medium text-sm mb-3">Your Trial Progress</h3>
                        <div className="space-y-3">
                          <div className="flex items-center justify-between text-sm">
                            <span className="text-muted-foreground">Tickets handled</span>
                            <span className="font-medium">47</span>
                          </div>
                          <div className="flex items-center justify-between text-sm">
                            <span className="text-muted-foreground">Auto-resolution rate</span>
                            <span className="font-medium text-primary">89%</span>
                          </div>
                          <div className="flex items-center justify-between text-sm">
                            <span className="text-muted-foreground">Time saved</span>
                            <span className="font-medium">12 hours</span>
                          </div>
                        </div>
                      </div>

                      <button className="w-full bg-primary text-primary-foreground py-3 px-6 rounded-sm font-medium text-sm mb-3 flex items-center justify-center gap-2">
                        Upgrade Now
                        <ArrowRight className="w-4 h-4" />
                      </button>

                      <button className="w-full border border-border py-2.5 px-6 rounded-sm font-medium text-sm text-muted-foreground">
                        Extend My Trial
                      </button>
                    </div>

                    <div className="border-t border-border p-4 text-center">
                      <p className="text-xs text-muted-foreground">
                        Questions? Chat with us anytime
                      </p>
                    </div>
                  </div>
                </DownloadableBanner>
              </div>
            </AccordionContent>
          </AccordionItem>

          {/* Reports */}
          <AccordionItem value="monthly-report">
            <AccordionTrigger className="px-4">
              <div>
                <span className="font-medium">Reports & Digests</span>
                <span className="text-muted-foreground ml-2 text-sm">3 variants</span>
              </div>
            </AccordionTrigger>
            <AccordionContent className="px-4">
              <div className="grid lg:grid-cols-3 gap-6">
                {/* Weekly Digest */}
                <DownloadableBanner filename="wilmo-email-weekly-digest" dimensions="600 x 750" emailTemplateType="weekly-digest">
                  <div
                    className="w-full bg-background"
                    style={{ aspectRatio: "600/750" }}
                  >
                    <div className="p-6 border-b border-border">
                      <div className="flex items-center justify-between mb-2">
                        <WilmoLogo className="w-8 h-8" />
                        <span className="text-xs text-muted-foreground">Jan 13-19, 2025</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4 text-primary" />
                        <h1 className="text-lg font-serif font-medium">Weekly Digest</h1>
                      </div>
                    </div>

                    <div className="p-6">
                      <div className="grid grid-cols-3 gap-3 mb-6">
                        <div className="text-center p-3 bg-muted/50 rounded-sm">
                          <p className="text-2xl font-serif font-medium text-primary">312</p>
                          <p className="text-xs text-muted-foreground">Resolved</p>
                        </div>
                        <div className="text-center p-3 bg-muted/50 rounded-sm">
                          <p className="text-2xl font-serif font-medium text-primary">93%</p>
                          <p className="text-xs text-muted-foreground">Auto</p>
                        </div>
                        <div className="text-center p-3 bg-muted/50 rounded-sm">
                          <p className="text-2xl font-serif font-medium text-primary">18s</p>
                          <p className="text-xs text-muted-foreground">Avg Time</p>
                        </div>
                      </div>

                      <h2 className="font-medium text-sm mb-3">This Week&apos;s Activity</h2>
                      <div className="space-y-2 mb-6">
                        <div className="flex items-center justify-between text-sm p-2 bg-muted/30 rounded-sm">
                          <span className="text-muted-foreground">Mon</span>
                          <div className="flex-1 mx-3 h-2 bg-muted rounded-full overflow-hidden">
                            <div className="h-full bg-primary rounded-full" style={{ width: '65%' }} />
                          </div>
                          <span className="font-medium">52</span>
                        </div>
                        <div className="flex items-center justify-between text-sm p-2 bg-muted/30 rounded-sm">
                          <span className="text-muted-foreground">Tue</span>
                          <div className="flex-1 mx-3 h-2 bg-muted rounded-full overflow-hidden">
                            <div className="h-full bg-primary rounded-full" style={{ width: '80%' }} />
                          </div>
                          <span className="font-medium">64</span>
                        </div>
                        <div className="flex items-center justify-between text-sm p-2 bg-muted/30 rounded-sm">
                          <span className="text-muted-foreground">Wed</span>
                          <div className="flex-1 mx-3 h-2 bg-muted rounded-full overflow-hidden">
                            <div className="h-full bg-primary rounded-full" style={{ width: '55%' }} />
                          </div>
                          <span className="font-medium">44</span>
                        </div>
                        <div className="flex items-center justify-between text-sm p-2 bg-muted/30 rounded-sm">
                          <span className="text-muted-foreground">Thu</span>
                          <div className="flex-1 mx-3 h-2 bg-muted rounded-full overflow-hidden">
                            <div className="h-full bg-primary rounded-full" style={{ width: '70%' }} />
                          </div>
                          <span className="font-medium">56</span>
                        </div>
                        <div className="flex items-center justify-between text-sm p-2 bg-muted/30 rounded-sm">
                          <span className="text-muted-foreground">Fri</span>
                          <div className="flex-1 mx-3 h-2 bg-muted rounded-full overflow-hidden">
                            <div className="h-full bg-primary rounded-full" style={{ width: '100%' }} />
                          </div>
                          <span className="font-medium">96</span>
                        </div>
                      </div>

                      <button className="w-full bg-primary text-primary-foreground py-2.5 px-4 rounded-sm font-medium text-sm flex items-center justify-center gap-2">
                        View Details
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="border-t border-border p-4 text-center">
                      <p className="text-xs text-muted-foreground">
                        Sent every Monday at 9am
                      </p>
                    </div>
                  </div>
                </DownloadableBanner>

                {/* Monthly Report */}
                <DownloadableBanner filename="wilmo-email-monthly-report" dimensions="600 x 900" emailTemplateType="monthly-report">
                  <div
                    className="w-full bg-background"
                    style={{ aspectRatio: "600/900" }}
                  >
                    <div className="bg-primary p-6">
                      <div className="flex items-center justify-between mb-4">
                        <WilmoLogo className="w-10 h-10" />
                        <span className="text-xs text-primary-foreground/80">January 2025</span>
                      </div>
                      <h1 className="text-2xl font-serif font-medium text-primary-foreground">
                        Your Monthly Report
                      </h1>
                      <p className="text-sm text-primary-foreground/80 mt-1">
                        Here&apos;s how Wilmo performed this month
                      </p>
                    </div>

                    <div className="p-6">
                      {/* Key Stats */}
                      <div className="grid grid-cols-2 gap-4 mb-6">
                        <div className="bg-muted/50 rounded-sm p-4 text-center">
                          <p className="text-3xl font-serif font-medium text-primary">1,247</p>
                          <p className="text-xs text-muted-foreground mt-1">Tickets Resolved</p>
                        </div>
                        <div className="bg-muted/50 rounded-sm p-4 text-center">
                          <p className="text-3xl font-serif font-medium text-primary">91%</p>
                          <p className="text-xs text-muted-foreground mt-1">Auto-Resolution</p>
                        </div>
                        <div className="bg-muted/50 rounded-sm p-4 text-center">
                          <p className="text-3xl font-serif font-medium text-primary">24s</p>
                          <p className="text-xs text-muted-foreground mt-1">Avg Response</p>
                        </div>
                        <div className="bg-muted/50 rounded-sm p-4 text-center">
                          <p className="text-3xl font-serif font-medium text-primary">4.9</p>
                          <p className="text-xs text-muted-foreground mt-1">CSAT Score</p>
                        </div>
                      </div>

                      {/* Highlights */}
                      <h2 className="font-medium mb-3">Highlights</h2>
                      <div className="space-y-3 mb-6">
                        <div className="flex items-start gap-3 p-3 bg-primary/5 rounded-sm border border-primary/10">
                          <TrendingUp className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                          <div>
                            <p className="text-sm font-medium">Resolution rate up 12%</p>
                            <p className="text-xs text-muted-foreground">Compared to last month</p>
                          </div>
                        </div>
                        <div className="flex items-start gap-3 p-3 bg-muted/50 rounded-sm">
                          <Star className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                          <div>
                            <p className="text-sm font-medium">Top category: Order Status</p>
                            <p className="text-xs text-muted-foreground">423 inquiries handled</p>
                          </div>
                        </div>
                        <div className="flex items-start gap-3 p-3 bg-muted/50 rounded-sm">
                          <Clock className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                          <div>
                            <p className="text-sm font-medium">142 hours saved</p>
                            <p className="text-xs text-muted-foreground">For your support team</p>
                          </div>
                        </div>
                      </div>

                      <button className="w-full bg-primary text-primary-foreground py-3 px-6 rounded-sm font-medium text-sm flex items-center justify-center gap-2">
                        View Full Report
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="border-t border-border p-4 text-center">
                      <p className="text-xs text-muted-foreground">
                        Reports are generated on the 1st of each month
                      </p>
                    </div>
                  </div>
                </DownloadableBanner>

                {/* Quarterly Summary */}
                <DownloadableBanner filename="wilmo-email-quarterly-summary" dimensions="600 x 900" emailTemplateType="quarterly-summary">
                  <div
                    className="w-full bg-background"
                    style={{ aspectRatio: "600/900" }}
                  >
                    <div className="bg-gradient-to-br from-primary to-primary/80 p-6">
                      <div className="flex items-center justify-between mb-4">
                        <WilmoLogo className="w-10 h-10" />
                        <span className="text-xs text-primary-foreground/80 bg-primary-foreground/20 px-2 py-1 rounded-sm">Q4 2024</span>
                      </div>
                      <div className="flex items-center gap-2 mb-2">
                        <Award className="w-5 h-5 text-primary-foreground" />
                        <span className="text-xs text-primary-foreground/80 font-medium">QUARTERLY REVIEW</span>
                      </div>
                      <h1 className="text-2xl font-serif font-medium text-primary-foreground">
                        Your Q4 Impact Report
                      </h1>
                    </div>

                    <div className="p-6">
                      {/* Quarter Totals */}
                      <div className="bg-primary/5 rounded-sm p-4 mb-6 border border-primary/10">
                        <h2 className="font-medium text-sm mb-3">Quarter Totals</h2>
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <p className="text-3xl font-serif font-medium text-primary">4,892</p>
                            <p className="text-xs text-muted-foreground">Tickets Resolved</p>
                          </div>
                          <div>
                            <p className="text-3xl font-serif font-medium text-primary">$47K</p>
                            <p className="text-xs text-muted-foreground">Estimated Savings</p>
                          </div>
                        </div>
                      </div>

                      {/* Quarterly Trends */}
                      <h2 className="font-medium text-sm mb-3">Quarter Over Quarter</h2>
                      <div className="space-y-3 mb-6">
                        <div className="flex items-center justify-between p-3 bg-muted/50 rounded-sm">
                          <div className="flex items-center gap-2">
                            <TrendingUp className="w-4 h-4 text-green-600" />
                            <span className="text-sm">Resolution Rate</span>
                          </div>
                          <span className="text-sm font-medium text-green-600">+18%</span>
                        </div>
                        <div className="flex items-center justify-between p-3 bg-muted/50 rounded-sm">
                          <div className="flex items-center gap-2">
                            <Clock className="w-4 h-4 text-green-600" />
                            <span className="text-sm">Response Time</span>
                          </div>
                          <span className="text-sm font-medium text-green-600">-35%</span>
                        </div>
                        <div className="flex items-center justify-between p-3 bg-muted/50 rounded-sm">
                          <div className="flex items-center gap-2">
                            <Star className="w-4 h-4 text-green-600" />
                            <span className="text-sm">CSAT Score</span>
                          </div>
                          <span className="text-sm font-medium text-green-600">+0.4</span>
                        </div>
                      </div>

                      {/* Achievement */}
                      <div className="bg-primary/5 border border-primary/10 rounded-sm p-4 mb-6">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                            <Award className="w-5 h-5 text-primary" />
                          </div>
                          <div>
                            <p className="font-medium text-sm">Top Performer</p>
                            <p className="text-xs text-muted-foreground">Top 10% of Wilmo users this quarter</p>
                          </div>
                        </div>
                      </div>

                      <button className="w-full bg-primary text-primary-foreground py-3 px-6 rounded-sm font-medium text-sm flex items-center justify-center gap-2">
                        Download Full Report
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="border-t border-border p-4 text-center">
                      <p className="text-xs text-muted-foreground">
                        Quarterly reports available in your dashboard
                      </p>
                    </div>
                  </div>
                </DownloadableBanner>
              </div>
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </div>
    </section>
  )
}
