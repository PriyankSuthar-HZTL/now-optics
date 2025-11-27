import {
  AlertColor,
  AutocompleteInputChangeReason,
  Box,
  Button,
  Grid,
  Modal,
  SelectChangeEvent,
} from "@mui/material";
import React, { SyntheticEvent, useEffect, useState } from "react";
import styles from "../orderCommunication/AddOrder.module.scss";
import Image from "next/image";
import Header from "../common/header/Header";
import CrossIcon from "../../../../assets/Images/icons/crossIcon(notAvailable).svg";
import BasicCheckbox from "../checkbox/BasicCheckbox";
import AutocompleteComp from "../myAccount/AutocompleteComp";
import Dropdown from "../common/dropdown/Dropdown";
import MultiSelect from "../common/multiselect/MultiSelect";
import {
  AddOrderReminderArrayProps,
  AddOrderReminderProps,
  ListDataProps,
  RxRenewalOnlyMultiselectDataDTO,
  SendSmsMyAccountDataDTO,
  SmsReminderProps,
} from "@/types/patientCommunication.types";
import { useDebounce } from "@/hooks/useDebounce";
import { useSnackBar } from "@/contexts/SnackbarContext";
import useSmsReminder from "@/hooks/useSmsReminder";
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
  checkEasyReorder,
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
import { initialStateForSmsReminder } from "@/constants/scheduler.constants";
import { SNACKBAR_COLOR_TYPE } from "@root/host/src/constants/common.constants";


import SendSmsMyAccount from "../sendSms/SendSmsMyAccount";
import SendEmailMyAccount from "../sendSms/SendEmailMyAccount";
import SendReminderOnlySms from "../sendReminder/SendReminderOnlySms";
import SendReminderScheduling from "../sendReminder/SendReminderScheduling";
import { getDropDownDataForMyaccount } from "@/utils/getDropDownDataByKey";
import { EasyReorderFormFields } from "@/constants/easyReorder.constants";
import {
  DropDownListDTO,
  EasyReorderDataDTO,
  EasyReorderPayload,
} from "@/types/easyReorder.types";
import {
  AddEasyReorder,
  GetEasyReorderDataForEdit,
  UpdateEasyReorder,
} from "@/service/easyReorder.service";

