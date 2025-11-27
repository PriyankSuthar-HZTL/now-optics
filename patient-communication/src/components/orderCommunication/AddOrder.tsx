import React, { useState, useEffect, SyntheticEvent } from "react";
import {
  Box,
  Button,
  Grid,
  Modal,
  SelectChangeEvent,
  AlertColor,
  AutocompleteInputChangeReason,
} from "@mui/material";
import BasicCheckbox from "../checkbox/BasicCheckbox";
import SendSms from "../sendSms/SendSms";
import SendEmail from "../sendEmail/SendEmail";
import Header from "../common/header/Header";
import Dropdown from "../common/dropdown/Dropdown";
import CrossIcon from "../../../../assets/Images/icons/crossIcon(notAvailable).svg";
import {
  AddDemographicProps,
  AddOrderMultiselectDataDTO,
  AddOrderReminderArrayProps,
  AddOrderReminderProps,
  ListDataProps,
  OrderDataDTO,
  OrderPayload,
  OrderPayloadForEdit,
  SendSmsDTO,
  SingleReminder,
} from "@/types/patientCommunication.types";
import { addOrderFormFields } from "@/constants/addOrderForm.constants";
import styles from "./AddOrder.module.scss";
import MultiSelect from "../common/multiselect/MultiSelect";
import SendReminderScheduling from "../sendReminder/SendReminderScheduling";
import Image from "next/image";
import {
  GetAllOrderStatusCode,
  GetAllOrderType,
  GetBrandDropdown,
  GetCommunicationType,
  GetCompanyDropdown,
  GetCountryDropdown,
  GetMarketingDropdown,
  GetStoreDropdown,
} from "@root/host/src/service/common.service";
import { useDebounce } from "@/hooks/useDebounce";
import { useSnackBar } from "@/contexts/SnackbarContext";
import { getDropDownDataForOrder } from "@/utils/getDropDownDataByKey";
import {
  addBrandForReminder,
  allCheckboxTrue,
  checkOrderRequiredFields,
  createAddorderPayload,
  createAddorderPayloadForEdit,
  getAppropiateError,
  getErrorMessage,
  getLastItem,
  getSmsBrandMappingForPayload,
  isSmsReminder,
  onlyReminderForSms,
  refreshData,
  removeBrandForReminder,
  stateUpdateForEditOrder,
  validationForIsOnlySmsReminder,
} from "@/utils/helpers";
import {
  AddOrderService,
  GetOrderDataForEdit,
  UpdateOrderData,
} from "@/service/patientCommunication.service";
import Daycuttoff from "./Daycuttoff";
import { SNACKBAR_COLOR_TYPE } from "@root/host/src/constants/common.constants";
import AutocompleteComp from "../myAccount/AutocompleteComp";
import useSmsReminder from "@/hooks/useSmsReminder";
import SendReminderOnlySms from "../sendReminder/SendReminderOnlySms";

