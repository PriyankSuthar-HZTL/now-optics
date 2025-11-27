import React, { SyntheticEvent, useEffect, useState } from "react";
import {
  AddDemographicProps,
  AddOrderReminderArrayProps,
  AddOrderReminderProps,
  ListDataProps,
  MyAccountOnlyMultiselectDataDTO,
  SchedulerSelectedObject,
  SchedulingModalDataDTO,
  SchedulingPayload,
  SendSmsMyAccountDataDTO,
  SingleReminder,
  SmsReminderProps,
} from "@/types/patientCommunication.types";
import styles from "../orderCommunication/AddOrder.module.scss";
import {
  Box,
  Button,
  Grid,
  Modal,
  SelectChangeEvent,
  AlertColor,
  AutocompleteInputChangeReason,
} from "@mui/material";
import Header from "../common/header/Header";
import CrossIcon from "../../../../assets/Images/icons/crossIcon(notAvailable).svg";
import {
  initialStateForSmsReminder,
  schedulerFields,
} from "@/constants/scheduler.constants";
import MultiSelect from "../common/multiselect/MultiSelect";
import Dropdown from "../common/dropdown/Dropdown";
import BasicCheckbox from "../checkbox/BasicCheckbox";
import SendSmsMyAccount from "../sendSms/SendSmsMyAccount";
import SendEmailMyAccount from "../sendSms/SendEmailMyAccount";
import Image from "next/image";
import {
  GetBrandDropdown,
  GetCommunicationType,
  GetCompanyDropdown,
  GetCountryDropdown,
  GetMarketingDropdown,
  GetStoreDropdown,
} from "@root/host/src/service/common.service";
import { getDropDownDataForMyaccount } from "@/utils/getDropDownDataByKey";
import { useDebounce } from "@/hooks/useDebounce";
import SendReminderScheduling from "../sendReminder/SendReminderScheduling";
import {
  addBrandForReminder,
  allCheckboxTrue,
  checkAppointmentStatus,
  encodeStringToHTML,
  getAppointmentStatus,
  getBrandMappingsOrders,
  getDelayTime,
  getDemographicBrandsField,
  getDemographicFieldsData,
  getErrorMessage,
  getIdByLabelName,
  getModalTitle,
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
import Daycuttoff from "../orderCommunication/Daycuttoff";
import { useSnackBar } from "@/contexts/SnackbarContext";
import { SNACKBAR_COLOR_TYPE } from "@root/host/src/constants/common.constants";
import {
  AddSchedulerService,
  GetAppointmentStatus,
  GetAppointmentType,
  GetSchedulerDataForEdit,
  UpdateSchedulerService,
} from "@/service/patientCommunication.service";
import AutocompleteComp from "../myAccount/AutocompleteComp";
import useSmsReminder from "@/hooks/useSmsReminder";
import SendReminderOnlySms from "../sendReminder/SendReminderOnlySms";

function SchedulingModal(props: AddDemographicProps) {
  const { open, handleClose, action, Id, fetchData } = props;
  const [sendEmail, setSendEmail] = useState(false);
  const [schedulingDataEdit, setSchedulingDataEdit] =
    useState<SchedulerSelectedObject | null>(null);
  const [sendSms, setSendSms] = useState(false);
  const [sendReminder, setSendReminder] = useState(false);
  const [scheduling, setScheduling] = useState<SchedulingModalDataDTO>({
    appointmentType: [],
    appointmentStatus: {
      value: "",
      error: "",
    },
    company: [],
    brand: [],
    dma: [],
    state: [],
    store: [],
  });
  const [schedulingSendSms, setSchedulingSendSms] =
    useState<SendSmsMyAccountDataDTO>({
      smsContent: {
        value: "",
        error: "",
      },
      smsVariables: [],
    });
  const [appointmentStatus, setAppointmentStatus] = useState<ListDataProps[]>(
    []
  );
  const [appointmentType, setAppointmentType] = useState<ListDataProps[]>([]);
  const [brand, setBrand] = useState<ListDataProps[]>([]);
  const [dma, setDma] = useState<ListDataProps[]>([]);
  const [state, setState] = useState<ListDataProps[]>([]);
  const [store, setStore] = useState<ListDataProps[]>([]);
  const [company, setCompany] = useState<ListDataProps[]>([]);
  const [smsVariables, setSmsVariables] = useState<ListDataProps[]>([]);
  const [appointmentTypeError, setAppointmentTypeError] = useState<string>("");

  const [storeInputValue, setStoreInputValue] = useState<string>("");
  const debouncedStorInputValue = useDebounce<string>(storeInputValue, 1000);
  const [loading, setLoading] = useState<boolean>(false);
  const [schedulingReminderArray, setSchedulinReminderArray] = useState<
    AddOrderReminderArrayProps[]
  >([]);
  const [delayFlag, setDelayFlag] = useState<boolean>(false);
  const [delayTime, setDelayTime] = useState<SingleReminder>({
    hours: "00",
    mins: "00",
  });
  const [appStartTimeCheckbox, setAppStartTimeCheckbox] =
    useState<boolean>(false);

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
    setDelayFlag(false);
  };

  const handleChangeDelayTime = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    setDelayFlag(event.target.checked);
  };

  const handleChangeOrderDropdown = (
    event: SelectChangeEvent<string>,
    keyName: string
  ) => {
    const {
      target: { value },
    } = event;
    setScheduling((prev) => ({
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
    setScheduling((prev) => ({
      ...prev,
      [keyName]: newValue,
    }));
    if (
      keyName === "appointmentType" &&
      newValue.length > 0 &&
      appointmentTypeError !== ""
    ) {
      setAppointmentTypeError("");
    }
    if (keyName === "brand" && newValue.length < scheduling["brand"].length) {
      if (newValue.length == 0) setSchedulinReminderArray([]);
      else {
        const lastObject = scheduling["brand"][scheduling["brand"].length - 1];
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

  const fetchStore = async () => {
    if (debouncedStorInputValue.length >= 3) {
      setLoading(true);
      const result = await GetStoreDropdown(debouncedStorInputValue);
      setLoading(false);
      setStore(result.data.Result);
    }
  };

  const fetchDropDownData = async () => {
    try {
      const result = await Promise.all([
        GetAppointmentType(),
        GetAppointmentStatus(),
        GetBrandDropdown(),
        GetMarketingDropdown(),
        GetCountryDropdown("USA"),
        GetCompanyDropdown(),
        GetCommunicationType("SchedulerSmsVariables"),
      ]);
      const properFormatForAppointmentStatus = result[1].data.Result.map(
        (item: { Id: number; Name: String }, idx: number) => ({
          Id: item.Id,
          Description: item.Name,
          Code: idx + 1,
        })
      );
      setAppointmentType(result[0].data.Result);
      setAppointmentStatus(properFormatForAppointmentStatus);
      setBrand(result[2].data.Result);
      setDma(result[3].data.Result);
      setState(result[4].data.Result);
      setCompany(result[5].data.Result);
      setSmsVariables(result[6].data.Result);
      let updateDataResult = null;
      if (Id > 0) {
        updateDataResult = await GetSchedulerDataForEdit(Id);
        setSchedulingDataEdit(updateDataResult.data.Result);
      }
      if (action === "edit" && Id > 0 && updateDataResult !== null) {
        setSendEmail(updateDataResult.data.Result.IsEmail);
        setSendSms(updateDataResult.data.Result.IsSms);
        setSendReminder(updateDataResult.data.Result.IsReminder);
        setAppStartTimeCheckbox(
          updateDataResult.data.Result.IsReminderBasedOnApptStarstTime
        );
        if (updateDataResult.data.Result.DelayTime !== null) {
          const [hour, mins] =
            updateDataResult.data.Result.DelayTime.split(":");
          setDelayTime({ hours: hour, mins: mins });
          setDelayFlag(true);
        }
        setScheduling({
          appointmentType: getDemographicFieldsData(
            result[0].data.Result,
            updateDataResult?.data?.Result?.AppointmentTypes
          ),
          appointmentStatus: getAppointmentStatus(
            properFormatForAppointmentStatus,
            updateDataResult?.data?.Result?.AppointmentStatus
          ),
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
        });
        setSchedulingSendSms({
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
          updateDataResult.data.Result.IsReminder &&
          updateDataResult.data.Result.IsSms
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
    } catch (err) {
      const message = getErrorMessage(err);
      showSnackBar(message, SNACKBAR_COLOR_TYPE.ERROR as AlertColor);
    }
  };

  const handleChangeForDelayTime = (
    e: SelectChangeEvent<string>,
    key: string
  ) => {
    const {
      target: { value },
    } = e;
    setDelayTime((prev) => ({ ...prev, [key]: value }));
  };

  const handleStoreInputChange = (
    _event: SyntheticEvent<Element, Event>,
    value: string,
    _reason: AutocompleteInputChangeReason
  ) => {
    setStoreInputValue(value);
  };
    const showErrorMessage = (message: string) => {
      showSnackBar(message, SNACKBAR_COLOR_TYPE.ERROR as AlertColor);
    }
  

  const handleOnSave = async () => {
    let onlySms = sendSms && !isSmsReminder(sendSms, sendEmail, sendReminder);

    let hasError = checkAppointmentStatus(
      scheduling,
      setScheduling,
      setAppointmentTypeError,
      onlySms,
      schedulingSendSms,
      setSchedulingSendSms,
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
    //INFO: case-1 isOnlySmsReminder, case-2 allCheckboxTrue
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
    if (!hasError) return;
    if (!(noErrorRelatedToSmsReminder && noErrorRelatedToSmsAndEmailReminder))
      return;
    try {
      const data: SchedulingPayload = {
        appointmentTypeIds: scheduling["appointmentType"].map(
          (item) => item.Id
        ),
        appointmentStatusId: getIdByLabelName(
          scheduling["appointmentStatus"].value,
          appointmentStatus
        ),
        isReminder: sendReminder,
        isReminderBasedOnApptStartTime: appStartTimeCheckbox,
        companyCategoryIds: scheduling["company"].map((item) => item.Id),
        storeIds: scheduling["store"].map((item) => item.Id),
        marketingDmaIds: scheduling["dma"].map((item) => item.Id),
        stateIds: scheduling["state"].map((item) => item.Id),
        isSendSms: sendSms,
        isSendEmail: sendEmail,
        delayTime: getDelayTime(delayTime, delayFlag),
        smsContent: onlySms
          ? encodeStringToHTML(schedulingSendSms["smsContent"].value)
          : "",
        smsContentVariables: sendSmsVariableAsPayload(
          schedulingSendSms,
          onlySms
        ),
        brandMappings: isOnlySmsReminder
          ? []
          : getBrandMappingsOrders(
              scheduling["brand"],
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
      const result = await AddSchedulerService(data);
      handleClose();
      showSnackBar(
        result.data.SuccessMessage,
        SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
      );
      refreshData(fetchData);
    } catch (err: any) {
      const message = getErrorMessage(err);
      showSnackBar(message, SNACKBAR_COLOR_TYPE.ERROR as AlertColor);
    }
  };

  const handleOnEdit = async () => {
    let onlySms = sendSms && !isSmsReminder(sendSms, sendEmail, sendReminder);

    let hasError = checkAppointmentStatus(
      scheduling,
      setScheduling,
      setAppointmentTypeError,
      onlySms,
      schedulingSendSms,
      setSchedulingSendSms,
      sendEmail,
      sendReminder,
      schedulingReminderArray,
      setSchedulinReminderArray,
      showErrorMessage
    );
    const isOnlySmsReminder = onlyReminderForSms(
      sendReminder,
      sendSms,
      sendEmail
    );
    let noErrorRelatedToSmsReminder = true;
    let noErrorRelatedToSmsAndEmailReminder = true;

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
    if (!hasError) return;
    if (!(noErrorRelatedToSmsReminder && noErrorRelatedToSmsAndEmailReminder))
      return;

    try {
      const data = {
        appointmentTypeIds: scheduling["appointmentType"].map(
          (item) => item.Id
        ),
        appointmentStatusId: getIdByLabelName(
          scheduling["appointmentStatus"].value,
          appointmentStatus
        ),
        isReminder: sendReminder,
        isReminderBasedOnApptStartTime: appStartTimeCheckbox,
        companyCategoryIds: scheduling["company"].map((item) => item.Id),
        storeIds: scheduling["store"].map((item) => item.Id),
        marketingDmaIds: scheduling["dma"].map((item) => item.Id),
        stateIds: scheduling["state"].map((item) => item.Id),
        isSendSms: sendSms,
        isSendEmail: sendEmail,
        delayTime: getDelayTime(delayTime, delayFlag),
        smsContent: onlySms
          ? encodeStringToHTML(schedulingSendSms["smsContent"].value)
          : "",
        smsContentVariables: sendSmsVariableAsPayload(
          schedulingSendSms,
          onlySms
        ),
        brandMappings: isOnlySmsReminder
          ? []
          : getBrandMappingsOrders(
              scheduling["brand"],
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
        patientCommunicationId: Id,
      };
      const result = await UpdateSchedulerService(data);
      handleClose();
      showSnackBar(
        result.data.SuccessMessage,
        SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
      );
      refreshData(fetchData);
    } catch (err: any) {
      const message = getErrorMessage(err);
      showSnackBar(message, SNACKBAR_COLOR_TYPE.ERROR as AlertColor);
    }
  };

  const handleChangeAppstartTime = () => {
    setAppStartTimeCheckbox((prev) => !prev);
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
              title={getModalTitle(action, "Scheduling")}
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
              {schedulerFields.map(
                ({ keyName, label, required, isMultiple, isDropdown }, idx) =>
                  isDropdown ? (
                    <Grid key={idx} item xs={12} md={6}>
                      <Dropdown
                        label={label}
                        value={scheduling["appointmentStatus"].value}
                        list={appointmentStatus}
                        showLabel={true}
                        handleChange={(e) =>
                          handleChangeOrderDropdown(e, "appointmentStatus")
                        }
                        width="98%"
                        error={scheduling["appointmentStatus"].error}
                      />
                    </Grid>
                  ) : (
                    <Grid key={idx} item xs={12} md={6}>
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
                          appointmentType
                        )}
                        keyName={keyName}
                        value={
                          scheduling[
                            keyName as keyof MyAccountOnlyMultiselectDataDTO
                          ]
                        }
                        required={required}
                        error={
                          keyName === "appointmentType"
                            ? appointmentTypeError
                            : ""
                        }
                      />
                    </Grid>
                  )
              )}
              <Grid item xs={12} md={6}>
                <AutocompleteComp
                  loading={loading}
                  storeInputValue={storeInputValue}
                  store={scheduling["store"]}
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
              {!sendReminder && (
                <Box>
                  <BasicCheckbox
                    checked={delayFlag}
                    setChecked={setDelayFlag}
                    handleChange={handleChangeDelayTime}
                    label={"Delay Time?"}
                  />
                </Box>
              )}
            </Box>
            <Box>
              {delayFlag && !sendReminder && (
                <Daycuttoff
                  value={delayTime}
                  handleChangeTime={handleChangeForDelayTime}
                />
              )}
              {sendSms && !isSmsReminder(sendSms, sendEmail, sendReminder) && (
                <SendSmsMyAccount
                  myAccountSendSms={schedulingSendSms}
                  setMyAccountSendSms={setSchedulingSendSms}
                  smsVariables={smsVariables}
                  showDivider={sendEmail || sendReminder}
                />
              )}
              {sendEmail && sendReminder === false && (
                <SendEmailMyAccount
                  brands={scheduling["brand"]}
                  setScheduling={setScheduling}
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
                  />
                )
              )}
              {sendReminder && schedulingReminderArray.length > 0 && (
                <Box data-testid="appstart-time" sx={{ ml: 1 }}>
                  <BasicCheckbox
                    checked={appStartTimeCheckbox}
                    setChecked={setAppStartTimeCheckbox}
                    handleChange={handleChangeAppstartTime}
                    label={"Based on Appointment Time?"}
                  />
                </Box>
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

export default SchedulingModal;
