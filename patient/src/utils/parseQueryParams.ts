import { PatientDataTabPanelDTO } from "@/types/Patient.types";
import { ParsedUrlQuery } from "querystring";

export const parseQueryParams = (
  queryParams: ParsedUrlQuery
): PatientDataTabPanelDTO => {
  return {
    id: queryParams.Id
      ? (queryParams.Id as string)
      : (queryParams.id as string),
    Dob: queryParams.Dob as string,
    Email: queryParams.Email as string,
    FirstName: queryParams.FirstName as string,
    LastName: queryParams.LastName as string,
    PhoneNumber: queryParams.PhoneNumber as string,
    IsdCode: queryParams.IsdCode as string,
  };
};

export const parseQueryParamsForTab = (queryParams: ParsedUrlQuery) => {
  return {
    tabSelected: queryParams.tabPanelSelectedIndex as string,
  };
};
