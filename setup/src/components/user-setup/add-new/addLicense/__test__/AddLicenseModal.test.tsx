import React from "react";
import { fireEvent, render, waitFor } from "@testing-library/react";
import AddLicenseModal from "../AddLicenseModal";
import { AddUserTableContentDTO, CommonDropdownDTO } from '../../../../../types/userSetup.types'
import { SnackBarProvider } from "@/contexts/Snackbar/SnackbarContext";
import { GetCommunicationType } from '../../../../../../../host/src/service/common.service';
import dayjs from "dayjs";
jest.mock('../../../../../../../host/src/service/common.service', () => ({
  GetCommunicationType: jest.fn(() => Promise.resolve({
    data: {
      "Error": null,
      "Result": [
        {
          "Id": 496,
          "Code": "Lic Optician",
          "Description": "Lic Optician"
        },
        {
          "Id": 497,
          "Code": "GM",
          "Description": "GM"
        },
        {
          "Id": 498,
          "Code": "MIT",
          "Description": "MIT"
        },
        {
          "Id": 499,
          "Code": "LM",
          "Description": "LM"
        },
        {
          "Id": 500,
          "Code": "OD",
          "Description": "OD"
        }
      ],
      "SuccessMessage": "Look ups get successfully"
    }
  })),

}));

