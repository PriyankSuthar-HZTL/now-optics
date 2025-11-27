import React, { SyntheticEvent, useEffect, useState } from "react";
import Box from "@mui/material/Box";
import Modal from "@mui/material/Modal";
import Grid from "@mui/material/Grid";
import Button from "@mui/material/Button";
import Header from "../common/header/Header";
import {
  AutocompleteInputChangeReason,
  SelectChangeEvent,
} from "@mui/material";
import CrossIcon from "../../../../assets/Images/icons/crossIcon(notAvailable).svg";
import Image from "next/image";
import { rxRenewalConstants } from "@/constants/rxRenewal.constants";
import Dropdown from "../common/dropdown/Dropdown";
import MultiSelect from "../common/multiselect/MultiSelect";
import styles from "../orderCommunication/AddOrder.module.scss";
import BasicCheckbox from "../checkbox/BasicCheckbox";
import {
  AddOrderReminderArrayProps,
  AddOrderReminderProps,
  ListDataProps,
  RxRenewalDataDTO,
  RxRenewalDropdownProps,
  RxRenewalOnlyMultiselectDataDTO,
  RxRenewalPayload,
  SendSmsMyAccountDataDTO,
  SmsReminderProps,
} from "@/types/patientCommunication.types";
import {
  GetBrandDropdown,
  GetCommunicationType,
  GetCompanyDropdown,
  GetCountryDropdown,
  GetMarketingDropdown,
  GetStoreDropdown,
} from "@root/host/src/service/common.service";
import {
  addBrandForReminder,
  allCheckboxTrue,
  checkRxRenwal,
  encodeStringToHTML,
  getAppointmentStatus,
  getBrandMappingsOrders,
  getDemographicBrandsField,
  getDemographicFieldsData,
  getErrorMessage,
  getReminderTimeForEdit,
  getSmsBrandMappingForPayload,
  isSmsReminder,
  maintainOrderForSmsVariables,
  mapBrandListToReminderScheduling,
  onlyReminderForSms,
  refreshData,
  removeBrandForReminder,
  sendSmsVariableAsPayload,
  setReminderTimeFromSmsBrandMapping,
  updateBrandForReminder,
  validationForIsOnlySmsReminder,
} from "@/utils/helpers";
import { useSnackBar } from "@/contexts/SnackbarContext";
import { SNACKBAR_COLOR_TYPE } from "@root/host/src/constants/common.constants";
import { AlertColor } from "@mui/material";
import { getDropDownDataForMyaccount } from "@/utils/getDropDownDataByKey";
import { useDebounce } from "@/hooks/useDebounce";
import SendSmsMyAccount from "../sendSms/SendSmsMyAccount";
import SendEmailMyAccount from "../sendSms/SendEmailMyAccount";
import useSmsReminder from "@/hooks/useSmsReminder";
import SendReminderOnlySms from "../sendReminder/SendReminderOnlySms";
import SendReminderScheduling from "../sendReminder/SendReminderScheduling";
import AutocompleteComp from "../myAccount/AutocompleteComp";
import {
  AddRxRenewal,
  GetRxRenewalDataForEdit,
  updateRxRenewal,
} from "@/service/patientCommunication.service";
import { initialStateForSmsReminder } from "@/constants/scheduler.constants";

