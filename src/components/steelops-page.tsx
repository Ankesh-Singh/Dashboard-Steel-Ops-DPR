"use client"

import * as React from "react"
import { motion } from "motion/react"
import {
  CalendarDays,
  Download,
  Eye,
  FileSpreadsheet,
  FileText,
  Printer,
  Save,
} from "lucide-react"
import { useTheme } from "next-themes"
import { toast } from "sonner"
import { AppShell, usePlant } from "@/components/app-shell"
import { ChartPanel } from "@/components/chart-panel"
import { DataTableCard } from "@/components/data-table-card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardAction, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Field, FieldDescription, FieldGroup, FieldLabel, FieldSet, FieldLegend } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select"
import { Separator } from "@/components/ui/separator"
import { Switch } from "@/components/ui/switch"
import { getFilteredSection, getPlantSection, reports, plants, type DashboardFilters, type Metric, type PlantName } from "@/data/steelops-data"

const filterOptions: Record<string, string[]> = {
  range: ["This month", "Last 7 days", "Last 30 days", "This quarter"],
  shift: ["Shift General", "Morning", "Night"],
  machine: ["RM-04", "RM-03", "RM-02", "All Machines"],
  line: ["All Lines", "Rolling", "Casting", "Melting"],
  grade: ["All Grades", "Fe500D", "Fe550D", "Fe500"],
  department: ["All Departments", "Rolling", "Casting", "Melting", "Utilities"],
}

function defaultFilters(filters: string[]) {
  return Object.fromEntries(filters.map((filter) => [filter, filterOptions[filter]?.[0] ?? filter]))
}

function FilterBar({ filters = [], values, onChange, onReset, isUpdating }: { filters?: string[]; values: DashboardFilters; onChange: (key: string, value: string) => void; onReset: () => void; isUpdating: boolean }) {
  return (
    <Card size="sm" className="border-none bg-card/85 shadow-[0_1px_2px_var(--color-rule),0_8px_24px_-20px_var(--color-ink)] ring-1 ring-foreground/[0.06]">
      <CardContent className="grid grid-cols-1 gap-3 px-3 py-3 min-[420px]:grid-cols-2 md:flex md:items-end">
        <div className="col-span-full flex h-7 items-center justify-between md:hidden">
          <span className="flex items-center gap-2 text-xs font-medium text-muted-foreground"><CalendarDays className="size-4" />Filters</span>
          <Button variant="ghost" size="sm" onClick={onReset} disabled={isUpdating}>Reset</Button>
        </div>
        {filters.map((filter) => (
          <label key={filter} className="grid min-w-0 gap-1 md:min-w-36 md:flex-1 lg:max-w-48">
            <span className="px-1 text-[11px] font-medium capitalize text-muted-foreground">{filter}</span>
            <NativeSelect className="w-full" value={values[filter]} aria-label={`Filter by ${filter}`} onChange={(event) => onChange(filter, event.target.value)} disabled={isUpdating}>
              {filterOptions[filter]?.map((option) => <NativeSelectOption key={option} value={option}>{option}</NativeSelectOption>)}
            </NativeSelect>
          </label>
        ))}
        <Button variant="ghost" size="sm" className="mb-0.5 ml-auto hidden md:inline-flex" onClick={onReset} disabled={isUpdating}>Reset</Button>
      </CardContent>
    </Card>
  )
}

function MetricCard({ metric, index }: { metric: Metric; index: number }) {
  const Icon = metric.icon
  return (
    <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.32, delay: Math.min(index * 0.025, 0.25) }}>
      <Card size="sm" className="h-full min-h-28 border-none bg-card shadow-[0_1px_2px_var(--color-rule),0_10px_30px_-24px_var(--color-ink)] ring-1 ring-foreground/[0.06] transition-[box-shadow,background-color] duration-200 hover:bg-card/90 hover:shadow-[0_2px_4px_var(--color-rule),0_14px_32px_-22px_var(--color-ink)]">
        <CardHeader className="grid-cols-[1fr_auto]">
          <CardTitle className="font-code text-[11px] font-semibold uppercase tracking-[0.06em] text-muted-foreground">{metric.label}</CardTitle>
          <CardAction><Icon className="size-4 text-muted-foreground" /></CardAction>
        </CardHeader>
        <CardContent className="mt-auto grid gap-2">
          <div className="flex min-w-0 items-baseline gap-1.5">
            <span className="min-w-0 truncate font-heading text-2xl font-semibold tracking-tight sm:text-[26px]">{metric.value}</span>
            {metric.unit && <span className="shrink-0 text-xs text-muted-foreground">{metric.unit}</span>}
          </div>
          <div className="flex min-h-5 items-center gap-2">
            {metric.delta && <Badge variant={metric.delta.startsWith("−") ? "outline" : "secondary"}>{metric.delta}</Badge>}
            <span className="truncate text-[11px] text-muted-foreground">{metric.delta?.includes("leader") ? "for selected scope" : "vs previous period"}</span>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  )
}

