import dynamic from "next/dynamic";
import React, { useEffect, useState } from "react";

import dayjs from "dayjs";

import { LabTypeTableMockDTO, PatientNotes } from "@/types/Store.types";
import { IconDTO } from "../../../../../../host/src/types/IconSVG.types";

import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  AlertColor,
  Box,
  Button,
  Typography,
} from "@mui/material";
import style from "./AddNewStore.module.scss";
import { FormProvider, useForm } from "react-hook-form";
import {
  attributesSectionInitialFormValues,
  storeFormDefaultValues,
} from "@/constants/store.constants";
import {
  DATE_FORMAT,
  ipV4Regex,
  onlyNumberRegex,
  SNACKBAR_COLOR_TYPE,
} from "@root/host/src/constants/common.constants";

import { useSnackBar } from "../../../../contexts/Snackbar/SnackbarContext";

import { GetStoreNotes, SaveStore } from "@/service/store.service";
import { AttributesSectionInitialFormValues } from "@/types/attributes.types";

import { ERROR_MESSAGE } from "@root/host/src/constants/auth.constants";
import { storeAction } from "@root/host/src/store/reducer/storeSetupReducer";
import { useAppDispatch, useAppSelector } from "@root/host/src/store/useStore";
import {
  normalizeWhitespace,
  stringToSlug,
} from "@root/host/src/utils/common.utils";
import AddNewLabForm from "./addNewLabForm/AddNewLabFormRefactor";
import AddNewStoreContactForm from "./addNewStoreContactForm.tsx/AddNewStoreContactFormRefactor";
import AddNewStoreForm from "./addNewStoreForm/AddNewStoreFormRefactor";
import AddTenderType from "./addTenderType/AddTenderTypeRefactor";
import AddNewStoreAttributes from "./attributes/AttributesRefactor";
import StoreMemo from "./storeMemo/StoreMemo";
import { registerFormFields } from "@/utils/storeValidations";

const IconSVG = dynamic(() => import("Host/IconSVG"), {
  ssr: false,
}) as React.FunctionComponent<IconDTO>;