function RxRenewalModal(props: {
  open: boolean;
  handleClose: () => void;
  Id: number;
  fetchData?: () => Promise<void>;
  action: string;
}) {
  const { open, handleClose } = props;
  const [sendEmail, setSendEmail] = useState(false);
  const [sendSms, setSendSms] = useState(false);
  const [sendReminder, setSendReminder] = useState(false);
  //All dropdwon state
  const [smsVariables, setSmsVariables] = useState<ListDataProps[]>([]);
  const [brand, setBrand] = useState<ListDataProps[]>([]);
  const [dma, setDma] = useState<ListDataProps[]>([]);
  const [state, setState] = useState<ListDataProps[]>([]);
  const [company, setCompany] = useState<ListDataProps[]>([]);
  const [rxCategory, setRxCategory] = useState<ListDataProps[]>([]);
  const [status, setStatus] = useState<ListDataProps[]>([]);
  const [store, setStore] = useState<ListDataProps[]>([]);
  const [storeInputValue, setStoreInputValue] = useState<string>("");
  const debouncedStorInputValue = useDebounce<string>(storeInputValue, 1000);
  const [loading, setLoading] = useState<boolean>(false);

  const [rxRenewalSendSms, setRxRenewalSendSms] =
    useState<SendSmsMyAccountDataDTO>({
      smsContent: {
        value: "",
        error: "",
      },
      smsVariables: [],
    }); //schedulingSendSms

  const [rxRenewalForm, setRxRenewalForm] = useState<RxRenewalDataDTO>({
    rxCategory: {
      value: "",
      error: "",
    },
    rxStatus: {
      value: "",
      error: "",
    },
    brand: [],
    state: [],
    store: [],
    dma: [],
    company: [],
  }); //scheduing

  const [schedulingReminderArray, setSchedulinReminderArray] = useState<
    AddOrderReminderArrayProps[]
  >([]);
  const [rxRenewalDataForEdit, setRxRenewalDataForEdit] = useState<any>(null);

  const {
    smsData,
    setSmsData,
    smsReminders,
    setSmsReminders,
    handleDropDownChange,
    handleInputChange,
    increaseReminderCount,
    removeReminderRecord,
  } = useSmsReminder();
  const {
    smsData: smsAndEmailReminderData,
    setSmsData: setSmsAndEmailReminderData,
  } = useSmsReminder();
  const { showSnackBar } = useSnackBar();

  const handleChangeEmail = (event: React.ChangeEvent<HTMLInputElement>) => {
    let flag = event.target.checked;
    setSendEmail(flag);
    if (flag === false && sendReminder === true) {
      const deepCopyOfSchedulingArray = JSON.parse(
        JSON.stringify(schedulingReminderArray)
      );
      deepCopyOfSchedulingArray.forEach((item: AddOrderReminderArrayProps) => {
        item.data.forEach((itemObj: AddOrderReminderProps) => {
          itemObj.value.value = "";
          itemObj.templateValue.value = "";
        });
      });
      setSchedulinReminderArray(deepCopyOfSchedulingArray);
    }
  };

  const handleChangeSms = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSendSms(event.target.checked);
  };

  const handleChangeReminder = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSendReminder(event.target.checked);
    if (sendEmail == false && sendSms == true && event.target.checked == true) {
      if (smsReminders.length == 0) {
        setSmsReminders([{ sign: "+", mins: "10" }]);
      }
    }
  };
  const showErrorMessage = (message: string) => {
    showSnackBar(message, SNACKBAR_COLOR_TYPE.ERROR as AlertColor);
  }

  const fetchStore = async () => {
    if (debouncedStorInputValue.length >= 3) {
      setLoading(true);
      const result = await GetStoreDropdown(debouncedStorInputValue);
      setLoading(false);
      setStore(result.data.Result);
    }
  };

  const handleStoreInputChange = (
    _event: SyntheticEvent<Element, Event>,
    value: string,
    _reason: AutocompleteInputChangeReason
  ) => {
    setStoreInputValue(value);
  };

  const fetchDropDownData = async () => {
    //API call to fetch all dropdown data
    try {
      const result = await Promise.all([
        GetCommunicationType("RXRenewalStatus"),
        GetCommunicationType("RxRenewalPatientCommunicationStatus"),
        GetBrandDropdown(),
        GetMarketingDropdown(),
        GetCountryDropdown("USA"),
        GetCompanyDropdown(),
        GetCommunicationType("RxRenewalSmsVariables"),
      ]);
      setRxCategory(result[0].data.Result);
      setStatus(result[1].data.Result);
      setBrand(result[2].data.Result);
      setDma(result[3].data.Result);
      setState(result[4].data.Result);
      setCompany(result[5].data.Result);
      setSmsVariables(result[6].data.Result);
      let updateDataResult = null;
      if (props.Id > 0) {
        updateDataResult = await GetRxRenewalDataForEdit(props.Id);
        setRxRenewalDataForEdit(updateDataResult.data.Result);
      }
      if (
        props.action === "edit" &&
        props.Id > 0 &&
        updateDataResult !== null
      ) {
        setSendEmail(updateDataResult.data.Result.IsEmail);
        setSendSms(updateDataResult.data.Result.IsSms);
        setSendReminder(updateDataResult.data.Result.IsReminder);
        setRxRenewalForm({
          company: getDemographicFieldsData(
            result[5].data.Result,
            updateDataResult?.data?.Result?.CompanyCategoryList
          ),
          brand: getDemographicBrandsField(
            result[2].data.Result,
            updateDataResult?.data?.Result?.BrandList
          ),
          dma: getDemographicFieldsData(
            result[3].data.Result,
            updateDataResult?.data?.Result?.Dma
          ),
          state: getDemographicFieldsData(
            result[4].data.Result,
            updateDataResult?.data?.Result?.StateList
          ),
          store: updateDataResult?.data?.Result?.Stores,
          rxCategory: getAppointmentStatus(
            result[0].data.Result,
            updateDataResult?.data?.Result?.RxCategoryId
          ),
          rxStatus: getAppointmentStatus(
            result[1].data.Result,
            updateDataResult?.data?.Result?.StatusId
          ),
        });
        setRxRenewalSendSms({
          smsContent: {
            value: updateDataResult?.data?.Result?.SmsContent,
            error: "",
          },
          smsVariables: maintainOrderForSmsVariables(
            result[6].data.Result,
            updateDataResult?.data?.Result?.SmsContentVariables
          ),
        });
        if (
          updateDataResult?.data?.Result?.IsReminder &&
          updateDataResult?.data?.Result?.IsSms
        ) {
          const smsBrandMappingData =
            updateDataResult.data?.Result?.SmsBrandMapping;
          const updateSmsData: SmsReminderProps[] = [];
          smsBrandMappingData.forEach((item: any) => {
            const temp: SmsReminderProps = {
              SmsContentVariables: maintainOrderForSmsVariables(
                result[6].data.Result,
                item.SmsContentVariables
              ),
              PartialSmsContentVariables: [],
              SmsContent: {
                value: item.SmsContent,
                error: "",
              },
              SmsPartialContent: {
                value: "",
                error: "",
              },
            };
            if (temp.SmsContent.value !== "") updateSmsData.push(temp);
          });
          if (updateDataResult.data.Result.IsEmail) {
            setSmsAndEmailReminderData(
              updateSmsData.length > 0
                ? updateSmsData
                : initialStateForSmsReminder
            );
          } else {
            setSmsData(
              updateSmsData.length > 0
                ? updateSmsData
                : initialStateForSmsReminder
            );
          }
        }
        let isBrandIdNull = updateDataResult.data.Result.BrandList?.some(
          (item: { BrandId: number | null }) => item?.BrandId === null
        );
        if (isBrandIdNull) {
          //Info: this is for sms reminder only
          const createReminderArrayOnlyForSms =
            updateDataResult.data.Result.BrandList.map(
              (item: { ReminderTime: number }) => {
                const { sign, mins } = getReminderTimeForEdit(
                  item.ReminderTime.toString()
                );

                return {
                  sign,
                  mins,
                };
              }
            );
          setSmsReminders(createReminderArrayOnlyForSms);
        } else {
          // set reminder scheduling data by BrandList
          if (updateDataResult?.data?.Result?.BrandList.length == 0) {
            const reminderTimeForSms = setReminderTimeFromSmsBrandMapping(
              updateDataResult?.data?.Result?.SmsBrandMapping
            );
            setSmsReminders(reminderTimeForSms);
            return;
          }
          const mapToBrandList = mapBrandListToReminderScheduling(
            result[2].data.Result,
            updateDataResult?.data?.Result?.BrandList
          );
          mapToBrandList.length === 0
            ? setSchedulinReminderArray([])
            : setSchedulinReminderArray([{ data: mapToBrandList }]);
          if (updateDataResult.data.Result.IsReminder) {
            const temp = updateBrandForReminder(
              updateDataResult.data.Result.BrandList,
              result[2].data.Result
            );
            setSchedulinReminderArray(temp);
          }
        }
      }
    } catch (error) {
      const message = getErrorMessage(error);
      showSnackBar(message, SNACKBAR_COLOR_TYPE.ERROR as AlertColor);
    }
  };

  const handleChangeMultiselectDropDown = (
    newValue: ListDataProps[],
    keyName: string
  ) => {
    setRxRenewalForm((prevState) => ({
      ...prevState,
      [keyName]: newValue,
    }));
    if (
      keyName === "brand" &&
      newValue.length < rxRenewalForm["brand"].length
    ) {
      if (newValue.length == 0) setSchedulinReminderArray([]);
      else {
        const lastObject =
          rxRenewalForm["brand"][rxRenewalForm["brand"].length - 1];
        const updatedData = removeBrandForReminder(
          lastObject,
          schedulingReminderArray
        );
        setSchedulinReminderArray(updatedData);
      }
      return;
    }
    if (keyName === "brand" && newValue.length > 0) {
      const lastObject = newValue[newValue.length - 1];
      const updatedData = addBrandForReminder(
        lastObject,
        schedulingReminderArray
      );
      setSchedulinReminderArray(updatedData);
    }
  };

  const handleChangeDropdown = (
    event: SelectChangeEvent<string>,
    keyName: string
  ) => {
    const {
      target: { value },
    } = event;
    setRxRenewalForm((prevState) => ({
      ...prevState,
      [keyName]: {
        value: value,
        error: "",
      },
    }));
  };

  const generatePayload = (onlySms: boolean, isOnlySmsReminder: boolean) => {
    const selectedRxCategory = rxCategory.find(
      (obj) => obj.Description === rxRenewalForm.rxCategory.value
    );
    const selectedRxStatus = status.find(
      (obj) => obj.Description === rxRenewalForm.rxStatus.value
    );

    if (!selectedRxCategory || !selectedRxStatus) {
      showSnackBar(
        "Rx Category or Rx Status not found",
        SNACKBAR_COLOR_TYPE.ERROR as AlertColor
      );
      return;
    }
    const data: RxRenewalPayload = {
      Id: props.Id,
      rxCategoryId: selectedRxCategory?.Id,
      statusId: selectedRxStatus?.Id,
      isReminder: sendReminder,
      isSendSms: sendSms,
      isSendEmail: sendEmail,
      companyCategoryIds: rxRenewalForm.company.map((item) => item.Id),
      storeIds: rxRenewalForm.store.map((item) => item.Id),
      marketingDmaIds: rxRenewalForm.dma.map((item) => item.Id),
      stateIds: rxRenewalForm.state.map((item) => item.Id),
      smsContent: onlySms
        ? encodeStringToHTML(rxRenewalSendSms["smsContent"].value)
        : "",
      smsContentVariables: sendSmsVariableAsPayload(rxRenewalSendSms, onlySms),
      brandMappings: isOnlySmsReminder
        ? []
        : getBrandMappingsOrders(
            rxRenewalForm["brand"],
            sendEmail,
            sendReminder,
            schedulingReminderArray,
            sendSms
          ),
      SmsBrandMapping: getSmsBrandMappingForPayload(
        isOnlySmsReminder,
        allCheckboxTrue(sendSms, sendEmail, sendReminder),
        smsData,
        smsAndEmailReminderData,
        smsReminders,
        schedulingReminderArray
      ),
    };
    return data;
  };

  const handleOnSave = async () => {
    let onlySms = sendSms && !isSmsReminder(sendSms, sendEmail, sendReminder);

    let hasNoError = checkRxRenwal(
      rxRenewalForm,
      setRxRenewalForm,
      onlySms,
      rxRenewalSendSms,
      setRxRenewalSendSms,
      sendEmail,
      sendReminder,
      schedulingReminderArray,
      setSchedulinReminderArray,
      showErrorMessage
    );

    let noErrorRelatedToSmsReminder = true;
    let noErrorRelatedToSmsAndEmailReminder = true;
    const isOnlySmsReminder = onlyReminderForSms(
      sendReminder,
      sendSms,
      sendEmail
    );
    if (isOnlySmsReminder) {
      noErrorRelatedToSmsReminder = validationForIsOnlySmsReminder(
        smsData,
        setSmsData
      );
    }
    if (allCheckboxTrue(sendSms, sendEmail, sendReminder)) {
      noErrorRelatedToSmsAndEmailReminder = validationForIsOnlySmsReminder(
        smsAndEmailReminderData,
        setSmsAndEmailReminderData
      );
    }
    if (!hasNoError) return;
    if (!(noErrorRelatedToSmsReminder && noErrorRelatedToSmsAndEmailReminder))
      return;
    try {
      const data = generatePayload(onlySms, isOnlySmsReminder);
      if (!data) return;
      const result = await AddRxRenewal(data);
      handleClose();
      showSnackBar(
        result.data.SuccessMessage,
        SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
      );
      refreshData(props.fetchData);
    } catch (error) {
      const message = getErrorMessage(error);
      showSnackBar(message, SNACKBAR_COLOR_TYPE.ERROR as AlertColor);
    }
  };

  const handleOnEdit = async () => {
    let onlySms = sendSms && !isSmsReminder(sendSms, sendEmail, sendReminder);
    let hasNoError = checkRxRenwal(
      rxRenewalForm,
      setRxRenewalForm,
      onlySms,
      rxRenewalSendSms,
      setRxRenewalSendSms,
      sendEmail,
      sendReminder,
      schedulingReminderArray,
      setSchedulinReminderArray,
      showErrorMessage
    );

    let noErrorRelatedToSmsReminder = true;
    let noErrorRelatedToSmsAndEmailReminder = true;
    const isOnlySmsReminder = onlyReminderForSms(
      sendReminder,
      sendSms,
      sendEmail
    );
    if (isOnlySmsReminder) {
      noErrorRelatedToSmsReminder = validationForIsOnlySmsReminder(
        smsData,
        setSmsData
      );
    }
    if (allCheckboxTrue(sendSms, sendEmail, sendReminder)) {
      noErrorRelatedToSmsAndEmailReminder = validationForIsOnlySmsReminder(
        smsAndEmailReminderData,
        setSmsAndEmailReminderData
      );
    }
    if (!hasNoError) return;
    if (!(noErrorRelatedToSmsReminder && noErrorRelatedToSmsAndEmailReminder))
      return;

    try {
      const data = generatePayload(onlySms, isOnlySmsReminder);
      if (data) {
        data["patientCommunicationId"] = props.Id;
        const result = await updateRxRenewal(data);
        handleClose();
        showSnackBar(
          result.data.SuccessMessage,
          SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
        );
      }
    } catch (error) {
      const message = getErrorMessage(error);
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
      >
        <Box className={styles.modalRoot}>
          <Box className={styles.positionRelative}>
            <Header
              title={
                props.action === "edit"
                  ? "Edit Rx Renewal"
                  : "Add New Rx Renewal"
              }
              showBorder={true}
            />
            <div
              onClick={() => handleClose()}
              className={styles.iconStyle}
              data-testid="add-order-component-close"
            >
              <Image src={CrossIcon} alt="cross-icon" height={12} width={12} />
            </div>
          </Box>
          <Box className={styles.modalInner}>
            <Grid sx={{ mt: 1.5 }} spacing={2} container>
              {rxRenewalConstants.map((field, idx) => {
                const { keyName, label, isMultiple, isDropdown } = field;
                if (isDropdown) {
                  return (
                    <Grid key={idx} item xs={12} md={6}>
                      <Dropdown
                        label={label}
                        value={
                          rxRenewalForm[keyName as keyof RxRenewalDropdownProps]
                            .value
                        }
                        list={keyName === "rxCategory" ? rxCategory : status}
                        showLabel={true}
                        handleChange={(e) => {
                          handleChangeDropdown(e, keyName);
                        }}
                        width="98%"
                        error={
                          rxRenewalForm[keyName as keyof RxRenewalDropdownProps]
                            .error as string
                        }
                      />
                    </Grid>
                  );
                }
                return (
                  <Grid item key={idx} xs={12} md={6}>
                    <MultiSelect
                      label={label}
                      changeHandler={handleChangeMultiselectDropDown}
                      list={getDropDownDataForMyaccount(
                        keyName,
                        brand,
                        state,
                        store,
                        dma,
                        company,
                        []
                      )}
                      keyName={keyName}
                      value={
                        rxRenewalForm[
                          keyName as keyof RxRenewalOnlyMultiselectDataDTO
                        ]
                      }
                      required={false}
                      error={""}
                    />
                  </Grid>
                );
              })}
              <Grid item xs={12} md={6}>
                <AutocompleteComp
                  loading={loading}
                  storeInputValue={storeInputValue}
                  store={rxRenewalForm["store"]}
                  handleChangeMultiselectDropDown={
                    handleChangeMultiselectDropDown
                  }
                  handleStoreInputChange={handleStoreInputChange}
                  options={store}
                  gridSize={12}
                />
              </Grid>
            </Grid>
            <Box sx={{ ml: 1, mt: 2, display: "flex" }}>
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
              <Box sx={{ ml: 3 }}>
                <BasicCheckbox
                  checked={sendReminder}
                  setChecked={setSendReminder}
                  handleChange={handleChangeReminder}
                  label={"Is Reminder"}
                />
              </Box>
            </Box>

            <Box>
              {sendSms && !isSmsReminder(sendSms, sendEmail, sendReminder) && (
                <SendSmsMyAccount
                  myAccountSendSms={rxRenewalSendSms}
                  setMyAccountSendSms={setRxRenewalSendSms}
                  smsVariables={smsVariables}
                  showDivider={sendEmail || sendReminder}
                />
              )}
              {sendEmail && sendReminder === false && (
                <SendEmailMyAccount
                  brands={rxRenewalForm["brand"]}
                  setRxRenewal={setRxRenewalForm}
                  showDivider={sendReminder}
                />
              )}
              {sendReminder && sendSms && sendEmail == false ? (
                // unique case
                <SendReminderOnlySms
                  data={smsReminders}
                  handleDropDownChange={handleDropDownChange}
                  handleInputChange={handleInputChange}
                  increaseReminderCount={increaseReminderCount}
                  smsData={smsData}
                  smsVariables={smsVariables}
                  setSmsData={setSmsData}
                  removeReminderRecord={removeReminderRecord}
                  hasPartial={false}
                  noNegativeReminder={true}
                />
              ) : (
                sendReminder && (
                  <SendReminderScheduling
                    schedulingReminder={schedulingReminderArray}
                    setSchedulinReminder={setSchedulinReminderArray}
                    scheduling={false}
                    showGridTemplate={
                      sendEmail ? sendEmail : !sendSms && sendEmail
                    }
                    smsData={smsAndEmailReminderData}
                    smsVariables={smsVariables}
                    setSmsData={setSmsAndEmailReminderData}
                    showTheSmsReminder={sendSms && sendReminder}
                    hasPartial={false}
                    noNegativeReminder={true}
                  />
                )
              )}
            </Box>
          </Box>
          <Box sx={{ mt: 3 }}>
            {props.action === "" ? (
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

export default RxRenewalModal;