const EasyReorderModal = (props: {
  open: boolean;
  handleClose: () => void;
  Id: number;
  fetchData?: () => Promise<void>;
  action: string;
}) => {
  const { open, handleClose } = props;
  const [store, setStore] = useState<ListDataProps[]>([]);
  const [storeInputValue, setStoreInputValue] = useState<string>("");
  const debouncedStorInputValue = useDebounce<string>(storeInputValue, 1000);
  const [loading, setLoading] = useState<boolean>(false);
  const [sendEmail, setSendEmail] = useState(false);
  const [sendSms, setSendSms] = useState(false);
  const [sendReminder, setSendReminder] = useState(false);
  //All dropdwon state
  const [smsVariables, setSmsVariables] = useState<ListDataProps[]>([]);
  const [brand, setBrand] = useState<ListDataProps[]>([]);
  const [dma, setDma] = useState<ListDataProps[]>([]);
  const [state, setState] = useState<ListDataProps[]>([]);
  const [company, setCompany] = useState<ListDataProps[]>([]);
  const [dropdownList, setDropdownList] = useState<DropDownListDTO>({
    otherType: [],
    subscriptionStatus: [],
    AutomaticCancelledReason: [],
  });
  const [easyReorderSendSms, setEasyReorderSendSms] =
    useState<SendSmsMyAccountDataDTO>({
      smsContent: {
        value: "",
        error: "",
      },
      smsVariables: [],
    }); //schedulingSendSms

  const [easyReorderForm, setEasyReorderForm] = useState<EasyReorderDataDTO>({
    otherType: {
      value: "",
      error: "",
    },
    subscriptionStatus: {
      value: "",
      error: "",
    },
    AutomaticCancelledReason: {
      value: "",
      error: "",
    },
    brand: [],
    state: [],
    store: [],
    dma: [],
    company: [],
  });
  const [schedulingReminderArray, setSchedulinReminderArray] = useState<
    AddOrderReminderArrayProps[]
  >([]);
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

  const handleChangeMultiselectDropDown = (
    newValue: ListDataProps[],
    keyName: string
  ) => {
    setEasyReorderForm((prevState) => ({
      ...prevState,
      [keyName]: newValue,
    }));
    if (
      keyName === "brand" &&
      newValue.length < easyReorderForm["brand"].length
    ) {
      if (newValue.length == 0) setSchedulinReminderArray([]);
      else {
        const lastObject =
          easyReorderForm["brand"][easyReorderForm["brand"].length - 1];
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
    if (
      keyName === "subscriptionStatus" &&
      value !== "Cancelled" &&
      easyReorderForm["AutomaticCancelledReason"].value !== ""
    ) {
      setEasyReorderForm((prevState) => ({
        ...prevState,
        ["AutomaticCancelledReason"]: {
          value: "",
          error: "",
        },
      }));
    }
    setEasyReorderForm((prevState) => ({
      ...prevState,
      [keyName]: {
        value: value,
        error: "",
      },
    }));
  };
  const fetchDropDownData = async () => {
    //API call to fetch all dropdown data
    try {
      const result = await Promise.all([
        GetCommunicationType("EasyReorderPatientCommunicationOtherType"),
        GetBrandDropdown(),
        GetMarketingDropdown(),
        GetCountryDropdown("USA"),
        GetCompanyDropdown(),
        GetCommunicationType("EasyReorderSmsVariables"),
        GetCommunicationType(
          "EasyReorderPatientCommunicationAutomaticCancellationReason"
        ),
        GetCommunicationType(
          "OrderSubscriptionStatusType"
        ),
      ]);
      setBrand(result[1].data.Result);
      setDma(result[2].data.Result);
      setState(result[3].data.Result);
      setCompany(result[4].data.Result);
      setSmsVariables(result[5].data.Result);
      setDropdownList({
        otherType: result[0].data.Result,
        subscriptionStatus: result[7].data.Result.filter(
          (item: ListDataProps) => item.Description !== "Pending"),
        AutomaticCancelledReason: result[6].data.Result,
      });
      let updateDataResult = null;
      if (props.Id > 0) {
        updateDataResult = await GetEasyReorderDataForEdit(props.Id);
      }
      if (
        props.action === "edit" &&
        props.Id > 0 &&
        updateDataResult !== null
      ) {
        setSendEmail(updateDataResult.data.Result.IsEmail);
        setSendSms(updateDataResult.data.Result.IsSms);
        setSendReminder(updateDataResult.data.Result.IsReminder);
        setEasyReorderForm({
          company: getDemographicFieldsData(
            result[4].data.Result,
            updateDataResult?.data?.Result?.CompanyCategoryList
          ),
          brand: getDemographicBrandsField(
            result[1].data.Result,
            updateDataResult?.data?.Result?.BrandList
          ),
          dma: getDemographicFieldsData(
            result[2].data.Result,
            updateDataResult?.data?.Result?.Dma
          ),
          state: getDemographicFieldsData(
            result[3].data.Result,
            updateDataResult?.data?.Result?.StateList
          ),
          store: updateDataResult?.data?.Result?.Stores,
          otherType: getAppointmentStatus(
            result[0].data.Result,
            updateDataResult?.data?.Result?.OtherTypeId
          ),
          subscriptionStatus: getAppointmentStatus(
            result[7].data.Result,
            updateDataResult?.data?.Result?.SubscriptionStatusId
          ),
          AutomaticCancelledReason: getAppointmentStatus(
            result[6].data.Result,
            updateDataResult?.data?.Result?.AutomaticCancelledReasonId
          ),
        });
        setEasyReorderSendSms({
          smsContent: {
            value: updateDataResult?.data?.Result?.SmsContent,
            error: "",
          },
          smsVariables: maintainOrderForSmsVariables(
            result[5].data.Result,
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
                result[5].data.Result,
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
            result[1].data.Result,
            updateDataResult?.data?.Result?.BrandList
          );
          mapToBrandList.length === 0
            ? setSchedulinReminderArray([])
            : setSchedulinReminderArray([{ data: mapToBrandList }]);
          if (updateDataResult.data.Result.IsReminder) {
            const temp = updateBrandForReminder(
              updateDataResult.data.Result.BrandList,
              result[1].data.Result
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

  useEffect(() => {
    fetchDropDownData();
  }, []);

  useEffect(() => {
    fetchStore();
  }, [debouncedStorInputValue]);

  const generatePayload = (onlySms: boolean, isOnlySmsReminder: boolean) => {
    const selectedType = dropdownList.otherType.find(
      (obj) => obj.Description === easyReorderForm.otherType.value
    );

    const SubscriptionStatusId = dropdownList.subscriptionStatus.find(
      (obj) => obj.Description === easyReorderForm.subscriptionStatus.value
    );
    const AutomaticCancelledReasonId =
      dropdownList.AutomaticCancelledReason.find(
        (obj) =>
          obj.Description === easyReorderForm.AutomaticCancelledReason.value
      );
    if (!SubscriptionStatusId) {
      showSnackBar(
        "Subscription Status not found",
        SNACKBAR_COLOR_TYPE.ERROR as AlertColor
      );
      return;
    }
    const data: EasyReorderPayload = {
      OtherTypeId: selectedType?.Id || null,
      SubscriptionStatusId: SubscriptionStatusId?.Id,
      AutomaticCancelledReasonId: AutomaticCancelledReasonId?.Id || null,
      isReminder: sendReminder,
      isSendSms: sendSms,
      isSendEmail: sendEmail,
      companyCategoryIds: easyReorderForm.company.map((item) => item.Id),
      storeIds: easyReorderForm.store.map((item) => item.Id),
      marketingDmaIds: easyReorderForm.dma.map((item) => item.Id),
      stateIds: easyReorderForm.state.map((item) => item.Id),
      smsContent: onlySms
        ? encodeStringToHTML(easyReorderSendSms["smsContent"]?.value)
        : "",
      smsContentVariables: sendSmsVariableAsPayload(
        easyReorderSendSms,
        onlySms
      ),
      brandMappings: isOnlySmsReminder
        ? []
        : getBrandMappingsOrders(
            easyReorderForm["brand"],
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

    let hasNoError = checkEasyReorder(
      easyReorderForm,
      setEasyReorderForm,
      onlySms,
      easyReorderSendSms,
      setEasyReorderSendSms,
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
      const result = await AddEasyReorder(data);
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

  const showErrorMessage = (message: string) => {
    showSnackBar(message, SNACKBAR_COLOR_TYPE.ERROR as AlertColor);
  };

  const handleOnEdit = async () => {
    let onlySms = sendSms && !isSmsReminder(sendSms, sendEmail, sendReminder);
    let hasNoError = checkEasyReorder(
      easyReorderForm,
      setEasyReorderForm,
      onlySms,
      easyReorderSendSms,
      setEasyReorderSendSms,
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
        data["Id"] = props.Id;
        const result = await UpdateEasyReorder(data);
        handleClose();
        refreshData(props.fetchData);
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

  return (
    <div>
      <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <div className={styles.modalRoot}>
          <div className={styles.positionRelative}>
            <Header
              title={
                props.action === "edit"
                  ? "Edit Reorder & Save"
                  : "Add New Reorder & Save"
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
          </div>
          <Box className={styles.modalInner}>
            <Grid sx={{ mt: 1.5 }} spacing={2} container>
              <Grid item xs={12} md={6}>
                <Dropdown
                  label={"Subscription Status"}
                  value={easyReorderForm.subscriptionStatus.value}
                  list={dropdownList.subscriptionStatus}
                  showLabel={true}
                  handleChange={(e) => {
                    handleChangeDropdown(e, "subscriptionStatus");
                  }}
                  width="98%"
                  error={easyReorderForm.subscriptionStatus.error}
                />
              </Grid>
              {easyReorderForm.subscriptionStatus.value === "Cancelled" && (
                <Grid item xs={12} md={6}>
                  <Dropdown
                    label={"Automatic Subscription Cancelled Reason"}
                    value={easyReorderForm.AutomaticCancelledReason.value}
                    list={dropdownList.AutomaticCancelledReason}
                    showLabel={true}
                    handleChange={(e) => {
                      handleChangeDropdown(e, "AutomaticCancelledReason");
                    }}
                    width="98%"
                    error={easyReorderForm.AutomaticCancelledReason.error}
                    isMandatory={false}
                  />
                </Grid>
              )}
              <Grid item xs={12} md={6}>
                <Dropdown
                  label={"Other Type"}
                  value={easyReorderForm.otherType.value}
                  list={dropdownList.otherType}
                  showLabel={true}
                  handleChange={(e) => {
                    handleChangeDropdown(e, "otherType");
                  }}
                  width="98%"
                  isMandatory={false}
                  error={easyReorderForm.otherType.error}
                />
              </Grid>
              {EasyReorderFormFields.map((field, idx) => {
                const { keyName, label, isMultiple } = field;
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
                        easyReorderForm[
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
                  store={easyReorderForm["store"]}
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
                  myAccountSendSms={easyReorderSendSms}
                  setMyAccountSendSms={setEasyReorderSendSms}
                  smsVariables={smsVariables}
                  showDivider={sendEmail || sendReminder}
                />
              )}
              {sendEmail && sendReminder === false && (
                <SendEmailMyAccount
                  brands={easyReorderForm["brand"]}
                  setEasyReorder={setEasyReorderForm}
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
                  noNegativeReminder={false}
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
                    noNegativeReminder={false}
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
        </div>
      </Modal>
    </div>
  );
};

export default EasyReorderModal;
