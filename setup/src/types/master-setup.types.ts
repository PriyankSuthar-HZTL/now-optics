export interface CountryDTO {
    Id: number;
    Name: string;
    Code: string,
    Isdcode: string;
}

export interface CountryFormDTO {
    code: string,
    name: string,
    isdcode: string,
    id: number
}

export interface StateDTO {
    Id: number;
    Name: string;
    Code: string;
    CountryName: string;
    STDCode: string;
    IsExcludedForRxRenewal: boolean;
    IsDoctorConsultationEnabled: boolean;
    RxRenewalMinAge: number | null;
    RxRenewalMaxAge: number |null;
    IsGuidedSalesEnabled: boolean;
}

export interface UpdateStateDTO {
    Id: number;
    CountryId: number;
    CountryName: string;
    Code: string;
    Name: string;
    STDCode: number;
}

export interface UpdateStateFormDTO {
    id: number;
    countryId: number;
    countryName: string;
    code: string;
    name: string;
    stdcode: number;
    isExcludedForRxRenewal: boolean;
    rxRenewalMinAge?: number | null;
    rxRenewalMaxAge?: number | null;
    IsDoctorConsultationEnabled: boolean;
    IsGuidedSalesEnabled: boolean
}

export interface StateModalDTO {
    countryName: string;
    code: string;
    name: string;
    stdcode: number;
}

export interface AddNewStateFormDTO {
    id: number,
    countryId: number,
    code: string,
    name: string,
    stdcode: number,
    physiciansEyeCareGroupLogoPath: string,
    isSchedulerMailsEnabled: boolean,
    hipaaFilePath: string,
    hippaVersionId: number
}
