import React from "react";
import {
  act,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react";
import dayjs from "dayjs";

import AddNewStoreForm from "../AddNewStoreForm.1";

import {
  GetAllCompanyType, GetAllStoreBrand,
  GetAllMarketingDMA, GetAllTaxEntity,
  GetAllStoreStatus, GetAllStoreType,
  GetAllStoreLanguage, GetAllStoreDistrict,
  GetAllStoreOrderType
} from "../../../../../../service/store.service";
import { AddNewStoreFormDTO } from "@/types/Store.types";
import { AddNewStoreConstants } from "@/constants/store.constants";

jest.mock("../../../../../../service/store.service", () => ({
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
  })
}));

describe("AddNewStoreForm Component", () => {
  const props: {
    formValues: AddNewStoreFormDTO,
    setFormValues: React.Dispatch<React.SetStateAction<AddNewStoreFormDTO>>,
    handleTextFieldChange: (event: React.ChangeEvent<HTMLInputElement>) => void,
    handleCheckboxChange: (event: React.ChangeEvent<HTMLInputElement>) => void
  } = {
    formValues: {
      storeNumber: {
        value: "",
        error: false,
        errorMessage: AddNewStoreConstants.ERROR.STORE_NUMBER.req,
      },
      npiNumber: {
        value: "",
        error: false,
        errorMessage: AddNewStoreConstants.ERROR.MATERIAL_RENDERING_NPI.req,
      },
      posDescription: {
        value: "",
        error: false,
        errorMessage: AddNewStoreConstants.ERROR.POS_DESCRIPTION.maxLength,
      },
      webDescription: {
        value: "",
        error: false,
        errorMessage: AddNewStoreConstants.ERROR.WEB_DESCRIPTION.maxLength,
      },
      tier: {
        value: "",
        error: false,
        errorMessage: "",
      },
      storeOpeningDateTime: {
        value: dayjs(Date.now()),
        error: false,
        errorMessage: "",
      },
      locationPageUrl: {
        value: "",
        error: false,
        errorMessage: AddNewStoreConstants.ERROR.LOCATION_PAGE_URL.req,
      },
      storeClosingDateTime: {
        value: dayjs(Date.now()),
        error: false,
        errorMessage: "",
      },
      companyCategoryId: {
        value: "",
        error: false,
        errorMessage: AddNewStoreConstants.ERROR.COMPANY_TYPE.req,
      },
      brandId: {
        value: "",
        error: false,
        errorMessage: AddNewStoreConstants.ERROR.STORE_BRAND.req,
      },
      marketingDmaId: {
        value: "",
        error: false,
        errorMessage: "",
      },
      taxEntityId: {
        value: "",
        error: false,
        errorMessage: AddNewStoreConstants.ERROR.TAX_ENTITY.req,
      },
      storeStatusId: {
        value: "",
        error: false,
        errorMessage: AddNewStoreConstants.ERROR.STORE_STATUS.req,
      },
      examTaxEntityId: {
        value: "",
        error: false,
        errorMessage: "",
      },
      associatedStoreId: {
        value: [],
        error: false,
        errorMessage: "",
      },
      storeTypeId: {
        value: "",
        error: false,
        errorMessage: AddNewStoreConstants.ERROR.STORE_TYPE.req,
      },
      storeDistrictId: {
        value: "",
        error: false,
        errorMessage: "",
      },
      scannedFolder: {
        value: "",
        error: false,
        errorMessage: AddNewStoreConstants.ERROR.SCANNED_FOLDER.maxLength,
      },
      collectorUserId: {
        value: [],
        error: false,
        errorMessage: "",
      },
      numberOfStoreExamRooms: {
        value: "",
        error: false,
        errorMessage: "",
      },
      storeIpAddressMappings: {
        value: [],
        error: false,
        errorMessage: "",
      },
      storeLanguageMappings: {
        value: [],
        error: false,
        errorMessage: "",
      },
      isBuyOnlinePickupEnabled: {
        value: false,
        error: false,
        errorMessage: "",
      },
      isProximityStoreSupport: {
        value: false,
        error: false,
        errorMessage: "",
      },
      storeOrderTypeMappings: {
        value: [],
        error: false,
        errorMessage: "",
      },
      storeProximityStoreMappingStores: {
        value: [],
        error: false,
        errorMessage: "",
      },
      isTerminalIntegrated: {
        value: false,
        error: false,
        errorMessage: "",
      },
      isSurchargeApplicable: {
        value: false,
        error: false,
        errorMessage: "",
      },
      cloverMerchantId: {

        value: "",
        error: false,
        errorMessage: "",
      },
      careCreditMerchantId: {
        value: "",
        error: false,
        errorMessage: "",
      },
      teleCheckMerchantId: {
        value: "",
        error: false,
        errorMessage: "",
      },
      replenishmentCustomerNumber: {
        value: "",
        error: false,
        errorMessage: "",
      },
      isVomeasurementCamEnabled: {
        value: false,
        error: false,
        errorMessage: "",
      },
      isVomeasurementApprovalEnabled: {
        value: false,
        error: false,
        errorMessage: "",
      },
      isVodispenseCamEnabled: {
        value: false,
        error: false,
        errorMessage: "",
      },
      isVodispenseApprovalEnabled: {
        value: false,
        error: false,
        errorMessage: "",
      },
      primaryAddress: {
        latitude: {
          value: "",
          error: false,
          errorMessage: "",
        },
        longitude: {
          value: "",
          error: false,
          errorMessage: "",
        },
        addressLine1: {
          value: "",
          error: false,
          errorMessage: AddNewStoreConstants.ERROR.ADDRESS_1.req,
        },
        addressLine2: {
          value: "",
          error: false,
          errorMessage: AddNewStoreConstants.ERROR.ADDRESS_2.maxLength,
        },
        landmark: {
          value: "",
          error: false,
          errorMessage: "",
        },
        zipCode: {
          value: "",
          error: false,
          errorMessage: AddNewStoreConstants.ERROR.ZIP_CODE.req,
        },
        city: {
          value: "",
          error: false,
          errorMessage: "",
        },
        state: {
          value: "",
          error: false,
          errorMessage: "",
        },
        country: {
          value: "",
          error: false,
          errorMessage: "",
        }
      },
      billingAddress: {
        latitude: {
          value: "",
          error: false,
          errorMessage: "",
        },
        longitude: {
          value: "",
          error: false,
          errorMessage: "",
        },
        addressLine1: {
          value: "",
          error: false,
          errorMessage: AddNewStoreConstants.ERROR.ADDRESS_1.req,
        },
        addressLine2: {
          value: "",
          error: false,
          errorMessage: AddNewStoreConstants.ERROR.ADDRESS_1.maxLength,
        },
        landmark: {
          value: "",
          error: false,
          errorMessage: "",
        },
        zipCode: {
          value: "",
          error: false,
          errorMessage: AddNewStoreConstants.ERROR.ZIP_CODE.req,
        },
        city: {
          value: "",
          error: false,
          errorMessage: "",
        },
        state: {
          value: "",
          error: false,
          errorMessage: "",
        },
        country: {
          value: "",
          error: false,
          errorMessage: "",
        }
      },
      storePhoneMappings: [{
        phoneTypeId: {
          value: "",
          error: false,
          errorMessage: AddNewStoreConstants.ERROR.PHONE_NUMBER_ID.req,
        },
        isdCode: {
          value: "",
          error: false,
          errorMessage: AddNewStoreConstants.ERROR.ISD_CODE.req,
        },
        phoneNumber: {
          value: "",
          error: false,
          errorMessage: AddNewStoreConstants.ERROR.PHONE_NUMBER.req,
        }
      }],
      lab: {
        labTypeId: {
          value: "",
          error: false,
          errorMessage: "",
        },
        innovationUrl: {
          value: "",
          error: false,
          errorMessage: "",
        },
        rxifolder: {
          value: "",
          error: false,
          errorMessage: AddNewStoreConstants.ERROR.RXI.maxLength,
        },
        isServiceLab: {
          value: false,
          error: false,
          errorMessage: "",
        },
        isOperational: {
          value: false,
          error: false,
          errorMessage: "",
        }
      },
      storePaymentTypeMappings: [
        {
          paymentTypeId: {
            value: "",
            error: false,
            errorMessage: "",
          }
        }
      ]
    },
    setFormValues: jest.fn(),
    handleTextFieldChange: jest.fn(),
    handleCheckboxChange: jest.fn()
  }

  it("render component without errors", async () => {
    await render(<AddNewStoreForm {...props} />);
  });

  it("render component correctly when api success", async () => {
    await waitFor(() => render(<AddNewStoreForm {...props} />));

    expect(GetAllCompanyType).toBeCalledTimes(2);
    expect(GetAllStoreBrand).toBeCalledTimes(2);
    expect(GetAllMarketingDMA).toBeCalledTimes(2);
    expect(GetAllTaxEntity).toBeCalledTimes(2);
    expect(GetAllStoreStatus).toBeCalledTimes(2);
    expect(GetAllStoreType).toBeCalledTimes(2);
    expect(GetAllStoreLanguage).toBeCalledTimes(2);
    expect(GetAllStoreDistrict).toBeCalledTimes(2);
    expect(GetAllStoreOrderType).toBeCalledTimes(2);
  }, 5000);

  it("Fill add fields in add new store form", async () => {
    await waitFor(() => {
      render(<AddNewStoreForm {...props} />);
    });

    const storeNumberInput = screen
      .getByTestId("add-new-store-number")
      .querySelector("input") as HTMLInputElement;
    fireEvent.change(storeNumberInput, { target: { value: "1234" } });
    expect(storeNumberInput.value).toBe("1234");

    const materialRenderingInput = screen
      .getByTestId("add-new-store-material-rendering-npi")
      .querySelector("input") as HTMLInputElement;
    fireEvent.change(materialRenderingInput, {
      target: { value: "Material Rendering" },
    });
    expect(materialRenderingInput.value).toBe("Material Rendering");

    const posDescriptionInput = screen
      .getByTestId("add-new-store-pos-description")
      .querySelector("input") as HTMLInputElement;
    fireEvent.change(posDescriptionInput, {
      target: { value: "Pos Description" },
    });
    expect(posDescriptionInput.value).toBe("Pos Description");

    const webDescriptionInput = screen
      .getByTestId("add-new-store-web-description")
      .querySelector("input") as HTMLInputElement;
    fireEvent.change(webDescriptionInput, {
      target: { value: "Web Description" },
    });
    expect(webDescriptionInput.value).toBe("Web Description");

    const storeTierSelect = screen
      .getByTestId("add-new-store-tier")
      .querySelector("input") as HTMLInputElement;
    fireEvent.change(storeTierSelect, { target: { value: "Tier 1" } });
    expect(storeTierSelect.value).toBe("Tier 1");

    const storeOpeningDateInput = screen.getByTestId(
      "add-new-store-opening-date"
    ) as HTMLInputElement;
    fireEvent.change(storeOpeningDateInput, {
      target: { value: "02/01/2023" },
    });
    expect(storeOpeningDateInput.value).toBe("02/01/2023");

    const locationUrlInput = screen
      .getByTestId("add-new-store-location-page-url")
      .querySelector("input") as HTMLInputElement;
    fireEvent.change(locationUrlInput, {
      target: { value: "http://google.com" },
    });
    expect(locationUrlInput.value).toBe("http://google.com");

    const storeClosingDateInput = screen.getByTestId(
      "add-new-store-closing-date"
    ) as HTMLInputElement;
    fireEvent.change(storeClosingDateInput, {
      target: { value: "02/01/2023" },
    });
    expect(storeClosingDateInput.value).toBe("02/01/2023");

    const companyTypeSelectInput = screen
      .getByTestId("add-new-store-company-type")
      .querySelector("input") as HTMLInputElement;
    fireEvent.change(companyTypeSelectInput, { target: { value: "Tier 1" } });
    expect(companyTypeSelectInput.value).toBe("Tier 1");

    const storeBrandSelectInput = screen
      .getByTestId("add-new-store-brand")
      .querySelector("input") as HTMLInputElement;
    fireEvent.change(storeBrandSelectInput, { target: { value: "Tier 1" } });
    expect(storeBrandSelectInput.value).toBe("Tier 1");

    const storeMarketingDMASelectInput = screen
      .getByTestId("add-new-store-marketing-dma")
      .querySelector("input") as HTMLInputElement;
    fireEvent.change(storeMarketingDMASelectInput, {
      target: { value: "Tier 1" },
    });
    expect(storeMarketingDMASelectInput.value).toBe("Tier 1");

    const taxEntitySelectInput = screen
      .getByTestId("add-new-store-tax-entity")
      .querySelector("input") as HTMLInputElement;
    fireEvent.change(taxEntitySelectInput, {
      target: { value: "Tier 1" },
    });
    expect(taxEntitySelectInput.value).toBe("Tier 1");

    const storeStatusSelectInput = screen
      .getByTestId("add-new-store-status")
      .querySelector("input") as HTMLInputElement;
    fireEvent.change(storeStatusSelectInput, {
      target: { value: "Opening" },
    });
    expect(storeStatusSelectInput.value).toBe("Opening");

    const examTaxEntitySelectInput = screen
      .getByTestId("add-new-store-exam-tax-entity")
      .querySelector("input") as HTMLInputElement;
    fireEvent.change(examTaxEntitySelectInput, {
      target: { value: "Tier 1" },
    });
    expect(examTaxEntitySelectInput.value).toBe("Tier 1");

    const associatedStoreSelectInput = screen
      .getByTestId("add-new-store-associated-store")
      .querySelector("input") as HTMLInputElement;
    fireEvent.change(associatedStoreSelectInput, {
      target: { value: "Tier 1" },
    });
    expect(associatedStoreSelectInput.value).toBe("Tier 1");

    const storeTypeSelectInput = screen
      .getByTestId("add-new-store-type")
      .querySelector("input") as HTMLInputElement;
    fireEvent.change(storeTypeSelectInput, {
      target: { value: "Retail" },
    });
    expect(storeTypeSelectInput.value).toBe("Retail");

    const storeDistrictInput = screen
      .getByTestId("add-new-store-district")
      .querySelector("input") as HTMLInputElement;
    fireEvent.change(storeDistrictInput, {
      target: { value: "Store District" },
    });
    expect(storeDistrictInput.value).toBe("Store District");

    const scannedFolderInput = screen
      .getByTestId("add-new-store-scanned-folder")
      .querySelector("input") as HTMLInputElement;
    fireEvent.change(scannedFolderInput, {
      target: { value: "Abc" },
    });
    expect(scannedFolderInput.value).toBe("Abc");

    const collectorInput = screen
      .getByTestId("add-new-store-collector")
      .querySelector("input") as HTMLInputElement;
    fireEvent.change(collectorInput, {
      target: { value: "Collector" },
    });
    expect(collectorInput.value).toBe("Collector");

    const noOfLanesInput = screen
      .getByTestId("add-new-store-no-of-lanes")
      .querySelector("input") as HTMLInputElement;
    fireEvent.change(noOfLanesInput, {
      target: { value: "1" },
    });
    expect(noOfLanesInput.value).toBe("1");

    await act(async () => {
      const storeIp = screen.getByTestId("add-new-store-ip") as HTMLElement;

      const storeIpInput = storeIp.querySelector("input") as HTMLInputElement;
      fireEvent.change(storeIpInput, {
        target: { value: "Tier 1" },
      });
      fireEvent.keyDown(storeIpInput, { key: "ArrowDown" });
      fireEvent.keyDown(storeIpInput, { key: "Enter" });

      fireEvent.change(storeIpInput, {
        target: { value: "Tier 2" },
      });

      fireEvent.keyDown(storeIpInput, { key: "ArrowDown" });
      fireEvent.keyDown(storeIpInput, { key: "Enter" });
    });

    await act(async () => {
      const spokenLanguage = screen.getByTestId(
        "add-new-store-spoken-language"
      ) as HTMLElement;

      const spokenLanguageInput = spokenLanguage.querySelector(
        "input"
      ) as HTMLInputElement;
      fireEvent.change(spokenLanguageInput, {
        target: { value: "en-US" },
      });
      fireEvent.keyDown(spokenLanguageInput, { key: "ArrowDown" });
      fireEvent.keyDown(spokenLanguageInput, { key: "Enter" });

      fireEvent.change(spokenLanguageInput, {
        target: { value: "es-ES" },
      });

      fireEvent.keyDown(spokenLanguageInput, { key: "ArrowDown" });
      fireEvent.keyDown(spokenLanguageInput, { key: "Enter" });
    });

    const isBuyOnlinePickupInput = screen
      .getByTestId("is-buy-online-pickup-enable")
      .querySelector("input") as HTMLInputElement;
    fireEvent.click(isBuyOnlinePickupInput);
    expect(isBuyOnlinePickupInput.checked).toBe(true);

    const isProximityInput = screen
      .getByTestId("is-proximity-store-support")
      .querySelector("input") as HTMLInputElement;
    fireEvent.click(isProximityInput);
    expect(isProximityInput.checked).toBe(true);

    await act(async () => {
      const orderTypeAutoSelect = screen.getByTestId(
        "add-new-store-order-type"
      ) as HTMLElement;

      const orderTypeAutoSelectInput = orderTypeAutoSelect.querySelector(
        "input"
      ) as HTMLInputElement;
      fireEvent.change(orderTypeAutoSelectInput, {
        target: { value: "Tier 1" },
      });
      fireEvent.keyDown(orderTypeAutoSelectInput, { key: "ArrowDown" });
      fireEvent.keyDown(orderTypeAutoSelectInput, { key: "Enter" });

      fireEvent.change(orderTypeAutoSelectInput, {
        target: { value: "Tier 2" },
      });

      fireEvent.keyDown(orderTypeAutoSelectInput, { key: "ArrowDown" });
      fireEvent.keyDown(orderTypeAutoSelectInput, { key: "Enter" });
    });

    await act(async () => {
      const proximityStoreAutoSelect = screen.getByTestId(
        "add-new-store-proximity"
      ) as HTMLElement;

      const proximityStoreAutoSelectInput =
        proximityStoreAutoSelect.querySelector("input") as HTMLInputElement;
      fireEvent.change(proximityStoreAutoSelectInput, {
        target: { value: "Tier 1" },
      });
      fireEvent.keyDown(proximityStoreAutoSelectInput, { key: "ArrowDown" });
      fireEvent.keyDown(proximityStoreAutoSelectInput, { key: "Enter" });

      fireEvent.change(proximityStoreAutoSelectInput, {
        target: { value: "Tier 2" },
      });

      fireEvent.keyDown(proximityStoreAutoSelectInput, { key: "ArrowDown" });
      fireEvent.keyDown(proximityStoreAutoSelectInput, { key: "Enter" });
    });

    const isTerminalInput = screen
      .getByTestId("is-terminal-integrated")
      .querySelector("input") as HTMLInputElement;
    fireEvent.click(isTerminalInput);
    expect(isTerminalInput.checked).toBe(true);

    const isSurchargeInput = screen
      .getByTestId("is-surcharge-applicable")
      .querySelector("input") as HTMLInputElement;
    fireEvent.click(isSurchargeInput);
    expect(isSurchargeInput.checked).toBe(true);

    const cloverMerchantIdInput = screen
      .getByTestId("add-new-store-clover-merchant-id")
      .querySelector("input") as HTMLInputElement;
    fireEvent.change(cloverMerchantIdInput, {
      target: { value: "23" },
    });
    expect(cloverMerchantIdInput.value).toBe("23");

    const careCreditMerchantIdInput = screen
      .getByTestId("add-new-store-care-credit-merchant-id")
      .querySelector("input") as HTMLInputElement;
    fireEvent.change(careCreditMerchantIdInput, {
      target: { value: "23" },
    });
    expect(careCreditMerchantIdInput.value).toBe("23");

    const teleCheckMerchantIdInput = screen
      .getByTestId("add-new-store-tele-check-merchant-id")
      .querySelector("input") as HTMLInputElement;
    fireEvent.change(teleCheckMerchantIdInput, {
      target: { value: "23" },
    });
    expect(teleCheckMerchantIdInput.value).toBe("23");

    const isVomMeasurementCamEnableInput = screen
      .getByTestId("is-vom-measurement-cam-enable")
      .querySelector("input") as HTMLInputElement;
    fireEvent.click(isVomMeasurementCamEnableInput);
    expect(isVomMeasurementCamEnableInput.checked).toBe(true);

    const isVomMeasurementApprovalEnableInput = screen
      .getByTestId("is-vom-measurement-approval-enable")
      .querySelector("input") as HTMLInputElement;
    fireEvent.click(isVomMeasurementApprovalEnableInput);
    expect(isVomMeasurementApprovalEnableInput.checked).toBe(true);

    const isVomDispenseCamEnableInput = screen
      .getByTestId("is-vom-dispense-cam-enable")
      .querySelector("input") as HTMLInputElement;
    fireEvent.click(isVomDispenseCamEnableInput);
    expect(isVomDispenseCamEnableInput.checked).toBe(true);

    const isVomDispenseApprovalEnableInput = screen
      .getByTestId("is-vom-dispense-approval-enable")
      .querySelector("input") as HTMLInputElement;
    fireEvent.click(isVomDispenseApprovalEnableInput);
    expect(isVomDispenseApprovalEnableInput.checked).toBe(true);
  }, 50000);
});