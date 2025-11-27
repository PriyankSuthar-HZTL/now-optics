import React, { useEffect, useState } from "react";
import styles from "./DistributionCenterModal.module.scss";
import {
  MESSAGES,
  MODAL_TITLES,
} from "@/constants/DistributionCenter.constants";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import dynamic from "next/dynamic";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import Accordion from "@mui/material/Accordion";
import AccordionSummary from "@mui/material/AccordionSummary";
import AccordionDetails from "@mui/material/AccordionDetails";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import BasicDetailsForm from "./Forms/BasicDetailsForm";
import LabForm from "./Forms/LabForm";
import {
  getAllMasterLookupByType,
  getAllMasterSetupByType,
} from "@root/host/src/service/common.service";
import {
  AddNewDistribution,
  GetOrderSetupLabType,
  GetZipCodeDetails,
  UpdateBasicDetails,
  UpdateLabDetails,
} from "@/service/distribution.service";
import {
  CountryCode,
  DistributionForm,
  DistributionModel,
  InventoryType,
  LabType,
  PostalCodeResponse,
} from "@/types/DistributionCenter.types";
import { FormProvider, useForm } from "react-hook-form";
import {
  DistributionFormMock,
  ValidationMessages,
} from "@/mocks/distribution-center.mock";
import {
  SNACKBAR_COLOR_TYPE,
  isAlphaNumeric,
  isEmailValidRegex,
  isMobileNumberValidRegex,
  isNumeric,
  isUrlValidRegex,
  isZipcodeValidRegex,
} from "@root/host/src/constants/common.constants";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import { ERROR_MESSAGE } from "@root/host/src/constants/auth.constants";
import { AlertColor } from "@mui/material";
import { normalizeWhitespace } from "@root/host/src/utils/common.utils";
const IconSVG = dynamic(() => import("Host/IconSVG"), {
  ssr: false,
}) as React.FunctionComponent<IconDTO>;

