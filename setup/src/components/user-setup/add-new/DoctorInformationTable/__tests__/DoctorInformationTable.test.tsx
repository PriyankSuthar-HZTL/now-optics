import React from "react";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import DoctorInformationTable from "../DoctorInformationTable";
import { SnackBarProvider } from "@/contexts/Snackbar/SnackbarContext";
import { AddUserTableContentDTO, CommonDropdownDTO } from '../../../../../types/userSetup.types'
import { GetDoctorLicenseApi } from '../../../../../service/userSetup.service'
import "@testing-library/jest-dom/extend-expect";

jest.mock("../../../../../service/userSetup.service", () => ({
  GetDoctorLicenseApi: jest
    .fn()
    .mockRejectedValueOnce({
      data: { statusCode: 401, message: "Unauthorized" },
    })
    .mockRejectedValueOnce({
      data: { statusCode: 401, message: "Unauthorized" },
    })
    .mockRejectedValueOnce({
      data: { statusCode: 401, message: "Unauthorized" },
    })
    .mockResolvedValue({
      data: {
        "Error": null,
        "Result": {
          "Results": [
            {
              "Id": 1,
              "UserId": 40,
              "LicenseNumber": "ABC2342341",
              "LicenseTypeId": 1,
              "ExpirationDate": "2023-07-12T00:00:00",
              "LicenseCodeId": 1,
              "IsOnlineVerified": false,
              "LicenseTypeDescription": "Active",
              "LicenseCodeDescription": "Active"
            },
            {
              "Id": 13,
              "UserId": 40,
              "LicenseNumber": "123s10313",
              "LicenseTypeId": 1,
              "ExpirationDate": "2023-07-18T00:00:00",
              "LicenseCodeId": 1,
              "IsOnlineVerified": true,
              "LicenseTypeDescription": "Active",
              "LicenseCodeDescription": "Active"
            },
            {
              "Id": 14,
              "UserId": 40,
              "LicenseNumber": "123das10314",
              "LicenseTypeId": 1,
              "ExpirationDate": "2023-07-18T00:00:00",
              "LicenseCodeId": 1,
              "IsOnlineVerified": true,
              "LicenseTypeDescription": "Active",
              "LicenseCodeDescription": "Active"
            },
            {
              "Id": 6,
              "UserId": 40,
              "LicenseNumber": "123131236",
              "LicenseTypeId": 1,
              "ExpirationDate": "2023-08-01T00:00:00",
              "LicenseCodeId": 1,
              "IsOnlineVerified": true,
              "LicenseTypeDescription": "Active",
              "LicenseCodeDescription": "Active"
            },
            {
              "Id": 2,
              "UserId": 40,
              "LicenseNumber": "1231232",
              "LicenseTypeId": 1,
              "ExpirationDate": "2023-07-12T00:00:00",
              "LicenseCodeId": 1,
              "IsOnlineVerified": true,
              "LicenseTypeDescription": "Active",
              "LicenseCodeDescription": "Active"
            }
          ],
          "CurrentPage": 1,
          "PageCount": 2,
          "PageSize": 5,
          "RowCount": 7
        },
        "SuccessMessage": "Doctors license get successfully."
      }
    }),
}));

describe("doctor information table add", () => {
  const props: {
    getAddUpdateStatus: string,
    getDoctorInformation: AddUserTableContentDTO[],
    getDoctorLicenseType: CommonDropdownDTO[],
    getDoctorLicenseCode: CommonDropdownDTO[],
    setDoctorInformation: React.Dispatch<React.SetStateAction<AddUserTableContentDTO[]>>,
    setDoctorLicenseNumber: React.Dispatch<React.SetStateAction<string>>,
    doctorId: number | string,
    setDoctorLicenseType: React.Dispatch<React.SetStateAction<CommonDropdownDTO[]>>,
    setDoctorLicenseCode: React.Dispatch<React.SetStateAction<CommonDropdownDTO[]>>,
    setDoctorLicenseId: React.Dispatch<React.SetStateAction<string>>,
    getALModalOpen: boolean,
  } =
  {
    getAddUpdateStatus: "add",
    getDoctorInformation: [],
    getDoctorLicenseType: [],
    getDoctorLicenseCode: [],
    setDoctorInformation: jest.fn(),
    setDoctorLicenseNumber: jest.fn(),
    doctorId: 40,
    setDoctorLicenseType: jest.fn(),
    setDoctorLicenseCode: jest.fn(),
    setDoctorLicenseId: jest.fn(),
    getALModalOpen: false,
  };
  it("check renders the component correctly when api fail", async () => {
    render(
      <SnackBarProvider>
        <DoctorInformationTable {...props} />
      </SnackBarProvider>
    );

  });


});

describe("doctor information table update", () => {
  const props: {
    getAddUpdateStatus: string,
    getDoctorInformation: AddUserTableContentDTO[],
    getDoctorLicenseType: CommonDropdownDTO[],
    getDoctorLicenseCode: CommonDropdownDTO[],
    setDoctorInformation: React.Dispatch<React.SetStateAction<AddUserTableContentDTO[]>>,
    setDoctorLicenseNumber: React.Dispatch<React.SetStateAction<string>>,
    doctorId: number | string,
    setDoctorLicenseType: React.Dispatch<React.SetStateAction<CommonDropdownDTO[]>>,
    setDoctorLicenseCode: React.Dispatch<React.SetStateAction<CommonDropdownDTO[]>>,
    setDoctorLicenseId: React.Dispatch<React.SetStateAction<string>>,
    getALModalOpen: boolean,
  } =
  {
    getAddUpdateStatus: "update",
    getDoctorInformation: [],
    getDoctorLicenseType: [],
    getDoctorLicenseCode: [],
    setDoctorInformation: jest.fn(),
    setDoctorLicenseNumber: jest.fn(),
    doctorId: 40,
    setDoctorLicenseType: jest.fn(),
    setDoctorLicenseCode: jest.fn(),
    setDoctorLicenseId: jest.fn(),
    getALModalOpen: false,
  };
  it("check renders the component correctly when api fail", async () => {
    render(
      <SnackBarProvider>
        <DoctorInformationTable {...props} />
      </SnackBarProvider>
    );

    await waitFor(() => {
      expect(GetDoctorLicenseApi).toHaveBeenCalledTimes(1);
    });
  });

  it("check reload when api fail", async () => {
    await waitFor(() => {
      render(
        <SnackBarProvider>
          <DoctorInformationTable {...props} />
        </SnackBarProvider>
      );
    });

    const reloadButton = screen.getByTestId("reload-button");
    fireEvent.click(reloadButton);
  });

  it("check renders the component correctly", async () => {

    await waitFor(() => {
      render(
        <SnackBarProvider>
          <DoctorInformationTable {...props} />
        </SnackBarProvider>
      );
    });



    const licenseNumber = screen.getAllByTestId("license-number")[0];
    expect(licenseNumber).toBeInTheDocument();


    const licenseType = await screen.getAllByTestId(
      "table-cell-insurance-carrier"
    )[0];
    expect(licenseType).toBeInTheDocument();



    const expiryDate = await screen.getAllByTestId("table-cell-from-date")[0];
    expect(expiryDate).toBeInTheDocument();



    const licenseCode = await screen.getAllByTestId(
      "table-cell-claim-type"
    )[0];
    expect(licenseCode).toBeInTheDocument();


    const isVerifiedOnline = await screen.getAllByTestId(
      "table-cell-rule-type"
    )[0];
    expect(isVerifiedOnline).toBeInTheDocument();


  });


  
});