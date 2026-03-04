"use client"

import { motion } from "framer-motion"
import { Plus, Calendar } from "lucide-react"
import Image from "next/image"

const teamTimeline = [
  {
    date: "Day 1",
    members: [
      { name: "Villads", role: "Founder & CEO", image: "/assets/team/villads-leth.webp" },
      { name: "Albert", role: "Founding Sales", image: "/assets/team/albert-overgaard.webp" },
    ],
    status: "founding",
  },
  {
    date: "Jan 1st",
    members: [
      { name: "Lasse Markussen", role: "Team Member", image: "/assets/team/lasse-markussen.jpeg" },
    ],
    status: "joined",
  },
  {
    date: "Feb 1st",
    members: [
      { name: "Lasse Osmann", role: "Team Member", image: "/assets/team/lasse-osmann.jpeg" },
    ],
    status: "joining",
  },
  {
    date: "Feb (TBD)",
    members: [
      { name: "Magnus", role: "Sales", image: "/assets/team/magnus-sondergaard.jpeg" },
    ],
    status: "planned",
    note: "Requires bridge round",
  },
]

export function Q1TeamGrowthSlide() {
  return (
    <section className="min-h-screen flex flex-col justify-center py-24 lg:py-32 bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-sm font-medium text-primary uppercase tracking-wider"
          >
            Team Growth
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mt-4 text-4xl sm:text-5xl lg:text-6xl font-serif font-medium tracking-tight text-foreground"
          >
            Scaling the <span className="text-primary">team</span>
          </motion.h2>
        </div>

        {/* Timeline */}
        <div className="max-w-3xl mx-auto">
          <div className="space-y-6">
            {teamTimeline.map((entry, i) => (
              <motion.div
                key={entry.date}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 * i }}
                className={`p-6 bg-card border rounded-sm ${
                  entry.status === "planned" 
                    ? "border-dashed border-primary/40" 
                    : "border-border"
                }`}
              >
                <div className="flex items-start gap-4">
                  {/* Date */}
                  <div className="w-24 shrink-0">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Calendar className="w-4 h-4" />
                      {entry.date}
                    </div>
                  </div>

                  {/* Members */}
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-4">
                      {entry.members.map((member, j) => (
                        <div key={member.name} className="flex items-center gap-3">
                          {entry.status === "founding" || entry.status === "joined" ? (
                            <Plus className="w-4 h-4 text-primary" />
                          ) : (
                            <Plus className="w-4 h-4 text-muted-foreground" />
                          )}
                          
                          <div className="w-10 h-10 rounded-sm overflow-hidden">
                            <Image
                              src={member.image}
                              alt={member.name}
                              width={40}
                              height={40}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          
                          <div>
                            <div className={`font-medium ${
                              entry.status === "planned" ? "text-muted-foreground" : "text-foreground"
                            }`}>
                              {member.name}
                            </div>
                            <div className="text-xs text-muted-foreground">{member.role}</div>
                          </div>
                        </div>
                      ))}
                    </div>
                    
                    {entry.note && (
                      <div className="mt-3 text-xs text-primary">
                        * {entry.note}
                      </div>
                    )}
                  </div>

                  {/* Status badge */}
                  <div className="shrink-0">
                    {entry.status === "founding" && (
                      <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                        Founders
                      </span>
                    )}
                    {entry.status === "joined" && (
                      <span className="text-xs font-medium text-primary uppercase tracking-wider">
                        Joined
                      </span>
                    )}
                    {entry.status === "joining" && (
                      <span className="text-xs font-medium text-primary uppercase tracking-wider">
                        Joining
                      </span>
                    )}
                    {entry.status === "planned" && (
                      <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                        Planned
                      </span>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Summary */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
            className="mt-8 grid grid-cols-3 gap-0 border border-border rounded-sm overflow-hidden"
          >
            <div className="p-6 bg-card text-center">
              <div className="text-3xl font-serif font-medium text-muted-foreground">2</div>
              <div className="text-xs text-muted-foreground uppercase tracking-wider mt-1">Day 1</div>
            </div>
            <div className="p-6 bg-card text-center border-x border-border">
              <div className="text-3xl font-serif font-medium text-foreground">4</div>
              <div className="text-xs text-muted-foreground uppercase tracking-wider mt-1">Feb 1st</div>
            </div>
            <div className="p-6 bg-primary/5 text-center">
              <div className="text-3xl font-serif font-medium text-primary">5</div>
              <div className="text-xs text-muted-foreground uppercase tracking-wider mt-1">End of Q1</div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