function downloadText(name: string, content: string, type: string) {
  const blob = new Blob([content], { type })
  const url = URL.createObjectURL(blob)
  const anchor = document.createElement("a")
  anchor.href = url
  anchor.download = name
  anchor.click()
  URL.revokeObjectURL(url)
}

function ReportsView() {
  const [preview, setPreview] = React.useState<(typeof reports)[number] | null>(null)
  return (
    <div className="grid gap-4 md:grid-cols-2 2xl:grid-cols-3">
      {reports.map((report, index) => (
        <motion.div key={report.title} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.36, delay: index * 0.045 }}>
          <Card className="h-full border-none shadow-[0_1px_2px_var(--color-rule)]">
            <div className={`metric-${report.tone === "violet" || report.tone === "cyan" ? "blue" : report.tone} relative min-h-36 border-b bg-[color-mix(in_oklch,var(--metric-accent),transparent_88%)] p-5`}>
              <div className="flex items-start justify-between gap-4">
                <div className="flex size-11 items-center justify-center rounded-lg bg-background/90 ring-1 ring-foreground/10"><FileText className="size-5" /></div>
                <Badge variant="secondary"><CalendarDays data-icon="inline-start" />{report.schedule}</Badge>
              </div>
              <div className="mt-7 grid grid-cols-3 gap-2 opacity-45" aria-hidden="true"><Separator /><Separator /><Separator /><Separator /><Separator /><Separator /></div>
            </div>
            <CardHeader><CardTitle>{report.title}</CardTitle><CardDescription>{report.description}</CardDescription></CardHeader>
            <CardFooter className="flex flex-wrap gap-2 bg-transparent">
              <Button variant="outline" size="sm" onClick={() => setPreview(report)}><Eye data-icon="inline-start" />Preview</Button>
              <Button variant="outline" size="sm" onClick={() => downloadText(`${report.title}.pdf.txt`, `${report.title}\n\n${report.description}\n\nGenerated by SteelOps DPR.`, "text/plain")}><FileText data-icon="inline-start" />PDF</Button>
              <Button variant="outline" size="sm" onClick={() => downloadText(`${report.title}.csv`, "metric,value\nProduction,80\nTarget,86\nAchievement,93%", "text/csv")}><FileSpreadsheet data-icon="inline-start" />Excel</Button>
              <Button variant="ghost" size="sm" className="ml-auto" onClick={() => window.print()}><Printer data-icon="inline-start" />Print</Button>
            </CardFooter>
          </Card>
        </motion.div>
      ))}
      <Dialog open={Boolean(preview)} onOpenChange={(open) => !open && setPreview(null)}>
        <DialogContent className="sm:max-w-2xl">
          <DialogHeader><DialogTitle>{preview?.title}</DialogTitle><DialogDescription>{preview?.description}</DialogDescription></DialogHeader>
          <div className="grid gap-3 sm:grid-cols-3">
            {[{ label: "Production", value: "80 MT" }, { label: "Achievement", value: "93.0%" }, { label: "Availability", value: "100%" }].map((item) => <Card size="sm" key={item.label}><CardHeader><CardDescription>{item.label}</CardDescription><CardTitle className="text-2xl">{item.value}</CardTitle></CardHeader></Card>)}
          </div>
          <div className="rounded-lg border bg-muted/35 p-4 text-sm leading-6">This preview summarizes the selected operational period, including production, availability, quality, and exception trends for stakeholder review.</div>
          <DialogFooter showCloseButton><Button onClick={() => preview && downloadText(`${preview.title}.txt`, `${preview.title}\n\n${preview.description}\n`, "text/plain")}><Download data-icon="inline-start" />Download report</Button></DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}

