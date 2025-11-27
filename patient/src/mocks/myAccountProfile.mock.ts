import {
  MyAccountProfileDataMockDTO,
  MyAccountProfileRelationshipsMockDTO,
  MyAccountcommunicationPreferencesMockDTO,
} from "@/types/MyAccount.types";

export const myAccountProfilePreferencesMock: MyAccountcommunicationPreferencesMockDTO =
  {
    data: {
      Result: [{ Email: true, Sms: false }],
    },
  };

export const myAccountProfileDataMock: MyAccountProfileDataMockDTO = {
  data: {
    Error: null,
    Result: {
      Id: 2,
      FirstName: "kim",
      LastName: "kadu",
      Dob: "2023-04-21T00:00:00",
      Gender: "F",
      Email: "kimaya.kadu@gmail.com",
      PrimaryPhoneNo: {
        IsdCode: "+91",
        PhoneNumber: "7083356044",
      },
      ZipCode: "411017",
      ShippingAddress: {
        Id: 2,
        AddressLine1: "5415 N Main St",
        AddressLine2: "",
        ZipCode: "440017",
        State: "Indiana",
        Country: "United States",
        City: "Mishawaka",
        County: "St. Joseph County",
      },
      BillingAddress: {
        Id: 2,
        AddressLine1: "5415 N Main St",
        AddressLine2: "",
        ZipCode: "440017",
        State: "Indiana",
        Country: "United States",
        City: "Mishawaka",
        County: "St. Joseph County",
      },
      ProfileCompletionPercentage: 100.0,
    },
    SuccessMessage: "Patient Demographic Information Returned Successfully",
  },
};

export const MyAccountProfileRelationshipMock: MyAccountProfileRelationshipsMockDTO =
  {
    data: {
      Error: null,
      Result: [
        {
          Dob: "1997-02-06T00:00:00",
          IsConsentProvided: false,
          StoreTimeZone: "EASTERN STANDARD TIME",
          Id: 25,
          Name: "kim kadu",
          Relation: "Other",
          AccountType: "",
          PhoneNumber: {
            IsdCode: "",
            PhoneNumber: "",
          },
          RelatedPatientId: 2,
          RelationshipName: "",
        },
      ],
      SuccessMessage: "Ok object",
    },
  };
