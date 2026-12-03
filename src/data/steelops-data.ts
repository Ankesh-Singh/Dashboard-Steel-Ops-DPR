import {
  Activity,
  AlertTriangle,
  Boxes,
  CheckCircle2,
  Clock3,
  Cpu,
  Factory,
  Gauge,
  PackageCheck,
  PauseCircle,
  ShieldCheck,
  Sparkles,
  Timer,
  Truck,
  Wrench,
  Zap,
  type LucideIcon,
} from "lucide-react"

export type MetricTone = "blue" | "green" | "amber" | "red"

export type Metric = {
  label: string
  value: string
  unit?: string
  delta?: string
  tone: MetricTone
  icon: LucideIcon
}

export type ChartKind = "line" | "area" | "bar" | "horizontal" | "donut" | "scatter" | "composed"

export type ChartDefinition = {
  title: string
  subtitle?: string
  kind: ChartKind
  data: Record<string, string | number>[]
  keys: string[]
  colors?: string[]
  labels?: string[]
  xKey?: string
  xLabel?: string
  yLabel?: string
  height?: number
}

export type TableDefinition = {
  title: string
  columns: { key: string; label: string }[]
  rows: Record<string, string | number>[]
}

export type SectionData = {
  title: string
  subtitle: string
  metrics: Metric[]
  charts: ChartDefinition[]
  tables: TableDefinition[]
  filters?: string[]
}

export type DashboardFilters = Record<string, string>

const days = Array.from({ length: 30 }, (_, index) => ({
  day: `D${index + 1}`,
  stock: Math.round(12120 + Math.sin(index / 4) * 720 + index * 22),
  utilization: Number((86 + Math.sin(index / 3) * 5 + index * 0.05).toFixed(1)),
}))

const hourly = Array.from({ length: 24 }, (_, hour) => ({
  hour: `${String(hour).padStart(2, "0")}:00`,
  output: Number(Math.max(0.3, 4.25 * Math.exp(-Math.pow(hour - 12, 2) / 46)).toFixed(1)),
}))

const productionRows = [
  { date: "30 Nov", shift: "General", machine: "RM-04", grade: "Fe500D", heat: "H27242", target: 86, actual: 80, run: 6, idle: 2, achievement: "93%", remarks: "Normal" },
  { date: "29 Nov", shift: "Night", machine: "RM-03", grade: "Fe550D", heat: "H27218", target: 82, actual: 79, run: 7.2, idle: 0.8, achievement: "96%", remarks: "Stable" },
  { date: "28 Nov", shift: "Morning", machine: "RM-02", grade: "Fe500", heat: "H27196", target: 84, actual: 81, run: 7.4, idle: 0.6, achievement: "96%", remarks: "Normal" },
]

const materialRows = [
  ["Iron Ore", "Raw Material", 4246, 522, 137, 4631, "MT", "OK"],
  ["Coking Coal", "Raw Material", 761, 661, 562, 860, "MT", "OK"],
  ["Limestone", "Raw Material", 3661, 495, 545, 3611, "MT", "OK"],
  ["Dolomite", "Raw Material", 1549, 38, 131, 1456, "MT", "OK"],
  ["Ferro Silicon", "Alloy", 1222, 696, 38, 1880, "MT", "OK"],
  ["Ferro Manganese", "Alloy", 55, 544, 316, 283, "MT", "Low"],
  ["Aluminum Shots", "Alloy", 3330, 654, 167, 3817, "KG", "OK"],
  ["Heavy Melting Scrap", "Scrap", 2925, 423, 522, 2826, "MT", "OK"],
  ["Turning Scrap", "Scrap", 1526, 25, 531, 1020, "MT", "OK"],
  ["Sponge Iron", "Scrap", 3324, 677, 110, 3891, "MT", "OK"],
  ["Billets 130mm", "Semi Finished", 4845, 581, 267, 5159, "MT", "OK"],
  ["Billets 150mm", "Semi Finished", 3668, 236, 422, 3482, "MT", "OK"],
].map(([material, category, opening, received, consumed, closing, unit, status]) => ({ material, category, opening, received, consumed, closing, unit, status }))

const dispatchRows = [
  ["DSP-20261202-00", "02 Dec", "NBCC", "TMT Bar 16mm", 38.3, "CG-19-CH-7940", "Pending"],
  ["DSP-20261202-01", "02 Dec", "IRCON", "TMT Bar 8mm", 25, "CG-17-EL-9380", "Pending"],
  ["DSP-20261202-02", "02 Dec", "JSW Steel Trading", "TMT Bar 12mm", 21.4, "CG-20-BD-6830", "Loaded"],
  ["DSP-20261202-03", "02 Dec", "NHAI", "Wire Rod 5.5mm", 28.6, "CG-8-CH-7945", "Ready"],
  ["DSP-20261202-04", "02 Dec", "Godrej Properties", "TMT Bar 16mm", 22.5, "CG-22-AB-4075", "Pending"],
  ["DSP-20261201-00", "01 Dec", "Adani Group", "TMT Bar 10mm", 38.4, "CG-10-EL-6929", "Dispatched"],
  ["DSP-20261201-01", "01 Dec", "L&T Construction", "TMT Bar 10mm", 41, "CG-19-BD-5828", "Loaded"],
  ["DSP-20261201-02", "01 Dec", "NHAI", "TMT Bar 20mm", 28.9, "CG-5-DK-6851", "Dispatched"],
  ["DSP-20261130-00", "30 Nov", "Shapoorji Pallonji", "Wire Rod 5.5mm", 33.2, "CG-11-CH-8248", "Dispatched"],
  ["DSP-20261130-01", "30 Nov", "L&T Construction", "TMT Bar 16mm", 23.4, "CG-11-BD-5638", "Dispatched"],
  ["DSP-20261130-02", "30 Nov", "NHAI", "TMT Bar 20mm", 23.1, "CG-19-EL-7167", "Dispatched"],
  ["DSP-20261130-03", "30 Nov", "Adani Group", "Wire Rod 5.5mm", 29.7, "CG-6-CH-2884", "Loaded"],
].map(([id, date, customer, product, quantity, truck, status]) => ({ id, date, customer, product, quantity, truck, status }))

