
import { SelectOptions } from "@/types/baseInput.types";
import { OperationCommandProximityJobsDTO } from "@/types/operationProcess.types";



export const OperationProcessSearchData:SelectOptions[] =[
  {
    label:"Pending Presale",
    value:"pendingPresale"
  },
  {
    label:"Transmitted",
    value:"transmitted"
  },
  {
    label:"Store Lab",
    value:"storeLab"
  },
  {
    label:"Pending Action",
    value:"pendingAction"
  },
  {
    label:"Shipped",
    value:"shipped"
  }
]

export const OperationProcessDetailSearchData:SelectOptions[] =[
  {
    label:"Presale",
    value:"presale"
  },
  {
    label:"Pending Cart",
    value:"pendingCart"
  },
  {
    label:"Exam Pending",
    value:"examPending"
  },
  {
    label:"Exam Reviewed",
    value:"examReviewed"
  },
]

export const OperationCommandProximityData:OperationCommandProximityJobsDTO[] = [
  {
    StoreId: 90,
    OrderNumber: "123456789",
    PatientName: "John Doe",
    OrderDate: "2021-01-01",
    EstimateDate: "2021-01-01",
  },
  {
    StoreId: 91,
    OrderNumber: "987654321",
    PatientName: "Jane Smith",
    OrderDate: "2021-02-15",
    EstimateDate: "2021-02-20",
  },
  {
    StoreId: 92,
    OrderNumber: "567890123",
    PatientName: "Alice Johnson",
    OrderDate: "2021-03-10",
    EstimateDate: "2021-03-15",
  },
  {
    StoreId: 93,
    OrderNumber: "234567890",
    PatientName: "Bob Anderson",
    OrderDate: "2021-04-05",
    EstimateDate: "2021-04-10",
  },
  {
    StoreId: 94,
    OrderNumber: "345678901",
    PatientName: "Emily Davis",
    OrderDate: "2021-05-20",
    EstimateDate: "2021-05-25",
  },
];