function AddOrder(props: AddDemographicProps) {
  const { open, handleClose, Id, action, fetchData } = props;
  const [sendEmail, setSendEmail] = useState(false);
  const [sendSms, setSendSms] = useState(false);
  const [sendRemindar, setSendRemindar] = useState(false);
  const [dayCutOffTime, setDayCutOffTime] = useState<boolean>(false);
  const [delayFlag, setDelayFlag] = useState<boolean>(false);
  const [dontCheckCurrentStatusFlag, setDontCheckCurrentStatusFlag] =
    useState<boolean>(false);

  const [orderData, setOrderData] = useState<OrderDataDTO>({
    orderStatus: {
      value: "",
      error: "",
    },
    orderType: {
      value: "",
      error: "",
    },
    orderSource: [],
    shippingMode: [],
    orderJobType: [],
    company: [],
    dma: [],
    state: [],
    brand: [],
    store: [],
    contactRxRejectionReason: [],
  });
  const [brand, setBrand] = useState<ListDataProps[]>([]);
  const [dma, setDma] = useState<ListDataProps[]>([]);
  const [state, setState] = useState<ListDataProps[]>([]);
  const [store, setStore] = useState<ListDataProps[]>([]);
  const [company, setCompany] = useState<ListDataProps[]>([]);
  const [orderType, setOrderType] = useState<ListDataProps[]>([]);
  const [orderStatus, setOrderStatus] = useState<ListDataProps[]>([]);
  const [orderJobType, setOrderJobType] = useState<ListDataProps[]>([]);
  const [orderSource, setOrderSource] = useState<ListDataProps[]>([]);
  const [shippingMode, setShippingMode] = useState<ListDataProps[]>([]);
  const [smsVariables, setSmsVariables] = useState<ListDataProps[]>([]);
  const [contactRxRejectionReasion, setContactRxRejectionReasion] = useState<
    ListDataProps[]
  >([]);
  const [rejectedOrderFlag, setRejectedOrderFlag] = useState<boolean>(false);
  const [sendSmsData, setSendSmsData] = useState<SendSmsDTO>({
    smsContent: {
      value: "",
      error: "",
    },
    smsContentTwo: {
      value: "",
      error: "",
    },
    smsVariable: [],
    smsVariableTwo: [],
  });
  const [storeInputValue, setStoreInputValue] = useState<string>("");
  const debouncedStorInputValue = useDebounce<string>(storeInputValue, 1000);
  const [loading, setLoading] = useState<boolean>(false);
  const [dayCutOffTimeValue, setDayCutOffTimeValue] = useState<SingleReminder>({
    hours: "00",
    mins: "00",
  });
  const [delayTime, setDelayTime] = useState<SingleReminder>({
    hours: "00",
    mins: "00",
  });
  const [orderJobTypeError, setOrderJobTypeError] = useState<string>("");
  const [orderSourceError, setOrderSourceError] = useState<string>("");
  const [shippingModeError, setShippingModeError] = useState<string>("");
  const [contactRxRejectionReasonError, setContactRxRejectionReasonError] =
    useState<string>("");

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

  const [schedulingReminderArray, setSchedulinReminderArray] = useState<
    AddOrderReminderArrayProps[]
  >([]);

  const handleChangeEmail = (event: React.ChangeEvent<HTMLInputElement>) => {
    let flag = event.target.checked;
    setSendEmail(flag);
    if (flag === false && sendRemindar === true) {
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
    setDayCutOffTime(false);
  };

  const handleChangeSms = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSendSms(event.target.checked);
  };

  const handleChangeRemindar = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSendRemindar(event.target.checked);
    if (sendEmail == false && sendSms == true && event.target.checked == true) {
      if (smsReminders.length == 0) {
        setSmsReminders([{ sign: "+", mins: "10" }]);
      }
    }
    setDelayFlag(false);
  };

  const handleChangeCuttoffTime = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    setDayCutOffTime(event.target.checked);
  };

  const handleChangeRejectOrder = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    if (!event.target.checked) {
      setOrderData((prev) => ({
        ...prev,
        contactRxRejectionReason: [],
      }));
    }
    setRejectedOrderFlag(event.target.checked);
  };

  const handleChangeDelayTime = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    setDelayFlag(event.target.checked);
  };

  const handleCheckStatusFlag = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    setDontCheckCurrentStatusFlag(event.target.checked);
  };

  const handleChangeOrderDropdown = (
    event: SelectChangeEvent<string>,
    keyName: string
  ) => {
    const {
      target: { value },
    } = event;
    setOrderData((prev) => ({
      ...prev,
      [keyName]: {
        value,
        error: "",
      },
    }));
    if (keyName === "orderType") {
      setOrderJobTypeError("");
      if (value !== "Spectacle") {
        setOrderData((prev) => ({
          ...prev,
          orderJobType: [],
        }));
      }
    }
  };

  const handleChangeMultiselectDropDown = (
    newValue: ListDataProps[],
    keyName: string
  ) => {
    setOrderData((prev) => ({
      ...prev,
      [keyName]: newValue,
    }));
    if (
      keyName === "orderJobType" &&
      newValue.length > 0 &&
      orderJobTypeError !== ""
    ) {
      setOrderJobTypeError("");
    }
    if (
      keyName === "orderSource" &&
      newValue.length > 0 &&
      orderSourceError !== ""
    ) {
      setOrderSourceError("");
    }
    if (
      keyName === "shippingMode" &&
      newValue.length > 0 &&
      shippingModeError !== ""
    ) {
      setShippingModeError("");
    }
    if (
      keyName === "contactRxRejectionReason" &&
      newValue.length > 0 &&
      contactRxRejectionReasonError !== ""
    ) {
      setContactRxRejectionReasonError("");
    }
    if (keyName === "brand" && newValue.length < orderData["brand"].length) {
      if (newValue.length == 0) setSchedulinReminderArray([]);
      else {
        const lastObject = getLastItem(orderData["brand"], newValue);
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

  const fetchDropdownData = async () => {
    try {
      const result = (await Promise.all([
        GetAllOrderStatusCode(),
        GetAllOrderType(),
        GetCommunicationType("OrderJobType"),
        GetCommunicationType("OrderSourceType"),
        GetCommunicationType("OrderGroupShippingMode"),
        GetCompanyDropdown(),
        GetBrandDropdown(),
        GetMarketingDropdown(),
        GetCountryDropdown("USA"),
        GetCommunicationType("OrderSmsVariables"),
        GetCommunicationType("ContactRxRejectionReason"),
      ])) as any[];
      setOrderStatus(result[0].data.Result);
      setOrderType(result[1].data.Result);
      setOrderJobType(result[2].data.Result);
      setOrderSource(result[3].data.Result);
      setShippingMode(result[4].data.Result);
      setCompany(result[5].data.Result);
      setBrand(result[6].data.Result);
      setDma(result[7].data.Result);
      setState(result[8].data.Result);
      setSmsVariables(result[9].data.Result);
      setContactRxRejectionReasion(result[10].data.Result);
      if (Id > 0 && action === "edit") {
        const res = await GetOrderDataForEdit(Id);
        stateUpdateForEditOrder(
          res,
          setOrderData,
          setSendSmsData,
          setSchedulinReminderArray,
          setSendEmail,
          setSendRemindar,
          setSendSms,
          setDelayTime,
          setDontCheckCurrentStatusFlag,
          setDayCutOffTimeValue,
          setDelayFlag,
          setDayCutOffTime,
          setSmsReminders,
          result[9],
          result[3],
          result[4],
          result[5],
          result[6],
          result[7],
          result[8],
          result[2],
          result[1],
          result[0],
          result[10],
          setSmsAndEmailReminderData,
          setSmsData
        );
        res?.data?.Result?.IsForRejectedOrder && setRejectedOrderFlag(true);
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

  const handleChangeForCuttoffTime = (
    e: SelectChangeEvent<string>,
    key: string
  ) => {
    const {
      target: { value },
    } = e;
    setDayCutOffTimeValue((prev) => ({ ...prev, [key]: value }));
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

  const handleClickOnSave = () => {
    let onlySms = sendSms && !isSmsReminder(sendSms, sendEmail, sendRemindar);
    const isOnlySmsReminder = onlyReminderForSms(
      sendRemindar,
      sendSms,
      sendEmail
    );
    let rejectionOrderFlag = rejectedOrderFlag && showRejectedOrder();
    let hasNoError = checkOrderRequiredFields(
      orderData,
      setOrderData,
      onlySms,
      sendSmsData,
      setSendSmsData,
      sendEmail,
      sendRemindar,
      schedulingReminderArray,
      setSchedulinReminderArray,
      setOrderJobTypeError,
      setOrderSourceError,
      orderData["orderType"]?.value === "Spectacle",
      setShippingModeError,
      setContactRxRejectionReasonError,
      rejectionOrderFlag,
      showErrorMessage
    );
    let noErrorRelatedToSmsReminder = true;
    let noErrorRelatedToSmsAndEmailReminder = true;
    if (isOnlySmsReminder) {
      noErrorRelatedToSmsReminder = validationForIsOnlySmsReminder(
        smsData,
        setSmsData,
        true
      );
    }
    if (allCheckboxTrue(sendSms, sendEmail, sendRemindar)) {
      noErrorRelatedToSmsAndEmailReminder = validationForIsOnlySmsReminder(
        smsAndEmailReminderData,
        setSmsAndEmailReminderData,
        true
      );
    }
    if (!hasNoError) return;
    if (!(noErrorRelatedToSmsReminder && noErrorRelatedToSmsAndEmailReminder))
      return;

    const smsBrandMappingPayload = getSmsBrandMappingForPayload(
      isOnlySmsReminder,
      allCheckboxTrue(sendSms, sendEmail, sendRemindar),
      smsData,
      smsAndEmailReminderData,
      smsReminders,
      schedulingReminderArray
    );
    const data: OrderPayload = createAddorderPayload(
      orderData,
      sendRemindar,
      dayCutOffTime,
      dayCutOffTimeValue,
      sendSms,
      sendEmail,
      schedulingReminderArray,
      sendSmsData,
      delayTime,
      orderType,
      orderStatus,
      delayFlag,
      smsReminders,
      smsBrandMappingPayload,
      dontCheckCurrentStatusFlag
    );
    if (rejectionOrderFlag) {
      data.RejectionReasons = orderData["contactRxRejectionReason"]?.map(
        (item) => item.Id
      );
      data.IsForRejectedOrder = rejectedOrderFlag;
    }

    AddOrderService(data)
      .then((result) => {
        handleClose();
        showSnackBar(
          result.data.SuccessMessage,
          SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
        );
        refreshData(fetchData);
      })
      .catch((err) => {
        const message = getErrorMessage(err);
        showSnackBar(message, SNACKBAR_COLOR_TYPE.ERROR as AlertColor);
      });
  };

  const handleOnEdit = () => {
    let onlySms = sendSms && !isSmsReminder(sendSms, sendEmail, sendRemindar);
    const isOnlySmsReminder = onlyReminderForSms(
      sendRemindar,
      sendSms,
      sendEmail
    );
    let rejectionOrderFlag = rejectedOrderFlag && showRejectedOrder();
    let hasNoError = checkOrderRequiredFields(
      orderData,
      setOrderData,
      onlySms,
      sendSmsData,
      setSendSmsData,
      sendEmail,
      sendRemindar,
      schedulingReminderArray,
      setSchedulinReminderArray,
      setOrderJobTypeError,
      setOrderSourceError,
      orderData["orderType"]?.value === "Spectacle",
      setShippingModeError,
      setContactRxRejectionReasonError,
      rejectionOrderFlag,
      showErrorMessage
    );
    let noErrorRelatedToSmsReminder = true;
    let noErrorRelatedToSmsAndEmailReminder = true;
    if (isOnlySmsReminder) {
      noErrorRelatedToSmsReminder = validationForIsOnlySmsReminder(
        smsData,
        setSmsData,
        true
      );
    }
    if (allCheckboxTrue(sendSms, sendEmail, sendRemindar)) {
      noErrorRelatedToSmsAndEmailReminder = validationForIsOnlySmsReminder(
        smsAndEmailReminderData,
        setSmsAndEmailReminderData,
        true
      );
    }
    if (!hasNoError) return;
    if (!(noErrorRelatedToSmsReminder && noErrorRelatedToSmsAndEmailReminder))
      return;
    const smsBrandMappingPayload = getSmsBrandMappingForPayload(
      isOnlySmsReminder,
      allCheckboxTrue(sendSms, sendEmail, sendRemindar),
      smsData,
      smsAndEmailReminderData,
      smsReminders,
      schedulingReminderArray
    );
    const data: OrderPayloadForEdit = createAddorderPayloadForEdit(
      orderData,
      sendRemindar,
      dayCutOffTime,
      dayCutOffTimeValue,
      sendSms,
      sendEmail,
      schedulingReminderArray,
      sendSmsData,
      delayTime,
      orderType,
      orderStatus,
      Id,
      delayFlag,
      smsReminders,
      smsBrandMappingPayload,
      dontCheckCurrentStatusFlag
    );
    if (rejectionOrderFlag) {
      data.RejectionReasons = orderData["contactRxRejectionReason"]?.map(
        (item) => item.Id
      );
      data.IsForRejectedOrder = rejectedOrderFlag;
    }
    UpdateOrderData(data)
      .then((result) => {
        handleClose();
        showSnackBar(
          result.data.SuccessMessage,
          SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
        );
        refreshData(fetchData);
      })
      .catch((err: any) => {
        const message = getErrorMessage(err);
        showSnackBar(message, SNACKBAR_COLOR_TYPE.ERROR as AlertColor);
      });
  };

  const showRejectedOrder = (): boolean => {
    let isOrderSorceWeb = false;
    orderData["orderSource"].forEach((item) => {
      if (item?.Code === "Web") {
        isOrderSorceWeb = true;
      }
    });
    let isValidOrderStatus =
      orderData["orderStatus"]?.value ===
        "Cancel - Full Refund (After 2 Hrs)" ||
      orderData["orderStatus"]?.value === "Cancel - Full Refund (Within 2 Hrs)";

    return (
      isOrderSorceWeb &&
      isValidOrderStatus &&
      orderData["orderType"]?.value === "Contact Lens"
    );
  };

  useEffect(() => {
    fetchDropdownData();
  }, []);

  useEffect(() => {
    fetchStore();
  }, [debouncedStorInputValue]);

  return (
    <Box data-testid="add-order-component">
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
              title={action === "" ? "Add New" : "Update Order"}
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
              <Grid item xs={12} md={6}>
                <Dropdown
                  label={"Order Status"}
                  value={orderData["orderStatus"]?.value}
                  list={orderStatus}
                  showLabel={true}
                  handleChange={(e) =>
                    handleChangeOrderDropdown(e, "orderStatus")
                  }
                  width="98%"
                  error={orderData["orderStatus"].error}
                />
                {showRejectedOrder() && (
                  <Grid>
                    <BasicCheckbox
                      checked={rejectedOrderFlag}
                      setChecked={setRejectedOrderFlag}
                      handleChange={handleChangeRejectOrder}
                      label={"Rejected Orders"}
                    />
                  </Grid>
                )}
              </Grid>
              <Grid item xs={12} md={6}>
                <Dropdown
                  label={"Order Type"}
                  value={orderData["orderType"]?.value}
                  list={orderType}
                  showLabel={true}
                  handleChange={(e) =>
                    handleChangeOrderDropdown(e, "orderType")
                  }
                  width="98%"
                  error={orderData["orderType"].error}
                />
                {rejectedOrderFlag && (
                  <Grid>
                    <MultiSelect
                      label={"Rejection Reason"}
                      changeHandler={handleChangeMultiselectDropDown}
                      list={contactRxRejectionReasion}
                      keyName={"contactRxRejectionReason"}
                      value={orderData["contactRxRejectionReason"] || []}
                      disabled={!rejectedOrderFlag}
                      error={contactRxRejectionReasonError}
                      required={true}
                    />
                  </Grid>
                )}
              </Grid>
              {addOrderFormFields.map(({ keyName, label, required }, idx) => (
                <Grid key={idx} item xs={12} md={6}>
                  <MultiSelect
                    label={label}
                    changeHandler={handleChangeMultiselectDropDown}
                    list={getDropDownDataForOrder(
                      keyName,
                      brand,
                      state,
                      store,
                      dma,
                      company,
                      orderJobType,
                      orderSource,
                      shippingMode
                    )}
                    keyName={keyName}
                    value={
                      orderData[keyName as keyof AddOrderMultiselectDataDTO]
                    }
                    disabled={
                      keyName === "orderJobType"
                        ? orderData["orderType"]?.value === "Spectacle"
                          ? false
                          : true
                        : false
                    }
                    error={getAppropiateError(
                      keyName,
                      orderJobTypeError,
                      orderSourceError,
                      shippingModeError
                    )}
                    required={
                      keyName === "orderJobType"
                        ? orderData["orderType"]?.value === "Spectacle"
                          ? true
                          : false
                        : required
                    }
                  />
                </Grid>
              ))}
              <Grid item xs={12} md={6}>
                <AutocompleteComp
                  loading={loading}
                  storeInputValue={storeInputValue}
                  store={orderData["store"]}
                  handleChangeMultiselectDropDown={
                    handleChangeMultiselectDropDown
                  }
                  handleStoreInputChange={handleStoreInputChange}
                  options={store}
                  gridSize={12}
                />
              </Grid>
            </Grid>
            <Box>
              <Box sx={{ ml: 1, mt: 2, display: "flex" }}>
                <Box sx={{ mr: 3 }}>
                  <BasicCheckbox
                    checked={sendSms}
                    setChecked={setSendSms}
                    handleChange={handleChangeSms}
                    label={"Send SMS"}
                  />
                </Box>
                <Box sx={{ mr: 3 }}>
                  <BasicCheckbox
                    checked={sendEmail}
                    setChecked={setSendEmail}
                    handleChange={handleChangeEmail}
                    label={"Send Email"}
                  />
                </Box>
                <Box sx={{ mr: 3 }}>
                  <BasicCheckbox
                    checked={sendRemindar}
                    setChecked={setSendRemindar}
                    handleChange={handleChangeRemindar}
                    label={"Is Reminder?"}
                  />
                </Box>
                {!sendRemindar && (
                  <Box>
                    <BasicCheckbox
                      checked={delayFlag}
                      setChecked={setDelayFlag}
                      handleChange={handleChangeDelayTime}
                      label={"Delay Time?"}
                    />
                  </Box>
                )}
                {sendRemindar && (
                  <Box>
                    <BasicCheckbox
                      checked={dayCutOffTime}
                      setChecked={setDayCutOffTime}
                      handleChange={handleChangeCuttoffTime}
                      label={"Day Cut Off Time"}
                    />
                  </Box>
                )}
                <Box>
                  <BasicCheckbox
                    checked={dontCheckCurrentStatusFlag}
                    setChecked={setDontCheckCurrentStatusFlag}
                    handleChange={handleCheckStatusFlag}
                    label={"Do not check current status"}
                  />
                </Box>
              </Box>
            </Box>
            <Box>
              {dayCutOffTime && sendRemindar && (
                <Daycuttoff
                  value={dayCutOffTimeValue}
                  handleChangeTime={handleChangeForCuttoffTime}
                />
              )}
              {delayFlag && sendRemindar === false && (
                <Daycuttoff
                  value={delayTime}
                  handleChangeTime={handleChangeForDelayTime}
                />
              )}

              {sendSms && !isSmsReminder(sendSms, sendEmail, sendRemindar) && (
                <SendSms
                  sendSmsData={sendSmsData}
                  setSendSmsData={setSendSmsData}
                  list={smsVariables}
                  showDivider={sendEmail || sendRemindar}
                />
              )}
              {sendEmail && sendRemindar === false && (
                <SendEmail
                  brands={orderData["brand"]}
                  setOrderData={setOrderData}
                  showDivider={sendRemindar}
                />
              )}
              {onlyReminderForSms(sendRemindar, sendSms, sendEmail) ? (
                <SendReminderOnlySms
                  data={smsReminders}
                  handleDropDownChange={handleDropDownChange}
                  handleInputChange={handleInputChange}
                  increaseReminderCount={increaseReminderCount}
                  smsData={smsData}
                  smsVariables={smsVariables}
                  setSmsData={setSmsData}
                  removeReminderRecord={removeReminderRecord}
                  hasPartial={true}
                />
              ) : (
                sendRemindar && (
                  <SendReminderScheduling
                    schedulingReminder={schedulingReminderArray}
                    setSchedulinReminder={setSchedulinReminderArray}
                    scheduling={true}
                    showGridTemplate={
                      sendEmail ? sendEmail : !sendSms && sendEmail
                    }
                    smsData={smsAndEmailReminderData}
                    smsVariables={smsVariables}
                    setSmsData={setSmsAndEmailReminderData}
                    showTheSmsReminder={sendSms && sendRemindar}
                    hasPartial={true}
                  />
                )
              )}
            </Box>
          </Box>
          <Box sx={{ mt: 3 }}>
            {action === "" ? (
              <Button
                data-testid="save-btn"
                onClick={handleClickOnSave}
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

export default AddOrder;
