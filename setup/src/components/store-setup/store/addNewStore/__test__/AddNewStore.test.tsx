import React from "react";
import { render, screen, waitFor } from "@testing-library/react";
import "@testing-library/jest-dom";

import AddNewStore from "../AddNewStore";

import { SnackBarProvider } from "@/contexts/Snackbar/SnackbarContext";

jest.mock("../../../../../service/store.service", () => ({
  GetAllCompanyType: jest
    .fn()
    .mockRejectedValue({
      data: { statusCode: 401, message: "Unauthorized" },
    })
    .mockResolvedValue({
      data: {
        Error: null,
        Result: [
          {
            Id: 2,
            Code: "C",
            Description: "Corporate"
          },
          {
            Id: 3,
            Code: "D",
            Description: "Distribution"
          }
        ],
        SuccessMessage: "Company Category details get successfully"
      }
    }),
  GetAllStoreBrand: jest
    .fn()
    .mockRejectedValue({
      data: { statusCode: 401, message: "Unauthorized" },
    })
    .mockResolvedValue({
      data: {
        Error: null,
        Result: [
          {
            Id: 1,
            Code: "FG",
            Description: "Frame"
          },
          {
            Id: 2,
            Code: "Teo",
            Description: "hello"
          }
        ],
        SuccessMessage: "Store Brand details get successfully"
      }
    }),
  GetAllMarketingDMA: jest
    .fn()
    .mockRejectedValue({
      data: { statusCode: 401, message: "Unauthorized" },
    })
    .mockResolvedValue({
      data: {
        Error: null,
        Result: [
          {
            Id: 1,
            Code: "FG",
            Description: "Frame"
          },
          {
            Id: 2,
            Code: "Sub",
            Description: "Marketing Dma 01"
          }
        ],
        SuccessMessage: "Marketing DMA details get successfully"
      }
    }),
  GetAllTaxEntity: jest
    .fn()
    .mockRejectedValue({
      data: { statusCode: 401, message: "Unauthorized" },
    })
    .mockResolvedValue({
      data: {
        Error: null,
        Result: [
          {
            Id: 3,
            Code: "TST",
            Description: "Test"
          },
          {
            Id: 4,
            Code: "TS",
            Description: "Test"
          }
        ],
        SuccessMessage: "Tax Entity details get successfully"
      }
    }),
  GetAllStoreStatus: jest
    .fn()
    .mockRejectedValue({
      data: { statusCode: 401, message: "Unauthorized" },
    })
    .mockResolvedValue({
      data: {
        Error: null,
        Result: [
          {
            Id: 434,
            Code: "A",
            Description: "Record Available"
          },
          {
            Id: 435,
            Code: "DA",
            Description: "Record Deactivated"
          }
        ],
        SuccessMessage: "Store Status details get successfully"
      }
    }),
  GetAllStoreType: jest
    .fn()
    .mockRejectedValue({
      data: { statusCode: 401, message: "Unauthorized" },
    })
    .mockResolvedValue({
      data: {
        Error: null,
        Result: [
          {
            Id: 1,
            Code: "R",
            Description: "Retail"
          },
          {
            Id: 2,
            Code: "D",
            Description: "Doctor"
          }
        ],
        SuccessMessage: "Store Type details get successfully"
      }
    }),
  GetAllStoreLanguage: jest
    .fn()
    .mockRejectedValue({
      data: { statusCode: 401, message: "Unauthorized" },
    })
    .mockResolvedValue({
      data: {
        Error: null,
        Result: [
          {
            Id: 1,
            Code: "en-US",
            Description: "English",
          },
          {
            Id: 2,
            Code: "es-ES",
            Description: "Spanish"
          }
        ],
        SuccessMessage: "Store Language details get successfully"
      }
    }),
  GetAllStoreDistrict: jest
    .fn()
    .mockRejectedValue({
      data: { statusCode: 401, message: "Unauthorized" },
    })
    .mockResolvedValue({
      data: {
        Error: null,
        Result: [
          {
            Id: 1,
            Code: "1",
            Description: "Store District 01"
          },
          {
            Id: 2,
            Code: "2",
            Description: "Store District 02"
          }
        ],
        SuccessMessage: "District details get successfully"
      }
    }),
  GetAllStoreOrderType: jest
    .fn()
    .mockRejectedValue({
      data: { statusCode: 401, message: "Unauthorized" },
    })
    .mockResolvedValue({
      data: {
        Error: null,
        Result: [
          {
            Id: 1,
            Code: "LC",
            Description: "Loyalty Card"
          },
          {
            Id: 2,
            Code: "OC",
            Description: "OTC"
          }
        ],
        SuccessMessage: "Order Types get successfully"
      }
    }),
  GetAllPhoneNumberType: jest
    .fn()
    .mockRejectedValue({
      data: { statusCode: 401, message: "Unauthorized" },
    })
    .mockResolvedValue({
      data: {
        Error: null,
        Result: [
          {
            Id: 25,
            Code: "Primary",
            Description: "Primary",
          },
          {
            Id: 26,
            Code: "Secondary",
            Description: "Secondary",
          },
          {
            Id: 123,
            Code: "Google",
            Description: "Google"
          }
        ],
        SuccessMessage: "Look ups get successfully"
      }
    }),
  GetAllIsdCode: jest
    .fn()
    .mockRejectedValue({
      data: { statusCode: 401, message: "Unauthorized" },
    })
    .mockResolvedValue({
      data: {
        Error: null,
        Result: [
          {
            IsdCode: "+93",
            Id: 1,
            Code: "AFG",
            Description: "Afghanistan"
          },
          {
            IsdCode: "+355",
            Id: 2,
            Code: "ALB",
            Description: "Albania"
          },
          {
            IsdCode: "+213",
            Id: 3,
            Code: "DZA",
            Description: "Algeria"
          }
        ],
        SuccessMessage: "Look ups get successfully"
      }
    }),
  GetAllStoreLabType: jest
    .fn()
    .mockRejectedValue({
      data: { statusCode: 401, message: "Unauthorized" },
    })
    .mockResolvedValue({
      data: {
        Error: null,
        Result:
          [
            { "Id": 4, "Code": "OPQ", "Description": "description" },
            { "Id": 13, "Code": "EXP", "Description": "Express" },
            { "Id": 11, "Code": "FIN", "Description": "Finish" },
            { "Id": 12, "Code": "HUB", "Description": "Hub Lab" },
            { "Id": 9, "Code": "NOW", "Description": "Now Service" },
            { "Id": 14, "Code": "SPRT", "Description": "Support" },
            { "Id": 10, "Code": "SUR", "Description": "Surface" },
            { "Id": 7, "Code": "DATE", "Description": "Test DATE lab type" },
            { "Id": 2, "Code": "XYZ", "Description": "Test desc" },
            { "Id": 3, "Code": "DEF", "Description": "Test desc" },
            { "Id": 15, "Code": "Test1", "Description": "Test desc" },
            { "Id": 1, "Code": "CBA", "Description": "Test lab type" },
            { "Id": 5, "Code": "BBB", "Description": "Test lab type" },
            { "Id": 6, "Code": "OBJ", "Description": "Test lab type" },
            { "Id": 8, "Code": "STATE", "Description": "Test STATE lab type" }
          ],
        SuccessMessage: "Lab types get successfully"
      }
    })
}));

describe("AddNewStore component", () => {
  const props: {
    setModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
    getStoreData: () => void;
  } = {
    setModalOpen: jest.fn(),
    getStoreData: jest.fn(),
  };

  it("renders the component correctly when api fail", async () => {
    await render(
      <SnackBarProvider>
        <AddNewStore {...props} />
      </SnackBarProvider>
    );
  });

  it("renders the component correctly when api success", async () => {
    await render(
      <SnackBarProvider>
        <AddNewStore {...props} />
      </SnackBarProvider>
    );
  })

  it("renders the heading correctly", async () => {
    await waitFor(() => render(
      <SnackBarProvider>
        <AddNewStore {...props} />
      </SnackBarProvider>
    ));

    expect(screen.getByText("Store Details")).toBeInTheDocument();
  }, 500000);

});