const machineCodes = ["EAF-01", "EAF-02", "LRF-01", "LRF-02", "CCM-01", "CCM-02", "CCM-03", "RHF-01", "RHF-02", "RM-01", "RM-02", "RM-03", "RM-04", "COOL-01", "CUT-01", "BND-01", "BND-02", "COMP-01", "COMP-02", "TFR-01"]
const machineNames = ["Electric Arc Furnace 1", "Electric Arc Furnace 2", "Ladle Refining Furnace 1", "Ladle Refining Furnace 2", "Continuous Caster 1", "Continuous Caster 2", "Continuous Caster 3", "Reheating Furnace 1", "Reheating Furnace 2", "Rolling Mill 1", "Rolling Mill 2", "Rolling Mill 3", "Rolling Mill 4", "Cooling Bed 1", "Cutting Line 1", "Bundling Line 1", "Bundling Line 2", "Air Compressor 1", "Air Compressor 2", "Transformer 1"]
const machineRows = machineCodes.map((machine, index) => {
  const departments = index < 4 ? "Melting" : index < 7 ? "Casting" : index < 15 ? "Rolling" : "Utilities"
  const statuses = ["Idle", "Breakdown", "Running", "Running", "Running", "Running", "Idle", "Running", "Breakdown", "Maintenance", "Running", "Idle", "Running", "Running"]
  const runtime = 150 + ((index * 13) % 69)
  const idle = 6 + ((index * 7) % 24)
  const downtime = 2 + ((index * 5) % 17)
  const availability = Number((80 + ((index * 37) % 171) / 10).toFixed(1))
  return { machine, name: machineNames[index], department: departments, status: statuses[index % statuses.length], runtime, idle, downtime, availability: `${Math.min(availability, 98.8)}%`, lastMaintenance: `2026-${index % 2 ? "10" : "11"}-${String((index * 3) % 27 + 1).padStart(2, "0")}` }
})

const breakdownRows = [
  { date: "28 Nov", machine: "EAF-02", reason: "Electrode clamp fault", category: "Electrical", start: "10:20", end: "10:52", duration: 32, engineer: "A. Mishra", priority: "High", status: "Resolved" },
  { date: "24 Nov", machine: "RHF-02", reason: "Burner pressure drop", category: "Mechanical", start: "14:05", end: "14:28", duration: 23, engineer: "S. Verma", priority: "Medium", status: "Resolved" },
  { date: "18 Nov", machine: "CUT-01", reason: "Sensor misalignment", category: "Instrumentation", start: "08:42", end: "09:00", duration: 18, engineer: "P. Sahu", priority: "Low", status: "Resolved" },
]

const qualityRows = [
  { heat: "H27242", grade: "Fe500D", defect: "Surface scale", quantity: 0.7, inspector: "N. Patel", status: "Rework" },
  { heat: "H27218", grade: "Fe550D", defect: "Dimensional variance", quantity: 0.5, inspector: "K. Singh", status: "Accepted" },
  { heat: "H27196", grade: "Fe500", defect: "Edge crack", quantity: 0.3, inspector: "N. Patel", status: "Rejected" },
]

const commonFilters = ["range", "shift", "machine", "department"]

