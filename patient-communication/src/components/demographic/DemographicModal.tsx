import { SyntheticEvent } from "react";
import {
  Box,
  Button,
  Grid,
  Modal,
  SelectChangeEvent,
  AutocompleteInputChangeReason,
  AlertColor,
} from "@mui/material";
import {
  AddDemographicProps,
  DemographicSelectedObject,
  ListDataProps,
  MyAccountDataDTO,
  MyAccountGetDTO,
  SendSmsMyAccountDataDTO,
} from "@/types/patientCommunication.types";
import CrossIcon from "../../../../assets/Images/icons/crossIcon(notAvailable).svg";
import styles from "../orderCommunication/AddOrder.module.scss";
import React, { useEffect, useState } from "react";
import Header from "../common/header/Header";
import { myAccountFields } from "@/constants/myAccount.constants";
import Dropdown from "../common/dropdown/Dropdown";
import BasicCheckbox from "../checkbox/BasicCheckbox";
import MultiSelect from "../common/multiselect/MultiSelect";
import SendSmsMyAccount from "../sendSms/SendSmsMyAccount";
import SendEmailMyAccount from "../sendSms/SendEmailMyAccount";
import {
  GetBrandDropdown,
  GetCommunicationType,
  GetCompanyDropdown,
  GetCountryDropdown,
  GetMarketingDropdown,
  GetStoreDropdown,
} from "../../../../host/src/service/common.service";
import Image from "next/image";
import { getDropDownDataForDemographics } from "@/utils/getDropDownDataByKey";
import { useDebounce } from "@/hooks/useDebounce";
import {
  AddDemographic,
  GetDemographicDataForEdit,
  UpdateDemographics,
} from "@/service/patientCommunication.service";
import {
  checkCommunicationTypeValue,
  encodeStringToHTML,
  getBrandMappings,
  getDemographicBrandsField,
  getDemographicFieldsData,
  getErrorMessage,
  getIdByLabelName,
  getModalTitle,
  maintainOrderForSmsVariables,
  refreshData,
  sendSmsVariableAsPayload,
} from "@/utils/helpers";
import AutocompleteComp from "../myAccount/AutocompleteComp";
import { useSnackBar } from "@/contexts/SnackbarContext";
import { SNACKBAR_COLOR_TYPE } from "@root/host/src/constants/common.constants";

