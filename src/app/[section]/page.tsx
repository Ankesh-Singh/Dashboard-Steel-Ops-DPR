import { notFound } from "next/navigation"
import { SteelOpsPage } from "@/components/steelops-page"

const routeSections = ["production", "maintenance", "quality", "inventory", "dispatch", "energy", "machines", "reports", "analytics", "settings"] as const

export const dynamicParams = false

export function generateStaticParams() {
  return routeSections.map((section) => ({ section }))
}

export default async function SectionPage({ params }: { params: Promise<{ section: string }> }) {
  const { section } = await params
  if (!routeSections.includes(section as (typeof routeSections)[number])) notFound()
  return <SteelOpsPage section={section} />
}