export const sections: Record<string, SectionData> = {
  dashboard: {
    title: "Executive Dashboard",
    subtitle: "Plant-wide operations · 30 Nov — 02 Dec",
    filters: ["range", "shift", "machine", "line", "grade", "department"],
    metrics: [
      { label: "Production target", value: "86", unit: "MT", tone: "blue", icon: Factory },
      { label: "Actual production", value: "80", unit: "MT", delta: "−7%", tone: "green", icon: Activity },
      { label: "Achievement", value: "93.0%", tone: "amber", icon: Gauge },
      { label: "Total downtime", value: "0", unit: "hrs", tone: "amber", icon: Timer },
      { label: "Availability", value: "100.0%", tone: "blue", icon: Gauge },
      { label: "OEE", value: "87.4%", delta: "+2.4%", tone: "green", icon: Activity },
      { label: "Running machines", value: "12 / 25", tone: "green", icon: CheckCircle2 },
      { label: "Idle machines", value: "6", tone: "amber", icon: PauseCircle },
      { label: "Breakdowns", value: "0", tone: "red", icon: AlertTriangle },
      { label: "Quality rejection", value: "0.00%", tone: "green", icon: ShieldCheck },
      { label: "Dispatched", value: "147", unit: "MT", tone: "blue", icon: Truck },
      { label: "Pending dispatch", value: "7", tone: "amber", icon: Boxes },
      { label: "Inventory level", value: "12,480", unit: "MT", tone: "blue", icon: Factory },
      { label: "Power", value: "149.4", unit: "MWh", tone: "amber", icon: Zap },
      { label: "Gas", value: "7,214", unit: "Nm³", tone: "amber", icon: Sparkles },
      { label: "Avg / hour", value: "3.3", unit: "MT", tone: "blue", icon: Cpu },
      { label: "Safety incidents", value: "2", tone: "red", icon: ShieldCheck },
      { label: "Active alerts", value: "0", tone: "red", icon: AlertTriangle },
    ],
    charts: [
      { title: "Daily Production Trend", subtitle: "Actual vs target (MT)", kind: "composed", data: [{ date: "30 Nov", target: 86, actual: 80 }, { date: "01 Dec", target: 88, actual: 84 }, { date: "02 Dec", target: 90, actual: 87 }], keys: ["target", "actual"], xKey: "date" },
      { title: "Shift-wise Production", subtitle: "MT by shift", kind: "bar", data: [{ shift: "General", production: 80 }, { shift: "Night", production: 74 }, { shift: "Morning", production: 78 }], keys: ["production"], xKey: "shift" },
      { title: "Top Machines", subtitle: "Top 5 by output (MT)", kind: "horizontal", data: [{ machine: "RM-04", output: 80 }, { machine: "RM-02", output: 77 }, { machine: "RM-03", output: 72 }, { machine: "CCM-02", output: 68 }, { machine: "EAF-01", output: 63 }], keys: ["output"], xKey: "machine" },
      { title: "Downtime Trend", subtitle: "Total downtime (min)", kind: "area", data: [{ date: "30 Nov", minutes: 14 }, { date: "01 Dec", minutes: 9 }, { date: "02 Dec", minutes: 0 }], keys: ["minutes"], xKey: "date" },
      { title: "Downtime by Category", subtitle: "Minutes lost", kind: "donut", data: [{ name: "Mechanical", value: 12 }, { name: "Electrical", value: 8 }, { name: "Instrumentation", value: 5 }], keys: ["value"], xKey: "name" },
      { title: "Quality Rejection %", subtitle: "Daily rate", kind: "line", data: [{ date: "30 Nov", rate: 0.8 }, { date: "01 Dec", rate: 0.4 }, { date: "02 Dec", rate: 0.2 }], keys: ["rate"], xKey: "date" },
      { title: "Energy Consumption", subtitle: "Daily MWh", kind: "area", data: [{ date: "30 Nov", power: 50.4 }, { date: "01 Dec", power: 48.6 }, { date: "02 Dec", power: 50.4 }], keys: ["power"], xKey: "date" },
      { title: "Dispatch Trend", subtitle: "MT dispatched", kind: "bar", data: [{ date: "30 Nov", value: 109 }, { date: "01 Dec", value: 108 }, { date: "02 Dec", value: 136 }], keys: ["value"], xKey: "date" },
      { title: "Hourly Production Curve", subtitle: "Avg MT/hr by hour", kind: "line", data: hourly, keys: ["output"], xKey: "hour" },
    ],
    tables: [
      { title: "Recent Production Entries", columns: [{ key: "date", label: "Date" }, { key: "shift", label: "Shift" }, { key: "machine", label: "Machine" }, { key: "grade", label: "Grade" }, { key: "target", label: "Target" }, { key: "actual", label: "Actual" }, { key: "achievement", label: "Ach %" }, { key: "remarks", label: "Status" }], rows: productionRows },
      { title: "Recent Breakdowns", columns: [{ key: "machine", label: "Machine" }, { key: "start", label: "Start" }, { key: "end", label: "End" }, { key: "duration", label: "Duration" }, { key: "reason", label: "Reason" }, { key: "engineer", label: "Engineer" }, { key: "status", label: "Status" }], rows: breakdownRows },
      { title: "Recent Quality Issues", columns: [{ key: "heat", label: "Heat #" }, { key: "grade", label: "Grade" }, { key: "defect", label: "Defect" }, { key: "quantity", label: "Qty (MT)" }, { key: "inspector", label: "Inspector" }, { key: "status", label: "Status" }], rows: qualityRows },
    ],
  },
  production: {
    title: "Production", subtitle: "Shift, machine, and grade output", filters: ["range", "shift", "machine", "line", "grade"],
    metrics: [
      { label: "Total production", value: "80", unit: "MT", tone: "green", icon: Factory },
      { label: "Target", value: "86", unit: "MT", tone: "blue", icon: Activity },
      { label: "Achievement", value: "93.0%", tone: "green", icon: Gauge },
      { label: "Running hours", value: "6.0", unit: "hrs", tone: "blue", icon: Activity },
      { label: "Idle hours", value: "2.0", unit: "hrs", tone: "amber", icon: Timer },
      { label: "Avg output", value: "80.0", unit: "MT/rec", tone: "blue", icon: Gauge },
      { label: "Best shift", value: "General", tone: "green", icon: Sparkles },
      { label: "Best machine", value: "RM-04", tone: "green", icon: Cpu },
    ],
    charts: [
      { title: "Daily Production", subtitle: "Actual vs target", kind: "bar", data: [{ date: "30 Nov", target: 86, actual: 80 }, { date: "01 Dec", target: 88, actual: 84 }, { date: "02 Dec", target: 90, actual: 87 }], keys: ["target", "actual"], xKey: "date" },
      { title: "Shift Comparison", kind: "bar", data: [{ shift: "General", output: 80 }, { shift: "Night", output: 74 }, { shift: "Morning", output: 78 }], keys: ["output"], xKey: "shift" },
      { title: "Machine Comparison", kind: "horizontal", data: [{ machine: "RM-04", output: 80 }, { machine: "RM-02", output: 77 }, { machine: "RM-03", output: 72 }], keys: ["output"], xKey: "machine" },
      { title: "Grade-wise Production", kind: "donut", data: [{ grade: "Fe500D", value: 80 }, { grade: "Fe550D", value: 62 }, { grade: "Fe500", value: 48 }], keys: ["value"], xKey: "grade" },
      { title: "Hourly Production", subtitle: "Avg MT/hr over 24h", kind: "line", data: hourly, keys: ["output"], xKey: "hour" },
    ],
    tables: [{ title: "Production Log", columns: [{ key: "date", label: "Date" }, { key: "shift", label: "Shift" }, { key: "machine", label: "Machine" }, { key: "grade", label: "Grade" }, { key: "heat", label: "Heat #" }, { key: "target", label: "Target" }, { key: "actual", label: "Actual" }, { key: "run", label: "Run (h)" }, { key: "idle", label: "Idle (h)" }, { key: "achievement", label: "Ach %" }, { key: "remarks", label: "Remarks" }], rows: productionRows }],
  },
  maintenance: {
    title: "Maintenance", subtitle: "Breakdown analytics and preventive maintenance", filters: commonFilters,
    metrics: [
      { label: "Total breakdowns", value: "4", tone: "red", icon: AlertTriangle },
      { label: "Total downtime", value: "185", unit: "min", tone: "amber", icon: Timer },
      { label: "MTBF", value: "226", unit: "hrs", tone: "blue", icon: Activity },
      { label: "MTTR", value: "18.5", unit: "min", tone: "amber", icon: Wrench },
      { label: "PM due", value: "12", tone: "amber", icon: Clock3 },
      { label: "Corrective (H/C)", value: "3", tone: "red", icon: CheckCircle2 },
    ],
    charts: [
      { title: "Downtime Trend", subtitle: "Minutes per day", kind: "area", data: [{ date: "26 Nov", value: 42 }, { date: "27 Nov", value: 28 }, { date: "28 Nov", value: 55 }, { date: "29 Nov", value: 32 }, { date: "30 Nov", value: 28 }], keys: ["value"], xKey: "date" },
      { title: "Downtime by Machine", kind: "horizontal", data: [{ machine: "EAF-02", value: 55 }, { machine: "RHF-02", value: 46 }, { machine: "CUT-01", value: 38 }, { machine: "RM-03", value: 27 }, { machine: "BND-02", value: 19 }], keys: ["value"], xKey: "machine" },
      { title: "Downtime by Category", kind: "donut", data: [{ name: "Mechanical", value: 72 }, { name: "Electrical", value: 58 }, { name: "Instrumentation", value: 34 }, { name: "Process", value: 21 }], keys: ["value"], xKey: "name" },
      { title: "Cost Distribution", subtitle: "₹ by category", kind: "bar", data: [{ category: "Spares", cost: 186 }, { category: "Labour", cost: 94 }, { category: "Contract", cost: 63 }, { category: "Consumables", cost: 48 }], keys: ["cost"], xKey: "category" },
      { title: "Breakdown Frequency", subtitle: "Count by machine", kind: "bar", data: [{ machine: "EAF-02", count: 5 }, { machine: "RHF-02", count: 4 }, { machine: "CUT-01", count: 3 }, { machine: "RM-03", count: 2 }], keys: ["count"], xKey: "machine" },
    ],
    tables: [{ title: "Breakdown Log", columns: [{ key: "date", label: "Date" }, { key: "machine", label: "Machine" }, { key: "reason", label: "Reason" }, { key: "category", label: "Category" }, { key: "start", label: "Start" }, { key: "end", label: "End" }, { key: "duration", label: "Duration (min)" }, { key: "engineer", label: "Engineer" }, { key: "priority", label: "Priority" }, { key: "status", label: "Status" }], rows: breakdownRows }],
  },
  quality: {
    title: "Quality", subtitle: "Rejection, rework and defect analytics", filters: ["range", "shift", "machine", "grade"],
    metrics: [
      { label: "Accepted", value: "232.6", unit: "MT", tone: "green", icon: CheckCircle2 },
      { label: "Rejected", value: "1.5", unit: "MT", tone: "red", icon: AlertTriangle },
      { label: "Rejection %", value: "0.64%", tone: "green", icon: Gauge },
      { label: "Rework %", value: "1.12%", tone: "amber", icon: Activity },
      { label: "Top defect", value: "Surface scale", tone: "amber", icon: AlertTriangle },
      { label: "First pass yield", value: "98.2%", tone: "green", icon: Activity },
    ],
    charts: [
      { title: "Defect Distribution", kind: "donut", data: [{ defect: "Surface scale", value: 34 }, { defect: "Dimensional", value: 27 }, { defect: "Edge crack", value: 18 }, { defect: "Lamination", value: 12 }], keys: ["value"], xKey: "defect" },
      { title: "Rejection Trend", subtitle: "% by day", kind: "line", data: [{ date: "26 Nov", value: 0.82 }, { date: "27 Nov", value: 0.68 }, { date: "28 Nov", value: 0.73 }, { date: "29 Nov", value: 0.55 }, { date: "30 Nov", value: 0.42 }], keys: ["value"], xKey: "date" },
      { title: "Grade-wise Rejection", kind: "bar", data: [{ grade: "Fe500D", value: 0.4 }, { grade: "Fe550D", value: 0.7 }, { grade: "Fe500", value: 0.9 }, { grade: "Fe415", value: 0.5 }], keys: ["value"], xKey: "grade" },
      { title: "Shift-wise Rejection", kind: "bar", data: [{ shift: "Morning", value: 0.5 }, { shift: "General", value: 0.7 }, { shift: "Night", value: 0.6 }], keys: ["value"], xKey: "shift" },
    ],
    tables: [{ title: "Quality Inspection Log", columns: [{ key: "heat", label: "Heat #" }, { key: "grade", label: "Grade" }, { key: "defect", label: "Defect" }, { key: "quantity", label: "Qty (MT)" }, { key: "inspector", label: "Inspector" }, { key: "status", label: "Status" }], rows: qualityRows }],
  },
  inventory: {
    title: "Inventory", subtitle: "Stock levels and material movement", filters: commonFilters,
    metrics: [
      { label: "Raw material", value: "10,558", unit: "MT", tone: "blue", icon: Boxes },
      { label: "Scrap stock", value: "7,737", unit: "MT", tone: "amber", icon: Sparkles },
      { label: "Billet stock", value: "11,962", unit: "MT", tone: "blue", icon: Boxes },
      { label: "Finished goods", value: "21,101", unit: "MT", tone: "green", icon: PackageCheck },
      { label: "Inventory value", value: "₹26.7L", tone: "blue", icon: Gauge },
      { label: "Low stock", value: "2", tone: "red", icon: AlertTriangle },
    ],
    charts: [
      { title: "Inventory Trend", subtitle: "Total stock (MT)", kind: "area", data: days, keys: ["stock"], xKey: "day" },
      { title: "Material Consumption", kind: "bar", data: materialRows.slice(0, 8).map((row) => ({ material: String(row.material).replace("Silicon", "Si"), value: Number(row.consumed) })), keys: ["value"], xKey: "material" },
      { title: "Stock Movement", subtitle: "Received vs consumed", kind: "bar", data: materialRows.slice(0, 8).map((row) => ({ material: row.material, received: Number(row.received), consumed: Number(row.consumed) })), keys: ["received", "consumed"], xKey: "material" },
      { title: "Material Distribution", kind: "donut", data: [{ name: "Raw Material", value: 10558 }, { name: "Scrap", value: 7737 }, { name: "Semi Finished", value: 11962 }, { name: "Finished Goods", value: 21101 }], keys: ["value"], xKey: "name" },
    ],
    tables: [{ title: "Material Ledger", columns: [{ key: "material", label: "Material" }, { key: "category", label: "Category" }, { key: "opening", label: "Opening" }, { key: "received", label: "Received" }, { key: "consumed", label: "Consumed" }, { key: "closing", label: "Closing" }, { key: "unit", label: "Unit" }, { key: "status", label: "Status" }], rows: materialRows }],
  },
  dispatch: {
    title: "Dispatch", subtitle: "Orders and logistics tracking", filters: ["range"],
    metrics: [
      { label: "Orders ready", value: "1", tone: "blue", icon: Boxes },
      { label: "Dispatched", value: "5", tone: "green", icon: PackageCheck },
      { label: "Pending", value: "3", tone: "amber", icon: Clock3 },
      { label: "Trucks loaded", value: "8", tone: "blue", icon: Truck },
      { label: "Efficiency", value: "41.7%", tone: "green", icon: Gauge },
    ],
    charts: [
      { title: "Daily Dispatch", subtitle: "MT dispatched", kind: "bar", data: [{ date: "30 Nov", value: 109 }, { date: "01 Dec", value: 108 }, { date: "02 Dec", value: 136 }], keys: ["value"], xKey: "date" },
      { title: "Dispatch by Customer", kind: "horizontal", data: [{ customer: "NHAI", value: 81 }, { customer: "Adani Group", value: 68 }, { customer: "L&T Construction", value: 64 }, { customer: "NBCC", value: 38 }, { customer: "Shapoorji Pallonji", value: 33 }, { customer: "IRCON", value: 25 }, { customer: "Godrej Properties", value: 22 }, { customer: "JSW Steel Trading", value: 21 }], keys: ["value"], xKey: "customer" },
      { title: "Dispatch by Product", kind: "donut", data: [{ name: "Wire Rod 5.5mm", value: 76 }, { name: "TMT Bar 16mm", value: 84 }, { name: "TMT Bar 20mm", value: 52 }, { name: "TMT Bar 10mm", value: 79 }, { name: "TMT Bar 8mm", value: 25 }, { name: "TMT Bar 12mm", value: 21 }], keys: ["value"], xKey: "name" },
      { title: "Pending Orders Trend", kind: "line", data: [{ date: "30 Nov", value: 1 }, { date: "01 Dec", value: 1 }, { date: "02 Dec", value: 5 }], keys: ["value"], xKey: "date" },
    ],
    tables: [{ title: "Dispatch Orders", columns: [{ key: "id", label: "Dispatch ID" }, { key: "date", label: "Date" }, { key: "customer", label: "Customer" }, { key: "product", label: "Product" }, { key: "quantity", label: "Qty (MT)" }, { key: "truck", label: "Truck" }, { key: "status", label: "Status" }], rows: dispatchRows }],
  },
  energy: {
    title: "Energy", subtitle: "Utilities consumption and specific energy", filters: commonFilters,
    metrics: [
      { label: "Total power", value: "149.4", unit: "MWh", tone: "amber", icon: Zap },
      { label: "Energy / ton", value: "530", unit: "kWh", tone: "blue", icon: Cpu },
      { label: "Furnace energy", value: "0.0", unit: "MWh", tone: "red", icon: Factory },
      { label: "Rolling mill", value: "149.4", unit: "MWh", tone: "amber", icon: Cpu },
      { label: "Gas", value: "7,214", unit: "Nm³", tone: "amber", icon: Sparkles },
      { label: "Water", value: "91", unit: "KL", tone: "blue", icon: Activity },
    ],
    charts: [
      { title: "Daily Power Usage", subtitle: "MWh", kind: "area", data: [{ date: "30 Nov", value: 50.4 }, { date: "01 Dec", value: 48.6 }, { date: "02 Dec", value: 50.4 }], keys: ["value"], xKey: "date" },
      { title: "Machine Energy", subtitle: "MWh by machine", kind: "horizontal", data: [{ machine: "RM-04", value: 149.4 }, { machine: "RM-03", value: 122.2 }, { machine: "CCM-02", value: 116.8 }], keys: ["value"], xKey: "machine" },
      { title: "Energy Cost Trend", subtitle: "₹ thousand", kind: "line", data: [{ date: "30 Nov", cost: 425 }, { date: "01 Dec", cost: 418 }, { date: "02 Dec", cost: 425 }], keys: ["cost"], xKey: "date" },
      { title: "Utility Distribution", kind: "donut", data: [{ name: "Power (MWh)", value: 149.4 }, { name: "Gas (KNm³)", value: 7.214 }, { name: "Water (KL)", value: 91 }], keys: ["value"], xKey: "name" },
    ],
    tables: [{ title: "Energy Log", columns: [{ key: "date", label: "Date" }, { key: "machine", label: "Machine" }, { key: "power", label: "Power (kWh)" }, { key: "gas", label: "Gas (Nm³)" }, { key: "water", label: "Water (KL)" }, { key: "production", label: "Prod (MT)" }, { key: "specific", label: "kWh / MT" }], rows: [{ date: "02 Dec", machine: "RM-04", power: 50413, gas: 3977, water: 43, production: 91, specific: 554 }, { date: "01 Dec", machine: "RM-04", power: 48601, gas: 1783, water: 35, production: 95, specific: 511.6 }, { date: "30 Nov", machine: "RM-04", power: 50356, gas: 1454, water: 13, production: 96, specific: 524.5 }] }],
  },
  machines: {
    title: "Machines", subtitle: "Real-time machine fleet status", filters: ["range", "department"],
    metrics: [
      { label: "Total machines", value: "25", tone: "blue", icon: Cpu },
      { label: "Running", value: "12", tone: "green", icon: CheckCircle2 },
      { label: "Idle", value: "6", tone: "amber", icon: PauseCircle },
      { label: "Breakdown", value: "4", tone: "red", icon: AlertTriangle },
      { label: "Utilization", value: "85.8%", tone: "blue", icon: Activity },
      { label: "Availability", value: "87.9%", tone: "green", icon: Gauge },
    ],
    charts: [
      { title: "Machine Status", kind: "donut", data: [{ name: "Running", value: 12 }, { name: "Idle", value: 6 }, { name: "Breakdown", value: 4 }, { name: "Maintenance", value: 3 }], keys: ["value"], xKey: "name" },
      { title: "Utilization Trend", subtitle: "% over 30 days", kind: "line", data: days, keys: ["utilization"], xKey: "day" },
      { title: "Runtime Distribution", kind: "bar", data: machineRows.slice(0, 10).map(({ machine, runtime }) => ({ machine, runtime })), keys: ["runtime"], xKey: "machine" },
      { title: "Downtime Distribution", kind: "bar", data: machineRows.slice(0, 10).map(({ machine, downtime }) => ({ machine, downtime })), keys: ["downtime"], xKey: "machine" },
    ],
    tables: [{ title: "Machine Fleet", columns: [{ key: "machine", label: "Machine" }, { key: "name", label: "Name" }, { key: "department", label: "Department" }, { key: "status", label: "Status" }, { key: "runtime", label: "Runtime (h)" }, { key: "idle", label: "Idle (h)" }, { key: "downtime", label: "Downtime (h)" }, { key: "availability", label: "Availability %" }, { key: "lastMaintenance", label: "Last maint." }], rows: machineRows }],
  },
  analytics: {
    title: "Analytics", subtitle: "Correlations, rankings and forecast", filters: ["range", "shift", "machine", "line", "grade", "department"],
    metrics: [
      { label: "Top shift", value: "Shift General", unit: "80 MT", tone: "green", icon: Sparkles },
      { label: "Top machine", value: "RM-04", unit: "80 MT", tone: "green", icon: Gauge },
      { label: "Top department", value: "Rolling", unit: "80 MT", tone: "blue", icon: Activity },
      { label: "Energy intensity", value: "530", unit: "kWh/MT", tone: "amber", icon: Zap },
    ],
    charts: [
      { title: "Production vs Energy", subtitle: "Daily correlation", kind: "scatter", data: [{ production: 72, energy: 44 }, { production: 76, energy: 47 }, { production: 80, energy: 50 }, { production: 84, energy: 53 }, { production: 88, energy: 56 }], keys: ["energy"], xKey: "production", xLabel: "Production (MT)", yLabel: "Energy (MWh)" },
      { title: "Production vs Downtime", subtitle: "Inverse daily correlation", kind: "scatter", data: [{ production: 72, downtime: 22 }, { production: 76, downtime: 18 }, { production: 80, downtime: 12 }, { production: 84, downtime: 8 }, { production: 88, downtime: 3 }], keys: ["downtime"], xKey: "production", xLabel: "Production (MT)", yLabel: "Downtime (min)" },
      { title: "Quality vs Production", subtitle: "Rejection correlation", kind: "scatter", data: [{ production: 70, rejection: 1.2 }, { production: 75, rejection: 0.9 }, { production: 80, rejection: 0.64 }, { production: 85, rejection: 0.55 }, { production: 90, rejection: 0.48 }], keys: ["rejection"], xKey: "production", xLabel: "Production (MT)", yLabel: "Rejection (%)" },
      { title: "Pareto — Breakdown Causes", subtitle: "Downtime + cumulative %", kind: "composed", data: [{ cause: "Mechanical", value: 72, cumulative: 39 }, { cause: "Electrical", value: 58, cumulative: 70 }, { cause: "Instrument", value: 34, cumulative: 89 }, { cause: "Process", value: 21, cumulative: 100 }], keys: ["value", "cumulative"], xKey: "cause" },
      { title: "Shift Performance Ranking", kind: "bar", data: [{ shift: "General", value: 80 }, { shift: "Morning", value: 78 }, { shift: "Night", value: 74 }], keys: ["value"], xKey: "shift" },
      { title: "Machine Ranking", kind: "horizontal", data: [{ machine: "RM-04", value: 80 }, { machine: "RM-02", value: 77 }, { machine: "RM-03", value: 72 }, { machine: "CCM-02", value: 68 }], keys: ["value"], xKey: "machine" },
      { title: "Department Performance", kind: "bar", data: [{ department: "Rolling", value: 80 }, { department: "Casting", value: 74 }, { department: "Melting", value: 69 }], keys: ["value"], xKey: "department" },
      { title: "Production Forecast", subtitle: "Linear projection · 7-day horizon", kind: "line", data: [{ date: "30 Nov", actual: 80, forecast: 80 }, { date: "01 Dec", actual: 84, forecast: 83 }, { date: "02 Dec", actual: 87, forecast: 86 }, { date: "03 Dec", forecast: 88 }, { date: "04 Dec", forecast: 90 }, { date: "05 Dec", forecast: 91 }, { date: "06 Dec", forecast: 93 }], keys: ["actual", "forecast"], xKey: "date" },
    ],
    tables: [],
  },
}

