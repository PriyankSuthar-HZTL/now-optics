import { fireEvent, render, waitFor, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import AddNew from "../AddNew";
import { SnackBarProvider } from "@/contexts/Snackbar/SnackbarContext";
import { GetUserTypesDropdownApi,GetUserSetupDetailByIDApi } from "../../../../service/userSetup.service";
import { GetCompanyDropdown, GetStoreDropdown, GetDistrictDropdown, GetCommunicationType } from '../../../../../../host/src/service/common.service';
import { GetAllRoles } from "../../../..//service/setup.service";

jest.mock("../../../..//service/setup.service", () => ({
  GetAllRoles: jest.fn(() => Promise.resolve({
    data: {
      "Error": null,
      "Result": [
        {
          "Id": 18,
          "Code": "AAA",
          "Description": "TEST10090"
        },
        {
          "Id": 84,
          "Code": "AAAB",
          "Description": "TEST1008"
        },
        {
          "Id": 89,
          "Code": "AAAB00",
          "Description": "TEST1009066"
        },
        {
          "Id": 86,
          "Code": "AAABC",
          "Description": "TEST10091"
        },
        {
          "Id": 87,
          "Code": "AAABCD",
          "Description": "TEST10093"
        },
        {
          "Id": 85,
          "Code": "AB19",
          "Description": "AB199"
        },
        {
          "Id": 23,
          "Code": "ABC",
          "Description": "AB7"
        },
        {
          "Id": 24,
          "Code": "ABCDE",
          "Description": "ABCDEFGH"
        },
        {
          "Id": 11,
          "Code": "ACT",
          "Description": "Accountant"
        },
        {
          "Id": 14,
          "Code": "ARJ",
          "Description": "ARJ"
        },
        {
          "Id": 57,
          "Code": "ayush test test",
          "Description": "ayush test test "
        },
        {
          "Id": 53,
          "Code": "Ayush_test",
          "Description": "Ayush"
        },
        {
          "Id": 19,
          "Code": "BBB",
          "Description": "BBBB"
        },
        {
          "Id": 9,
          "Code": "CC",
          "Description": "CCCC"
        },
        {
          "Id": 21,
          "Code": "CCC",
          "Description": "Call Center"
        },
        {
          "Id": 15,
          "Code": "CN",
          "Description": "CN"
        },
        {
          "Id": 20,
          "Code": "DD",
          "Description": "DDDD"
        },
        {
          "Id": 83,
          "Code": "debi1998",
          "Description": "debi"
        },
        {
          "Id": 58,
          "Code": "dfdfd",
          "Description": "223343"
        },
        {
          "Id": 10,
          "Code": "DIR",
          "Description": "Director111"
        },
        {
          "Id": 51,
          "Code": "DIR2",
          "Description": "Director222"
        },
        {
          "Id": 50,
          "Code": "DR",
          "Description": "Director121"
        },
        {
          "Id": 63,
          "Code": "dsfdsfrt",
          "Description": "45435tref"
        },
        {
          "Id": 80,
          "Code": "dsfsdfdssdfds",
          "Description": "dsfds"
        },
        {
          "Id": 82,
          "Code": "dsfsdsdfds",
          "Description": "dsfsd"
        },
        {
          "Id": 62,
          "Code": "escobar ",
          "Description": "223455n"
        },
        {
          "Id": 81,
          "Code": "fdkjgkfdjng",
          "Description": "fdgfd"
        },
        {
          "Id": 22,
          "Code": "FF",
          "Description": "FFKK"
        },
        {
          "Id": 59,
          "Code": "griez12",
          "Description": "antony"
        },
        {
          "Id": 1,
          "Code": "HR",
          "Description": "HR"
        },
        {
          "Id": 16,
          "Code": "KK",
          "Description": "KK"
        },
        {
          "Id": 13,
          "Code": "KT",
          "Description": "KT"
        },
        {
          "Id": 4,
          "Code": "MGMT",
          "Description": "Management"
        },
        {
          "Id": 29,
          "Code": "MGR",
          "Description": "Manager"
        },
        {
          "Id": 64,
          "Code": "mnA",
          "Description": "SRH"
        },
        {
          "Id": 78,
          "Code": "mna74",
          "Description": "sdsfs"
        },
        {
          "Id": 73,
          "Code": "mna78",
          "Description": "mmmm"
        },
        {
          "Id": 75,
          "Code": "mna784",
          "Description": "test223"
        },
        {
          "Id": 76,
          "Code": "mna78u",
          "Description": "test22"
        },
        {
          "Id": 72,
          "Code": "mna7r",
          "Description": "newT"
        },
        {
          "Id": 12,
          "Code": "MNG",
          "Description": "Manage"
        },
        {
          "Id": 77,
          "Code": "ndfndskjf",
          "Description": "eee"
        },
        {
          "Id": 5,
          "Code": "OP",
          "Description": "Optometrist"
        },
        {
          "Id": 30,
          "Code": "PMGR",
          "Description": "Project Manager"
        },
        {
          "Id": 32,
          "Code": "QA",
          "Description": "Quality Assurance"
        },
        {
          "Id": 17,
          "Code": "RR",
          "Description": "RRR"
        },
        {
          "Id": 79,
          "Code": "sadfdsfd",
          "Description": "dfdfd"
        },
        {
          "Id": 60,
          "Code": "swa",
          "Description": "swanand"
        },
        {
          "Id": 2,
          "Code": "Test",
          "Description": "Test"
        },
        {
          "Id": 54,
          "Code": "test_e",
          "Description": "test_e"
        },
        {
          "Id": 25,
          "Code": "TEST1",
          "Description": "TEST1"
        },
        {
          "Id": 39,
          "Code": "test10",
          "Description": "TEST10"
        },
        {
          "Id": 56,
          "Code": "TEST111",
          "Description": "AAA"
        },
        {
          "Id": 40,
          "Code": "Test12",
          "Description": "TEST12"
        },
        {
          "Id": 41,
          "Code": "Test13",
          "Description": "TEST13"
        },
        {
          "Id": 42,
          "Code": "TEST14",
          "Description": "TEST14"
        },
        {
          "Id": 43,
          "Code": "Test15",
          "Description": "TEST15"
        },
        {
          "Id": 44,
          "Code": "TEST16",
          "Description": "TEST16"
        },
        {
          "Id": 45,
          "Code": "TEST17",
          "Description": "TEST17"
        },
        {
          "Id": 46,
          "Code": "TEST18",
          "Description": "TEST18"
        },
        {
          "Id": 48,
          "Code": "Test19",
          "Description": "TEST19"
        },
        {
          "Id": 26,
          "Code": "Test2",
          "Description": "test2"
        },
        {
          "Id": 47,
          "Code": "Test20",
          "Description": "TEST20"
        },
        {
          "Id": 49,
          "Code": "TEST21",
          "Description": "TEST21"
        },
        {
          "Id": 52,
          "Code": "Test22",
          "Description": "Test22"
        },
        {
          "Id": 67,
          "Code": "TEST225",
          "Description": "newRole"
        },
        {
          "Id": 71,
          "Code": "TEST22e",
          "Description": "eeee"
        },
        {
          "Id": 66,
          "Code": "TEST23",
          "Description": "terr"
        },
        {
          "Id": 65,
          "Code": "TEST24",
          "Description": "test22"
        },
        {
          "Id": 70,
          "Code": "TEST266",
          "Description": "ABC8"
        },
        {
          "Id": 68,
          "Code": "TEST27",
          "Description": "mangesh"
        },
        {
          "Id": 74,
          "Code": "TEST2i",
          "Description": "TEST111 mnnm"
        },
        {
          "Id": 33,
          "Code": "test3",
          "Description": "TEST3"
        },
        {
          "Id": 31,
          "Code": "test4",
          "Description": "Test desc"
        },
        {
          "Id": 69,
          "Code": "test444",
          "Description": "moderate"
        },
        {
          "Id": 34,
          "Code": "Test5",
          "Description": "TEST5"
        },
        {
          "Id": 35,
          "Code": "Test6",
          "Description": "TEST6"
        },
        {
          "Id": 36,
          "Code": "Test7",
          "Description": "TEST7"
        },
        {
          "Id": 37,
          "Code": "Test8",
          "Description": "TEST8"
        },
        {
          "Id": 38,
          "Code": "Test9",
          "Description": "Test9"
        },
        {
          "Id": 90,
          "Code": "TESTPERMISSION01",
          "Description": "TESTPERMISSION"
        },
        {
          "Id": 8,
          "Code": "test-r",
          "Description": "rol"
        },
        {
          "Id": 88,
          "Code": "Tibca1111",
          "Description": "TEST10456"
        },
        {
          "Id": 27,
          "Code": "TL",
          "Description": "Team Lead"
        },
        {
          "Id": 3,
          "Code": "TR",
          "Description": "TR"
        },
        {
          "Id": 61,
          "Code": "ttttt",
          "Description": "rrrrr"
        },
        {
          "Id": 6,
          "Code": "VO",
          "Description": "VirtualOptician"
        },
        {
          "Id": 55,
          "Code": "yrey",
          "Description": "yryds"
        }
      ],
      "SuccessMessage": "Roles get successfully"
    }
  })),
}));
jest.mock('../../../../../../host/src/service/common.service', () => ({
  GetCompanyDropdown: jest.fn(() => Promise.resolve({
    data: {
      "Error": null,
      "Result": [
        {
          "Id": 2,
          "Code": "C",
          "Description": "Corporate"
        },
        {
          "Id": 3,
          "Code": "D",
          "Description": "Distribution"
        },
        {
          "Id": 1,
          "Code": "F",
          "Description": "Franchise"
        }
      ],
      "SuccessMessage": "Company Category details get successfully"
    }
  })),
  GetStoreDropdown: jest.fn(() => Promise.resolve({
    data: {
      "Error": null,
      "Result": [
        {
          "Id": 1,
          "Code": "0001",
          "Description": "Stanton Optical - Mishawaka"
        },
        {
          "Id": 43,
          "Code": "0003",
          "Description": "Stanton Optical - Michigan"
        },
        {
          "Id": 15079,
          "Code": "0004",
          "Description": "Stanton Optical - Corpus Christi"
        },
        {
          "Id": 15080,
          "Code": "0005",
          "Description": "Stanton Optical - Modesto"
        },
        {
          "Id": 15081,
          "Code": "0006",
          "Description": "Stanton Optical - Augusta"
        },
        {
          "Id": 15082,
          "Code": "0007",
          "Description": "Stanton Optical - Omaha"
        },
        {
          "Id": 15087,
          "Code": "0009",
          "Description": "Stanton Optical - Madison East"
        },
        {
          "Id": 15542,
          "Code": "0000",
          "Description": "this is a test"
        }
      ],
      "SuccessMessage": "Stores Has been fetched successfully"
    }
  })),
  GetDistrictDropdown: jest.fn(() => Promise.resolve({
    data: {
      "Error": null,
      "Result": [
        {
          "Id": 1,
          "Code": "1",
          "Description": "Distict 1"
        }
      ],
      "SuccessMessage": "District details get successfully"
    }
  })),
  GetCommunicationType: jest.fn(() => Promise.resolve({
    data: {
      "Error": null,
      "Result": [
        {
          "Id": 501,
          "Code": "Optometrist",
          "Description": "Optometrist"
        },
        {
          "Id": 502,
          "Code": "Optician",
          "Description": "Optician"
        },
        {
          "Id": 503,
          "Code": "Ophthalmologist",
          "Description": "Ophthalmologist"
        },
        {
          "Id": 504,
          "Code": "Optometric Relations",
          "Description": "Director of Optometric Relations"
        },
        {
          "Id": 505,
          "Code": "Optometrist MRS",
          "Description": "Optometrist MRS"
        }
      ],
      "SuccessMessage": "Look ups get successfully"
    }
  })),
}));
jest.mock("../../../../service/userSetup.service", () => ({

  GetUserTypesDropdownApi: jest.fn(() => Promise.resolve({
    data: {
      "Error": null,
      "Result": [
        {
          "Id": 1,
          "Code": "Admin",
          "Description": "Admin",
          "IsDoctorLicenseAndPayInfoRequired": false
        },
        {
          "Id": 2,
          "Code": "DOC",
          "Description": "Docotor",
          "IsDoctorLicenseAndPayInfoRequired": true
        },
        {
          "Id": 4,
          "Code": "CCU",
          "Description": "Call Center User",
          "IsDoctorLicenseAndPayInfoRequired": false
        },
        {
          "Id": 5,
          "Code": "VO",
          "Description": "Virtual Optician",
          "IsDoctorLicenseAndPayInfoRequired": true
        }
      ],
      "SuccessMessage": "user Types get successfully."
    },
  })),
  GetUserSetupDetailByIDApi: jest.fn(() => Promise.resolve({
    data: {
      "Error": null,
      "Result": {
        "Id": 103,
        "FirstName": "vickyk",
        "MiddleName": "kk",
        "LastName": "sharmaa",
        "Email": "asdasd@asd.com",
        "PayrollId": "1",
        "IsLocked": true,
        "LockedSince": null,
        "LockedBy": 0,
        "IsPresaleDiscountAllowed": true,
        "IsAfterSaleDiscountAllowed": false,
        "UserRoleMappings": [
          89,
          18
        ],
        "UserStoreAvailabilities": [
          43,
          6,
          15542
        ],
        "UserCompanyCategoryAvailabilities": [
          1,
          3,
          2
        ],
        "UserStoreDistrictAvailabilities": [
          1
        ],
        "UserTypeId": 2,
        "Doctor": {
          "DoctorId": 103,
          "DoctorTypeId": 501,
          "Npinumber": "12344",
          "DoctorLicenses": [
            {
              "Id": 47,
              "DoctorId": 0,
              "LicenseNumber": "12345",
              "LicenseTypeId": 491,
              "ExpirationDate": "2023-08-23T00:00:00",
              "LicenseCodeId": 498,
              "IsOnlineVerified": true
            }
          ],
          "DoctorStorePayInfos": []
        },
        "IsWriteOffAllowed": true
      },
      "SuccessMessage": "User details get successfully."
    },
  })),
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


describe("AddNew", () => {
  const props: {
    setModalOpen: React.Dispatch<React.SetStateAction<boolean>>,
    getAddUpdateStatus: string,
    getUserId: string | number

  } = {
    setModalOpen: jest.fn(),
    getAddUpdateStatus: 'add',
    getUserId: 0
  };

  const propsEdit: {
    setModalOpen: React.Dispatch<React.SetStateAction<boolean>>,
    getAddUpdateStatus: string,
    getUserId: string | number

  } = {
    setModalOpen: jest.fn(),
    getAddUpdateStatus: 'update',
    getUserId: 103
  };

  it("test claim payments render correctly", () => {
    render(<SnackBarProvider><AddNew {...props} /></SnackBarProvider>);
  });



  it("test basic info toggle", () => {
    const { getByTestId } = render(<SnackBarProvider><AddNew {...props} /></SnackBarProvider>);
    const claimHeaderToggleButton = getByTestId(
      "basic-info-toggle-button"
    );
    fireEvent.click(claimHeaderToggleButton);
    const claimHeaderCardContent = getByTestId(
      "basic-info-card-content"
    );
    expect(claimHeaderCardContent).toBeInTheDocument();
    fireEvent.click(claimHeaderToggleButton);
  });

  it('test apis', async () => {

    await GetCompanyDropdown();
    await GetStoreDropdown('000');
    await GetDistrictDropdown();
    await GetAllRoles();
    await GetCommunicationType('DoctorType');
    await GetUserTypesDropdownApi();
    await waitFor(() => { render(<SnackBarProvider><AddNew {...props} /></SnackBarProvider>) });
  });
  it('invalid email', async () => {
    await waitFor(() => { render(<SnackBarProvider><AddNew {...props} /></SnackBarProvider>) });
    await waitFor(() => {
      const emailId = screen.getByTestId(
        "email-id"
      ).querySelector("input") as HTMLInputElement;
      fireEvent.change(emailId, { target: { value: "vsharma" } });
      expect(emailId).toHaveValue("vsharma");
    });
  });

  it('invalid first name', async () => {
    await waitFor(() => { render(<SnackBarProvider><AddNew {...props} /></SnackBarProvider>) });
    await waitFor(() => {
      const firstName = screen.getByTestId(
        "first-name"
      ).querySelector("input") as HTMLInputElement;
      fireEvent.change(firstName, { target: { value: "vicky1" } });
      expect(firstName).toHaveValue("vicky1");
    });
  });

  it('invalid last name', async () => {
    await waitFor(() => { render(<SnackBarProvider><AddNew {...props} /></SnackBarProvider>) });
    await waitFor(() => {
      const lastName = screen.getByTestId(
        "last-name"
      ).querySelector("input") as HTMLInputElement;
      fireEvent.change(lastName, { target: { value: "dlast1" } });
      expect(lastName).toHaveValue("dlast1");
    });
  });
  it("test add basic info data change", async () => {


    await waitFor(() => { render(<SnackBarProvider><AddNew {...props} /></SnackBarProvider>) });
    await waitFor(() => {
      const firstName = screen.getByTestId(
        "first-name"
      ).querySelector("input") as HTMLInputElement;
      fireEvent.change(firstName, { target: { value: "dummy" } });
      expect(firstName).toHaveValue("dummy");
    });

    await waitFor(() => {
      const middleName = screen.getByTestId(
        "middle-name"
      ).querySelector("input") as HTMLInputElement;
      fireEvent.change(middleName, { target: { value: "dmiddle" } });
      expect(middleName).toHaveValue("dmiddle");
    });
    await waitFor(() => {
      const lastName = screen.getByTestId(
        "last-name"
      ).querySelector("input") as HTMLInputElement;
      fireEvent.change(lastName, { target: { value: "dlast" } });
      expect(lastName).toHaveValue("dlast");
    });


    await waitFor(() => {
      const emailId = screen.getByTestId(
        "email-id"
      ).querySelector("input") as HTMLInputElement;
      fireEvent.change(emailId, { target: { value: "vsharma@nowoptics.com" } });
      expect(emailId).toHaveValue("vsharma@nowoptics.com");
    });

    await waitFor(() => {
      const payroll = screen.getByTestId(
        "payroll"
      ).querySelector("input") as HTMLInputElement;
      fireEvent.change(payroll, { target: { value: 123123 } });
      expect(payroll).toHaveValue(123123);
    });
    await waitFor(() => {
      const islocked = screen.getByTestId(
        "islocked-checkbox"
      ).querySelector("input") as HTMLInputElement;
      fireEvent.click(islocked);
      expect(islocked).toBeChecked();
    });
    await waitFor(() => {
      const ispresales = screen.getByTestId(
        "ispresales-checkbox"
      ).querySelector("input") as HTMLInputElement;
      fireEvent.click(ispresales);
      expect(ispresales).toBeChecked();
    });
    await waitFor(() => {
      const iswrite = screen.getByTestId(
        "iswrite-checkbox"
      ).querySelector("input") as HTMLInputElement;
      fireEvent.click(iswrite);
      expect(iswrite).toBeChecked();
    });
    await waitFor(() => {
      const usertypeid = screen.getByTestId(
        "user-type-id"
      ).querySelector("input") as HTMLInputElement;
      fireEvent.change(usertypeid, { target: { value: 5 } });

    });




    const autoComplete = screen.getByTestId("multi-select").querySelector(
      "input"
    ) as HTMLInputElement;
    expect(autoComplete).toBeInTheDocument();
    fireEvent.change(autoComplete, {
      target: { value: "Role 1" },
    });
    fireEvent.keyDown(autoComplete, { key: "ArrowDown" });
    fireEvent.keyDown(autoComplete, { key: "Enter" });

  });

  it("test availablity toggle", () => {
    const { getByTestId } = render(<SnackBarProvider><AddNew {...props} /></SnackBarProvider>);
    const availabilityHeaderToggleButton = getByTestId(
      "availability-header-toggle-button"
    );
    fireEvent.click(availabilityHeaderToggleButton);
    const availabilityHeaderCardContent = getByTestId(
      "availability-header-card-content"
    );
    expect(availabilityHeaderCardContent).toBeInTheDocument();
    fireEvent.click(availabilityHeaderToggleButton);
  });


  it("test close AddNew modal", () => {
    const { getByTestId } = render(<SnackBarProvider><AddNew {...props} /></SnackBarProvider>);
    const closeButton = getByTestId("add-new-modal-close-button");

    fireEvent.click(closeButton);
  });

  it('test add new user', async () => {
    await waitFor(() => { render(<SnackBarProvider><AddNew {...props} /></SnackBarProvider>) });
    await waitFor(() => {
      const firstName = screen.getByTestId(
        "first-name"
      ).querySelector("input") as HTMLInputElement;
      fireEvent.change(firstName, { target: { value: "dummy" } });
      expect(firstName).toHaveValue("dummy");
    });

    await waitFor(() => {
      const middleName = screen.getByTestId(
        "middle-name"
      ).querySelector("input") as HTMLInputElement;
      fireEvent.change(middleName, { target: { value: "dmiddle" } });
      expect(middleName).toHaveValue("dmiddle");
    });
    await waitFor(() => {
      const lastName = screen.getByTestId(
        "last-name"
      ).querySelector("input") as HTMLInputElement;
      fireEvent.change(lastName, { target: { value: "dlast" } });
      expect(lastName).toHaveValue("dlast");
    });


    await waitFor(() => {
      const emailId = screen.getByTestId(
        "email-id"
      ).querySelector("input") as HTMLInputElement;
      fireEvent.change(emailId, { target: { value: "vsharma@nowoptics.com" } });
      expect(emailId).toHaveValue("vsharma@nowoptics.com");
    });

    await waitFor(() => {
      const payroll = screen.getByTestId(
        "payroll"
      ).querySelector("input") as HTMLInputElement;
      fireEvent.change(payroll, { target: { value: 123123 } });
      expect(payroll).toHaveValue(123123);
    });
    await waitFor(() => {
      const islocked = screen.getByTestId(
        "islocked-checkbox"
      ).querySelector("input") as HTMLInputElement;
      fireEvent.click(islocked);
      expect(islocked).toBeChecked();
    });
    await waitFor(() => {
      const ispresales = screen.getByTestId(
        "ispresales-checkbox"
      ).querySelector("input") as HTMLInputElement;
      fireEvent.click(ispresales);
      expect(ispresales).toBeChecked();
    });
    await waitFor(() => {
      const iswrite = screen.getByTestId(
        "iswrite-checkbox"
      ).querySelector("input") as HTMLInputElement;
      fireEvent.click(iswrite);
      expect(iswrite).toBeChecked();
    });
    await waitFor(() => {
      const usertypeid = screen.getByTestId(
        "user-type-id"
      ).querySelector("input") as HTMLInputElement;
      fireEvent.change(usertypeid, { target: { value: 5 } });

    });




    const autoComplete = screen.getByTestId("multi-select").querySelector(
      "input"
    ) as HTMLInputElement;
    expect(autoComplete).toBeInTheDocument();
    fireEvent.change(autoComplete, {
      target: { value: "Role 1" },
    });
    fireEvent.keyDown(autoComplete, { key: "ArrowDown" });
    fireEvent.keyDown(autoComplete, { key: "Enter" });
    
    
    
  });


  it('test update apis save basic information', async () => {

    await GetCompanyDropdown();
    await GetStoreDropdown('000');
    await GetDistrictDropdown();
    await GetAllRoles();
    await GetCommunicationType('DoctorType');
    await GetUserTypesDropdownApi();
    await GetUserSetupDetailByIDApi(103);
    await waitFor(() => { render(<SnackBarProvider><AddNew {...propsEdit} /></SnackBarProvider>) });
    

  });

  
});