function SettingsView() {
  const { resolvedTheme, setTheme } = useTheme()
  const { plant, setPlant } = usePlant()
  const [density, setDensity] = React.useState("Normal")
  const [form, setForm] = React.useState({ name: "R. Kumar", role: "Plant Head", email: "r.kumar@bharatsteel.com" })
  const [alerts, setAlerts] = React.useState({ breakdown: true, stock: true, quality: true, report: false })

  React.useEffect(() => {
    const stored = window.localStorage.getItem("steelops-settings")
    const frame = window.requestAnimationFrame(() => {
      if (stored) {
        try {
          const parsed = JSON.parse(stored) as { density?: string; form?: typeof form; alerts?: typeof alerts }
          if (parsed.density) setDensity(parsed.density)
          if (parsed.form) setForm(parsed.form)
          if (parsed.alerts) setAlerts(parsed.alerts)
        } catch { /* invalid local preference is ignored */ }
      }
    })
    return () => window.cancelAnimationFrame(frame)
  }, [])

  function save() {
    window.localStorage.setItem("steelops-settings", JSON.stringify({ density, form, alerts }))
    toast.success("Settings saved")
  }

  return (
    <div className="grid gap-4 xl:grid-cols-2">
      <Card className="border-none shadow-[0_1px_2px_var(--color-rule)]">
        <CardHeader><CardTitle>Appearance</CardTitle><CardDescription>Choose how the control room interface is displayed.</CardDescription></CardHeader>
        <CardContent>
          <FieldGroup>
            <Field orientation="horizontal">
              <div className="flex-1"><FieldLabel htmlFor="dark-mode">Dark mode</FieldLabel><FieldDescription>Use a low-glare Notion-inspired workspace.</FieldDescription></div>
              <Switch id="dark-mode" checked={resolvedTheme === "dark"} onCheckedChange={(checked) => setTheme(checked ? "dark" : "light")} />
            </Field>
            <Separator />
            <Field><FieldLabel htmlFor="density">Table density</FieldLabel><NativeSelect id="density" className="w-full" value={density} onChange={(event) => setDensity(event.target.value)}><NativeSelectOption>Comfortable</NativeSelectOption><NativeSelectOption>Normal</NativeSelectOption><NativeSelectOption>Compact</NativeSelectOption></NativeSelect></Field>
          </FieldGroup>
        </CardContent>
      </Card>
      <Card className="border-none shadow-[0_1px_2px_var(--color-rule)]">
        <CardHeader><CardTitle>Defaults</CardTitle><CardDescription>Initial plant and reporting range.</CardDescription></CardHeader>
        <CardContent><FieldGroup><Field><FieldLabel htmlFor="default-plant">Default plant</FieldLabel><NativeSelect id="default-plant" className="w-full" value={plant} onChange={(event) => setPlant(event.target.value as PlantName)}>{plants.map((name) => <NativeSelectOption key={name} value={name}>{name}</NativeSelectOption>)}</NativeSelect></Field><Field><FieldLabel htmlFor="default-range">Default date range</FieldLabel><NativeSelect id="default-range" className="w-full"><NativeSelectOption>This month</NativeSelectOption><NativeSelectOption>Last 7 days</NativeSelectOption><NativeSelectOption>Last 30 days</NativeSelectOption></NativeSelect></Field></FieldGroup></CardContent>
      </Card>
      <Card className="border-none shadow-[0_1px_2px_var(--color-rule)]">
        <CardHeader><CardTitle>Notifications</CardTitle><CardDescription>Operational alerts shown in the header.</CardDescription></CardHeader>
        <CardContent>
          <FieldSet><FieldLegend className="sr-only">Notification preferences</FieldLegend><FieldGroup>
            {[
              ["breakdown", "Breakdown alerts", "Critical machine breakdowns"],
              ["stock", "Low stock alerts", "Raw material and consumables"],
              ["quality", "Quality anomalies", "Rejection rate above 5%"],
              ["report", "Daily report delivery", "Email at 06:00 AM"],
            ].map(([key, label, description]) => <Field key={key} orientation="horizontal"><div className="flex-1"><FieldLabel htmlFor={key}>{label}</FieldLabel><FieldDescription>{description}</FieldDescription></div><Switch id={key} checked={alerts[key as keyof typeof alerts]} onCheckedChange={(checked) => setAlerts((current) => ({ ...current, [key]: checked }))} /></Field>)}
          </FieldGroup></FieldSet>
        </CardContent>
      </Card>
      <Card className="border-none shadow-[0_1px_2px_var(--color-rule)]">
        <CardHeader><CardTitle>Profile</CardTitle><CardDescription>Displayed in the plant operations header.</CardDescription></CardHeader>
        <CardContent><FieldGroup><Field><FieldLabel htmlFor="full-name">Full name</FieldLabel><Input id="full-name" value={form.name} onChange={(event) => setForm((current) => ({ ...current, name: event.target.value }))} /></Field><Field><FieldLabel htmlFor="role">Role</FieldLabel><Input id="role" value={form.role} onChange={(event) => setForm((current) => ({ ...current, role: event.target.value }))} /></Field><Field><FieldLabel htmlFor="email">Email</FieldLabel><Input id="email" type="email" value={form.email} onChange={(event) => setForm((current) => ({ ...current, email: event.target.value }))} /></Field><Button className="w-fit" onClick={save}><Save data-icon="inline-start" />Save changes</Button></FieldGroup></CardContent>
      </Card>
    </div>
  )
}