const AddNewStore = (props: {
  setModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
  getStoreData: () => void;
  editStoreId?: number;
  isStoreEditMode?: boolean;
  canUpdateStore: boolean;
  //Address
  canUpdateStoreAddress: boolean;
  canUpdateStorePhone: boolean;
  //Lab
  canRemoveServicingLab: boolean;
  canGetServicingLab: boolean;
  canUpdateStoreLab: boolean;
  //Tender Type
  canGetAllTenderType: boolean;
  canUpdateStoreTenderType: boolean;
  canRemoveTenderType: boolean;
  canSaveTenderType: boolean;
}) => {
  const { showSnackBar } = useSnackBar();
  const dispatch = useAppDispatch();
  const methods = useForm<any>({
    // TODO : UPDATE THE TYPE HERE
    mode: "all",
    defaultValues: storeFormDefaultValues,
    reValidateMode: "onChange",
  });
  const labTypeData = useAppSelector((state) => state.storeSetup.labType);
  const servicingLabData: LabTypeTableMockDTO[] = useAppSelector(
    (state) => state.storeSetup.servicingLabs
  );
  const { setModalOpen, getStoreData, editStoreId, isStoreEditMode } = props;
  const [expanded, setExpanded] = React.useState<string | false>("panel1");
  let servicingLab: number[] = []; // have moved this to formstate update from there
  const [addButtonDisabled, setAddButtonDisabled] =
    React.useState<boolean>(false);
  const [storeNotes, setStoreNotes] = React.useState<PatientNotes>({
    Notes: [],
    Age: [],
    DoubleBookingNotes: [],
    Colors: [],
    Five9BackgroundColor: "",
  });
  const [showContactForm, setShowContactForm] = useState(false);
  const [labTypeNone, setLabTypeNone] = useState(false);
  const [leasedId, setLeasedId] = React.useState<string>("");
  const [attributesSectionFormValues, setAttributesSectionFormValues] =
    useState<AttributesSectionInitialFormValues>(
      attributesSectionInitialFormValues
    );
  const [storeType, setStoreType] = React.useState<string>("");
  const [labId, setLabId] = React.useState<number>();
  const [addressIds, setAddressIds] = React.useState<{
    primaryAddressId: number | null;
    billingAddressId: number | null;
  }>({
    primaryAddressId: null,
    billingAddressId: null,
  });

  const updateLabAndAddressIds = (
    labId: number,
    addressIds: {
      primaryAddressId: number | null;
      billingAddressId: number | null;
    }
  ) => {
    setLabId(labId);
    setAddressIds({
      primaryAddressId: addressIds.primaryAddressId,
      billingAddressId: addressIds.billingAddressId,
    });
  };

  const handleChangeStoreType = (type: string) => {
    setStoreType(type);
  };

  const handleClose = () => {
    dispatch(storeAction.resetToInitialState());
    setModalOpen(false);
  };

  const convertToLocationUrl = (description: string) => {
    return stringToSlug(description);
  };

  const handleTextFieldChange = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const { name, value, id } = event.target;
    if (id.includes("NoOfLanes")) {
      if (value === "" || onlyNumberRegex.test(value)) {
        methods.setValue(name, value);
      }
    } else if (id.includes("WebDescription")) {
      methods.setValue("webDescription", value);
    } else if (id.includes("LocationPageName")) {
      let locationUrl = "";
      if (value) {
        locationUrl = "/locations/" + convertToLocationUrl(value);
      } else {
        locationUrl = "";
      }
      methods.setValue("locationPageUrl", locationUrl);
      methods.setValue("locationPageName", value);
    } else {
      methods.setValue(name, value);
    }
  };

  const handelCheckboxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { id, name, checked } = e.target;
    methods.setValue(name, checked);
  };
  // api call when submitting the form
  const addNewStore = async (data: any) => {
    if (data.storePaymentTypeMappings.length === 0) {
      showSnackBar(
        "Please add at least one payment type",
        SNACKBAR_COLOR_TYPE.ERROR as AlertColor
      );
      return;
    }
    const newData = {
      ...data,
      collectorUserId: data.collectorUserId ? data.collectorUserId[0] : null,
      storeClosingDateTime: dayjs(data.storeClosingDateTime).isValid()
        ? dayjs(data.storeClosingDateTime).format(DATE_FORMAT)
        : null,
      storeOpeningDateTime: dayjs(data.storeOpeningDateTime).format(
        DATE_FORMAT
      ),
      associatedStoreId: data.associatedStoreId
        ? data.associatedStoreId[0]
        : null,
      storeIpAddressMappings: data.storeIpAddressMappings.map(
        (item: any) => item?.IpAddress
      ),
      primaryAddress: {
        ...data.primaryAddress,
        addressLine1: normalizeWhitespace(data.primaryAddress.addressLine1),
        addressLine2: normalizeWhitespace(data.primaryAddress.addressLine2),
      },
      billingAddress: {
        ...data.billingAddress,
        addressLine1: normalizeWhitespace(data.billingAddress.addressLine1),
        addressLine2: normalizeWhitespace(data.billingAddress.addressLine2),
      },
    };
    for (const item of newData.storeIpAddressMappings) {
      if (!ipV4Regex.test(item)) {
        showSnackBar(
          "Please enter a valid IP address",
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
        return;
      }
    }
    SaveStore(newData)
      .then((res) => {
        const data = res?.data;
        showSnackBar(
          data.SuccessMessage,
          SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
        );
        setAddButtonDisabled(false);
        props.setModalOpen(false);
        getStoreData();
      })
      .catch((err) => {
        showSnackBar(
          err.response
            ? err.response.data?.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
        setAddButtonDisabled(false);
      });
  };

  const handleChange =
    (panel: string) => (event: React.SyntheticEvent, newExpanded: boolean) => {
      setExpanded(newExpanded ? panel : false);
    };

  const GetStoreNotesHandler = (id: number) => {
    GetStoreNotes(id)
      .then((resp: any) => {
        const notesData: PatientNotes = resp.data.Result;
        setStoreNotes(notesData);
      })
      .catch((err) => {
        showSnackBar(
          err.response
            ? err.response.data?.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
        setAddButtonDisabled(false);
      });
  };

  const registerFormValidationFields = (newData?: any) => {
    registerFormFields(
      methods,
      newData ? newData : storeFormDefaultValues,
      editStoreId,
      labTypeNone,
      leasedId,
      storeType
    );
  };

  useEffect(() => {
    registerFormValidationFields();
  }, [labTypeNone, leasedId, storeType]);

  useEffect(() => {
    if (props.editStoreId) {
      GetStoreNotesHandler(props.editStoreId);
    }
  }, []);

  useEffect(() => {
    if (servicingLabData.length) {
      servicingLab = servicingLabData.map((lab) => lab.Id!);
    }
  }, [servicingLabData]);

  return (
    <Box className={style.addStoreModalWrapper}>
      <Box className={style.modalHeader}>
        <Typography className={style.modalHeading} variant="h6" component="h4">
          {isStoreEditMode ? "Edit Store" : "Add Store"}
        </Typography>
        <Button
          className={style.crossBtn}
          data-testid="add-store-modal-close-button"
          onClick={handleClose}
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
          className={style.accordions}
          component="form"
          noValidate
          onSubmit={methods.handleSubmit(
            (data) => {
              addNewStore(data);
            },
            (errors) => {
              console.log("errors in handlesubmit", errors);
              console.log("methods.getValues()", methods.getValues());
            }
          )}
        >
          {((isStoreEditMode && props.canUpdateStore) || !isStoreEditMode) && (
            <Accordion
              expanded={expanded === "panel1"}
              onChange={handleChange("panel1")}
              classes={{ root: style.accordionRoot }}
            >
              <AccordionSummary
                expandIcon={<ExpandMoreIcon />}
                aria-controls="panel1a-content"
                id="panel1a-header"
                classes={{
                  content: style.accordionSummary,
                  root: style.summaryRoot,
                }}
              >
                <Typography className={style.accordionTitle}>
                  Store Details
                </Typography>
              </AccordionSummary>
              <AccordionDetails>
                <AddNewStoreForm
                  handleTextFieldChange={handleTextFieldChange}
                  handleCheckboxChange={handelCheckboxChange}
                  isStoreEditMode={isStoreEditMode}
                  editStoreId={editStoreId}
                  handleCloseModal={setModalOpen}
                  handleChangeStoreType={handleChangeStoreType}
                  storeTypeData={storeType}
                  getStoreData={getStoreData}
                  updateLabAndAddressIds={updateLabAndAddressIds}
                  setShowContactForm={setShowContactForm}
                  setAttributSectionFormValuesInEditMode={() => {}}
                  methods={methods}
                  convertToLocationUrl={convertToLocationUrl}
                  registerFormFields={registerFormValidationFields}
                />
              </AccordionDetails>
            </Accordion>
          )}
          {((isStoreEditMode &&
            (props.canUpdateStoreAddress || props.canUpdateStorePhone)) ||
            !isStoreEditMode) && (
            <Accordion
              expanded={expanded === "panel2"}
              onChange={handleChange("panel2")}
              classes={{ root: style.accordionRoot }}
            >
              <AccordionSummary
                expandIcon={<ExpandMoreIcon />}
                aria-controls="panel1a-content"
                id="panel1a-header"
                classes={{
                  content: style.accordionSummary,
                  root: style.summaryRoot,
                }}
              >
                <Typography className={style.accordionTitle}>
                  Contact Details
                </Typography>
              </AccordionSummary>
              <AccordionDetails>
                {showContactForm && (
                  <AddNewStoreContactForm
                    isStoreEditMode={isStoreEditMode}
                    editStoreId={editStoreId}
                    addressIds={addressIds}
                    canUpdateStoreAddress={props.canUpdateStoreAddress}
                    canUpdateStorePhone={props.canUpdateStorePhone}
                  />
                )}
              </AccordionDetails>
            </Accordion>
          )}

          {isStoreEditMode && (
            <Accordion
              expanded={expanded === "panel3"}
              onChange={handleChange("panel3")}
              classes={{ root: style.accordionRoot }}
            >
              <AccordionSummary
                expandIcon={<ExpandMoreIcon />}
                aria-controls="panel1a-content"
                id="panel1a-header"
                classes={{
                  content: style.accordionSummary,
                  root: style.summaryRoot,
                }}
              >
                <Typography className={style.accordionTitle}>
                  Store Memo
                </Typography>
              </AccordionSummary>
              <AccordionDetails>
                <StoreMemo notes={storeNotes} />
              </AccordionDetails>
            </Accordion>
          )}
          {((isStoreEditMode && props.canUpdateStoreLab) ||
            !isStoreEditMode) && (
            <Accordion
              expanded={expanded === "panel4"}
              onChange={handleChange("panel4")}
              classes={{ root: style.accordionRoot }}
            >
              <AccordionSummary
                expandIcon={<ExpandMoreIcon />}
                aria-controls="panel1a-content"
                id="panel1a-header"
                classes={{
                  content: style.accordionSummary,
                  root: style.summaryRoot,
                }}
              >
                <Typography className={style.accordionTitle}>
                  Lab Type
                </Typography>
              </AccordionSummary>
              <AccordionDetails>
                <AddNewLabForm
                  isStoreEditMode={isStoreEditMode}
                  editStoreId={editStoreId}
                  labId={labId}
                  canGetServicingLab={props.canGetServicingLab}
                  canRemoveServicingLab={props.canRemoveServicingLab}
                  labTypeNone={labTypeNone}
                  setLabTypeNone={setLabTypeNone}
                />
              </AccordionDetails>
            </Accordion>
          )}
          {((isStoreEditMode && props.canGetAllTenderType) ||
            !isStoreEditMode) && (
            <Accordion
              expanded={expanded === "panel5"}
              onChange={handleChange("panel5")}
              classes={{ root: style.accordionRoot }}
            >
              <AccordionSummary
                expandIcon={<ExpandMoreIcon />}
                aria-controls="panel1a-content"
                id="panel1a-header"
                classes={{
                  content: style.accordionSummary,
                  root: style.summaryRoot,
                }}
              >
                <Typography className={style.accordionTitle}>
                  Tender Type
                </Typography>
              </AccordionSummary>
              <AccordionDetails>
                <AddTenderType
                  isStoreEditMode={isStoreEditMode}
                  editStoreId={editStoreId}
                  handleCloseModal={setModalOpen}
                  canUpdateStoreTenderType={props.canUpdateStoreTenderType}
                  canRemoveTenderType={props.canRemoveTenderType}
                  canSaveTenderType={props.canSaveTenderType}
                />
              </AccordionDetails>
            </Accordion>
          )}
          <Accordion
            expanded={expanded === "panel6"}
            onChange={handleChange("panel6")}
            classes={{ root: style.accordionRoot }}
          >
            <AccordionSummary
              expandIcon={<ExpandMoreIcon />}
              aria-controls="panel1a-content"
              id="panel1a-header"
              classes={{
                content: style.accordionSummary,
                root: style.summaryRoot,
              }}
            >
              <Typography className={style.accordionTitle}>
                Attributes
              </Typography>
            </AccordionSummary>
            <AccordionDetails>
              <AddNewStoreAttributes
                editMode={isStoreEditMode}
                setLeasedId={setLeasedId}
                leasedId={leasedId}
                storeId={editStoreId}
              />
            </AccordionDetails>
          </Accordion>
          {isStoreEditMode ? null : (
            <Button
              className={`rightAlignedActionBtn ${style.addButton}`}
              data-testid="add-new-store-modal-open-button"
              disabled={addButtonDisabled}
              type="submit"
            >
              ADD
            </Button>
          )}
        </Box>
      </FormProvider>
    </Box>
  );
};

export default AddNewStore;
