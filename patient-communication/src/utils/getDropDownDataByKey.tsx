import { ListDataProps } from "@/types/patientCommunication.types";

export const getDropDownDataForDemographics = (
  key: string,
  brand: ListDataProps[],
  state: ListDataProps[],
  store: ListDataProps[],
  dma: ListDataProps[],
  company: ListDataProps[]
) => {
  switch (key) {
    case "brand":
      return brand;
    case "state":
      return state;
    case "store":
      return store;
    case "dma":
      return dma;
    case "company":
      return company;
    default:
      return [];
  }
};

export const getDropDownDataForMyaccount = (
  key: string,
  brand: ListDataProps[],
  state: ListDataProps[],
  store: ListDataProps[],
  dma: ListDataProps[],
  company: ListDataProps[],
  appointmentType: ListDataProps[]
) => {
  switch (key) {
    case "brand":
      return brand;
    case "state":
      return state;
    case "store":
      return store;
    case "dma":
      return dma;
    case "company":
      return company;
    case "appointmentType":
      return appointmentType;
    default:
      return [];
  }
};

export const getDropDownDataForOrder = (
  key: string,
  brand: ListDataProps[],
  state: ListDataProps[],
  store: ListDataProps[],
  dma: ListDataProps[],
  company: ListDataProps[],
  orderJobType: ListDataProps[],
  orderSource: ListDataProps[],
  shippingMode: ListDataProps[]
) => {
  switch (key) {
    case "brand":
      return brand;
    case "state":
      return state;
    case "store":
      return store;
    case "dma":
      return dma;
    case "company":
      return company;
    case "orderJobType":
      return orderJobType;
    case "orderSource":
      return orderSource;
    case "shippingMode":
      return shippingMode;
    default:
      return [];
  }
};