export const plants = ["Raipur Plant", "Bhilai Plant", "Rourkela Plant"] as const
export type PlantName = (typeof plants)[number]

const plantProfiles: Record<PlantName, { multiplier: number; machine: string; shift: string; department: string }> = {
  "Raipur Plant": { multiplier: 1, machine: "RM-04", shift: "Shift General", department: "Rolling" },
  "Bhilai Plant": { multiplier: 1.14, machine: "BRM-02", shift: "Shift A", department: "Plate Mill" },
  "Rourkela Plant": { multiplier: 0.91, machine: "RRM-03", shift: "Shift B", department: "Hot Strip Mill" },
}

function scaleMetricValue(value: string, plant: PlantName) {
  if (plant === "Raipur Plant") return value
  const profile = plantProfiles[plant]
  const replacements: Record<string, string> = {
    "RM-04": profile.machine,
    "Shift General": profile.shift,
    General: profile.shift.replace("Shift ", ""),
    Rolling: profile.department,
  }
  if (replacements[value]) return replacements[value]
  const match = value.match(/-?[\d,.]+/)
  if (!match) return value
  const source = Number(match[0].replaceAll(",", ""))
  if (!Number.isFinite(source)) return value
  const precision = match[0].includes(".") ? match[0].split(".")[1]?.length ?? 0 : 0
  const factor = value.includes("%") ? 1 + (profile.multiplier - 1) * 0.35 : profile.multiplier
  const scaled = source === 0 ? 0 : source * factor
  const formatted = precision > 0 ? scaled.toFixed(precision) : Math.round(scaled).toLocaleString("en-IN")
  return value.replace(match[0], formatted)
}