const DistributionCenterModal: React.FC<DistributionModel> = ({
  handleCloseModal,
  editMode,
  editData,
  id: number,
  shouldEditBasicDetails,
  shouldEditLabDetails,
}) => {
  const { showSnackBar } = useSnackBar();
  const [countryCodes, setCountryCodes] = useState<CountryCode[]>([]);
  const [labTypes, setLabTypes] = useState<LabType[]>([]);
  const [inventoryType, setInventoryType] = useState<InventoryType[]>([]);
  const [expanded, setExpanded] = useState<number>(0);
  const [showZipCodeInfo, setShowZipCodeInfo] = useState(false);
  const methods = useForm<DistributionForm>({
    mode: "all",
    defaultValues: editData?.formData || DistributionFormMock,
    reValidateMode: "onChange",
  });
  const [zipCode, setZipCode] = useState(
    editData ? editData.formData?.Address?.ZipCode : ""
  );
  const [cities, setCities] = useState<string[]>([]);

  useEffect(() => {
    if (editData?.formData && editData.formData.Address?.ZipCode) {
      setShowZipCodeInfo(true);
    }
  }, []);

  const handleChange =
    (panel: number) => (event: React.SyntheticEvent, isExpanded: boolean) => {
      setExpanded(isExpanded ? panel : -1);
    };

  const getFormData = () => {
    Promise.all([
      GetOrderSetupLabType(),
      getAllMasterLookupByType("InventoryType"),
      getAllMasterSetupByType("country/countrycode"),
    ])
      .then((response) => {
        const [labTypeResp, inventaryTypeResp, countryCodeResp] = response.map(
          (resp) => resp.data
        );
        setLabTypes(labTypeResp.Result);
        setCountryCodes(countryCodeResp.Result);
        setInventoryType(inventaryTypeResp.Result);
      })
      .catch((error) => {
        const message =
          error && error.message
            ? error.message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE;
        showSnackBar(message, SNACKBAR_COLOR_TYPE.ERROR as AlertColor);
      });
  };

  const zipCodeHandler = () => {
    const zipCode = methods.getValues("Address.ZipCode");
    if (zipCode && isZipcodeValidRegex.test(zipCode)) {
      GetZipCodeDetails(zipCode)
        .then((resp) => {
          let data: PostalCodeResponse = resp.data.Result;
          setShowZipCodeInfo(true);
          methods.setValue("Address.Country", data.CountryName);
          methods.setValue("Address.State", data.StateName);
          methods.setValue("Address.County", data.CountyName);
          if (data.AddressCityZip?.CitiesNameList.length <= 1) {
            setCities([]);
            methods.setValue(
              "Address.City",
              data.AddressCityZip?.CitiesNameList[0]
            );
          } else {
            setCities(data.AddressCityZip?.CitiesNameList);
          }
          methods.clearErrors("Address.City");
        })
        .catch((error) => {
          const message =
            error && error.message
              ? error.response?.data?.Error?.Message
              : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE;
          showSnackBar(message, SNACKBAR_COLOR_TYPE.ERROR as AlertColor);
          setShowZipCodeInfo(false);
        });
    } else {
      methods.setValue("Address.Country", "");
      methods.setValue("Address.State", "");
      methods.setValue("Address.County", "");
      methods.setValue("Address.City", "");
      setShowZipCodeInfo(false);
    }
  };

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;

    if (zipCode) {
      timer = setTimeout(() => {
        zipCodeHandler();
      }, 500);
    } else {
      setShowZipCodeInfo(false);
    }

    return () => {
      if (timer) clearTimeout(timer);
    };
  }, [zipCode]);

  const innovationURLValidationHandler = (innovationURL: string) => {
    const rxiFolder = methods.getValues("Lab.Rxifolder");

    if (innovationURL) {
      if (isUrlValidRegex.test(innovationURL)) {
        methods.clearErrors("Lab.Rxifolder");
        return true;
      }
      return ValidationMessages.custom("Innovation URL").message;
    } else if (!innovationURL && rxiFolder?.trim()) {
      methods.clearErrors("Lab.Rxifolder");
      return true;
    } else {
      return MESSAGES.URL_VALIDATION_MESSAGE;
    }
  };

  const rxiFolderValidationHandler = (rxiFolder: string) => {
    const innovationURL = methods.getValues("Lab.InnovationUrl");
    const validInnovationURL = isUrlValidRegex.test(innovationURL);

    if (innovationURL && validInnovationURL) {
      return true;
    } else if (!innovationURL && rxiFolder?.trim()) {
      methods.clearErrors("Lab.InnovationUrl");
      return true;
    } else {
      return MESSAGES.RXI_VALIDATION_MESSAGE;
    }
  };

  const registerFormValidation = () => {
    // Distribution Numner
    methods.register("DistributionNumber", {
      maxLength: {
        value: 4,
        message: ValidationMessages.maxLength("distribution number", 5).message,
      },
      required: {
        value: true,
        message: ValidationMessages.required("distribution number").message,
      },
      validate: (data) => {
        return (
          isAlphaNumeric.test(data) ||
          ValidationMessages.custom("distribution number").message
        );
      },
    });
    // Distribution Name
    methods.register("Name", {
      maxLength: {
        value: 100,
        message: ValidationMessages.maxLength("distribution name", 100).message,
      },
      required: {
        value: true,
        message: ValidationMessages.required("distribution name").message,
      },
      validate: (data) => {
        return data.trim()
          ? true
          : ValidationMessages.custom("distribution name").message;
      },
    });
    //Address Line 1
    methods.register("Address.AddressLine1", {
      required: {
        value: true,
        message: ValidationMessages.required("address line 1").message,
      },
      validate: (data) => {
        return data.trim()
          ? true
          : ValidationMessages.custom("address line 1").message;
      },
    });
    // Zip Code
    methods.register("Address.ZipCode", {
      required: {
        value: true,
        message: ValidationMessages.required("zip code").message,
      },
      validate: (data) =>
        isZipcodeValidRegex.test(data) ||
        ValidationMessages.custom("zip code").message,
      onChange: (event) => setZipCode(event.target.value),
    });
    methods.register("Address.City", {
      required: {
        value: true,
        message: ValidationMessages.required("city").message,
      },
    });
    // Lab Type
    methods.register("Lab.LabTypeId", {
      required: {
        value: true,
        message: ValidationMessages.required("lab type").message,
      },
    });
    //TODO: Will add in future if required
    //Country Code
    // methods.register("Address.CountryCode", {
    //   required: {
    //     value: true,
    //     message: ValidationMessages.required("country code").message,
    //   },
    // });

    // Phone Number
    methods.register("PhoneNumber", {
      validate: (phoneNumber) =>
        phoneNumber
          ? isMobileNumberValidRegex.test(phoneNumber) ||
            ValidationMessages.custom("phone number").message
          : true,
    });
    //Email
    methods.register("Email", {
      required: {
        value: true,
        message: ValidationMessages.required("email address").message,
      },
      validate: (email) =>
        isEmailValidRegex.test(email) ||
        ValidationMessages.custom("email address").message,
    });
    //StockSelectionRank
    methods.register("StockSelectionRank", {
      validate: (stockselectinrank) => {
        if (stockselectinrank) {
          if (isNumeric.test(stockselectinrank.toString())) {
            return +stockselectinrank > 0 && +stockselectinrank <= 255
              ? true
              : "Please enter a value between 1 to 255";
          } else {
            return ValidationMessages.custom("stock selection rank").message;
          }
        } else {
          return true;
        }
      },
    });
    //LensSelectionRank
    methods.register("LensSelectionRank", {
      validate: (laneselectinrank) => {
        if (laneselectinrank) {
          if (isNumeric.test(laneselectinrank.toString())) {
            return +laneselectinrank > 0 && +laneselectinrank <= 255
              ? true
              : "Please enter a value between 1 to 255";
          } else {
            return ValidationMessages.custom("lans selection rank").message;
          }
        } else {
          return true;
        }
      },
    });
    // HOYA Customer Number
    methods.register("HoyaCustomerNumber", {
      maxLength: {
        value: 200,
        message: ValidationMessages.maxLength("HOYA customer number", 200)
          .message,
      },
    });
    //Address Line 1
    methods.register("Lab.InnovationUrl", {
      validate: (url) =>
        url
          ? isUrlValidRegex.test(url) ||
            ValidationMessages.custom("email address").message
          : true,
    });
    //Innovation URL
    methods.register("Lab.InnovationUrl", {
      validate: innovationURLValidationHandler,
    });
    //RXIFolder
    methods.register("Lab.Rxifolder", {
      validate: rxiFolderValidationHandler,
    });
    if (editMode) {
      methods.trigger();
    }
  };

  useEffect(() => {
    getFormData();
    registerFormValidation();
  }, []);

  const onSubmit = (data: DistributionForm) => {
    const payload: DistributionForm = {
      ...data,
      StockSelectionRank: data.StockSelectionRank
        ? +data.StockSelectionRank
        : null,
      LensSelectionRank: data.LensSelectionRank
        ? +data.LensSelectionRank
        : null,
      Name: data.Name.trim(),
      Address: {
        ...data.Address,
        AddressLine1: normalizeWhitespace(data.Address.AddressLine1),
        AddressLine2: normalizeWhitespace(data.Address.AddressLine2),
        AddressLine3: normalizeWhitespace(data.Address.AddressLine3),
      },
      Lab: {
        ...data.Lab,
        Rxifolder: data.Lab?.Rxifolder?.trim(),
      },
    };
    AddNewDistribution(payload)
      .then((response) => {
        showSnackBar(
          response?.data?.SuccessMessage,
          SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
        );
        handleCloseModal(true);
      })
      .catch((error) => {
        const message =
          error && error.message
            ? error.response?.data?.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE;
        showSnackBar(message, SNACKBAR_COLOR_TYPE.ERROR as AlertColor);
      });
  };

  //Expand expanction pannel based on error
  const onErrors = (errors: any) => {
    const errorKeys = Object.keys(errors);
    if (errorKeys.length === 1 && errorKeys.includes("Lab")) {
      setExpanded(1);
    } else {
      setExpanded(0);
    }
  };
  /**
   *  Validate form excluding Lab details
   * @returns boolean
   */
  const validateBasicForm = () => {
    let formInvalid = false;
    const formKeys = Object.keys(DistributionFormMock);
    for (let i = 0; i < formKeys.length; i++) {
      if (
        methods.getFieldState(formKeys[i] as any).invalid &&
        formKeys[i] !== "Lab"
      ) {
        formInvalid = true;
        break;
      }
    }
    return formInvalid;
  };

  const updateBasicDetailsHandler = () => {
    if (!validateBasicForm()) {
      const payload = methods.getValues();
      const basicDetails: any = {
        ...payload,
        id: editData?.id,
        StockSelectionRank: payload.StockSelectionRank
          ? +payload.StockSelectionRank
          : null,
        LensSelectionRank: payload.LensSelectionRank
          ? +payload.LensSelectionRank
          : null,
        Name: payload.Name.trim(),
        Address: {
          ...payload.Address,
          AddressLine1: normalizeWhitespace(payload.Address.AddressLine1),
          AddressLine2: normalizeWhitespace(payload.Address.AddressLine2),
          AddressLine3: normalizeWhitespace(payload.Address.AddressLine3),
        },
        Lab: {
          ...payload.Lab,
          Rxifolder: payload.Lab?.Rxifolder?.trim(),
        },
      };
      delete basicDetails.Lab;
      UpdateBasicDetails(basicDetails)
        .then((response) => {
          showSnackBar(
            response?.data?.SuccessMessage,
            SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
          );
          handleCloseModal(true);
        })
        .catch((error) => {
          const message =
            error && error.message
              ? error.response?.data?.Error?.Message
              : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE;
          showSnackBar(message, SNACKBAR_COLOR_TYPE.ERROR as AlertColor);
        });
    }
  };
  const updateLabDetailsHandler = () => {
    if (!methods.getFieldState("Lab").invalid) {
      const labData: any = {
        ...methods.getValues("Lab"),
        id: editData?.labId,
        distributionCenterId: editData?.id,
        Rxifolder: methods.getValues("Lab").Rxifolder?.trim(),
      };
      UpdateLabDetails(labData)
        .then((response) => {
          showSnackBar(
            response?.data?.SuccessMessage,
            SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
          );
          handleCloseModal(true);
        })
        .catch((error) => {
          const message =
            error && error.message
              ? error.response?.data?.Error?.Message
              : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE;
          showSnackBar(message, SNACKBAR_COLOR_TYPE.ERROR as AlertColor);
        });
    }
  };

  return (
    <Box className={styles.addUserRoleModalWrapper}>
      <Box className={styles.modalHeader}>
        <Typography className={styles.heading} variant="h4" component="h4">
          {editMode ? MODAL_TITLES.EDIT_MODAL : MODAL_TITLES.ADD_MODAL}
        </Typography>
        <Button
          className={styles.crossBtn}
          onClick={() => handleCloseModal(false)}
        >
          <IconSVG
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="var(--black)"
            name="modal_cross"
          />
        </Button>
      </Box>
      <FormProvider {...methods}>
        <Box
          component="form"
          onSubmit={methods.handleSubmit(onSubmit, onErrors)}
        >
          <Box className={styles.acordionBox}>
            {shouldEditBasicDetails && (
              <Accordion
                expanded={expanded === 0}
                onChange={handleChange(0)}
                className={styles.acordion}
              >
                {expanded !== 0 && (
                  <AccordionSummary
                    expandIcon={<ExpandMoreIcon />}
                    aria-controls="panel1a-content"
                    id="panel1a-header"
                    className={styles.acordionSummary}
                  >
                    <Typography
                      variant="h6"
                      component="h6"
                      className={styles.heading}
                    >
                      Basic Details
                    </Typography>
                  </AccordionSummary>
                )}
                <AccordionDetails>
                  <BasicDetailsForm
                    closeAcordian={setExpanded}
                    countryCodes={countryCodes}
                    inventoryTypes={inventoryType}
                    showZipCodeInfo={showZipCodeInfo}
                    cities={cities}
                    editMode={editMode}
                    updateBasicDetails={updateBasicDetailsHandler}
                    methods={methods}
                  />
                </AccordionDetails>
              </Accordion>
            )}
          </Box>
          <Box className={styles.acordionBox}>
            {shouldEditLabDetails && (
              <Accordion
                expanded={expanded === 1}
                onChange={handleChange(1)}
                className={styles.acordion}
              >
                {expanded !== 1 && (
                  <AccordionSummary
                    expandIcon={<ExpandMoreIcon />}
                    aria-controls="panel1a-content"
                    id="panel1a-header"
                    className={styles.acordionSummary}
                  >
                    <Typography
                      variant="h6"
                      component="h6"
                      className={styles.heading}
                    >
                      Lab
                    </Typography>
                  </AccordionSummary>
                )}
                <AccordionDetails>
                  <LabForm
                    closeAcordian={setExpanded}
                    labTypes={labTypes}
                    editMode={editMode}
                    updateLabDetails={updateLabDetailsHandler}
                  />
                </AccordionDetails>
              </Accordion>
            )}
          </Box>
          {!editMode && (
            <Button
              fullWidth
              variant="contained"
              type="submit"
              className={`rightAlignedActionBtn ${styles.addBtn}`}
            >
              Add
            </Button>
          )}
        </Box>
      </FormProvider>
    </Box>
  );
};

export default DistributionCenterModal;
