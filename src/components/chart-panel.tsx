"use client"

import * as React from "react"
import { MoreVertical } from "lucide-react"
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ComposedChart,
  LabelList,
  Line,
  LineChart,
  Pie,
  PieChart,
  XAxis,
  YAxis,
} from "recharts"
import { Button } from "@/components/ui/button"
import { Card, CardAction, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ChartContainer, ChartLegend, ChartLegendContent, ChartTooltip, ChartTooltipContent, type ChartConfig } from "@/components/ui/chart"
import { DropdownMenu, DropdownMenuContent, DropdownMenuGroup, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { toast } from "sonner"
import type { ChartDefinition } from "@/data/steelops-data"

const palette = [
  "var(--color-accent-blue)",
  "var(--color-accent-cyan)",
  "var(--color-accent-green)",
  "var(--color-accent-amber)",
  "var(--color-accent-red)",
  "var(--color-accent-violet)",
]

function axisProps() {
  return { tickLine: false, axisLine: false, fontSize: 11 }
}

export function ChartPanel({ chart, index }: { chart: ChartDefinition; index: number }) {
  const [renderKey, setRenderKey] = React.useState(0)
  const xKey = chart.xKey ?? Object.keys(chart.data[0] ?? {})[0]
  const primaryKey = chart.keys[0]
  const primaryValues = chart.data.map((row) => Number(row[primaryKey])).filter(Number.isFinite)
  const total = primaryValues.reduce((sum, value) => sum + value, 0)
  const average = total / Math.max(primaryValues.length, 1)
  const peak = Math.max(...primaryValues, 0)
  const latest = primaryValues.at(-1) ?? 0
  const formatValue = (value: number) => new Intl.NumberFormat("en-IN", { maximumFractionDigits: value < 10 ? 2 : 1, notation: value >= 10000 ? "compact" : "standard" }).format(value)
  const config = chart.keys.reduce<ChartConfig>((result, key, keyIndex) => {
    result[key] = { label: key.replaceAll("_", " "), color: chart.colors?.[keyIndex] ?? palette[(index + keyIndex) % palette.length] }
    return result
  }, {})

  const common = (
    <>
      <CartesianGrid vertical={false} strokeDasharray="3 3" />
      <XAxis dataKey={xKey} {...axisProps()} interval="preserveStartEnd" minTickGap={24} />
      <YAxis {...axisProps()} width={36} />
      <ChartTooltip content={<ChartTooltipContent />} />
      {chart.keys.length > 1 && <ChartLegend content={<ChartLegendContent />} />}
    </>
  )

  const content = (() => {
    switch (chart.kind) {
      case "area":
        return (
          <AreaChart data={chart.data} margin={{ left: 0, right: 12, top: 8 }}>
            {common}
            {chart.keys.map((key, keyIndex) => <Area key={key} dataKey={key} type="monotone" fill={`var(--color-${key})`} fillOpacity={0.14} stroke={`var(--color-${key})`} strokeWidth={2} isAnimationActive animationDuration={650 + keyIndex * 80} />)}
          </AreaChart>
        )
      case "line":
        return (
          <LineChart data={chart.data} margin={{ left: 0, right: 12, top: 8 }}>
            {common}
            {chart.keys.map((key) => <Line key={key} dataKey={key} type="monotone" stroke={`var(--color-${key})`} strokeWidth={2.25} dot={false} connectNulls isAnimationActive animationDuration={700} />)}
          </LineChart>
        )
      case "horizontal":
        return (
          <BarChart data={chart.data} layout="vertical" margin={{ left: 12, right: 20, top: 4 }}>
            <CartesianGrid horizontal={false} strokeDasharray="3 3" />
            <XAxis type="number" {...axisProps()} />
            <YAxis dataKey={xKey} type="category" width={106} {...axisProps()} />
            <ChartTooltip content={<ChartTooltipContent />} />
            {chart.keys.map((key) => <Bar key={key} dataKey={key} fill={`var(--color-${key})`} radius={[0, 5, 5, 0]} animationDuration={650}><LabelList dataKey={key} position="right" fontSize={10} fill="var(--color-muted-text)" /></Bar>)}
          </BarChart>
        )
      case "donut":
        return (
          <PieChart>
            <ChartTooltip content={<ChartTooltipContent nameKey={xKey} hideLabel />} />
            <Pie data={chart.data} dataKey={chart.keys[0]} nameKey={xKey} innerRadius="48%" outerRadius="72%" paddingAngle={2} stroke="var(--color-paper)">
              {chart.data.map((_, cellIndex) => <Cell key={cellIndex} fill={palette[cellIndex % palette.length]} />)}
            </Pie>
          </PieChart>
        )
      case "scatter":
        return (
          <LineChart data={chart.data} margin={{ left: 14, right: 20, top: 12, bottom: 28 }}>
            <CartesianGrid vertical={false} strokeDasharray="3 3" />
            <XAxis dataKey={xKey} type="number" domain={["dataMin - 2", "dataMax + 2"]} {...axisProps()} label={{ value: chart.xLabel ?? xKey, position: "insideBottom", offset: -18, fontSize: 11 }} />
            <YAxis type="number" domain={["auto", "auto"]} {...axisProps()} width={48} label={{ value: chart.yLabel ?? chart.keys[0], angle: -90, position: "insideLeft", offset: -2, fontSize: 11 }} />
            <ChartTooltip cursor={{ strokeDasharray: "4 4" }} content={<ChartTooltipContent />} />
            <Line dataKey={chart.keys[0]} type="monotone" stroke={`var(--color-${chart.keys[0]})`} strokeWidth={2.5} dot={{ r: 4, strokeWidth: 2, fill: "var(--card)" }} activeDot={{ r: 6 }} animationDuration={700} />
          </LineChart>
        )
      case "composed":
        if (chart.title.includes("Pareto")) {
          return (
            <ComposedChart data={chart.data} margin={{ left: 0, right: 12, top: 8 }}>
              <CartesianGrid vertical={false} strokeDasharray="3 3" />
              <XAxis dataKey={xKey} {...axisProps()} />
              <YAxis yAxisId="value" {...axisProps()} width={38} />
              <YAxis yAxisId="cumulative" orientation="right" domain={[0, 100]} tickFormatter={(value) => `${value}%`} {...axisProps()} width={42} />
              <ChartTooltip content={<ChartTooltipContent />} />
              <ChartLegend content={<ChartLegendContent />} />
              <Bar yAxisId="value" dataKey={chart.keys[0]} fill={`var(--color-${chart.keys[0]})`} fillOpacity={0.82} radius={[6, 6, 0, 0]}><LabelList dataKey={chart.keys[0]} position="top" fontSize={10} fill="var(--color-muted-text)" /></Bar>
              <Line yAxisId="cumulative" dataKey={chart.keys[1]} type="monotone" stroke={`var(--color-${chart.keys[1]})`} strokeWidth={2.5} dot={{ r: 3, fill: "var(--card)", strokeWidth: 2 }} />
            </ComposedChart>
          )
        }
        return (
          <ComposedChart data={chart.data} margin={{ left: 0, right: 12, top: 8 }}>
            {common}
            <Bar dataKey={chart.keys[0]} fill={`var(--color-${chart.keys[0]})`} fillOpacity={0.65} radius={[5, 5, 0, 0]} />
            {chart.keys.slice(1).map((key) => <Line key={key} dataKey={key} type="monotone" stroke={`var(--color-${key})`} strokeWidth={2.25} dot={{ r: 3 }} connectNulls />)}
          </ComposedChart>
        )
      default:
        return (
          <BarChart data={chart.data} margin={{ left: 0, right: 12, top: 8 }}>
            {common}
            {chart.keys.map((key) => <Bar key={key} dataKey={key} fill={`var(--color-${key})`} radius={[5, 5, 0, 0]} animationDuration={650}>{chart.data.length <= 8 && <LabelList dataKey={key} position="top" fontSize={10} fill="var(--color-muted-text)" />}</Bar>)}
          </BarChart>
        )
    }
  })()

  return (
    <Card className="min-w-0 overflow-hidden border-none bg-card/80 shadow-[0_1px_2px_var(--color-rule),0_16px_38px_-32px_var(--color-ink)] ring-1 ring-foreground/[0.06]">
      <CardHeader>
        <CardTitle>{chart.title}</CardTitle>
        {chart.subtitle && <CardDescription>{chart.subtitle}</CardDescription>}
        <CardAction>
          <DropdownMenu>
            <DropdownMenuTrigger render={<Button variant="ghost" size="icon-sm" aria-label={`Options for ${chart.title}`} />}>
              <MoreVertical />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuGroup>
                <DropdownMenuItem onClick={() => setRenderKey((value) => value + 1)}>Replay chart</DropdownMenuItem>
                <DropdownMenuItem onClick={() => toast.success(`${chart.title} added to report`)}>Add to report</DropdownMenuItem>
                <DropdownMenuItem onClick={() => toast.info(`${chart.title}: ${formatValue(total)} total across ${chart.data.length} records`)}>View summary</DropdownMenuItem>
              </DropdownMenuGroup>
            </DropdownMenuContent>
          </DropdownMenu>
        </CardAction>
      </CardHeader>
      <CardContent className="grid gap-3 px-3 pb-3">
        {chart.kind !== "donut" && (
          <dl className="grid grid-cols-3 divide-x rounded-lg bg-muted/35 px-2 py-2 ring-1 ring-foreground/[0.045]">
            {[{ label: "Latest", value: latest }, { label: "Average", value: average }, { label: "Peak", value: peak }].map((item) => (
              <div key={item.label} className="min-w-0 px-2">
                <dt className="truncate text-[10px] font-medium uppercase tracking-wide text-muted-foreground">{item.label}</dt>
                <dd className="mt-0.5 truncate font-heading text-sm font-semibold">{formatValue(item.value)}</dd>
              </div>
            ))}
          </dl>
        )}
        <div className="relative min-w-0 rounded-lg bg-background/45 px-1 pt-2 ring-1 ring-foreground/[0.045]">
          <ChartContainer key={renderKey} config={config} className="h-[248px] w-full min-w-0 aspect-auto sm:h-[292px]" initialDimension={{ width: 560, height: 292 }}>
            {content}
          </ChartContainer>
          {chart.kind === "donut" && (
            <div className="pointer-events-none absolute inset-x-0 top-[104px] text-center sm:top-[124px]">
              <div className="font-heading text-xl font-semibold">{formatValue(total)}</div>
              <div className="text-[10px] uppercase tracking-wide text-muted-foreground">Total</div>
            </div>
          )}
        </div>
        {chart.kind === "donut" && (
          <div className="grid gap-1.5 sm:grid-cols-2">
            {chart.data.map((row, cellIndex) => {
              const value = Number(row[primaryKey] ?? 0)
              const label = String(row[xKey] ?? `Series ${cellIndex + 1}`)
              return (
                <div key={label} className="flex min-w-0 items-center gap-2 rounded-md px-2 py-1.5 hover:bg-muted/45">
                  <span className="size-2.5 shrink-0 rounded-full" style={{ backgroundColor: palette[cellIndex % palette.length] }} aria-hidden="true" />
                  <span className="min-w-0 flex-1 truncate text-xs">{label}</span>
                  <span className="font-code text-xs font-medium">{formatValue(value)}</span>
                  <span className="w-10 text-right text-[10px] text-muted-foreground">{Math.round((value / Math.max(total, 1)) * 100)}%</span>
                </div>
              )
            })}
          </div>
        )}
      </CardContent>
    </Card>
  )
}