function replacePlantText(value: string, plant: PlantName) {
  if (plant === "Raipur Plant") return value
  const profile = plantProfiles[plant]
  return value
    .replaceAll("RM-04", profile.machine)
    .replaceAll("Shift General", profile.shift)
    .replaceAll("Rolling Mill 4", plant === "Bhilai Plant" ? "Plate Mill 2" : "Hot Strip Mill 3")
}

export function getPlantSection(section: string, plant: PlantName): SectionData | undefined {
  const source = sections[section]
  if (!source) return undefined
  if (plant === "Raipur Plant") return source
  const profile = plantProfiles[plant]
  return {
    ...source,
    subtitle: `${source.subtitle} · ${plant}`,
    metrics: source.metrics.map((metric) => ({ ...metric, value: scaleMetricValue(metric.value, plant), unit: metric.unit ? replacePlantText(metric.unit, plant) : metric.unit })),
    charts: source.charts.map((chart) => ({
      ...chart,
      data: chart.data.map((row) => Object.fromEntries(Object.entries(row).map(([key, value]) => [key, typeof value === "number" ? Number((value * profile.multiplier).toFixed(2)) : replacePlantText(value, plant)]))),
    })),
    tables: source.tables.map((table) => ({
      ...table,
      rows: table.rows.map((row) => Object.fromEntries(Object.entries(row).map(([key, value]) => [key, typeof value === "number" ? Number((value * profile.multiplier).toFixed(1)) : replacePlantText(value, plant)]))),
    })),
  }
}

