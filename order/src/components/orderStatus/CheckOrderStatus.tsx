import Image from "next/image";
import Link from "next/link";
import dayjs from "dayjs";
import dynamic from "next/dynamic";
import { FunctionComponent, useEffect, useState } from "react";

import i18n from "@root/host/src/language/i18n";
import earthIcon from "@root/assets/Images/icons/earth.svg";
import AddGTMEvent from "@root/host/src/utils/gtmEvent";
import questionIcon from "@root/assets/Images/icons/questionmark.svg";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import { getDetails } from "@root/host/src/utils/getSessionData";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { ERROR_MESSAGE } from "@root/host/src/constants/auth.constants";
import { GA_TAG_EVENTS } from "@root/host/src/constants/google-analytics.constants";
import { DesktopDatePicker, LocalizationProvider } from "@mui/x-date-pickers";
import { AlertColor, Button, Chip, TextField, Tooltip } from "@mui/material";
import {
  DATE_TIME_FORMAT_WITHOUT_TIMEZONE,
  phoneFormatRegex,
  weekdays,
} from "@root/host/src/constants/common.constants";
import {
  DATE_FORMAT,
  SNACKBAR_COLOR_TYPE,
} from "@root/host/src/constants/common.constants";
import {
  CustomTablePaginationDTO,
  GetQueryParamsType,
} from "@root/host/src/types/customTablePagination.types";
import {
  getLatesOrderStatus,
  getStoreDetails,
} from "@/service/checkOrderStatus.service";
import {
  CheckOrderStatusFormDTO,
  OrderStatusDTO,
} from "@/types/checkOrderStatus.types";

import style from "./CheckOrderStatus.module.scss";
import { getDefaultStoreNumberFromLocalStorage } from "@root/host/src/utils/common.utils";

const IconSVG = dynamic(() => import("host/IconSVG"), {
  ssr: false,
}) as FunctionComponent<IconDTO>;

const CustomTablePagination = dynamic(
  () => import("host/CustomTablePagination"),
  {
    ssr: false,
  }
) as React.FunctionComponent<CustomTablePaginationDTO>;

type HttpErrorMessage = { [x: number]: React.ReactNode };

const ERROR_MESSAGES_BASED_ON_HTTP_STATUS: HttpErrorMessage = {
  404: (
    <>
      Sign in to{" "}
      <Link href="/my-account" style={{ fontWeight: 700 }}>
        My Account
      </Link>{" "}
      to see your full order history.
    </>
  ),
};

