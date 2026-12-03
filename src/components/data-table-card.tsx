"use client"

import * as React from "react"
import { ChevronLeft, ChevronRight, Search } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import type { TableDefinition } from "@/data/steelops-data"

const PAGE_SIZE = 8
const positive = new Set(["OK", "Running", "Resolved", "Dispatched", "Accepted", "Normal", "Stable"])
const warning = new Set(["Idle", "Pending", "Low", "Rework", "Medium"])

function StatusBadge({ value }: { value: string }) {
  const variant = positive.has(value) ? "secondary" : warning.has(value) ? "outline" : ["Breakdown", "Rejected", "High"].includes(value) ? "destructive" : "default"
  return <Badge variant={variant}>{value}</Badge>
}

export function DataTableCard({ table }: { table: TableDefinition }) {
  const [query, setQuery] = React.useState("")
  const [page, setPage] = React.useState(0)
  const filtered = React.useMemo(() => table.rows.filter((row) => Object.values(row).some((value) => String(value).toLowerCase().includes(query.toLowerCase()))), [query, table.rows])
  const pageCount = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE))
  const rows = filtered.slice(page * PAGE_SIZE, page * PAGE_SIZE + PAGE_SIZE)

  return (
    <Card className="min-w-0 border-none shadow-[0_1px_2px_var(--color-rule)]">
      <CardHeader className="border-b sm:grid-cols-[1fr_auto] sm:items-center">
        <CardTitle>{table.title}</CardTitle>
        <InputGroup className="w-full sm:w-64">
          <InputGroupInput value={query} onChange={(event) => { setQuery(event.target.value); setPage(0) }} placeholder="Search records…" aria-label={`Search ${table.title}`} />
          <InputGroupAddon><Search /></InputGroupAddon>
        </InputGroup>
      </CardHeader>
      <CardContent className="px-0">
        <div className="hidden overflow-x-auto md:block">
          <Table>
            <TableHeader>
              <TableRow>
                {table.columns.map((column) => <TableHead key={column.key} className="font-code text-[11px] uppercase tracking-[0.06em] whitespace-nowrap">{column.label}</TableHead>)}
              </TableRow>
            </TableHeader>
            <TableBody>
              {rows.map((row, rowIndex) => (
                <TableRow key={`${table.title}-${page}-${rowIndex}`}>
                  {table.columns.map((column) => {
                    const value = String(row[column.key] ?? "—")
                    const isStatus = column.key.toLowerCase().includes("status") || column.key === "priority" || column.key === "remarks"
                    return <TableCell key={column.key} className="whitespace-nowrap">{isStatus ? <StatusBadge value={value} /> : value}</TableCell>
                  })}
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
        <div className="grid gap-2 p-3 md:hidden">
          {rows.map((row, rowIndex) => {
            const headingColumn = table.columns[0]
            const secondaryColumn = table.columns[1]
            return (
              <article key={`${table.title}-mobile-${page}-${rowIndex}`} className="rounded-lg bg-muted/30 p-3 ring-1 ring-foreground/[0.06]">
                <div className="mb-3 min-w-0">
                  <h3 className="truncate text-sm font-semibold">{String(row[headingColumn.key] ?? "—")}</h3>
                  {secondaryColumn && <p className="mt-0.5 truncate text-xs text-muted-foreground">{secondaryColumn.label}: {String(row[secondaryColumn.key] ?? "—")}</p>}
                </div>
                <dl className="grid grid-cols-2 gap-x-4 gap-y-3">
                  {table.columns.slice(2).map((column) => {
                    const value = String(row[column.key] ?? "—")
                    const isStatus = column.key.toLowerCase().includes("status") || column.key === "priority" || column.key === "remarks"
                    return <div key={column.key} className="min-w-0"><dt className="truncate text-[10px] font-medium uppercase tracking-wide text-muted-foreground">{column.label}</dt><dd className="mt-1 truncate text-xs font-medium">{isStatus ? <StatusBadge value={value} /> : value}</dd></div>
                  })}
                </dl>
              </article>
            )
          })}
        </div>
        <div className="flex items-center justify-between gap-3 border-t px-4 py-3 text-xs text-muted-foreground">
          <span>{filtered.length ? `${page * PAGE_SIZE + 1}–${Math.min((page + 1) * PAGE_SIZE, filtered.length)} of ${filtered.length}` : "No matching records"}</span>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="icon-sm" className="size-10 md:size-8" onClick={() => setPage((value) => Math.max(0, value - 1))} disabled={page === 0} aria-label="Previous page"><ChevronLeft /></Button>
            <span className="font-code">{page + 1} / {pageCount}</span>
            <Button variant="outline" size="icon-sm" className="size-10 md:size-8" onClick={() => setPage((value) => Math.min(pageCount - 1, value + 1))} disabled={page >= pageCount - 1} aria-label="Next page"><ChevronRight /></Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