const filterMultipliers: Record<string, Record<string, number>> = {
  range: { "This month": 1, "Last 7 days": 0.84, "Last 30 days": 1.08, "This quarter": 2.72 },
  shift: { "Shift General": 1, Morning: 0.94, Night: 0.88 },
  machine: { "RM-04": 1, "RM-03": 0.93, "RM-02": 0.89, "All Machines": 2.48 },
  line: { "All Lines": 1, Rolling: 1.03, Casting: 0.91, Melting: 0.96 },
  grade: { "All Grades": 1, Fe500D: 1.02, Fe550D: 0.92, Fe500: 0.87 },
  department: { "All Departments": 1, Rolling: 1.03, Casting: 0.9, Melting: 0.95, Utilities: 0.72 },
}

function activeFilterEntries(filters: DashboardFilters) {
  return Object.entries(filters).filter(([key, value]) => (filterMultipliers[key]?.[value] ?? 1) !== 1)
}

function filterMultiplier(filters: DashboardFilters) {
  return activeFilterEntries(filters).reduce((factor, [key, value]) => factor * (filterMultipliers[key]?.[value] ?? 1), 1)
}

function stableFilterSeed(filters: DashboardFilters) {
  return Object.entries(filters)
    .sort(([left], [right]) => left.localeCompare(right))
    .reduce((total, [key, value]) => total + `${key}:${value}`.split("").reduce((sum, character) => sum + character.charCodeAt(0), 0), 0)
}

