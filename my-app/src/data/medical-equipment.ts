export type MedicalEquipment = {
  id: string
  name: string
  category: string
  location: string
  status: "Available" | "In Use" | "Maintenance"
  quantity: number
  lastServiced: string
}

export const medicalEquipment: MedicalEquipment[] = [
  {
    id: "eq-001",
    name: "Anesthesia Machine A3",
    category: "Anesthesia",
    location: "Operating Room 2",
    status: "In Use",
    quantity: 1,
    lastServiced: "Feb 12, 2026",
  },
  {
    id: "eq-002",
    name: "Defibrillator D200",
    category: "Emergency Care",
    location: "ER Supply Bay",
    status: "Available",
    quantity: 2,
    lastServiced: "Jan 29, 2026",
  },
  {
    id: "eq-003",
    name: "ECG Machine ELite",
    category: "Diagnostics",
    location: "Cardiology Lab",
    status: "Available",
    quantity: 3,
    lastServiced: "Mar 03, 2026",
  },
  {
    id: "eq-004",
    name: "Infusion Pump Alpha",
    category: "Infusion",
    location: "ICU West",
    status: "In Use",
    quantity: 8,
    lastServiced: "Feb 25, 2026",
  },
  {
    id: "eq-005",
    name: "Infusion Pump Beta",
    category: "Infusion",
    location: "Med-Surg Unit 4",
    status: "Available",
    quantity: 5,
    lastServiced: "Mar 10, 2026",
  },
  {
    id: "eq-006",
    name: "Patient Monitor M7",
    category: "Monitoring",
    location: "ICU East",
    status: "In Use",
    quantity: 4,
    lastServiced: "Feb 18, 2026",
  },
  {
    id: "eq-007",
    name: "Portable Ultrasound U5",
    category: "Imaging",
    location: "Radiology Annex",
    status: "Maintenance",
    quantity: 1,
    lastServiced: "Jan 14, 2026",
  },
  {
    id: "eq-008",
    name: "Suction Unit S9",
    category: "Respiratory",
    location: "Emergency Department",
    status: "Available",
    quantity: 6,
    lastServiced: "Mar 05, 2026",
  },
  {
    id: "eq-009",
    name: "Ventilator V60",
    category: "Respiratory",
    location: "ICU North",
    status: "Maintenance",
    quantity: 2,
    lastServiced: "Feb 07, 2026",
  },
  {
    id: "eq-010",
    name: "Vital Signs Cart C2",
    category: "Monitoring",
    location: "Outpatient Clinic",
    status: "Available",
    quantity: 3,
    lastServiced: "Mar 01, 2026",
  },
  {
    id: "eq-011",
    name: "Wheelchair Transport W1",
    category: "Mobility",
    location: "Main Lobby",
    status: "Available",
    quantity: 12,
    lastServiced: "Feb 21, 2026",
  },
  {
    id: "eq-012",
    name: "X-Ray Mobile Unit XR4",
    category: "Imaging",
    location: "Radiology North",
    status: "In Use",
    quantity: 1,
    lastServiced: "Jan 31, 2026",
  },
]
