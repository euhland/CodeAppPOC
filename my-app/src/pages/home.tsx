import { useDeferredValue, useState } from "react"
import { Search } from "lucide-react"
import { medicalEquipment, type MedicalEquipment } from "@/data/medical-equipment"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

const sortedEquipment = [...medicalEquipment].sort((left, right) =>
  left.name.localeCompare(right.name)
)

function getStatusBadgeClassName(status: MedicalEquipment["status"]) {
  switch (status) {
    case "Available":
      return "border-emerald-200 bg-emerald-50 text-emerald-700"
    case "In Use":
      return "border-sky-200 bg-sky-50 text-sky-700"
    case "Maintenance":
      return "border-amber-200 bg-amber-50 text-amber-700"
  }
}

export default function HomePage() {
  const [search, setSearch] = useState("")
  const deferredSearch = useDeferredValue(search)
  const normalizedSearch = deferredSearch.trim().toLowerCase()

  const filteredEquipment = sortedEquipment.filter((item) => {
    if (!normalizedSearch) {
      return true
    }

    const searchableContent = `${item.name} ${item.category} ${item.location}`.toLowerCase()
    return searchableContent.includes(normalizedSearch)
  })

  return (
    <div className="flex-1 px-4 py-6 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-6">
        <Card className="gap-0 overflow-hidden border-slate-200 bg-gradient-to-r from-white via-white to-sky-50/70 py-0 shadow-sm">
          <CardHeader className="gap-4 border-b px-6 py-5 sm:grid-cols-[1fr_auto]">
            <div className="space-y-1">
              <CardTitle className="text-xl">Medical Equipment Inventory</CardTitle>
              <CardDescription>
                Browse locally seeded medical equipment inventory across active care areas.
              </CardDescription>
            </div>
            <div className="rounded-xl border border-slate-200 bg-background px-4 py-3 text-left shadow-xs">
              <p className="text-muted-foreground text-xs font-medium tracking-[0.16em] uppercase">
                Total equipment
              </p>
              <p className="mt-1 text-2xl font-semibold">{sortedEquipment.length}</p>
            </div>
          </CardHeader>
        </Card>

        <Card className="gap-0 py-0">
          <CardHeader className="flex flex-col gap-4 border-b px-6 py-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="space-y-1">
              <CardTitle className="text-lg">Equipment list</CardTitle>
              <CardDescription>
                Search by equipment name, category, or location.
              </CardDescription>
            </div>
            <div className="relative w-full max-w-sm">
              <Search className="text-muted-foreground pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2" />
              <Input
                type="search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search equipment"
                className="pl-9"
                aria-label="Search equipment"
              />
            </div>
          </CardHeader>

          <CardContent className="px-0">
            <Table>
              <TableHeader>
                <TableRow className="bg-muted/30 hover:bg-muted/30">
                  <TableHead className="px-6">Name</TableHead>
                  <TableHead>Category</TableHead>
                  <TableHead>Location</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Quantity</TableHead>
                  <TableHead>Last Serviced</TableHead>
                  <TableHead className="px-6 text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredEquipment.length > 0 ? (
                  filteredEquipment.map((item) => (
                    <TableRow key={item.id}>
                      <TableCell className="px-6 font-medium">{item.name}</TableCell>
                      <TableCell>{item.category}</TableCell>
                      <TableCell>{item.location}</TableCell>
                      <TableCell>
                        <Badge variant="outline" className={getStatusBadgeClassName(item.status)}>
                          {item.status}
                        </Badge>
                      </TableCell>
                      <TableCell>{item.quantity}</TableCell>
                      <TableCell>{item.lastServiced}</TableCell>
                      <TableCell className="px-6 text-right">
                        <Button variant="outline" size="sm" disabled>
                          View details
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow className="hover:bg-transparent">
                    <TableCell colSpan={7} className="px-6 py-12 text-center">
                      <div className="flex flex-col gap-1">
                        <p className="font-medium">No equipment matched your search.</p>
                        <p className="text-muted-foreground text-sm">
                          Try a different equipment name, category, or location.
                        </p>
                      </div>
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