function precisionFor(value: number) {
  if (Math.abs(value) < 2) return 2
  if (Math.abs(value) < 20) return 1
  return 0
}

function scaleDisplayValue(value: string, factor: number, index: number) {
  const match = value.match(/-?[\d,.]+/)
  if (!match) return value
  const source = Number(match[0].replaceAll(",", ""))
  if (!Number.isFinite(source) || source === 0) return value
  const isPercent = value.includes("%")
  const adjustedFactor = isPercent ? 1 + (factor - 1) * 0.28 : factor
  const wave = factor === 1 ? 1 : 1 + ((index % 3) - 1) * 0.012
  const scaled = source * adjustedFactor * wave
  const sourcePrecision = match[0].includes(".") ? match[0].split(".")[1]?.length ?? 0 : 0
  const formatted = sourcePrecision > 0 ? scaled.toFixed(Math.min(sourcePrecision, 2)) : Math.round(scaled).toLocaleString("en-IN")
  return value.replace(match[0], formatted)
}

function filterText(value: string, filters: DashboardFilters) {
  const shift = filters.shift && filters.shift !== "Shift General" ? filters.shift.replace("Shift ", "") : null
  const machine = filters.machine && filters.machine !== "All Machines" && filters.machine !== "RM-04" ? filters.machine : null
  const department = filters.department && filters.department !== "All Departments" ? filters.department : null
  const line = filters.line && filters.line !== "All Lines" ? filters.line : null
  const grade = filters.grade && filters.grade !== "All Grades" ? filters.grade : null
  return value
    .replaceAll("Shift General", shift ? `Shift ${shift}` : "Shift General")
    .replaceAll("General", shift ?? "General")
    .replaceAll("RM-04", machine ?? "RM-04")
    .replaceAll("Rolling", department ?? line ?? "Rolling")
    .replaceAll("Fe500D", grade ?? "Fe500D")
}

