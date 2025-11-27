import React from "react";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import Five9 from "../Five9";
import { five9DTO } from '@/types/five9.type';
import { SnackBarProvider } from "@/contexts/Snackbar/SnackbarContext";
import "@testing-library/jest-dom";


import axios from "axios";

jest.mock("axios");
const mockedAxios = axios as jest.Mocked<typeof axios>;
jest.mock("@/service/five9.service", () => ({
  getStoreDataApi: jest.fn(() =>
    Promise.resolve({
      data: {
        Error: null,
        Result: [
          {
            Id: 1,
            Code: "0001",
            Description: "Stanton Optical - Mishawaka"
          },
          {
            Id: 6,
            Code: "0002",
            Description: "Stanton Optical - Michigan"
          }
        ],
        SuccessMessage: "Stores Has been fetched successfully"
      },
    })
  ),
  getStoreLocatorDataApi: jest.fn(() =>
    Promise.resolve({
      data: {
        Error: null,
        Result: {
          WorkingHours: [],
          Id: 1,
          StoreNumber: "0001",
          WebDescription: "Mishawaka",
          BrandName: "Stanton Optical",
          AddressLine1: "5415 N Main St",
          City: "Mishawaka",
          StateCode: "IN",
          ZipCode: "440017",
          PhoneNumber: [
            {
              Type: "Google",
              PhoneNumber: "5742304522"
            }
          ],
          Latitude: 41.7100517,
          Longitude: -86.1807315,
          OpenAt: "09:00:00",
          CloseAt: "16:45:00",
          HasSameDayDelivery: false,
          IsOnSiteDoctorAvailable: true,
          TimeZone: "EASTERN STANDARD TIME",
          IsSpeakSpanish: null,
          TimeZoneCode: "EST",
          LandMarks: "We're in the intersection of West Douglas Rd and N Main St, next to Chipotle Mexican Grill."
        },
        SuccessMessage: "Stores Has been fetched successfully"
      },
    })
  ),
  getInsuranceDataApi: jest.fn(() =>
    Promise.resolve({
      data: {
        Error: null,
        Result: [
          {
            IsGroupIdMandatory: true,
            IsMemberIdMandatory: true,
            IsEmployerNameMandatory: true,
            IsAuthorizationRequired: true,
            Id: 55,
            Code: "QJUTT",
            Description: "Coast to Coast Vision"
          },
          {
            IsGroupIdMandatory: true,
            IsMemberIdMandatory: true,
            IsEmployerNameMandatory: true,
            IsAuthorizationRequired: true,
            Id: 57,
            Code: "QJUTTR",
            Description: "Coast to Coast Vision"
          },
          {
            IsGroupIdMandatory: true,
            IsMemberIdMandatory: true,
            IsEmployerNameMandatory: true,
            IsAuthorizationRequired: true,
            Id: 50,
            Code: "WWW",
            Description: "Coast to Coast Vision"
          },
          {
            IsGroupIdMandatory: true,
            IsMemberIdMandatory: true,
            IsEmployerNameMandatory: true,
            IsAuthorizationRequired: true,
            Id: 52,
            Code: "QKU",
            Description: "Coast to Coast Vision 2"
          },
          {
            IsGroupIdMandatory: true,
            IsMemberIdMandatory: true,
            IsEmployerNameMandatory: true,
            IsAuthorizationRequired: true,
            Id: 54,
            Code: "QJUT",
            Description: "Coast to Coast Vision 2"
          },
          {
            IsGroupIdMandatory: true,
            IsMemberIdMandatory: false,
            IsEmployerNameMandatory: true,
            IsAuthorizationRequired: true,
            Id: 56,
            Code: "QJUTTA",
            Description: "testing"
          }
        ],
        SuccessMessage: "Insurance Carrier Fetched Successfully"
      },
    })
  ),
  getZipCodeDataApi: jest.fn(() =>
    Promise.resolve({
      data: {
        Error: null,
        Result: {
          Results: [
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
      },
    })
  ),
  getOpeningScriptDataApi: jest.fn(() =>
    Promise.resolve({
      data: {
        "Error": null,
        "Result": "Thank you for calling , my name is Vicky User. Are you calling to schedule an eye exam?",
        "SuccessMessage": "Stores Has been fetched successfully"
      }
      ,
    })
  ),
  getStoreNoteDataApi: jest.fn(() =>
    Promise.resolve({
      data: {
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
      },
    })
  ),
}));
// jest.mock("@/service/five9.service", () => ({
//   getOpeningScriptDataApi: jest.fn(() =>
//     Promise.reject({
//        data: {
//         "Error": {
//           "Description": "Internal server error",
//           "Code": "GenericError_Errors_InternalServer",
//           "Message": "Internal server error",
//           "ResolvingHelpText": "Internal server error"
//         },
//         "Result": null,
//         "SuccessMessage": null
//       },
//     })
//   ),
// }));
describe("Five9", () => {
  it("should display Five9 component", async () => {
    const props: five9DTO = {
      storeId: '0001',
      custph: '1234567890',
    };
    
    render(
      <SnackBarProvider>
        <Five9 {...props} />
      </SnackBarProvider>
    );
    // const { getByRole, getByTestId } = await act(async () => render(<Five9 {...props} />));
    const comp = await waitFor(() => screen.getByTestId("five9-id"));
    expect(comp).toBeInTheDocument();

    // const storeCodeOption = (await screen.getByTestId("store-code-option").querySelector(
    //   "input"
    // )) as HTMLInputElement;

    // fireEvent.select(storeCodeOption, {
    //   target: {
    //     value: {
    //       label: '#' + "0001" + ' - ' + "Stanton Optical - Mishawaka",
    //       id: 1
    //     }
    //   }
    // });


    const storeCode = (await waitFor(() => screen.getByTestId("store-code").querySelector(
      "input"
    ))) as HTMLInputElement;
    fireEvent.change(storeCode, { target: { value: "000" } });

    const autocomplete = (await waitFor(() => screen.getByTestId("autocomplete"))) as HTMLDivElement;
    const input = await waitFor(() => autocomplete.querySelector('input')) as HTMLInputElement;
    autocomplete.focus();
    fireEvent.change(input, {
      target: {
        value: { label: '#0001 - Stanton Optical - Mishawaka', id: 1 }
      }
    })
    fireEvent.keyDown(autocomplete, { key: 'ArrowDown' })
    fireEvent.keyDown(autocomplete, { key: 'Enter' })
    
    const zipCode = (await waitFor(() => screen.getByTestId("zip-code").querySelector(
      "input"
    ))) as HTMLInputElement;
    fireEvent.change(zipCode, { target: { value: "440017" } });
  });

  it("should display Five9 (insurance) component", async () => {
    const props: five9DTO = {
      storeId: '0001',
      custph: '1234567890',
    };

    // Wait for the API requests to resolve
    render(
      <SnackBarProvider>
        <Five9 {...props} />
      </SnackBarProvider>
    );

    const comp = await waitFor(() => screen.getByTestId("five9-id"));
    expect(comp).toBeInTheDocument();
    const storeCode = (await waitFor(() => screen.getByTestId("store-code").querySelector(
      "input"
    ))) as HTMLInputElement;
    fireEvent.change(storeCode, { target: { value: "000" } });

    const autocomplete = (await waitFor(() => screen.getByTestId("autocomplete"))) as HTMLDivElement;
    const input = await waitFor(() => autocomplete.querySelector('input')) as HTMLInputElement;
    autocomplete.focus();
    fireEvent.change(input, {
      target: {
        value: { label: '#0001 - Stanton Optical - Mishawaka', id: 1 }
      }
    })
    fireEvent.keyDown(autocomplete, { key: 'ArrowDown' })
    fireEvent.keyDown(autocomplete, { key: 'Enter' })

    const insurance = screen.getByTestId("insurance-id") as HTMLDivElement;
    fireEvent.click(insurance);
  });

  it("should display Five9 (copy url) component", async () => {
    const props: five9DTO = {
      storeId: '0001',
      custph: '1234567890',
    };
    render(
      <SnackBarProvider>
        <Five9 {...props} />
      </SnackBarProvider>
    );
    const comp = await waitFor(() => screen.getByTestId("five9-id"));
    expect(comp).toBeInTheDocument();
    const copyUrl = screen.getByRole("button", { name: "Copy URL" });
    fireEvent.click(copyUrl);
  });

  // it("should display Five9 (clear store ids) component", async () => {
  //   const props: five9DTO = {
  //     storeId: '0001',
  //     custph: '1234567890',
  //   };

  //   // Wait for the API requests to resolve
  //   render(
  //     <SnackBarProvider>
  //       <Five9 {...props} />
  //     </SnackBarProvider>
  //   );

  //   const comp = await waitFor(() => screen.getByTestId("five9-id"));
  //   expect(comp).toBeInTheDocument();
  //    const copyUrl = screen.getByRole("button", { name: "Copy URL" });

  //   fireEvent.click(copyUrl);


  // });
  it("status code 400", async () => {
    mockedAxios.get.mockRejectedValue({
      response: {
        data: {
          "Error": {
            "Description": "Internal server error",
            "Code": "GenericError_Errors_InternalServer",
            "Message": "Internal server error",
            "ResolvingHelpText": "Internal server error"
          },
          "Result": null,
          "SuccessMessage": null
        },
      },
    });
    const props: five9DTO = {
      storeId: '0001',
      custph: '1234567890',
    };

    render(
      <SnackBarProvider>
        <Five9 {...props} />
      </SnackBarProvider>
    );
    const comp = await waitFor(() => screen.getByTestId("five9-id"));
    expect(comp).toBeInTheDocument();

    const storeCode = (await waitFor(() => screen.getByTestId("store-code").querySelector(
      "input"
    ))) as HTMLInputElement;
    fireEvent.change(storeCode, { target: { value: "000" } });

    const autocomplete = (await waitFor(() => screen.getByTestId("autocomplete"))) as HTMLDivElement;
    const input = await waitFor(() => autocomplete.querySelector('input')) as HTMLInputElement;
    autocomplete.focus();
    fireEvent.change(input, {
      target: {
        value: { label: '#0001 - Stanton Optical - Mishawaka', id: 1 }
      }
    })
    fireEvent.keyDown(autocomplete, { key: 'ArrowDown' })
    fireEvent.keyDown(autocomplete, { key: 'Enter' })

    const zipCode = (await waitFor(() => screen.getByTestId("zip-code").querySelector(
      "input"
    ))) as HTMLInputElement;
    fireEvent.change(zipCode, { target: { value: "440017" } });
  });

});

