"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import {
  BarChart3,
  Bell,
  Boxes,
  Download,
  Factory,
  Flame,
  Gauge,
  LayoutDashboard,
  Menu,
  PackageSearch,
  PanelLeftClose,
  PanelLeftOpen,
  Search,
  Settings,
  ShieldCheck,
  SunMoon,
  Truck,
  Wrench,
  Zap,
} from "lucide-react"
import { useTheme } from "next-themes"
import { toast } from "sonner"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Command, CommandDialog, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList, CommandShortcut } from "@/components/ui/command"
import { DropdownMenu, DropdownMenuContent, DropdownMenuGroup, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { Popover, PopoverContent, PopoverDescription, PopoverHeader, PopoverTitle, PopoverTrigger } from "@/components/ui/popover"
import { Separator } from "@/components/ui/separator"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select"
import { getPlantSection, navigation, plants, type PlantName } from "@/data/steelops-data"

const PlantContext = React.createContext<{ plant: PlantName; setPlant: (plant: PlantName) => void } | null>(null)

export function usePlant() {
  const context = React.useContext(PlantContext)
  if (!context) throw new Error("usePlant must be used inside AppShell")
  return context
}

const icons = {
  dashboard: LayoutDashboard,
  production: Factory,
  maintenance: Wrench,
  quality: ShieldCheck,
  inventory: Boxes,
  dispatch: Truck,
  energy: Zap,
  machines: Gauge,
  reports: PackageSearch,
  analytics: BarChart3,
  settings: Settings,
} as const

type NavigationItem = (typeof navigation)[number]

function SideNav({ onNavigate, collapsed = false, onToggle }: { onNavigate?: () => void; collapsed?: boolean; onToggle?: () => void }) {
  const pathname = usePathname()
  const { plant, setPlant } = usePlant()
  const isMobile = Boolean(onNavigate)
  const renderLinks = (items: readonly NavigationItem[]) => items.map((item) => {
    const Icon = icons[item.section]
    const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href)
    return (
      <Link
        key={item.href}
        href={item.href}
        onClick={onNavigate}
        aria-current={active ? "page" : undefined}
        aria-label={collapsed ? item.label : undefined}
        title={collapsed ? item.label : undefined}
        className={`flex h-11 items-center rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${collapsed ? "justify-center px-2" : "gap-3 px-3"} ${active ? "bg-primary/[0.1] text-foreground [&_svg]:text-primary" : "text-muted-foreground hover:bg-sidebar-accent/70 hover:text-foreground"}`}
      >
        <Icon className="size-4 shrink-0" />
        {!collapsed && <span>{item.label}</span>}
      </Link>
    )
  })
  return (
    <div className="flex h-full flex-col bg-sidebar text-sidebar-foreground">
      <div className={`flex h-16 items-center border-b ${collapsed ? "justify-center px-2" : "gap-3 px-4"}`}>
        <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-[var(--color-graphite)] text-[var(--color-accent-ink)] shadow-sm"><Flame className="size-5" /></div>
        {!collapsed && <div className="min-w-0 flex-1">
          <p className="truncate font-heading text-[15px] font-semibold">SteelOps DPR</p>
        </div>}
        {onToggle && (
          <Button variant="ghost" size="icon-sm" onClick={onToggle} aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}>
            {collapsed ? <PanelLeftOpen /> : <PanelLeftClose />}
          </Button>
        )}
      </div>
      {isMobile && (
        <div className="border-b p-3">
          <label className="grid gap-1 text-[11px] font-medium text-muted-foreground">Plant
            <NativeSelect className="w-full" value={plant} onChange={(event) => setPlant(event.target.value as PlantName)}>
              {plants.map((name) => <NativeSelectOption key={name} value={name}>{name}</NativeSelectOption>)}
            </NativeSelect>
          </label>
        </div>
      )}
      <nav aria-label="Primary" className="flex flex-1 flex-col gap-1 overflow-y-auto p-3">
        {!collapsed && <p className="px-2 pb-1 pt-1 text-xs font-medium text-muted-foreground">Operations</p>}
        {renderLinks(navigation.slice(0, 8))}
        {!collapsed && <p className="px-2 pb-1 pt-5 text-xs font-medium text-muted-foreground">Insights</p>}
        {collapsed && <div className="my-2 h-px bg-border" />}
        {renderLinks(navigation.slice(8))}
      </nav>
    </div>
  )
}