function DemographicModal(props: AddDemographicProps) {
  const { open, handleClose, action, Id, fetchData } = props;
  const [demograpicEdit, setDemograpicEdit] =
    useState<DemographicSelectedObject | null>(null);
  const [sendEmail, setSendEmail] = useState(false);
  const [sendSms, setSendSms] = useState(false);
  const [myAccount, setMyAccount] = useState<MyAccountDataDTO>({
    communicationType: {
      value: demograpicEdit?.PatientCommunicationSubType || "",
      error: "",
    },
    company: [],
    brand: [],
    dma: [],
    state: [],
    store: [],
  });
  const [myAccountSendSms, setMyAccountSendSms] =
    useState<SendSmsMyAccountDataDTO>({
      smsContent: {
        value: "",
        error: "",
      },
      smsVariables: [],
    });

  const [communicationType, setCommunicationType] = useState<ListDataProps[]>(
    []
  );
  const [brand, setBrand] = useState<ListDataProps[]>([]);
  const [dma, setDma] = useState<ListDataProps[]>([]);
  const [state, setState] = useState<ListDataProps[]>([]);
  const [store, setStore] = useState<ListDataProps[]>([]);
  const [company, setCompany] = useState<ListDataProps[]>([]);
  const [smsVariables, setSmsVariables] = useState<ListDataProps[]>([]);
  const [storeInputValue, setStoreInputValue] = useState<string>("");
  const debouncedStorInputValue = useDebounce<string>(storeInputValue, 500);
  const [loading, setLoading] = useState<boolean>(false);
  const { showSnackBar } = useSnackBar();

  const handleChangeEmail = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSendEmail(event.target.checked);
  };

  const handleChangeSms = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSendSms(event.target.checked);
  };

  const handleChangeOrderDropdown = (
    event: SelectChangeEvent<string>,
    keyName: string
  ) => {
    const {
      target: { value },
    } = event;
    setMyAccount((prev) => ({
      ...prev,
      [keyName]: {
        value,
        error: "",
      },
    }));
  };

  const handleChangeMultiselectDropDown = (
    newValue: ListDataProps[],
    keyName: string
  ) => {
    setMyAccount((prev) => ({
      ...prev,
      [keyName]: newValue,
    }));
  };

  const handleStoreInputChange = (
    _event: SyntheticEvent<Element, Event>,
    value: string,
    _reason: AutocompleteInputChangeReason
  ) => {
    setStoreInputValue(value);
  };

  const fetchDropDownData = async () => {
    try {
      const result = await Promise.all([
        GetCommunicationType("DemographicPatientCommunicationSubType"),
        GetMarketingDropdown(),
        GetBrandDropdown(),
        GetCompanyDropdown(),
        GetCountryDropdown("USA"),
        GetCommunicationType("DemographicChangeSmsVariables"),
      ]);
      let updateDataResult = null;
      if (Id > 0) updateDataResult = await GetDemographicDataForEdit(Id);
      setCommunicationType(result[0].data.Result);
      setDma(result[1].data.Result);
      setBrand(result[2].data.Result);
      setCompany(result[3].data.Result);
      setState(result[4].data.Result);
      setSmsVariables(result[5].data.Result);
      if (action === "edit" && Id > 0 && updateDataResult !== null) {
        setDemograpicEdit(updateDataResult?.data?.Result);
        setSendEmail(updateDataResult?.data?.Result?.IsEmail || false);
        setSendSms(updateDataResult?.data?.Result?.IsSms || false);
        setMyAccount({
          communicationType: {
            value: updateDataResult?.data?.Result?.PatientCommunicationSubType,
            error: "",
          },
          company: getDemographicFieldsData(
            result[3].data.Result,
            updateDataResult?.data?.Result?.CompanyCategoryList
          ),
          brand: getDemographicBrandsField(
            result[2].data.Result,
            updateDataResult?.data?.Result?.BrandList
          ),
          dma: getDemographicFieldsData(
            result[1].data.Result,
            updateDataResult?.data?.Result?.MarketingDmaList
          ),
          state: getDemographicFieldsData(
            result[4].data.Result,
            updateDataResult?.data?.Result?.StateList
          ),
          store: updateDataResult?.data?.Result?.Stores,
        });
        setMyAccountSendSms({
          smsContent: {
            value: updateDataResult?.data?.Result?.SmsContent,
            error: "",
          },
          smsVariables: maintainOrderForSmsVariables(
            result[5].data.Result,
            updateDataResult?.data?.Result?.SmsContentVariables
          ),
        });
      }
    } catch (err) {
      const message = getErrorMessage(err);
      showSnackBar(message, SNACKBAR_COLOR_TYPE.ERROR as AlertColor);
    }
  };

  const fetchStore = async () => {
    if (debouncedStorInputValue.length >= 3) {
      setLoading(true);
      const result = await GetStoreDropdown(debouncedStorInputValue);
      setLoading(false);
      setStore(result.data.Result);
    }
  };

  const handleOnSave = async () => {
    let isExist = checkCommunicationTypeValue(
      myAccount,
      setMyAccount,
      sendSms,
      myAccountSendSms,
      setMyAccountSendSms,
      sendEmail
    );
    if (!isExist) return;
    try {
      const payload = {
        patientCommunicationSubTypeId: getIdByLabelName(
          myAccount["communicationType"].value,
          communicationType
        ),
        companyCategoryIds: myAccount["company"].map((item) => item.Id),
        storeIds: myAccount["store"].map((item) => item.Id),
        marketingDmaIds: myAccount["dma"].map((item) => item.Id),
        stateIds: myAccount["state"].map((item) => item.Id),
        isSendSms: sendSms,
        isSendEmail: sendEmail,
        delayTime: "0:00:00",
        smsContent: sendSms
          ? encodeStringToHTML(myAccountSendSms["smsContent"].value)
          : "",
        smsContentVariables: sendSmsVariableAsPayload(
          myAccountSendSms,
          sendSms
        ),
        brandMappings: getBrandMappings(myAccount["brand"]),
        SmsBrandMapping: [],
      };
      const result = await AddDemographic(payload);
      handleClose();
      showSnackBar(
        result?.data?.SuccessMessage,
        SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
      );
      refreshData(fetchData);
    } catch (err: any) {
      const message = getErrorMessage(err);
      showSnackBar(message, SNACKBAR_COLOR_TYPE.ERROR as AlertColor);
    }
  };

  const handleOnEdit = async () => {
    let isExist = checkCommunicationTypeValue(
      myAccount,
      setMyAccount,
      sendSms,
      myAccountSendSms,
      setMyAccountSendSms,
      sendEmail
    );
    if (!isExist) return;
    try {
      const payload = {
        patientCommunicationSubTypeId: getIdByLabelName(
          myAccount["communicationType"].value,
          communicationType
        ),
        companyCategoryIds: myAccount["company"].map((item) => item.Id),
        storeIds: myAccount["store"].map((item) => item.Id),
        marketingDmaIds: myAccount["dma"].map((item) => item.Id),
        stateIds: myAccount["state"].map((item) => item.Id),
        isSendSms: sendSms,
        isSendEmail: sendEmail,
        delayTime: "0:00:00",
        smsContent: sendSms
          ? encodeStringToHTML(myAccountSendSms["smsContent"].value)
          : "",
        smsContentVariables: sendSmsVariableAsPayload(
          myAccountSendSms,
          sendSms
        ),
        brandMappings: getBrandMappings(myAccount["brand"]),
        patientCommunicationId: Id,
        SmsBrandMapping: [],
      };
      const result = await UpdateDemographics(payload);
      handleClose();
      showSnackBar(
        result?.data?.SuccessMessage,
        SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
      );
      refreshData(fetchData);
    } catch (err: any) {
      const message = getErrorMessage(err);
      showSnackBar(message, SNACKBAR_COLOR_TYPE.ERROR as AlertColor);
    }
  };
  useEffect(() => {
    fetchDropDownData();
  }, []);

  useEffect(() => {
    fetchStore();
  }, [debouncedStorInputValue]);

  return (
    <Box data-testid="add-myaccount-component">
      <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
        className={styles.modalScroll}
      >
        <Box className={styles.modalRoot}>
          <Box className={styles.positionRelative}>
            <Header
              title={getModalTitle(action, "Contact Information")}
              showBorder={true}
            />
            <div
              onClick={handleClose}
              className={styles.iconStyle}
              data-testid="add-order-component-close"
            >
              <Image src={CrossIcon} alt="cross-icon" height={12} width={12} />
            </div>
          </Box>
          <Box className={styles.modalInner}>
            <Grid sx={{ mt: 1.5 }} spacing={2} container>
              {myAccountFields.map(
                ({ keyName, label, value, isMultiple }, idx) => (
                  <Grid key={idx} item xs={12} md={6}>
                    {isMultiple ? (
                      <MultiSelect
                        label={label}
                        changeHandler={handleChangeMultiselectDropDown}
                        list={getDropDownDataForDemographics(
                          keyName,
                          brand,
                          state,
                          store,
                          dma,
                          company
                        )}
                        keyName={keyName}
                        value={myAccount[keyName as keyof MyAccountGetDTO]}
                      />
                    ) : (
                      <Dropdown
                        label={label}
                        value={myAccount["communicationType"].value}
                        list={communicationType}
                        showLabel={true}
                        handleChange={(e) =>
                          handleChangeOrderDropdown(e, keyName)
                        }
                        width="98%"
                        error={myAccount["communicationType"].error}
                      />
                    )}
                  </Grid>
                )
              )}
              <AutocompleteComp
                loading={loading}
                storeInputValue={storeInputValue}
                store={myAccount["store"]}
                handleChangeMultiselectDropDown={
                  handleChangeMultiselectDropDown
                }
                handleStoreInputChange={handleStoreInputChange}
                options={store}
                gridSize={6}
              />
            </Grid>

            <Box sx={{ ml: 1, mt: 3, display: "flex" }}>
              <BasicCheckbox
                checked={sendSms}
                setChecked={setSendSms}
                handleChange={handleChangeSms}
                label={"Send SMS"}
              />
              <Box sx={{ ml: 3 }}>
                <BasicCheckbox
                  checked={sendEmail}
                  setChecked={setSendEmail}
                  handleChange={handleChangeEmail}
                  label={"Send Email"}
                />
              </Box>
            </Box>
            <Box>
              {sendSms && (
                <SendSmsMyAccount
                  myAccountSendSms={myAccountSendSms}
                  setMyAccountSendSms={setMyAccountSendSms}
                  smsVariables={smsVariables}
                  showDivider={sendEmail}
                />
              )}
              {sendEmail && (
                <SendEmailMyAccount
                  brands={myAccount["brand"]}
                  setMyAccount={setMyAccount}
                />
              )}
            </Box>
          </Box>
          <Box sx={{ mt: 3 }}>
            {action === "" ? (
              <Button
                data-testid="save-btn"
                onClick={handleOnSave}
                className={`rightAlignedActionBtn ${styles.addButton}`}
              >
                SAVE
              </Button>
            ) : (
              <Button
                data-testid="update-btn"
                onClick={handleOnEdit}
                className={`rightAlignedActionBtn ${styles.addButton}`}
              >
                UPDATE
              </Button>
            )}
          </Box>
        </Box>
      </Modal>
    </Box>
  );
}

export default DemographicModal;
