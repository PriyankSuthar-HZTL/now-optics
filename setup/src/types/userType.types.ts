
export interface UserTypeTableDTO {
  Id: number,
  Code: string,
  Description: string,
  Roles?: string,
  IsCdcuser?: boolean,
}

export type UserTypeFormDTO = {
  code: {
    value: string;
    error: boolean;
    errorMessage: string;
  };
  description: {
    value: string;
    error: boolean;
    errorMessage: string;
  };
  roles: {
    value: number[] | [] | string[];
    error: boolean;
    errorMessage: string;
  };
  isCdcUser: {
    value: boolean;
    error: boolean;
    errorMessage: string;
  };
  UserTypeMaskFieldMappings: {
    value: number[] | [] | string[];
    error: boolean;
    errorMessage: string;
  };
};

export interface UserTypeApiDTO {
  id?: number,
  code: string,
  description: string,
  userTypeRoleMappings?: number[] | [] | string | string[],
  isCdcuser?: boolean,
  UserTypeMaskFieldMappings: number[] | [] | string | string[]
}