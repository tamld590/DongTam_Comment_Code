import { IProjectItem } from "@/const/const";
import { IResult } from "@/types/item";

export const mockProjectItems: IProjectItem[] = [
  {
    id: 1,
    name: "Invoice Report",
    pageNumber: 12,
    status: "processing",
    uploadAt: new Date("2025-06-15T08:30:00Z"),
    updatedAt: new Date("2025-06-18T10:45:00Z"),
  },
  {
    id: 2,
    name: "Employee Records",
    pageNumber: 8,
    status: "waiting",
    uploadAt: new Date("2025-06-14T09:00:00Z"),
    updatedAt: new Date("2025-06-16T14:20:00Z"),
  },
  {
    id: 3,
    name: "Shipping Manifest",
    pageNumber: 5,
    status: "failure",
    uploadAt: new Date("2025-06-13T10:15:00Z"),
    updatedAt: new Date("2025-06-15T16:00:00Z"),
  },
  {
    id: 4,
    name: "Quarterly Report",
    pageNumber: 30,
    status: "processing",
    uploadAt: new Date("2025-06-12T11:45:00Z"),
    updatedAt: new Date("2025-06-14T18:30:00Z"),
  },
  {
    id: 5,
    name: "Supplier Contracts",
    pageNumber: 20,
    status: "waiting",
    uploadAt: new Date("2025-06-11T08:00:00Z"),
    updatedAt: new Date("2025-06-13T11:25:00Z"),
  },
  {
    id: 6,
    name: "Legal Agreements",
    pageNumber: 15,
    status: "processing",
    uploadAt: new Date("2025-06-10T13:30:00Z"),
    updatedAt: new Date("2025-06-12T15:45:00Z"),
  },
  {
    id: 7,
    name: "Research Notes",
    pageNumber: 10,
    status: "failure",
    uploadAt: new Date("2025-06-09T14:10:00Z"),
    updatedAt: new Date("2025-06-11T17:20:00Z"),
  },
  {
    id: 8,
    name: "Budget Plan",
    pageNumber: 25,
    status: "waiting",
    uploadAt: new Date("2025-06-08T15:25:00Z"),
    updatedAt: new Date("2025-06-10T13:10:00Z"),
  },
  {
    id: 9,
    name: "Meeting Minutes",
    pageNumber: 7,
    status: "processing",
    uploadAt: new Date("2025-06-07T10:00:00Z"),
    updatedAt: new Date("2025-06-09T12:40:00Z"),
  },
  {
    id: 10,
    name: "Audit Checklist",
    pageNumber: 18,
    status: "waiting",
    uploadAt: new Date("2025-06-06T09:50:00Z"),
    updatedAt: new Date("2025-06-08T11:55:00Z"),
  },
];

export const sampleData: IResult[] = [
  {
    fieldType: "TABLE",
    _id: "123123",
    name: "Table",
    value: "<table border='1' style='border-collapse: collapse; width: 100%;'><tr><th>Inspection Characteristics</th><th>Batches>>></th><th>660220075</th><th>660220076</th><th>660220077</th></tr><tr><td>Assay (as CaBr₂)</td><td>95.0% min</td><td>O.K.</td><td>O.K.</td><td>O.K.</td></tr><tr><td>Cl⁻ (as CaCl₂)</td><td>1.5% max</td><td>1.5 % max</td><td>0.68</td><td>0.24</td></tr></table>",
    rotateAngle: 0,
    left_x: 0.12030075187969924,
    left_y: 0.36642857142857144,
    right_x: 0.8721804511278195,
    right_y: 0.45357142857142857,
    confidence_score: 0,
    item: "323123213"
  },
];
