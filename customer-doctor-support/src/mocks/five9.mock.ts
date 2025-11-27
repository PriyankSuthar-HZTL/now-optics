export const getStoreDataApiMock = {
    "Error": null,
    "Result": [
        {
            "Id": 1,
            "Code": "0001",
            "Description": "Stanton Optical - Mishawaka"
        },
        {
            "Id": 6,
            "Code": "0002",
            "Description": "Stanton Optical - Michigan"
        }
    ],
    "SuccessMessage": "Stores Has been fetched successfully"
}

export const getInsuranceDataApiMock = {
    "Error": null,
    "Result": [
        {
            "IsGroupIdMandatory": true,
            "IsMemberIdMandatory": true,
            "IsEmployerNameMandatory": true,
            "IsAuthorizationRequired": true,
            "Id": 55,
            "Code": "QJUTT",
            "Description": "Coast to Coast Vision"
        },
        {
            "IsGroupIdMandatory": true,
            "IsMemberIdMandatory": true,
            "IsEmployerNameMandatory": true,
            "IsAuthorizationRequired": true,
            "Id": 57,
            "Code": "QJUTTR",
            "Description": "Coast to Coast Vision"
        },
        {
            "IsGroupIdMandatory": true,
            "IsMemberIdMandatory": true,
            "IsEmployerNameMandatory": true,
            "IsAuthorizationRequired": true,
            "Id": 50,
            "Code": "WWW",
            "Description": "Coast to Coast Vision"
        },
        {
            "IsGroupIdMandatory": true,
            "IsMemberIdMandatory": true,
            "IsEmployerNameMandatory": true,
            "IsAuthorizationRequired": true,
            "Id": 52,
            "Code": "QKU",
            "Description": "Coast to Coast Vision 2"
        },
        {
            "IsGroupIdMandatory": true,
            "IsMemberIdMandatory": true,
            "IsEmployerNameMandatory": true,
            "IsAuthorizationRequired": true,
            "Id": 54,
            "Code": "QJUT",
            "Description": "Coast to Coast Vision 2"
        },
        {
            "IsGroupIdMandatory": true,
            "IsMemberIdMandatory": false,
            "IsEmployerNameMandatory": true,
            "IsAuthorizationRequired": true,
            "Id": 56,
            "Code": "QJUTTA",
            "Description": "testing"
        }
    ],
    "SuccessMessage": "Insurance Carrier Fetched Successfully"
}

export const getStoreLocationApiMock = {
    "Error": null,
    "Result": {
        "WorkingHours": [],
        "Id": 1,
        "StoreNumber": "0001",
        "WebDescription": "Mishawaka",
        "BrandName": "Stanton Optical",
        "AddressLine1": "5415 N Main St",
        "City": "Mishawaka",
        "StateCode": "IN",
        "ZipCode": "440017",
        "PhoneNumber": [
            {
                "Type": "Google",
                "PhoneNumber": "5742304522"
            }
        ],
        "Latitude": 41.7100517,
        "Longitude": -86.1807315,
        "OpenAt": "09:00:00",
        "CloseAt": "16:45:00",
        "HasSameDayDelivery": false,
        "IsOnSiteDoctorAvailable": true,
        "TimeZone": "EASTERN STANDARD TIME",
        "IsSpeakSpanish": null,
        "TimeZoneCode": "EST",
        "LandMarks": "We're in the intersection of West Douglas Rd and N Main St, next to Chipotle Mexican Grill."
    },
    "SuccessMessage": "Stores Has been fetched successfully"
}

export const getZipCodeDataApiMock = {
    "Error": null,
    "Result": {
        "Results": [
            {
                "Id": 1,
                "StoreNumber": "0001",
                "WebDescription": "Mishawaka",
                "BrandName": "Stanton Optical",
                "AddressLine1": "5415 N Main St",
                "City": "Mishawaka",
                "StateCode": "IN",
                "ZipCode": "440017",
                "PhoneNumber": [
                    {
                        "Type": "Google",
                        "PhoneNumber": "5742304522"
                    }
                ],
                "Latitude": 41.7100517,
                "Longitude": -86.1807315,
                "OpenAt": "09:00:00",
                "CloseAt": "16:45:00",
                "HasSameDayDelivery": false,
                "IsOnSiteDoctorAvailable": true,
                "TimeZone": "EASTERN STANDARD TIME",
                "IsSpeakSpanish": false,
                "TimeZoneCode": "EST",
                "LandMarks": "We're in the intersection of West Douglas Rd and N Main St, next to Chipotle Mexican Grill."
            },
            {
                "Id": 6,
                "StoreNumber": "0002",
                "WebDescription": "Mishigan",
                "BrandName": "Stanton Optical",
                "AddressLine1": "5415 N Main St",
                "City": "Mishawaka",
                "StateCode": "IN",
                "ZipCode": "440017",
                "PhoneNumber": [],
                "Latitude": 41.7100517,
                "Longitude": -86.1807315,
                "OpenAt": null,
                "CloseAt": null,
                "HasSameDayDelivery": false,
                "IsOnSiteDoctorAvailable": null,
                "TimeZone": "EASTERN STANDARD TIME",
                "IsSpeakSpanish": false,
                "TimeZoneCode": "EST",
                "LandMarks": "We're in the intersection of West Douglas Rd and N Main St, next to Chipotle Mexican Grill."
            }
        ],
        "CurrentPage": 1,
        "PageCount": 1,
        "PageSize": 10,
        "RowCount": 2
    },
    "SuccessMessage": "Stores Has been fetched successfully"
}

export const getOpeningScriptDataApiMock = {
    "Error": null,
    "Result": "Thank you for calling , my name is Vicky User. Are you calling to schedule an eye exam?",
    "SuccessMessage": "Stores Has been fetched successfully"
}


export const getStoreNoteDataApiMock = {
    "Error": null,
    "Result": {
        "Notes": [
            "test note"
        ],
        "Age": [
            "12 to 40",
            "test restriction"
        ],
        "DoubleBookingNotes": [
            "test note",
            "test note"
        ],
        "Colors": null,
        "Five9BackgroundColor": "#fff"
    },
    "SuccessMessage": "Store note get successfully"
}