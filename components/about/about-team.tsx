"use client"

import { motion } from "framer-motion"
import { Linkedin } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { SectionHeader } from "@/components/patterns"

const teamMembers = [
  {
    name: "Villads Leth",
    role: "Founder & CEO",
    linkedIn: "https://www.linkedin.com/in/villads-leth/",
    image: "/assets/team/villads-leth.webp",
  },
  {
    name: "Albert Overgaard",
    role: "Founding Sales",
    linkedIn: "https://www.linkedin.com/in/albert-overgaard-62a90630a/",
    image: "/assets/team/albert-overgaard.webp",
  },
  {
    name: "Magnus Søndergaard",
    role: "Account Executive",
    linkedIn: "https://www.linkedin.com/in/magnuss%C3%B8ndergaard/",
    image: "/assets/team/magnus-sondergaard.jpeg",
  },
  {
    name: "Lasse Osmann",
    role: "Sales & Content",
    linkedIn: "https://www.linkedin.com/in/lasse-osmann-1b6ab9243/",
    image: "/assets/team/lasse-osmann.jpeg",
  },
  {
    name: "Lasse Markussen",
    role: "Sales Development",
    linkedIn: "https://www.linkedin.com/in/lasse-markussen-a60724291/",
    image: "/assets/team/lasse-markussen.jpeg",
  },
  {
    name: "Hjalte Junge",
    role: "Growth",
    linkedIn: "https://www.linkedin.com/in/hjalte-junge/",
    image: "/assets/team/hjalte.png",
  },
]

export function AboutTeam() {
  return (
    <section className="py-24 lg:py-32 border-t border-border">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          label="The Team"
          title="Meet the Team"
          description="The team behind Wilmo, on a mission to revolutionize customer support."
          align="center"
        />

        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-0 border border-border rounded-sm overflow-hidden max-w-5xl mx-auto">
          {teamMembers.map((member, i) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 * i }}
              className="p-6 lg:p-8 bg-card border-b border-r border-border last:border-r-0 sm:[&:nth-child(2n)]:border-r-0 lg:[&:nth-child(2n)]:border-r lg:[&:nth-child(3n)]:border-r-0"
            >
              <div className="flex flex-col items-center text-center">
                <div className="w-32 h-32 rounded-sm overflow-hidden mb-4">
                  <Image
                    src={member.image}
                    alt={member.name}
                    width={128}
                    height={128}
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3 className="text-lg font-semibold text-foreground">
                  {member.name}
                </h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  {member.role}
                </p>
                <Link
                  href={member.linkedIn}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-2 text-sm text-primary hover:text-primary/80 transition-colors"
                >
                  <Linkedin className="w-4 h-4" />
                  <span>LinkedIn Profile</span>
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
