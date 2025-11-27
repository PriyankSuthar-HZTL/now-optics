import React from "react";
import {
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react";
import dayjs from "dayjs";

import AddNewStoreContactForm from "../AddNewStoreContactForm";

import { GetAllPhoneNumberType, GetAllIsdCode } from "../../../../../../service/store.service";
import { AddNewStoreConstants } from "../../../../../../constants/store.constants";
import { AddNewStoreFormDTO } from "../../../../../../types/Store.types";

jest.mock("../../../../../../service/store.service.ts", () => ({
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
    })
}));

describe("AddNewStoreContactForm", () => {
  const props: {
    formValues: AddNewStoreFormDTO
    setFormValues: React.Dispatch<React.SetStateAction<AddNewStoreFormDTO>>
    handleTextFieldChange: (event: React.ChangeEvent<HTMLInputElement>) => void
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
    handleTextFieldChange: jest.fn()
  }
  it("renders component without errors", async () => {
    await render(<AddNewStoreContactForm {...props} />);
  });

  it("renders component correctly when api success", async () => {
    await waitFor(() => render(<AddNewStoreContactForm {...props} />));

    expect(GetAllPhoneNumberType).toBeCalledTimes(2);
    expect(GetAllIsdCode).toBeCalledTimes(2);
  }, 5000);

  it("Fill add fields in add new contact form", async () => {
    await render(<AddNewStoreContactForm {...props} />);

    const addressFormLatitudeInput = screen
      .getByTestId("add-new-primary-address-latitude")
      .querySelector("input") as HTMLInputElement;
    fireEvent.change(addressFormLatitudeInput, {
      target: { value: "90.23" },
    });
    expect(addressFormLatitudeInput.value).toBe("90.23");

    const addressFormLongitudeInput = screen
      .getByTestId("add-new-primary-address-longitude")
      .querySelector("input") as HTMLInputElement;
    fireEvent.change(addressFormLongitudeInput, { target: { value: "85.36" } });
    expect(addressFormLongitudeInput.value).toBe("85.36");

    const addressFormLine1Input = screen
      .getByTestId("add-new-primary-address-line-1")
      .querySelector("input") as HTMLInputElement;
    fireEvent.change(addressFormLine1Input, {
      target: { value: "Test Address 1" },
    });
    expect(addressFormLine1Input.value).toBe("Test Address 1");

    const addressFormLine2Input = screen
      .getByTestId("add-new-primary-address-line-2")
      .querySelector("input") as HTMLInputElement;
    fireEvent.change(addressFormLine2Input, {
      target: { value: "Test Address 2" },
    });
    expect(addressFormLine2Input.value).toBe("Test Address 2");

    const addressFormLandmarkInput = screen
      .getByTestId("add-new-primary-address-landmark")
      .querySelector("input") as HTMLInputElement;
    fireEvent.change(addressFormLandmarkInput, {
      target: { value: "Test Landmark" },
    });
    expect(addressFormLandmarkInput.value).toBe("Test Landmark");

    const addressFormZipCodeInput = screen
      .getByTestId("add-new-address-zip-code")
      .querySelector("input") as HTMLInputElement;
    fireEvent.change(addressFormZipCodeInput, {
      target: { value: "12345" },
    });
    expect(addressFormZipCodeInput.value).toBe("12345");

    const addressFormCityInput = screen
      .getByTestId("add-new-primary-address-city")
      .querySelector("input") as HTMLInputElement;
    fireEvent.change(addressFormCityInput, {
      target: { value: "Test City" },
    });
    expect(addressFormCityInput.value).toBe("Test City");

    const addressFormStateInput = screen
      .getByTestId("add-new-primary-address-state")
      .querySelector("input") as HTMLInputElement;
    fireEvent.change(addressFormStateInput, {
      target: { value: "Test State" },
    });
    expect(addressFormStateInput.value).toBe("Test State");

    const addressFormCountryInput = screen
      .getByTestId("add-new-primary-address-country")
      .querySelector("input") as HTMLInputElement;
    fireEvent.change(addressFormCountryInput, {
      target: { value: "Test Country" },
    });
    expect(addressFormCountryInput.value).toBe("Test Country");

    const typeSelectInput = screen
      .getByTestId("add-new-store-phone-type")
      .querySelector("input") as HTMLInputElement;
    fireEvent.change(typeSelectInput, {
      target: { value: "Fax" },
    });
    expect(typeSelectInput.value).toBe("Fax");

    const isdSelectInput = screen
      .getByTestId("add-new-store-phone-isd")
      .querySelector("input") as HTMLInputElement;
    fireEvent.change(isdSelectInput, {
      target: { value: "+91" },
    });
    expect(isdSelectInput.value).toBe("+91");

    const mobileNumberInput = screen
      .getByTestId("add-new-store-phone-number")
      .querySelector("input") as HTMLInputElement;
    fireEvent.change(mobileNumberInput, {
      target: { value: "7852587585" },
    });
    expect(mobileNumberInput.value).toBe("7852587585");

    const billingAddressFormLatitudeInput = screen
      .getByTestId("add-new-billing-address-latitude")
      .querySelector("input") as HTMLInputElement;
    fireEvent.change(billingAddressFormLatitudeInput, {
      target: { value: "90.23" },
    });
    expect(billingAddressFormLatitudeInput.value).toBe("90.23");

    const billingAddressFormLongitudeInput = screen
      .getByTestId("add-new-billing-address-longitude")
      .querySelector("input") as HTMLInputElement;
    fireEvent.change(billingAddressFormLongitudeInput, {
      target: { value: "85.36" },
    });
    expect(billingAddressFormLongitudeInput.value).toBe("85.36");

    const billingAddressFormLine1Input = screen
      .getByTestId("add-new-billing-address-line-1")
      .querySelector("input") as HTMLInputElement;
    fireEvent.change(billingAddressFormLine1Input, {
      target: { value: "Test Address 1" },
    });
    expect(billingAddressFormLine1Input.value).toBe("Test Address 1");

    const billingAddressFormLine2Input = screen
      .getByTestId("add-new-billing-address-line-2")
      .querySelector("input") as HTMLInputElement;
    fireEvent.change(billingAddressFormLine2Input, {
      target: { value: "Test Address 2" },
    });
    expect(billingAddressFormLine2Input.value).toBe("Test Address 2");

    const billingAddressFormLandmarkInput = screen
      .getByTestId("add-new-billing-address-landmark")
      .querySelector("input") as HTMLInputElement;
    fireEvent.change(billingAddressFormLandmarkInput, {
      target: { value: "Test Landmark" },
    });
    expect(billingAddressFormLandmarkInput.value).toBe("Test Landmark");

    const billingAddressFormZipCodeInput = screen
      .getByTestId("add-new-billing-address-zip-code")
      .querySelector("input") as HTMLInputElement;
    fireEvent.change(billingAddressFormZipCodeInput, {
      target: { value: "53227" },
    });
    expect(billingAddressFormZipCodeInput.value).toBe("53227");

    const billingAddressFormCityInput = screen
      .getByTestId("add-new-billing-address-city")
      .querySelector("input") as HTMLInputElement;
    fireEvent.change(billingAddressFormCityInput, {
      target: { value: "Test City" },
    });
    expect(billingAddressFormCityInput.value).toBe("Test City");

    const billingAddressFormStateInput = screen
      .getByTestId("add-new-billing-address-state")
      .querySelector("input") as HTMLInputElement;
    fireEvent.change(billingAddressFormStateInput, {
      target: { value: "Test State" },
    });
    expect(billingAddressFormStateInput.value).toBe("Test State");

    const billingAddressFormCountryInput = screen
      .getByTestId("add-new-billing-address-country")
      .querySelector("input") as HTMLInputElement;
    fireEvent.change(billingAddressFormCountryInput, {
      target: { value: "Test Country" },
    });
    expect(billingAddressFormCountryInput.value).toBe("Test Country");

  });
});