function SteelOpsContent({ section }: { section: string }) {
  const { plant } = usePlant()
  const baseData = React.useMemo(() => getPlantSection(section, plant), [plant, section])
  const availableFilters = baseData?.filters ?? []
  const [filters, setFilters] = React.useState<DashboardFilters>(() => defaultFilters(availableFilters))
  const [isUpdating, startTransition] = React.useTransition()
  const data = React.useMemo(() => getFilteredSection(section, plant, filters), [filters, plant, section])
  const title = section === "reports" ? "Reports" : section === "settings" ? "Settings" : data?.title ?? "Dashboard"
  const subtitle = section === "reports" ? "Pre-built operational reports for stakeholders" : section === "settings" ? "Preferences and profile" : data?.subtitle ?? "Plant operations"

  function updateFilter(key: string, value: string) {
    startTransition(() => setFilters((current) => ({ ...current, [key]: value })))
  }

  function resetFilters() {
    startTransition(() => setFilters(defaultFilters(availableFilters)))
  }

  return (
      <div className="mx-auto flex w-full max-w-[1800px] flex-col gap-4 px-3 py-5 sm:px-5 sm:py-7 lg:px-7">
        <motion.header initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }} className="min-w-0">
          <h1 className="min-w-0 text-2xl font-semibold tracking-tight [overflow-wrap:anywhere] sm:text-3xl">{title}</h1>
          <p className="mt-1 text-sm text-muted-foreground sm:text-base">{subtitle}</p>
        </motion.header>
        {data?.filters && <FilterBar filters={data.filters} values={filters} onChange={updateFilter} onReset={resetFilters} isUpdating={isUpdating} />}
        {data && (
          <div className={`flex flex-col gap-4 transition-opacity duration-200 ${isUpdating ? "opacity-60" : "opacity-100"}`} aria-busy={isUpdating}>
            <section aria-label="Key metrics" className={`grid auto-rows-fr gap-3 ${data.metrics.length <= 4 ? "grid-cols-1 min-[420px]:grid-cols-2 xl:grid-cols-4" : "grid-cols-1 min-[420px]:grid-cols-2 md:grid-cols-3 2xl:grid-cols-6"}`}>
              {data.metrics.map((metric, index) => <MetricCard key={metric.label} metric={metric} index={index} />)}
            </section>
            <section aria-label="Analytics charts" className={`grid min-w-0 gap-4 ${section === "dashboard" ? "xl:grid-cols-2 2xl:grid-cols-3" : "xl:grid-cols-2"}`}>
              {data.charts.map((chart, index) => <ChartPanel key={chart.title} chart={chart} index={index} />)}
            </section>
            {data.tables.length > 0 && <section aria-label="Operational records" className={`grid min-w-0 gap-4 ${section === "dashboard" ? "2xl:grid-cols-2" : "grid-cols-1"}`}>{data.tables.map((table, index) => <div key={table.title} className={section === "dashboard" && index === 2 ? "2xl:col-span-2" : undefined}><DataTableCard table={table} /></div>)}</section>}
          </div>
        )}
        {section === "reports" && <ReportsView />}
        {section === "settings" && <SettingsView />}
      </div>
  )
}

export function SteelOpsPage({ section }: { section: string }) {
  return <AppShell section={section}><SteelOpsContent section={section} /></AppShell>
}