const CheckOrderStatus = () => {
  const dobMinDate = new Date(
    dayjs().year() - 100,
    dayjs().month(),
    dayjs().date()
  );
  const { showSnackBar } = useSnackBar();
  const [statusPage, setStatusPage] = useState(false);
  const [loggedIn, setLoggedIn] = useState(false);
  const [orders, setOrders] = useState<OrderStatusDTO[]>([]);
  const [page, setPage] = useState<number>(0);
  const [ordersCount, setOrdersCount] = useState<number>(0);
  const [rowsPerPage, setRowsPerPage] = useState<number>(5);
  const [formValues, setFormValues] = useState<CheckOrderStatusFormDTO>({
    phoneOrder: {
      value: "",
      error: false,
      errorMessage: "",
    },
    dob: {
      value: null,
      error: false,
      errorMessage: "",
    },
  });

  const getOrderStatus = () => {
    const params: GetQueryParamsType = {
      pageNumber: page + 1,
      pageSize: rowsPerPage,
    };

    formValues.phoneOrder.value &&
      formValues.dob.value &&
      getLatesOrderStatus(
        formValues.phoneOrder.value,
        dayjs(formValues.dob.value).format(DATE_TIME_FORMAT_WITHOUT_TIMEZONE),
        params
      )
        .then((res) => {
          const results = res.data?.Result?.Results;
          results?.length > 0 &&
            AddGTMEvent({
              event: GA_TAG_EVENTS.CHECK_ORDER_STATUS,
              orderDOB: dayjs(formValues.dob.value).format(
                DATE_TIME_FORMAT_WITHOUT_TIMEZONE
              ),
              orderNumber: results[0]?.OrderNumber,
              orderTelephone: formValues.phoneOrder.value,
            });
          setOrders(results);
          setStatusPage(true);
          setPage(res.data?.Result?.CurrentPage - 1);
          setOrdersCount(res.data?.Result?.RowCount);
          window.scrollTo(0, 0);
        })
        .catch((err) => {
          const statusCode = err.response.status.toString();
          const httpErrorsKeys = Object.keys(
            ERROR_MESSAGES_BASED_ON_HTTP_STATUS
          );

          // When entering this if, custom messages will be displayed instead of the ones
          // retrieved from the API
          if (httpErrorsKeys.includes(statusCode) && !loggedIn) {
            showSnackBar(
              ERROR_MESSAGES_BASED_ON_HTTP_STATUS[statusCode],
              SNACKBAR_COLOR_TYPE.ERROR as AlertColor
            );
            return;
          }

          showSnackBar(
            err.response
              ? err.response.data.Error.Message
              : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
            SNACKBAR_COLOR_TYPE.ERROR as AlertColor
          );
        });
  };

  function handleCheckStatus(): void {
    const newFormValues = { ...formValues };
    if (!formValues.phoneOrder.value) {
      newFormValues.phoneOrder.error = true;
      newFormValues.phoneOrder.errorMessage =
        "Enter your full phone number including the area code, or your 8+ digit order number.";
    }
    if (!formValues.dob.value) {
      newFormValues.dob.error = true;
      newFormValues.dob.errorMessage = "Please enter a valid date of birth";
    }
    setFormValues(newFormValues);
    if (!newFormValues.phoneOrder.error && !newFormValues.dob.error) {
      getOrderStatus();
    }
  }

  useEffect(() => {
    getOrderStatus();
  }, [page, rowsPerPage]);

  const getSessionData = async () => {
    const session = await getDetails();
    if (session) {
      setLoggedIn(true);
    } else {
      setLoggedIn(false);
    }
  };

  useEffect(() => {
    getSessionData();
  }, []);

  const getWorkingHours = (storeId: number, Id: number) => {
    getStoreDetails(storeId?.toString())
      .then((res) => {
        const result = res.data?.Result;
        const WorkingHours = result?.WorkingHours;
        const newWorkingHours = WorkingHours.map((item: any) => {
          item.ScheduleDate = dayjs(item?.ScheduleDate).format("ddd");
          return item;
        });
        const completeWorkingHours = weekdays.map((weekday) => {
          const inputDate = newWorkingHours.find(
            (item: any) => item.ScheduleDate === weekday
          );
          if (inputDate) {
            return inputDate;
          } else {
            return {
              ScheduleDate: weekday,
              OpenAt: "00:00",
              CloseAt: "00:00",
            };
          }
        });

        const newOrders = orders?.map((order) => {
          if (order?.Id === Id) {
            return {
              ...order,
              WorkingHours: completeWorkingHours,
              showTimings: true,
            };
          }

          return { ...order };
        });
        setOrders(newOrders);
      })
      .catch((err) => {
        showSnackBar(
          err.response
            ? err.response.data.Error.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };

  const rowsPerPageChange = (rowsPerPage: number) => {
    setPage(0);
    setRowsPerPage(rowsPerPage);
  };

  const hideTiming = (Id: number) => {
    const newOrders = orders?.map((order) => {
      if (order?.Id === Id) {
        return {
          ...order,
          showTimings: false,
        };
      }

      return order;
    });
    setOrders(newOrders);
  };

  return (
    <div className={style.checkOrderStatusPageWrapper}>
      {!statusPage && (
        <div className={style.checkStatusPage}>
          <b>
            <h2 className={`iris_table_heading ${style.heading}`}>
              {i18n.t("ORDER_STATUS.CHECK_ORDER_STATUS")}
            </h2>
          </b>
          <p className={style.message}>
            {i18n.t("ORDER_STATUS.PLEASE_PROVIDE")}{" "}
            <b>{i18n.t("ORDER_STATUS.FOR_ORDERS")}</b>
          </p>
          <div className={style.formWrapper}>
            <div className={style.phoneOrderInputWrapper}>
              <p className={style.label}>
                {i18n.t("ORDER_STATUS.PHONE_OR_ORDER")}{" "}
                <Tooltip
                  arrow
                  componentsProps={{
                    tooltip: {
                      className: style.tooltip,
                    },
                  }}
                  placement="top"
                  title={i18n.t("ORDER_STATUS.YOU_CAN_FIND")}
                >
                  <Image
                    src={questionIcon}
                    alt="info"
                    width={16}
                    height={16}
                    style={{ cursor: "pointer" }}
                  />
                </Tooltip>
              </p>
              <TextField
                data-testid="orderNumberInput"
                value={formValues?.phoneOrder?.value}
                error={formValues?.phoneOrder?.error ? true : false}
                className={style.inputBox}
                helperText={
                  formValues?.phoneOrder?.error &&
                  i18n.t("ORDER_STATUS.ENTER_YOUR_FULL")
                }
                inputProps={{
                  maxLength: 13,
                  pattern: "^\\d+\\.?\\d+$",
                }}
                InputProps={{
                  classes: {
                    root: style.phoneOrderInput,
                    error: formValues?.phoneOrder?.error
                      ? style.phoneOrderInputError
                      : "",
                  },
                }}
                onChange={(e) => {
                  if (
                    isNaN(+e.target.value) ||
                    e.target.value.at(0) === "." ||
                    e.target.value.at(-1) === " " ||
                    e.target.value.at(0) === " "
                  ) {
                    return;
                  }
                  if (!e.target.value || e.target.value.length < 8) {
                    setFormValues({
                      ...formValues,
                      phoneOrder: {
                        value: e.target.value,
                        error: true,
                        errorMessage: i18n.t("ORDER_STATUS.ENTER_YOUR_FULL"),
                      },
                    });
                  } else {
                    setFormValues({
                      ...formValues,
                      phoneOrder: {
                        value: e.target.value,
                        error: false,
                        errorMessage: "",
                      },
                    });
                  }
                }}
              />
            </div>
            <div className={style.dobWrapper} data-testid="DOBWrapper">
              <p className={style.label}>{i18n.t("ORDER_STATUS.DOB")}</p>
              <LocalizationProvider dateAdapter={AdapterDayjs}>
                <DesktopDatePicker
                  minDate={dayjs(dobMinDate)}
                  maxDate={dayjs()}
                  onChange={(newValue) => {
                    if (
                      newValue &&
                      (!dayjs(newValue).isValid() ||
                        newValue > dayjs() ||
                        newValue < dayjs(dobMinDate))
                    ) {
                      setFormValues({
                        ...formValues,
                        dob: {
                          value: newValue,
                          error: true,
                          errorMessage: i18n.t("ORDER_STATUS.PLEASE_ENTER"),
                        },
                      });
                    } else {
                      setFormValues({
                        ...formValues,
                        dob: {
                          value: newValue,
                          error: false,
                          errorMessage: "",
                        },
                      });
                    }
                  }}
                  readOnly={false}
                  className={`${style.textInput} ${style.dobPicker}`}
                  slotProps={{
                    textField: {
                      fullWidth: true,
                      InputProps: {
                        classes: {
                          root: style.phoneOrderInput,
                          error: formValues?.dob?.error
                            ? style.phoneOrderInputError
                            : "",
                        },
                      },
                      error: formValues?.dob?.error,
                      helperText:
                        formValues.dob?.error && formValues.dob?.errorMessage,
                    },
                  }}
                />
              </LocalizationProvider>
            </div>
          </div>
          <Button
            className={style.checkStatusBtn}
            onClick={() => handleCheckStatus()}
            endIcon={
              <IconSVG
                width="8"
                height="11"
                viewBox="0 0 10 15"
                fill="none"
                name="arrow_right"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            }
          >
            {i18n.t("ORDER_STATUS.CHECK_STATUS")}
          </Button>

          {!loggedIn && (
            <p className={style.bottomMessage}>
              {i18n.t("ORDER_STATUS.YOU_CAN_ALSO")}{" "}
              <Link
                href="/my-account?isLogin=true"
                style={{
                  textDecoration: "underline",
                }}
              >
                {i18n.t("ORDER_STATUS.SIGN_IN")}
              </Link>{" "}
              {i18n.t("ORDER_STATUS.OR")}{" "}
              <Link
                href="/my-account"
                style={{
                  textDecoration: "underline",
                }}
              >
                {i18n.t("ORDER_STATUS.CREATE_AN")}
              </Link>{" "}
              {i18n.t("ORDER_STATUS.TO_SEE_ALL")}{" "}
            </p>
          )}
        </div>
      )}
      {statusPage && (
        <div className={style.orderStatusWrapper}>
          <div
            onClick={() => {
              setStatusPage(false);
              setFormValues({
                phoneOrder: {
                  value: "",
                  error: false,
                  errorMessage: "",
                },
                dob: {
                  value: null,
                  error: false,
                  errorMessage: "",
                },
              });
            }}
            className={style.header}
          >
            <IconSVG
              width="15"
              height="22"
              viewBox="0 0 30 30"
              fill="#7B7E7B"
              name="arrow_left_bold"
              className={style.backIcon}
            />
            <p>{i18n.t("ORDER_STATUS.CHECK_ANOTHER_ORDER")}</p>
          </div>
          {orders?.map((orderStatus) => {
            const openTime = orderStatus.OpenAt;
            const closeTime = orderStatus.CloseAt;
            const [openHours, OpenMinutes, openSeconds] = openTime
              .split(":")
              .map(Number);
            const [hours, minutes, seconds] = closeTime.split(":").map(Number);

            const close = new Date();
            const open = new Date();

            close.setHours(hours, minutes, seconds);
            open.setHours(openHours, OpenMinutes, openSeconds);

            const openTimeConverted = new Date(open);
            const closeTimeConverted = new Date(close);
            const currentTime = new Date();
            let statusMessage: string;
            if (
              !(
                currentTime >= openTimeConverted &&
                currentTime <= closeTimeConverted
              )
            ) {
              statusMessage = `Opens at ${new Date(
                `2023-01-01T${orderStatus?.OpenAt}`
              ).toLocaleTimeString("en-US", {
                hour: "numeric",
                minute: "numeric",
                hour12: true,
              })}`;
            } else {
              statusMessage = `Closes at ${new Date(
                `2023-01-01T${orderStatus?.CloseAt}`
              ).toLocaleTimeString("en-US", {
                hour: "numeric",
                minute: "numeric",
                hour12: true,
              })}`;
            }

            const secondaryNum = orderStatus?.PhoneNumber?.find(
              (phone: any) => phone?.Type === "Secondary"
            );

            return (
              <div className={style.statusPageWrapper} key={orderStatus?.Id}>
                <div className={style.headerContainer}>
                  <h2 className={style.description}>
                    {orderStatus?.IsPurchasedOnlineOrAtStore
                      ? i18n.t("ORDER_STATUS.PURCHASED_ONLINE")
                      : i18n.t("ORDER_STATUS.PURCHASED_AT_STORE")}{" "}
                    - {dayjs(orderStatus?.PurchasedDate).format(DATE_FORMAT)}
                  </h2>
                  <hr></hr>
                </div>
                <div className={style.summary}>
                  <p className={style.orderSummaryHeading}>
                    {i18n.t("ORDER_STATUS.ORDER_SUMMARY")}{" "}
                  </p>
                </div>
                <div className={style.orderDetailsContainer}>
                  <div className={style.imageContainer}>
                    {(orderStatus?.OrderCategory === "Warranty" ||
                      orderStatus?.OrderCategory === "Remake" ||
                      orderStatus?.OrderCategory === "Exchange") && (
                      <div
                        style={{
                          display: "flex",
                          justifyContent: "flex-end",
                          marginBottom: "10px",
                        }}
                      >
                        <Chip
                          label={orderStatus?.OrderCategory}
                          color="primary"
                        />
                      </div>
                    )}
                    <Image
                      src={orderStatus?.ProductImageUrl || ""}
                      alt="product"
                      width={200}
                      height={86}
                      className={style.productImage}
                      style={{
                        width: "100%",
                        height: "auto",
                        objectFit: "contain",
                      }}
                    />
                  </div>
                  <div>
                    <p>{orderStatus?.ProductName}</p>
                    {orderStatus?.ModelNumber && (
                      <p>
                        {i18n.t("ORDER_STATUS.MODEL")}{" "}
                        {orderStatus?.ModelNumber}
                      </p>
                    )}
                    {orderStatus?.OrderNumber && (
                      <p>
                        {i18n.t("ORDER_STATUS.ORDER")}{" "}
                        {orderStatus?.OrderNumber}
                      </p>
                    )}
                    {orderStatus?.BoxOf && (
                      <p>
                        {i18n.t("ORDER_STATUS.BOX_OF")} {orderStatus?.BoxOf}
                      </p>
                    )}
                    {orderStatus?.BoxQty && (
                      <p>
                        {i18n.t("ORDER_STATUS.BOX_QTY")} {orderStatus?.BoxQty}
                      </p>
                    )}
                  </div>
                  <div>
                    <p
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "5px",
                      }}
                    >
                      {orderStatus?.OrderStatus}{" "}
                      <Tooltip
                        arrow
                        componentsProps={{
                          tooltip: {
                            style: {
                              fontSize: "12px",
                              fontWeight: "normal",
                              lineHeight: "20px",
                              padding: "10px",
                              width: "250px",
                              opacity: "1",
                            },
                          },
                        }}
                        placement="top"
                        title={orderStatus?.OrderStatusToolTip}
                      >
                        <Image
                          src={questionIcon}
                          alt="info"
                          width={16}
                          height={16}
                          style={{ cursor: "pointer" }}
                        />
                      </Tooltip>
                    </p>
                    <p>
                      {i18n.t("ORDER_STATUS.EST_READY_DATE")}
                      {dayjs(orderStatus?.EstReadyDate).format(DATE_FORMAT)}
                    </p>
                    {secondaryNum?.PhoneNumber && (
                      <p className={style.phoneNumber}>
                        {secondaryNum?.PhoneNumber.replace(
                          phoneFormatRegex,
                          "($1) $2-$3"
                        )}
                      </p>
                    )}
                  </div>
                </div>
                {orderStatus?.AddressLine1 &&
                  orderStatus.StoreNumber.toString() !==
                    getDefaultStoreNumberFromLocalStorage().toString() && (
                    <div className={style.addressContainer}>
                      <p>{i18n.t("ORDER_STATUS.PICKUP_LOCATION")}</p>
                      <p>
                        {orderStatus?.BrandName} - {orderStatus?.WebDescription}
                      </p>
                      <p>{orderStatus?.AddressLine1}</p>
                      <p>
                        {orderStatus?.City},{" "}
                        {`${orderStatus?.StateCode} ${orderStatus?.ZipCode}`}
                      </p>
                      <div className={style.timings}>
                        <div className={style.showTime}>
                          {!orderStatus?.showTimings && statusMessage && (
                            <>
                              {statusMessage}
                              <div
                                onClick={() =>
                                  getWorkingHours(
                                    orderStatus?.StoreId,
                                    orderStatus?.Id
                                  )
                                }
                              >
                                <IconSVG
                                  width="12"
                                  height="12"
                                  viewBox="0 0 15 15"
                                  fill="#4d4d4d"
                                  name="arrow_down"
                                  className={style.arrowDown}
                                />
                              </div>
                            </>
                          )}
                        </div>
                        {orderStatus?.showTimings && (
                          <div className={style.time}>
                            <div>
                              {orderStatus?.WorkingHours &&
                                orderStatus?.WorkingHours.map((item: any) => (
                                  <div
                                    className={`${style.timeItem} ${
                                      item?.ScheduleDate ===
                                        dayjs().format("ddd") && style.highlight
                                    }`}
                                    key={item.ScheduleDate}
                                  >
                                    <p
                                      key={item.ScheduleDate}
                                      className={style.day}
                                    >
                                      {item?.ScheduleDate}
                                    </p>
                                    <p>
                                      {item?.OpenAt === item?.CloseAt
                                        ? "CLOSED"
                                        : `${new Date(
                                            `2023-01-01T${item?.OpenAt}`
                                          ).toLocaleTimeString("en-US", {
                                            hour: "numeric",
                                            minute: "numeric",
                                            hour12: true,
                                          })} - ${new Date(
                                            `2023-01-01T${item?.CloseAt}`
                                          ).toLocaleTimeString("en-US", {
                                            hour: "numeric",
                                            minute: "numeric",
                                            hour12: true,
                                          })}`}
                                    </p>
                                  </div>
                                ))}
                            </div>
                            <div onClick={() => hideTiming(orderStatus?.Id)}>
                              <IconSVG
                                width="12"
                                height="12"
                                viewBox="0 0 15 15"
                                fill="#4d4d4d"
                                name="modal_cross"
                                className={style.arrowDown}
                              />{" "}
                            </div>
                          </div>
                        )}
                        <div className={style.icons}>
                          {orderStatus?.IsSpeakSpanish ? (
                            <p>
                              {" "}
                              <Image
                                src={earthIcon}
                                height={16}
                                width={16}
                                alt="Earth icon"
                              />
                              Hablamos Español
                            </p>
                          ) : (
                            ""
                          )}
                          <p style={{ display: "flex", alignItems: "center" }}>
                            <IconSVG
                              width="16"
                              height="16"
                              viewBox="0 0 22 22"
                              fill="none"
                              fillP="#4D4D4D"
                              name="location_icon"
                            />
                            <Link
                              href={`https://www.google.com/maps/dir/?api=1&destination=${orderStatus?.Latitude},${orderStatus?.Longitude}`}
                              target="_blank"
                            >
                              {i18n.t("ORDER_STATUS.DIRECTIONS")}
                            </Link>
                          </p>
                        </div>
                      </div>
                    </div>
                  )}
              </div>
            );
          })}
          {orders?.length > 0 && (
            <CustomTablePagination
              dataCount={ordersCount}
              page={page}
              setPage={setPage}
              setRowsPerPage={rowsPerPageChange}
              rowsPerPage={rowsPerPage}
            />
          )}
        </div>
      )}
    </div>
  );
};

export default CheckOrderStatus;
