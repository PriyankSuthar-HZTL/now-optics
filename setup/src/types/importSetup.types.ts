export interface AllImportFileDataDTO {
  Id: number;
  ImportStatus: string;
  ImportType: string;
  ImportFileCategory: string;
  Message: string;
  FilePath: string;
  FileName: string;
  IncomingFileName: string;
  CreatedBy: string;
  CreatedOn: string;
}

export interface GetAllSheetHistoryDataDTO {
  Id: number;
  TotalRows: number;
  CorruptRows: number;
  Name: string;
}
