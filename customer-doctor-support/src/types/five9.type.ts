export interface five9DTO {
    storeId: string | number;
    custph: string | number;
    call_id?: string | undefined | number;
    temporaltoken?: string;
    DNIS?: string;
    IVRSelection?: string;
    Language?: string;
    Skill?: string;
    Brand?: string;
}

export interface five9PageDTO {
    page: string;
    storeId: string | number;
    custph: string | number;
    call_id?: string | undefined | number;
    temporaltoken?: string;
    DNIS?: string;
    IVRSelection?: string;
    Language?: string;
    Skill?: string;
    Brand?: string;
}

export interface selectedStoreDTO {
    label: string | null;
    id: number;
}

export interface selectedInsuranceDTO {
    IsGroupIdMandatory: boolean;
    IsMemberIdMandatory: boolean;
    IsEmployerNameMandatory: boolean;
    IsAuthorizationRequired: boolean;
    Id: number;
    Code: string;
    Description: string;
}

export interface storeDataDTO {
    Id: number,
    Code: string,
    Description: string
}

export interface insuranceDataDTO {
    Age: Array<string> | null,
    Colors: Array<string> | null | string,
    DoubleBookingNotes: Array<string> | null,
    Five9BackgroundColor: string,
    Notes: Array<string> | null,
}

export interface workingHoursDTO {
    "Id": number,
    "ScheduleDate": string,
    "OpenAt": string,
    "CloseAt": string
}
export interface phoneNumberDTO {
    "Type": string,
    "PhoneNumber": string,
    Id?: number
}

export interface storeLocationDTO {
    "WorkingHours": null | Array<workingHoursDTO>,
    "Id": number,
    "StoreNumber": string,
    "WebDescription": string,
    "BrandName": string,
    "AddressLine1": string,
    "City": string,
    "StateCode": string,
    "ZipCode": string,
    "PhoneNumber": Array<phoneNumberDTO>,
    "Latitude": number,
    "Longitude": number,
    "OpenAt": string,
    "CloseAt": string,
    "HasSameDayDelivery": boolean,
    "IsOnSiteDoctorAvailable": null | boolean,
    "TimeZone": string,
    "IsSpeakSpanish": null | boolean,
    "TimeZoneCode": string,
    "LandMarks": string
    "IsOperational"?: boolean,
}

export interface FiveNinePriceItemsDTO {
    "Id": number,
    "SpanishDescription": string,
    "EnglishDescription": string,
    "Price": string,
    "IsOperational": boolean,
    "ReferenceNumber": string,
}
export interface priceListTblDTO {
    Id: number,
    SpanishDescription: string,
    CategoryCode: string,
    EnglishDescription: string,
    FiveNinePriceItems: Array<FiveNinePriceItemsDTO>,
}
export interface informationDTO {
    call_id: string | number | undefined,
    getOpeningScriptData: string,
    getCopyCallId: boolean,
    getStoreNote: insuranceDataDTO | null,
    getSelectedData: storeLocationDTO | null,
}

export interface insuranceDTO {
    getSelectedInsurance: Array<selectedInsuranceDTO> | null,
}
export interface priceListDTO {
    getPriceListTblData: Array<priceListTblDTO>,
}

export interface storeInformationDTO {
    getSelectedData: storeLocationDTO | null

}

export interface zipCodeDTO {
    value: string,
    error: boolean,
    errorMessage: string,
}

export interface headertblDTO {
    headerName: string,
    width: string,
}