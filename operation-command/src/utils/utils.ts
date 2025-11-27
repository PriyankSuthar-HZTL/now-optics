import { TableHeaderOptions } from "@root/host/src/types/Header.types";
import ExcelJS from "exceljs";

export function a11yProps(index: number) {
  return {
    id: `simple-tab-${index}`,
    "aria-controls": `simple-tabpanel-${index}`,
  };
}

export function generateQueryString(obj: any) {
  return (
    "?" +
    Object.entries(obj)
      .map(([key, val]) => `${key}=${encodeURIComponent(val as string)}`)
      .join("&")
  );
}

export const ValidationMessages = {
  required: (filedName: string) => ({
    type: "required",
    message: `Please enter  ${filedName}`,
  }),
  maxLength: (filedName: string, length: number) => ({
    type: "maxLength",
    message: `Please enter ${filedName} less than ${length}`,
  }),
  minLength: (filedName: string, length: number) => ({
    type: "maxLength",
    message: `Please enter ${filedName} grater than ${length}`,
  }),
  custom: (fieldName: string) => ({
    type: "custom",
    message: `Please enter valid ${fieldName}`,
  }),
};

export const createAndExportExcel = async (
  headers: TableHeaderOptions[],
  rows: any,
  fileName: string,
  workSheetName?: string
): Promise<boolean | Error> => {
  try {
    const workbook = new ExcelJS.Workbook();
    const worksheet = workbook.addWorksheet(workSheetName ?? "Sheet 1");
    worksheet.columns = headers.map((h) => {
      const rowById = rows.flatMap((r: any) => r[h.id]);
      const maxLength = Math.max(
        h.name.length,
        ...rowById.map((r: any) => r.toString().length)
      );
      return {
        header: h.name,
        key: h.id,
        width:  maxLength + 5,
      };
    });
    worksheet.addRows(rows);
    const buffer = await workbook.xlsx.writeBuffer();
    const blob = new Blob([buffer], {
      type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = fileName;
    a.click();
    window.URL.revokeObjectURL(url);
    return Promise.resolve(true);
  } catch (error) {
    return Promise.reject(error);
  }
};
