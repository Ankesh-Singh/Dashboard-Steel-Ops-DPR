import { describe, expect, it } from "vitest"
import { getFilteredSection, getPlantSection, navigation, reports, sections } from "./steelops-data"

describe("SteelOps local dataset", () => {
  it("keeps every analytics chart populated", () => {
    for (const section of Object.values(sections)) {
      for (const chart of section.charts) {
        expect(chart.data.length, `${section.title}: ${chart.title}`).toBeGreaterThan(0)
        expect(chart.keys.length, `${section.title}: ${chart.title}`).toBeGreaterThan(0)
      }
    }
  })

  it("preserves the dashboard headline values from the supplied reference", () => {
    const metrics = Object.fromEntries(sections.dashboard.metrics.map((metric) => [metric.label, metric.value]))
    expect(metrics["Production target"]).toBe("86")
    expect(metrics["Actual production"]).toBe("80")
    expect(metrics.Achievement).toBe("93.0%")
    expect(metrics.Availability).toBe("100.0%")
    expect(metrics.OEE).toBe("87.4%")
  })

  it("covers every navigation destination with content", () => {
    const specialPages = new Set(["reports", "settings"])
    for (const item of navigation) {
      expect(Boolean(sections[item.section]) || specialPages.has(item.section), item.href).toBe(true)
    }
    expect(reports.length).toBeGreaterThanOrEqual(7)
  })

  it("provides distinct values for every selectable plant", () => {
    const raipur = getPlantSection("dashboard", "Raipur Plant")
    const bhilai = getPlantSection("dashboard", "Bhilai Plant")
    const rourkela = getPlantSection("dashboard", "Rourkela Plant")
    expect(bhilai?.metrics[0].value).not.toBe(raipur?.metrics[0].value)
    expect(rourkela?.metrics[0].value).not.toBe(raipur?.metrics[0].value)
    expect(bhilai?.charts[0].data).not.toEqual(raipur?.charts[0].data)
    expect(rourkela?.tables[0].rows).not.toEqual(raipur?.tables[0].rows)
  })

  it("updates metrics, charts, and tables when operational filters change", () => {
    const baseline = getFilteredSection("maintenance", "Raipur Plant", {
      range: "This month",
      shift: "Shift General",
      machine: "RM-04",
      department: "All Departments",
    })
    const filtered = getFilteredSection("maintenance", "Raipur Plant", {
      range: "Last 7 days",
      shift: "Night",
      machine: "RM-03",
      department: "Melting",
    })

    expect(filtered?.metrics).not.toEqual(baseline?.metrics)
    expect(filtered?.charts).not.toEqual(baseline?.charts)
    expect(filtered?.tables).not.toEqual(baseline?.tables)
    expect(filtered?.charts.every((chart) => chart.data.length > 0)).toBe(true)
  })

  it("keeps every metric supplied with a comparison value", () => {
    for (const section of Object.keys(sections)) {
      const filtered = getFilteredSection(section, "Raipur Plant", {})
      expect(filtered?.metrics.every((metric) => Boolean(metric.delta)), section).toBe(true)
    }
  })
})
