"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import Image from "next/image"
import Link from "next/link"
import { ArrowRight, Search } from "lucide-react"
import { integrations, categories, type IntegrationCategory } from "@/lib/integrations-data"
import { IntegrationIcon } from "@/components/integrations/integration-icon"

export function IntegrationsGrid() {
  const [activeCategory, setActiveCategory] = useState<IntegrationCategory | "all">("all")
  const [searchQuery, setSearchQuery] = useState("")

  // Separate migration and non-migration integrations
  const nonMigrationIntegrations = integrations.filter((i) => !i.migration)
  const migrationIntegrations = integrations.filter((i) => i.migration)

  // Determine if we're showing separate sections or unified results
  const isShowingSeparateSections = activeCategory === "all" && searchQuery === ""
  const isFilteringMigrations = activeCategory === "migrations"

  // Filter non-migration integrations by category and search
  const filteredIntegrations = nonMigrationIntegrations.filter((integration) => {
    const matchesCategory = activeCategory === "all" || integration.category === activeCategory
    const matchesSearch = searchQuery === "" ||
      integration.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      integration.description.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesCategory && matchesSearch
  })

  // Filter migration integrations
  const filteredMigrationIntegrations = migrationIntegrations.filter((integration) => {
    const matchesSearch = searchQuery === "" ||
      integration.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      integration.description.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesSearch
  })

  // When searching or filtering by migrations, show unified results
  const showUnifiedResults = searchQuery !== "" || isFilteringMigrations
  const unifiedFilteredResults = showUnifiedResults
    ? isFilteringMigrations
      ? filteredMigrationIntegrations // Only migrations when filtering by migrations
      : [...filteredIntegrations, ...filteredMigrationIntegrations] // Both when searching
    : []

  // All categories including migrations
  const allCategories = categories

  return (
    <section className="pb-24 lg:pb-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Search field */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-6"
        >
          <div className="relative max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search integrations..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 text-sm bg-card border border-border rounded-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors placeholder:text-muted-foreground"
            />
          </div>
        </motion.div>

        {/* Button-based filter tabs */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="flex flex-wrap items-center gap-2 mb-8"
        >
          {allCategories.map((category) => (
            <button
              key={category.value}
              onClick={() => setActiveCategory(category.value)}
              className={`px-4 py-2 text-sm font-medium rounded-sm border transition-colors ${
                activeCategory === category.value
                  ? "bg-primary text-primary-foreground border-primary"
                  : "bg-card text-muted-foreground border-border hover:border-primary/50 hover:text-foreground"
              }`}
            >
              {category.label}
            </button>
          ))}
        </motion.div>

        {/* Unified results when searching or filtering by migrations */}
        {showUnifiedResults && (
          <>
            {unifiedFilteredResults.length > 0 ? (
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 border border-border rounded-sm overflow-hidden">
                {unifiedFilteredResults.map((integration, i) => (
                  <motion.div
                    key={integration.slug}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 + i * 0.03 }}
                    className="group relative bg-card hover:bg-secondary/30 transition-colors border-b border-r border-border"
                  >
                    <Link href={`/integrations/${integration.slug}`} className="block p-5">
                      <div className="w-10 h-10 rounded-sm bg-card border border-border flex items-center justify-center mb-4 group-hover:border-primary/30 transition-colors overflow-hidden">
                        {integration.logo ? (
                          <Image
                            src={integration.logo}
                            alt={`${integration.name} logo`}
                            width={28}
                            height={28}
                            className="object-contain"
                          />
                        ) : (
                          <IntegrationIcon name={integration.iconName} className="w-5 h-5 text-primary" />
                        )}
                      </div>

                      <h3 className="text-sm font-semibold text-foreground group-hover:text-primary transition-colors">
                        {integration.name}
                      </h3>
                      <p className="mt-1 text-xs text-muted-foreground leading-relaxed">{integration.description}</p>

                      <div className="mt-3 flex items-center gap-1 text-xs font-medium text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                        Learn more
                        <ArrowRight className="w-3 h-3" />
                      </div>
                    </Link>
                  </motion.div>
                ))}
              </div>
            ) : (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center py-12 text-muted-foreground"
              >
                No integrations found matching your search.
              </motion.div>
            )}
          </>
        )}

        {/* Separate sections when showing all without search */}
        {!showUnifiedResults && (
          <>
            {/* Integrations Section */}
            {filteredIntegrations.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
              >
                {activeCategory === "all" && (
                  <>
                    <h2 className="text-xl font-semibold text-foreground mb-2">Integrations</h2>
                    <p className="text-sm text-muted-foreground mb-6">
                      Connect your tools and platforms to streamline your workflow
                    </p>
                  </>
                )}

                <div className="grid sm:grid-cols-2 lg:grid-cols-4 border border-border rounded-sm overflow-hidden">
                  {filteredIntegrations.map((integration, i) => (
                    <motion.div
                      key={integration.slug}
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.4 + i * 0.03 }}
                      className="group relative bg-card hover:bg-secondary/30 transition-colors border-b border-r border-border"
                    >
                      <Link href={`/integrations/${integration.slug}`} className="block p-5">
                        <div className="w-10 h-10 rounded-sm bg-card border border-border flex items-center justify-center mb-4 group-hover:border-primary/30 transition-colors overflow-hidden">
                          {integration.logo ? (
                            <Image
                              src={integration.logo}
                              alt={`${integration.name} logo`}
                              width={28}
                              height={28}
                              className="object-contain"
                            />
                          ) : (
                            <IntegrationIcon name={integration.iconName} className="w-5 h-5 text-primary" />
                          )}
                        </div>

                        <h3 className="text-sm font-semibold text-foreground group-hover:text-primary transition-colors">
                          {integration.name}
                        </h3>
                        <p className="mt-1 text-xs text-muted-foreground leading-relaxed">{integration.description}</p>

                        <div className="mt-3 flex items-center gap-1 text-xs font-medium text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                          Learn more
                          <ArrowRight className="w-3 h-3" />
                        </div>
                      </Link>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}

            {filteredIntegrations.length === 0 && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center py-12 text-muted-foreground"
              >
                No integrations found matching your criteria.
              </motion.div>
            )}

            {/* Migration Integrations Section - only show when "All" is selected */}
            {activeCategory === "all" && filteredMigrationIntegrations.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="mt-16"
              >
                <h2 className="text-xl font-semibold text-foreground mb-2">Migrations</h2>
                <p className="text-sm text-muted-foreground mb-6">
                  Seamlessly migrate from your existing helpdesk to Wilmo
                </p>

                <div className="grid sm:grid-cols-2 lg:grid-cols-4 border border-border rounded-sm overflow-hidden">
                  {filteredMigrationIntegrations.map((integration, i) => (
                    <motion.div
                      key={integration.slug}
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.6 + i * 0.03 }}
                      className="group relative bg-card hover:bg-secondary/30 transition-colors border-b border-r border-border"
                    >
                      <Link href={`/integrations/${integration.slug}`} className="block p-5">
                        <div className="w-10 h-10 rounded-sm bg-card border border-border flex items-center justify-center mb-4 group-hover:border-primary/30 transition-colors overflow-hidden">
                          {integration.logo ? (
                            <Image
                              src={integration.logo}
                              alt={`${integration.name} logo`}
                              width={28}
                              height={28}
                              className="object-contain"
                            />
                          ) : (
                            <IntegrationIcon name={integration.iconName} className="w-5 h-5 text-primary" />
                          )}
                        </div>

                        <h3 className="text-sm font-semibold text-foreground group-hover:text-primary transition-colors">
                          {integration.name}
                        </h3>
                        <p className="mt-1 text-xs text-muted-foreground leading-relaxed">{integration.description}</p>

                        <div className="mt-3 flex items-center gap-1 text-xs font-medium text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                          Learn more
                          <ArrowRight className="w-3 h-3" />
                        </div>
                      </Link>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}
          </>
        )}

      </div>
    </section>
  )
}