function downloadCsv(section: string, plant: PlantName) {
  const current = getPlantSection(section, plant)
  const rows = current?.tables.flatMap((table) => table.rows) ?? []
  const columns = Array.from(new Set(rows.flatMap((row) => Object.keys(row))))
  const csv = [columns.join(","), ...rows.map((row) => columns.map((column) => JSON.stringify(row[column] ?? "")).join(","))].join("\n")
  const blob = new Blob([csv || `section,generated\n${section},${new Date().toISOString()}`], { type: "text/csv;charset=utf-8" })
  const url = URL.createObjectURL(blob)
  const anchor = document.createElement("a")
  anchor.href = url
  anchor.download = `steelops-${section}.csv`
  anchor.click()
  URL.revokeObjectURL(url)
  toast.success("CSV export prepared")
}

export function AppShell({ section, children }: { section: string; children: React.ReactNode }) {
  const [commandOpen, setCommandOpen] = React.useState(false)
  const [menuOpen, setMenuOpen] = React.useState(false)
  const [sidebarCollapsed, setSidebarCollapsed] = React.useState(false)
  const [plant, setPlant] = React.useState<PlantName>("Raipur Plant")
  const [readNotifications, setReadNotifications] = React.useState<string[]>([])
  const { resolvedTheme, setTheme } = useTheme()
  const router = useRouter()

  React.useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault()
        setCommandOpen((value) => !value)
      }
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [])

  const notifications = [
    { id: `${plant}-production`, title: `${plantProfilesForHeader[plant].machine} target reached`, detail: `${plantProfilesForHeader[plant].production} MT recorded · 2 min ago` },
    { id: `${plant}-stock`, title: "Ferro Manganese low", detail: `${plantProfilesForHeader[plant].stock} MT remaining · 18 min ago` },
    { id: `${plant}-dispatch`, title: "Dispatch batch loaded", detail: `${plantProfilesForHeader[plant].dispatch} · 31 min ago` },
  ]
  const unreadCount = notifications.filter((notification) => !readNotifications.includes(notification.id)).length

  return (
    <PlantContext.Provider value={{ plant, setPlant }}>
    <div className="min-h-dvh bg-background">
      <aside className={`fixed inset-y-0 left-0 z-50 hidden border-r lg:block ${sidebarCollapsed ? "w-20" : "w-60"}`}><SideNav collapsed={sidebarCollapsed} onToggle={() => setSidebarCollapsed((value) => !value)} /></aside>
      <div className={sidebarCollapsed ? "lg:pl-20" : "lg:pl-60"}>
        <header className="sticky top-0 z-40 flex h-16 items-center gap-2 border-b bg-background/92 px-3 backdrop-blur-md sm:px-5">
          <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
            <SheetTrigger render={<Button variant="outline" size="icon" className="lg:hidden" aria-label="Open navigation" />}><Menu /></SheetTrigger>
            <SheetContent side="left" className="w-[min(300px,calc(100vw-1rem))] p-0" showCloseButton>
              <SheetHeader className="sr-only"><SheetTitle>Navigation</SheetTitle><SheetDescription>Browse SteelOps pages</SheetDescription></SheetHeader>
              <SideNav onNavigate={() => setMenuOpen(false)} />
            </SheetContent>
          </Sheet>
          <div className="hidden min-w-0 sm:block">
            <p className="truncate font-heading text-sm font-semibold">Bharat Steel Industries</p>
          </div>
          <div className="ml-auto flex items-center gap-2">
            <DropdownMenu>
              <DropdownMenuTrigger render={<Button variant="outline" className="hidden min-w-36 justify-between sm:flex" />}>
                {plant}
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuGroup>
                  {plants.map((name) => <DropdownMenuItem key={name} onClick={() => { setPlant(name); setReadNotifications([]) }}>{name}</DropdownMenuItem>)}
                </DropdownMenuGroup>
              </DropdownMenuContent>
            </DropdownMenu>
            <Button variant="outline" className="hidden w-72 justify-start text-muted-foreground xl:flex" onClick={() => setCommandOpen(true)}><Search data-icon="inline-start" />Search machines, heats, orders…<kbd className="ml-auto font-code text-[10px]">⌘K</kbd></Button>
            <Tooltip>
              <TooltipTrigger render={<Button variant="outline" size="icon" className="xl:hidden" onClick={() => setCommandOpen(true)} aria-label="Search" />}><Search /></TooltipTrigger>
              <TooltipContent>Search</TooltipContent>
            </Tooltip>
            <Popover>
              <PopoverTrigger render={<Button variant="ghost" size="icon" className="relative" aria-label={`${unreadCount} unread notifications`} />}>
                <Bell />{unreadCount > 0 && <Badge className="pointer-events-none absolute -right-1 -top-1 size-5 p-0">{unreadCount}</Badge>}
              </PopoverTrigger>
              <PopoverContent align="end" className="w-[min(22rem,calc(100vw-1.5rem))] gap-1 p-2">
                <PopoverHeader className="px-2 py-1"><PopoverTitle>Notifications</PopoverTitle><PopoverDescription>{plant} · operations feed</PopoverDescription></PopoverHeader>
                <Separator />
                {notifications.map((notification) => {
                  const read = readNotifications.includes(notification.id)
                  return <button key={notification.id} type="button" onClick={() => setReadNotifications((current) => current.includes(notification.id) ? current : [...current, notification.id])} className="flex w-full items-start gap-3 rounded-lg px-2 py-2.5 text-left transition-colors hover:bg-muted focus-visible:bg-muted disabled:cursor-not-allowed disabled:opacity-50"><span className={`mt-1.5 size-2 shrink-0 rounded-full ${read ? "bg-muted-foreground/25" : "bg-primary"}`} /><span className="min-w-0"><strong className="block text-sm font-medium">{notification.title}</strong><span className="mt-0.5 block text-xs leading-5 text-muted-foreground">{notification.detail}</span></span></button>
                })}
                <Button variant="ghost" size="sm" className="mt-1 w-full" disabled={unreadCount === 0} onClick={() => setReadNotifications(notifications.map((notification) => notification.id))}>Mark all as read</Button>
              </PopoverContent>
            </Popover>
            <Button variant="outline" className="hidden sm:flex" onClick={() => downloadCsv(section, plant)}><Download data-icon="inline-start" />Export</Button>
            <Tooltip>
              <TooltipTrigger render={<Button variant="ghost" size="icon" onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")} aria-label="Toggle color theme" />}>
                <SunMoon />
              </TooltipTrigger>
              <TooltipContent>Toggle theme</TooltipContent>
            </Tooltip>
            <Tooltip>
              <TooltipTrigger render={<button type="button" className="rounded-full outline-none" aria-label="R. Kumar, Plant Head" />}><Avatar className="size-8"><AvatarFallback>RK</AvatarFallback></Avatar></TooltipTrigger>
              <TooltipContent side="bottom"><span className="font-medium">R. Kumar</span><span className="ml-1 text-muted-foreground">· Plant Head</span></TooltipContent>
            </Tooltip>
          </div>
        </header>
        <main>{children}</main>
      </div>
      <CommandDialog open={commandOpen} onOpenChange={setCommandOpen} title="Search SteelOps" description="Navigate to a dashboard page" className="sm:max-w-2xl">
        <Command>
          <CommandInput placeholder="Search pages, machines, heats…" />
          <CommandList className="max-h-[min(68vh,40rem)]">
            <CommandEmpty>No matching page or record.</CommandEmpty>
            <CommandGroup heading="Navigate">
              {navigation.map((item, index) => {
                const Icon = icons[item.section]
                return <CommandItem key={item.href} value={`${item.label} ${item.section}`} onSelect={() => { setCommandOpen(false); router.push(item.href) }}><Icon />{item.label}<CommandShortcut>{index + 1}</CommandShortcut></CommandItem>
              })}
            </CommandGroup>
            <CommandGroup heading="Quick records">
              <CommandItem onSelect={() => { setCommandOpen(false); router.push("/machines") }}><Gauge />RM-04 · Rolling Mill 4<CommandShortcut>Running</CommandShortcut></CommandItem>
              <CommandItem onSelect={() => { setCommandOpen(false); router.push("/quality") }}><ShieldCheck />H27242 · Fe500D<CommandShortcut>Heat</CommandShortcut></CommandItem>
              <CommandItem onSelect={() => { setCommandOpen(false); router.push("/dispatch") }}><Truck />DSP-20261202-02<CommandShortcut>Loaded</CommandShortcut></CommandItem>
            </CommandGroup>
          </CommandList>
        </Command>
      </CommandDialog>
    </div>
    </PlantContext.Provider>
  )
}

const plantProfilesForHeader: Record<PlantName, { machine: string; production: number; stock: number; dispatch: string }> = {
  "Raipur Plant": { machine: "RM-04", production: 80, stock: 283, dispatch: "DSP-20261202-02" },
  "Bhilai Plant": { machine: "BRM-02", production: 91, stock: 321, dispatch: "BSP-20261202-05" },
  "Rourkela Plant": { machine: "RRM-03", production: 73, stock: 258, dispatch: "RSP-20261202-03" },
}