function scaleRecord(row: Record<string, string | number>, factor: number, filters: DashboardFilters, rowIndex: number) {
  const wave = activeFilterEntries(filters).length === 0 ? 1 : 1 + Math.sin((rowIndex + 1) * 1.7 + stableFilterSeed(filters) * 0.01) * 0.035
  return Object.fromEntries(Object.entries(row).map(([key, value]) => {
    if (typeof value === "string") return [key, filterText(value, filters)]
    const percentLike = /rate|utilization|availability|rejection|achievement|cumulative/i.test(key)
    const adjustedFactor = percentLike ? 1 + (factor - 1) * 0.22 : factor
    const next = value === 0 ? 0 : value * adjustedFactor * wave
    return [key, Number(next.toFixed(precisionFor(value)))]
  }))
}

function recomputePareto(data: Record<string, string | number>[], valueKey: string, cumulativeKey: string) {
  const total = data.reduce((sum, row) => sum + Number(row[valueKey] ?? 0), 0)
  let running = 0
  return data.map((row, index) => {
    running += Number(row[valueKey] ?? 0)
    return { ...row, [cumulativeKey]: index === data.length - 1 ? 100 : Math.round((running / Math.max(total, 1)) * 100) }
  })
}

export function applySectionFilters(source: SectionData, filters: DashboardFilters): SectionData {
  const factor = filterMultiplier(filters)
  const seed = stableFilterSeed(filters)
  const activeCount = activeFilterEntries(filters).length
  const selectedRange = filters.range

  const charts = source.charts.map((chart, chartIndex) => {
    const chartFactor = activeCount === 0 ? factor : factor * (1 + ((chartIndex + seed) % 5 - 2) * 0.006)
    let data = chart.data.map((row, rowIndex) => scaleRecord(row, chartFactor, filters, rowIndex))
    if (chart.kind === "composed" && chart.title.includes("Pareto") && chart.keys.length > 1) {
      data = recomputePareto(data, chart.keys[0], chart.keys[1])
    }
    if (selectedRange === "Last 7 days" && data.length > 7) data = data.slice(-7)
    if (selectedRange === "This quarter" && data.length < 8) {
      data = [...data, ...data.map((row, index) => scaleRecord(row, 1.04, filters, index + data.length))]
    }
    return { ...chart, data }
  })

  return {
    ...source,
    metrics: source.metrics.map((metric, index) => {
      const selectedText = filterText(metric.value, filters)
      const numeric = /\d/.test(metric.value)
      const direction = ((seed + index * 7) % 9) - 3
      const deltaValue = Math.max(0.4, Math.abs(direction) * 0.7 + activeCount * 0.35)
      const delta = numeric
        ? `${direction >= 0 ? "+" : "−"}${deltaValue.toFixed(1)}%`
        : activeCount > 0 ? "Selected leader" : "Current leader"
      return {
        ...metric,
        value: numeric ? scaleDisplayValue(selectedText, factor, index) : selectedText,
        delta,
      }
    }),
    charts,
    tables: source.tables.map((table) => ({
      ...table,
      rows: table.rows.map((row, rowIndex) => scaleRecord(row, factor, filters, rowIndex)),
    })),
  }
}

export function getFilteredSection(section: string, plant: PlantName, filters: DashboardFilters): SectionData | undefined {
  const source = getPlantSection(section, plant)
  return source ? applySectionFilters(source, filters) : undefined
}

export const reports = [
  { title: "Daily Production Report", description: "Shift-wise production, achievement and heat details for the day.", schedule: "Today · 06:00 AM", tone: "blue" },
  { title: "Weekly Operations Report", description: "Week-over-week production, downtime and quality summary.", schedule: "Mon · 08:00 AM", tone: "green" },
  { title: "Monthly Executive Report", description: "MTD KPIs, department performance and cost breakdown.", schedule: "1st of month", tone: "violet" },
  { title: "Quality Report", description: "Rejection %, defect Pareto and inspection log by grade.", schedule: "Today · 07:00 AM", tone: "violet" },
  { title: "Maintenance Report", description: "Breakdown log, MTBF/MTTR trend and PM compliance.", schedule: "Daily · 09:00 AM", tone: "red" },
  { title: "Energy Report", description: "Power/gas/water consumption, specific energy and cost.", schedule: "Daily · 08:30 AM", tone: "amber" },
  { title: "Dispatch Report", description: "Orders, truck loading, dispatch efficiency and customer summary.", schedule: "Today · 05:00 PM", tone: "cyan" },
] as const

export const navigation = [
  { label: "Dashboard", href: "/", section: "dashboard" },
  { label: "Production", href: "/production", section: "production" },
  { label: "Maintenance", href: "/maintenance", section: "maintenance" },
  { label: "Quality", href: "/quality", section: "quality" },
  { label: "Inventory", href: "/inventory", section: "inventory" },
  { label: "Dispatch", href: "/dispatch", section: "dispatch" },
  { label: "Energy", href: "/energy", section: "energy" },
  { label: "Machines", href: "/machines", section: "machines" },
  { label: "Reports", href: "/reports", section: "reports" },
  { label: "Analytics", href: "/analytics", section: "analytics" },
  { label: "Settings", href: "/settings", section: "settings" },
] as const
