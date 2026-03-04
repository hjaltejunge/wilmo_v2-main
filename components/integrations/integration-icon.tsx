"use client"

import {
  ShoppingBag,
  Headphones,
  Truck,
  Mail,
  Package,
  Warehouse,
  RotateCcw,
  MessageSquare,
} from "lucide-react"
import type { IconName } from "@/lib/integrations-data"

const iconMap = {
  ShoppingBag,
  Headphones,
  Truck,
  Mail,
  Package,
  Warehouse,
  RotateCcw,
  MessageSquare,
}

interface IntegrationIconProps {
  name: IconName
  className?: string
}

export function IntegrationIcon({ name, className = "w-4 h-4" }: IntegrationIconProps) {
  const Icon = iconMap[name]
  return <Icon className={className} />
}