describe("AddLicenseModal", () => {
  const props: {
    setModalOpen: React.Dispatch<React.SetStateAction<boolean>>,
    getAddUpdateStatus: string,
    setDoctorInformation: React.Dispatch<React.SetStateAction<AddUserTableContentDTO[]>>,
    getDoctorInformation: AddUserTableContentDTO[]
    setDoctorLicenseType: React.Dispatch<React.SetStateAction<CommonDropdownDTO[]>>,
    setDoctorLicenseCode: React.Dispatch<React.SetStateAction<CommonDropdownDTO[]>>,
    getDoctorLicenseNumber: string,
    getDoctorLicenseId: string,
    doctorId: number,
  } =
  {
    setModalOpen: jest.fn(),
    getAddUpdateStatus: "add",
    setDoctorInformation: jest.fn(),
    getDoctorInformation: [
      {
        "Id": 0,
        "UserId": 0,
        "LicenseNumber": "65432",
        "LicenseTypeId": 489,
        "ExpirationDate": dayjs(),
        "LicenseCodeId": 498,
        "IsOnlineVerified": true,
        "LicenseTypeDescription": "Active",
        "LicenseCodeDescription": "Active"
      }
    ],
    setDoctorLicenseType: jest.fn(),
    setDoctorLicenseCode: jest.fn(),
    getDoctorLicenseNumber: "0",
    getDoctorLicenseId: '0',
    doctorId: 0,
  };
  const props1: {
    setModalOpen: React.Dispatch<React.SetStateAction<boolean>>,
    getAddUpdateStatus: string,
    setDoctorInformation: React.Dispatch<React.SetStateAction<AddUserTableContentDTO[]>>,
    getDoctorInformation: AddUserTableContentDTO[]
    setDoctorLicenseType: React.Dispatch<React.SetStateAction<CommonDropdownDTO[]>>,
    setDoctorLicenseCode: React.Dispatch<React.SetStateAction<CommonDropdownDTO[]>>,
    getDoctorLicenseNumber: string,
    getDoctorLicenseId: string,
    doctorId: number,
  } =
  {
    setModalOpen: jest.fn(),
    getAddUpdateStatus: "update",
    setDoctorInformation: jest.fn(),
    getDoctorInformation: [],
    setDoctorLicenseType: jest.fn(),
    setDoctorLicenseCode: jest.fn(),
    getDoctorLicenseNumber: "",
    getDoctorLicenseId: '',
    doctorId: 104,
  };

  const props2: {
    setModalOpen: React.Dispatch<React.SetStateAction<boolean>>,
    getAddUpdateStatus: string,
    setDoctorInformation: React.Dispatch<React.SetStateAction<AddUserTableContentDTO[]>>,
    getDoctorInformation: AddUserTableContentDTO[]
    setDoctorLicenseType: React.Dispatch<React.SetStateAction<CommonDropdownDTO[]>>,
    setDoctorLicenseCode: React.Dispatch<React.SetStateAction<CommonDropdownDTO[]>>,
    getDoctorLicenseNumber: string,
    getDoctorLicenseId: string,
    doctorId: number,
  } =
  {
    setModalOpen: jest.fn(),
    getAddUpdateStatus: "update",
    setDoctorInformation: jest.fn(),
    getDoctorInformation: [],
    setDoctorLicenseType: jest.fn(),
    setDoctorLicenseCode: jest.fn(),
    getDoctorLicenseNumber: "",
    getDoctorLicenseId: '0',
    doctorId: 104,
  };
  const props3: {
    setModalOpen: React.Dispatch<React.SetStateAction<boolean>>,
    getAddUpdateStatus: string,
    setDoctorInformation: React.Dispatch<React.SetStateAction<AddUserTableContentDTO[]>>,
    getDoctorInformation: AddUserTableContentDTO[]
    setDoctorLicenseType: React.Dispatch<React.SetStateAction<CommonDropdownDTO[]>>,
    setDoctorLicenseCode: React.Dispatch<React.SetStateAction<CommonDropdownDTO[]>>,
    getDoctorLicenseNumber: string,
    getDoctorLicenseId: string,
    doctorId: number,
  } =
  {
    setModalOpen: jest.fn(),
    getAddUpdateStatus: "add",
    setDoctorInformation: jest.fn(),
    getDoctorInformation: [
      {
        "Id": 0,
        "UserId": 0,
        "LicenseNumber": "65432",
        "LicenseTypeId": 489,
        "ExpirationDate": dayjs(),
        "LicenseCodeId": 498,
        "IsOnlineVerified": true,
        "LicenseTypeDescription": "Active",
        "LicenseCodeDescription": "Active"
      }
    ],
    setDoctorLicenseType: jest.fn(),
    setDoctorLicenseCode: jest.fn(),
    getDoctorLicenseNumber: "",
    getDoctorLicenseId: '0',
    doctorId: 0,
  };
  it("renders the component correctly", () => {
    render(
      <SnackBarProvider>
        <AddLicenseModal
          getAddUpdateStatus="add"
          getDoctorInformation={[]}
          setDoctorInformation={function (value: React.SetStateAction<AddUserTableContentDTO[]>): void { }}
          setModalOpen={function (value: React.SetStateAction<boolean>): void {
            throw new Error("Function not implemented.");
          }}
          setDoctorLicenseType={function (value: React.SetStateAction<CommonDropdownDTO[]>): void { }}
          setDoctorLicenseCode={function (value: React.SetStateAction<CommonDropdownDTO[]>): void { }}
          getDoctorLicenseNumber="0"
          getDoctorLicenseId='0'
          doctorId={0}
        />
      </SnackBarProvider>
    );
  });
  it("renders the component correctly update - add doctor info post api", async () => {
    const { getByTestId, getByRole } = render(<SnackBarProvider><AddLicenseModal {...props2} /></SnackBarProvider>);

    const licenseNumber = (await getByTestId("licenseNumber").querySelector(
      "input"
    )) as HTMLInputElement;
    fireEvent.change(licenseNumber, { target: { value: "123123" } });


    const licenseTypeId = (await getByTestId(
      "licenseTypeId"
    ).querySelector("input")) as HTMLInputElement;
    fireEvent.change(licenseTypeId, { target: { value: 489 } });



    const expirationDate = (await getByTestId(
      "expirationDate"
    )) as HTMLInputElement;
    fireEvent.change(expirationDate, { target: { value: "02/08/2023" } });
    expect(expirationDate.value).toBe("02/08/2023");


    const licenseCodeId = (await getByTestId("licenseCodeId").querySelector(
      "input"
    )) as HTMLInputElement;
    fireEvent.change(licenseCodeId, { target: { value: 496 } });


    const isOnlineVerified = (await getByTestId("isOnlineVerified").querySelector(
      "input"
    )) as HTMLInputElement;
    fireEvent.change(isOnlineVerified, { target: { value: true } });

    const submitButton = getByRole("button", { name: "Save" });
    fireEvent.click(submitButton);

  });

  it("renders the component correctly update doctor info put api", async () => {
    const { getByTestId, getByRole } = render(<SnackBarProvider><AddLicenseModal {...props1} /></SnackBarProvider>);

    const licenseNumber = (await getByTestId("licenseNumber").querySelector(
      "input"
    )) as HTMLInputElement;
    fireEvent.change(licenseNumber, { target: { value: "123123" } });


    const licenseTypeId = (await getByTestId(
      "licenseTypeId"
    ).querySelector("input")) as HTMLInputElement;
    fireEvent.change(licenseTypeId, { target: { value: 489 } });



    const expirationDate = (await getByTestId(
      "expirationDate"
    )) as HTMLInputElement;
    fireEvent.change(expirationDate, { target: { value: "02/08/2023" } });
    expect(expirationDate.value).toBe("02/08/2023");


    const licenseCodeId = (await getByTestId("licenseCodeId").querySelector(
      "input"
    )) as HTMLInputElement;
    fireEvent.change(licenseCodeId, { target: { value: 496 } });


    const isOnlineVerified = (await getByTestId("isOnlineVerified").querySelector(
      "input"
    )) as HTMLInputElement;
    fireEvent.change(isOnlineVerified, { target: { value: true } });

    const submitButton = getByRole("button", { name: "Save" });
    fireEvent.click(submitButton);

  });


  it("api call", async () => {
    await GetCommunicationType('DoctorLicenseCode');
    waitFor(() => render(<SnackBarProvider><AddLicenseModal {...props} /></SnackBarProvider>));
  });

  it("checks the handle change event add doctor local", async () => {
    const { getByTestId, getByRole } = render(<SnackBarProvider><AddLicenseModal {...props} /></SnackBarProvider>);

    const licenseNumber = (await getByTestId("licenseNumber").querySelector(
      "input"
    )) as HTMLInputElement;
    fireEvent.change(licenseNumber, { target: { value: "123123" } });


    const licenseTypeId = (await getByTestId(
      "licenseTypeId"
    ).querySelector("input")) as HTMLInputElement;
    fireEvent.change(licenseTypeId, { target: { value: 489 } });



    const expirationDate = (await getByTestId(
      "expirationDate"
    )) as HTMLInputElement;
    fireEvent.change(expirationDate, { target: { value: "02/08/2023" } });
    expect(expirationDate.value).toBe("02/08/2023");


    const licenseCodeId = (await getByTestId("licenseCodeId").querySelector(
      "input"
    )) as HTMLInputElement;
    fireEvent.change(licenseCodeId, { target: { value: 496 } });


    const isOnlineVerified = (await getByTestId("isOnlineVerified").querySelector(
      "input"
    )) as HTMLInputElement;
    fireEvent.change(isOnlineVerified, { target: { value: true } });
    // expect(isOnlineVerified.value).toBe(true);
    const submitButton = getByRole("button", { name: "Save" });
    fireEvent.click(submitButton);
  });

  it("checks the handle change event add doctor local existing liscense", async () => {
    const { getByTestId, getByRole } = render(<SnackBarProvider><AddLicenseModal {...props3} /></SnackBarProvider>);

    const licenseNumber = (await getByTestId("licenseNumber").querySelector(
      "input"
    )) as HTMLInputElement;
    fireEvent.change(licenseNumber, { target: { value: "123123" } });


    const licenseTypeId = (await getByTestId(
      "licenseTypeId"
    ).querySelector("input")) as HTMLInputElement;
    fireEvent.change(licenseTypeId, { target: { value: 489 } });



    const expirationDate = (await getByTestId(
      "expirationDate"
    )) as HTMLInputElement;
    fireEvent.change(expirationDate, { target: { value: "02/08/2023" } });
    expect(expirationDate.value).toBe("02/08/2023");


    const licenseCodeId = (await getByTestId("licenseCodeId").querySelector(
      "input"
    )) as HTMLInputElement;
    fireEvent.change(licenseCodeId, { target: { value: 496 } });


    const isOnlineVerified = (await getByTestId("isOnlineVerified").querySelector(
      "input"
    )) as HTMLInputElement;
    fireEvent.change(isOnlineVerified, { target: { value: true } });
    // expect(isOnlineVerified.value).toBe(true);
    const submitButton = getByRole("button", { name: "Save" });
    fireEvent.click(submitButton);
  });

  it("submit with data", async () => {
    const { getByTestId } = render(<SnackBarProvider><AddLicenseModal {...props} /></SnackBarProvider>);

    const licenseNumber = (await getByTestId("licenseNumber").querySelector(
      "input"
    )) as HTMLInputElement;
    fireEvent.change(licenseNumber, { target: { value: "123123" } });


    const licenseTypeId = (await getByTestId(
      "licenseTypeId"
    ).querySelector("input")) as HTMLInputElement;
    fireEvent.change(licenseTypeId, { target: { value: 489 } });



    const expirationDate = (await getByTestId(
      "expirationDate"
    )) as HTMLInputElement;
    fireEvent.change(expirationDate, { target: { value: "02/08/2023" } });
    expect(expirationDate.value).toBe("02/08/2023");


    const licenseCodeId = (await getByTestId("licenseCodeId").querySelector(
      "input"
    )) as HTMLInputElement;
    fireEvent.change(licenseCodeId, { target: { value: 496 } });


    const isOnlineVerified = (await getByTestId("isOnlineVerified").querySelector(
      "input"
    )) as HTMLInputElement;
    fireEvent.change(isOnlineVerified, { target: { value: true } });

    fireEvent.submit(getByTestId("form"));
    waitFor(() => {
      expect(licenseNumber.value).toBeInTheDocument();
      expect(licenseCodeId.value).toBeInTheDocument();
      expect(licenseTypeId.value).toBeInTheDocument();
      expect(isOnlineVerified.value).toBeInTheDocument();
      expect(expirationDate.value).toBeInTheDocument();
    });
  });

  it("submit without data check", async () => {
    const { getByTestId } = render(<SnackBarProvider><AddLicenseModal {...props} /></SnackBarProvider>);

    const licenseNumber = (await getByTestId("licenseNumber").querySelector(
      "input"
    )) as HTMLInputElement;
    fireEvent.change(licenseNumber, { target: { value: "" } });


    const licenseTypeId = (await getByTestId(
      "licenseTypeId"
    ).querySelector("input")) as HTMLInputElement;
    fireEvent.change(licenseTypeId, { target: { value: '' } });



    const expirationDate = (await getByTestId(
      "expirationDate"
    )) as HTMLInputElement;
    fireEvent.change(expirationDate, { target: { value: "" } });



    const licenseCodeId = (await getByTestId("licenseCodeId").querySelector(
      "input"
    )) as HTMLInputElement;
    fireEvent.change(licenseCodeId, { target: { value: '' } });


    const isOnlineVerified = (await getByTestId("isOnlineVerified").querySelector(
      "input"
    )) as HTMLInputElement;
    fireEvent.change(isOnlineVerified, { target: { value: '' } });

    fireEvent.submit(getByTestId("form"));
    waitFor(() => {
      expect(licenseNumber.value).toBeInTheDocument();
      expect(licenseCodeId.value).toBeInTheDocument();
      expect(licenseTypeId.value).toBeInTheDocument();
      expect(isOnlineVerified.value).toBeInTheDocument();
      expect(expirationDate.value).toBeInTheDocument();
    });
  });

  it("check close modal", async () => {
    const { getByTestId } = render(<SnackBarProvider><AddLicenseModal {...props} /></SnackBarProvider>);

    const closeButton = (await getByTestId(
      "add-new-rule-modal-close-button"
    )) as HTMLInputElement;
    fireEvent.click(closeButton);
  });
});
