import React, { useEffect, useState } from "react";
import style from "./OrderHistoryReceipt.module.scss";
import dayjs from "dayjs";
import dynamic from "next/dynamic";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import { useReactToPrint } from "react-to-print";
import { Button, AlertColor, Skeleton } from "@mui/material";
import {
  DATE_FORMAT,
  INPUT_MASK,
  SNACKBAR_COLOR_TYPE,
  USER_TYPE,
} from "@root/host/src/constants/common.constants";
import Link from "next/link";
import {
  OrderHistoryReceiptDTO,
  loyaltyDTO,
  orderLineItemDTO,
  ordersDTO,
  promotionDTO,
  servicesDTO,
  StateRegulationMsg,
} from "@/types/MyAccount.types";
import QRCode from "react-qr-code";
import { ORDER_HISTORY_RX_PRESCRIPTION_URL } from "@/constants/account.constants";
import { getAllJobSheets } from "@/service/patientOrder.service";
import { getAllJobSheetDTO } from "@/types/orderTab.types";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import { ERROR_MESSAGE } from "@/constants/patientInsurance.constants";
import { PrimaryModalDTO } from "@root/host/src/types/PrimaryModal.types";
import AllJobSheet from "@/components/patientOrder/orderJobSheet/AllJobSheet";
import Image from "next/image";

import { IMask } from "react-imask";
import { getDetails } from "@root/host/src/utils/getSessionData";
import i18n from "@root/host/src/language/i18n";
import { getAllConfigurations } from "@root/host/src/service/common.service";
import {
  getTenantDetails,
  getTenantLogoClientSide,
  isEnableForTenant,
} from "@root/host/src/utils/tenant.utils";

const IconSVG = dynamic(() => import("host/IconSVG"), {
  ssr: false,
}) as React.FunctionComponent<IconDTO>;

const PrimaryModal = dynamic(() => import("host/PrimaryModal"), {
  ssr: false,
}) as React.FunctionComponent<PrimaryModalDTO>;

const OrderHistoryReceipt = (props: OrderHistoryReceiptDTO) => {
  const [services, setServices] = React.useState<servicesDTO[] | []>([]);
  const [products, setProducts] = React.useState<ordersDTO[] | []>([]);
  const [allJobSheetData, setAllJobSheetData] = React.useState<any[]>([]);
  const [userType, setUserType] = useState<string | null>(null);
  const [brandName, setBrandName] = useState("");
  const isEnabledForTenant = isEnableForTenant();
  const [viewJobSheetModal, setViewJobSheetModal] =
    React.useState<boolean>(false);
  const [stateWiseMessages, setStateWiseMessages] = useState<
    StateRegulationMsg[]
  >([]);
  const [storeMessages, setStoreMessages] = useState<string>("");
  const { showSnackBar } = useSnackBar();
  let componentRef = React.useRef(null);
  let frameCounter = 0;
  let spectacleLensCounter = 0;
  let pairCounter = 0;
  const handlePrint = useReactToPrint({
    content: () => componentRef.current,
    pageStyle: `
    @media print {
      width: 8.5in;
      height: 11in;
       @page {
          size: letter portrait;
        }
      }
       @page {
          margin: 2mm !important;
        }`,
  });

  const [appLogo, setAppLogo] = useState("");

  const { showPrintButton = true } = props;
  useEffect(() => {
    const services = props.data?.ProfessionalService?.Services
      ? props.data?.ProfessionalService?.Services
      : [];
    setServices(services);
    const products = props.data?.Products?.Orders
      ? props.data?.Products?.Orders
      : [];
    setProducts(products);

    getDetails().then((user) => {
      setUserType(user?.authData?.userType ? user?.authData?.userType : null);
    });
  }, [props.data]);

  function handlePrintAllJobSheet(OrderGroupId: number): void {
    const payload: getAllJobSheetDTO = {
      OrderGroupId: OrderGroupId,
    };
    getAllJobSheets(payload)
      .then((res) => {
        const { data } = res;
        setAllJobSheetData(data.Result);
        if (data.Result.length > 0) {
          setViewJobSheetModal(true);
        } else {
          if (props.showSnackBar) {
            props.showSnackBar(
              "No job sheet found for this order",
              SNACKBAR_COLOR_TYPE.ERROR as AlertColor
            );
          }
        }
      })
      .catch((error) => {
        showSnackBar(
          error.response
            ? error.response.data.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  }
  const maskedMobile = IMask.createMask({
    mask: INPUT_MASK.MOBILE_NUMBER,
  });
  const getMaskedPhoneNumber = (phoneNumber: string) => {
    maskedMobile.resolve(phoneNumber);
    return maskedMobile.value;
  };

  useEffect(() => {
    if (props.data.StoreBillingAddress && stateWiseMessages.length > 0) {
      const stateCode = props.data.StoreBillingAddress?.StateCode;
      const stateMessage = stateWiseMessages.find(
        (_data) => _data?.state?.indexOf(stateCode) > -1
      );
      const langCode = i18n.language;
      if (langCode === "en" && stateMessage) {
        setStoreMessages(stateMessage.message.en);
      } else if (langCode === "de" && stateMessage) {
        setStoreMessages(stateMessage.message.de);
      } else {
        setStoreMessages("Physicians Eyecare Group");
      }
    }
  }, [props.data.StoreBillingAddress, stateWiseMessages, i18n.language]);

  useEffect(() => {
    if (props.data.StoreBillingAddress) {
      getAllConfigurations("ReceiptStateWiseMessage")
        .then((res) => {
          const result = res.data?.Result;
          if (result) {
            const data = JSON.parse(result);
            setStateWiseMessages(data);
          }
        })
        .catch((error) => {
          const message =
            error && error.response?.data?.Error?.Message
              ? error.message
              : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE;
          showSnackBar(message, SNACKBAR_COLOR_TYPE.ERROR as AlertColor);
        });
    }
  }, [props.data.StoreBillingAddress]);

  useEffect(() => {
    setBrandName(getTenantDetails().name);
    setAppLogo(getTenantLogoClientSide());
  }, []);

  return (
    <div className={style.receiptModalWrapper}>
      {props.setViewReceipt && (
        <div className={style.modalHeader}>
          <div
            className={style.closeIcon}
            onClick={() => props.setViewReceipt && props.setViewReceipt(false)}
          >
            <IconSVG
              width="15"
              height="15"
              viewBox="0 0 15 15"
              fill="#4d4d4d"
              name="modal_cross"
            />
          </div>
        </div>
      )}
      {/* Note: Added common hardcoded condition for PEG UI. later we will handle from api. */}
      {isEnableForTenant() && showPrintButton && (
        <div className={style.btnWrapper}>
          <Button onClick={handlePrint} className={style.printButton}>
            Print
          </Button>
          {props.showPrintJobSheetButton && (
            <Button
              onClick={() => handlePrintAllJobSheet(props.data?.OrderGroupId)}
              className={style.printAllJobSheetButton}
            >
              Print All Job Sheets
            </Button>
          )}
        </div>
      )}
      <div ref={componentRef}>
        <div className={style.receiptContainer}>
          <div className={style.receiptHeader}>
            <div className={style.storeAddress}>
              <p>{props?.data?.StoreName && props?.data?.StoreName}</p>
              {props.data?.StoreBillingAddress ? (
                <>
                  <p>
                    {props.data?.StoreBillingAddress?.AddressLine1 &&
                      props.data?.StoreBillingAddress?.AddressLine1}
                    ,
                    {props.data?.StoreBillingAddress?.AddressLine2 &&
                      props.data?.StoreBillingAddress?.AddressLine2}
                  </p>

                  <p>
                    {`
                    ${
                      props.data?.StoreBillingAddress?.City &&
                      props.data?.StoreBillingAddress?.City
                    },
                    ${
                      props.data?.StoreBillingAddress?.StateCode &&
                      props.data?.StoreBillingAddress?.StateCode
                    }
                    ${
                      props.data?.StoreBillingAddress?.ZipCode &&
                      props.data?.StoreBillingAddress?.ZipCode
                    }
                  `}
                  </p>
                </>
              ) : (
                props.data?.StantonOpticalUrl && (
                  <p>
                    <Link href={props.data?.StantonOpticalUrl}>
                      {props.data?.StantonOpticalUrl}
                    </Link>
                  </p>
                )
              )}
              <p>
                {props?.data?.StoreMobileNumber &&
                  getMaskedPhoneNumber(
                    props?.data?.StoreMobileNumber as string
                  )}
              </p>
            </div>
            <div className={style.customerAddress}>
              {userType === USER_TYPE.ASSOCIATE ? (
                <Link href={`/patient/${props?.data?.PatientId}`}>
                  <p className={style.userNameLink}>
                    {props?.data?.CustomerName && props?.data?.CustomerName}{" "}
                    {props?.data?.PatientId && props?.data?.PatientId}
                  </p>
                </Link>
              ) : (
                <p>
                  {props?.data?.CustomerName && props?.data?.CustomerName}{" "}
                  {props?.data?.PatientId && props?.data?.PatientId}
                </p>
              )}

              {props.data?.PatientShippingAddress && (
                <>
                  <p>
                    {props.data?.PatientShippingAddress?.AddressLine1 &&
                      props.data?.PatientShippingAddress?.AddressLine1}
                    ,
                    {props.data?.PatientShippingAddress?.AddressLine2 &&
                      props.data?.PatientShippingAddress?.AddressLine2}
                  </p>

                  <p>
                    {`
                ${
                  props.data?.PatientShippingAddress?.City &&
                  props.data?.PatientShippingAddress?.City
                },
                ${
                  props.data?.PatientShippingAddress?.StateCode &&
                  props.data?.PatientShippingAddress?.StateCode
                }
                ${
                  props.data?.PatientShippingAddress?.ZipCode &&
                  props.data?.PatientShippingAddress?.ZipCode
                }
                  `}
                  </p>
                </>
              )}
              <p>
                {props?.data?.CustomerMobileNumber &&
                  getMaskedPhoneNumber(
                    props?.data?.CustomerMobileNumber as string
                  )}
              </p>
            </div>
            <div className={style.logo}>
              {props?.data?.StoreLogoPath ? (
                <Image
                  src={props?.data?.StoreLogoPath}
                  alt="logo"
                  width={115}
                  height={49}
                />
              ) : appLogo ? (
                <Image src={appLogo} alt="logo" width={115} height={49} />
              ) : (
                <Skeleton width={115} height={49} variant="rectangular" />
              )}
            </div>
          </div>
          <div className={style.associate}>
            <p>
              {props.data?.StoreAssociateName &&
                `Associate : ${props.data?.StoreAssociateName}`}
            </p>
            {props.data?.OrderProcessedDate && (
              <p>
                Service Date:{" "}
                {dayjs(props.data?.OrderProcessedDate).format(DATE_FORMAT)}
              </p>
            )}
          </div>
          <div className={style.receiptBodyWrapper}>
            <div className={style.receiptBody}>
              {services.length > 0 && (
                <div className={style.servicesHeading}>
                  <p>PROFESSIONAL SERVICES</p>
                  <p style={{ fontWeight: 400 }}>
                    Services provided by{" "}
                    {storeMessages || "Physicians Eyecare Group"}
                  </p>
                </div>
              )}
              {services.length > 0 &&
                services.map((item: servicesDTO, index: number) => {
                  return (
                    <div className={style.services} key={item.OrderNumber}>
                      <div>
                        <p>
                          <b>
                            {item.OrderTextTypeName} #{item.OrderNumber}
                          </b>
                        </p>
                        {item.EstimatedReadyDate && (
                          <div>
                            <p className={style.estimatedReady}>
                              Estimated Ready date
                            </p>
                            <p>
                              {dayjs(item.EstimatedReadyDate).format(
                                DATE_FORMAT
                              )}
                            </p>
                          </div>
                        )}
                      </div>
                      <div>
                        {item.OrderLineItems.map(
                          (item: orderLineItemDTO, index: number) => (
                            <div
                              key={item.ProductVariantId}
                              className={style.orderLine}
                            >
                              <div>
                                <p>{item.ProductName}</p>
                              </div>
                              <div></div>
                              <div className={style.price}>
                                <p className={style.strikeThroughPrice}>
                                  {item?.ListPrice !== null &&
                                    item?.ListPrice > item?.TotalAfterSavings &&
                                    `$${item?.ListPrice?.toFixed(2)}`}
                                </p>
                                <p>
                                  {!item?.IsIncluded
                                    ? item?.TotalAfterSavings > 0
                                      ? "$" +
                                        item?.TotalAfterSavings?.toFixed(2)
                                      : "Included"
                                    : "Included"}
                                </p>
                              </div>

                              {item?.Loyalties?.map(
                                (item: loyaltyDTO, index: number) => (
                                  <div
                                    key={index + item.Id}
                                    className={style.promotion}
                                  >
                                    <p>{item?.LoyaltyClubDetailName || ""}</p>
                                    {item?.FlatDiscount && (
                                      <p className={style.discount}>
                                        <p>
                                          <b>Savings:</b>
                                        </p>
                                        <p>
                                          <b>
                                            $
                                            {item?.FlatDiscount
                                              ? item?.FlatDiscount?.toFixed(2)
                                              : "0.00"}
                                          </b>
                                        </p>
                                      </p>
                                    )}
                                  </div>
                                )
                              )}
                            </div>
                          )
                        )}
                        <div className={style.serviceTotalPromotion}>
                          <div className={style.serviceTotalPromotionName}>
                            {item?.Promotions.map(
                              (promo: promotionDTO, index: number) =>
                                promo?.Description && (
                                  <p key={index + promo.PromotionId}>
                                    {promo?.Description}
                                  </p>
                                )
                            )}
                          </div>
                          <div className={style.serviceTotalPromotionPrice}>
                            {item?.Promotions.length > 0 && (
                              <>
                                {item?.TotalSavings !== 0 && (
                                  <p className={style.totalSavings}>
                                    <span>Savings:</span>
                                    <span>
                                      {`$${
                                        item?.TotalSavings
                                          ? item?.TotalSavings?.toFixed(2)
                                          : "0.00"
                                      }`}
                                    </span>
                                  </p>
                                )}
                              </>
                            )}
                          </div>
                        </div>
                      </div>
                      <div>
                        {/** Note: Added common hardcoded condition for PEG UI. later we will handle from api. */}
                        {isEnabledForTenant && (
                          <div className={style.qrCodeContainer}>
                            {!window.location.origin.includes("pilot") && (
                              <>
                                <QRCode
                                  value={`${window.location.origin}${ORDER_HISTORY_RX_PRESCRIPTION_URL}`}
                                  size={60}
                                />
                                <p className={style.viewRx}>
                                  Scan QR to access Rx or visit:
                                </p>
                                <Link href={ORDER_HISTORY_RX_PRESCRIPTION_URL}>
                                  {`${window.location.origin}${ORDER_HISTORY_RX_PRESCRIPTION_URL}`}
                                </Link>
                              </>
                            )}
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              {products.length > 0 && (
                <div className={style.productsHeading}>
                  <p>PRODUCTS</p>
                </div>
              )}
              {products.length > 0 &&
                products.map((order: ordersDTO, index: number) => (
                  <div
                    className={style.products}
                    key={order.OrderTypeId + index}
                  >
                    <div className={style.orderDescription}>
                      <p>
                        <b>
                          {order.OrderTextTypeName} #{order.OrderNumber}
                        </b>
                      </p>
                      {order.EstimatedReadyDate && (
                        <>
                          <p>Estimated Ready Date</p>
                          <p>
                            {dayjs(order.EstimatedReadyDate).format(
                              DATE_FORMAT
                            )}
                          </p>{" "}
                        </>
                      )}
                    </div>
                    <div>
                      {order.OrderTypeCode === "SP" &&
                        (order.IsPofOrder ? (
                          <div
                            className={style.pairOrder}
                            style={{ marginBottom: "10px" }}
                          >
                            <div>
                              <p className={style.pair}>
                                Pair #{++frameCounter}
                              </p>
                              {order.IsPsfOrder ? <p>PSF</p> : <p>POF</p>}
                            </div>
                            <div>
                              <p style={{ textAlign: "right" }}>Included</p>
                            </div>
                          </div>
                        ) : (
                          <div className={style.pairOrder}>
                            <div>
                              <p className={style.pair}>
                                Pair #{++frameCounter}
                              </p>
                            </div>
                            <div>
                              <p style={{ textAlign: "right" }}>
                                ${order?.TotalRetail?.toFixed(2) ?? "0.00"}
                              </p>
                            </div>
                          </div>
                        ))}

                      {order.OrderLineItems.sort((a, b) => {
                        const getOrder = (item: orderLineItemDTO) => {
                          if (
                            item.ProductTypeCode === "FR" ||
                            item.IsAttachedToFrame === true
                          ) {
                            return -1;
                          } else if (
                            item.ProductTypeCode === "SL" ||
                            item.IncludedWithLens === true ||
                            item.IsAttachedToLens === true
                          ) {
                            return 1;
                          } else {
                            return 2;
                          }
                        };

                        return getOrder(a) - getOrder(b);
                      }).map(
                        (item: orderLineItemDTO, orderLineIndex: number) => (
                          <div
                            key={index + item.ProductTypeId}
                            className={style.orderLine}
                            style={{
                              marginTop:
                                item.IncludedWithLens ||
                                item.IsAttachedToFrame ||
                                item.IsAttachedToLens ||
                                orderLineIndex === 0
                                  ? "0px"
                                  : "10px",
                              marginBottom:
                                item?.ProductTypeCode === "SL" ? "10px" : "0px",
                            }}
                          >
                            {item?.ProductTypeCode !== "SL" && (
                              <>
                                <div>
                                  {item?.ProductTypeCode === "FR" && (
                                    <div>
                                      <p>
                                        {item?.ProductBrand} -{" "}
                                        {item?.ProductName}
                                      </p>
                                    </div>
                                  )}
                                  {item?.ProductTypeCode === "CL" && (
                                    <div>
                                      <p className={style.productBrand}>
                                        {item?.Eye} Eye
                                      </p>

                                      <p>{`${item?.ProductName}`}</p>
                                    </div>
                                  )}
                                  {item?.ProductTypeCode !== "FR" &&
                                    item?.ProductTypeCode !== "SL" &&
                                    item?.ProductTypeCode !== "CL" && (
                                      <div>
                                        <p>{item?.ProductName}</p>
                                      </div>
                                    )}
                                </div>
                                <div>
                                  {order?.OrderTypeCode !== "SP" && (
                                    <p className={style.quantity}>
                                      x {item?.Quantity}{" "}
                                    </p>
                                  )}
                                </div>
                                <div className={style.price}>
                                  <p className={style.strikeThroughPrice}>
                                    {item?.ListPrice !== null &&
                                      item?.ListPrice >
                                        item?.TotalAfterSavings &&
                                      `$${item?.ListPrice?.toFixed(2)}`}
                                  </p>
                                  <p>
                                    {!item?.IsIncluded
                                      ? item?.TotalAfterSavings > 0
                                        ? `$${item?.TotalAfterSavings?.toFixed(
                                            2
                                          )}`
                                        : "Included"
                                      : "Included"}
                                  </p>
                                </div>
                                {item?.Loyalties?.map(
                                  (item: loyaltyDTO, index: number) => (
                                    <div
                                      key={index + item.Id}
                                      className={style.promotion}
                                    >
                                      <p>{item?.LoyaltyClubDetailName || ""}</p>
                                      {item?.FlatDiscount && (
                                        <p className={style.discount}>
                                          <p>
                                            <b>Savings:</b>
                                          </p>
                                          <p>
                                            <b>
                                              $
                                              {item?.FlatDiscount
                                                ? item?.FlatDiscount?.toFixed(2)
                                                : "0.00"}
                                            </b>
                                          </p>
                                        </p>
                                      )}
                                    </div>
                                  )
                                )}
                              </>
                            )}
                          </div>
                        )
                      )}
                      <div className={style.totalPromotion}>
                        <div className={style.totalPromotionName}>
                          {order?.Promotions.map(
                            (item: promotionDTO, index: number) =>
                              item?.Description && (
                                <div
                                  className={style.itemPromotion}
                                  key={index + item.PromotionId}
                                >
                                  <p>{item?.Description}</p>
                                  <p className={style.totalSavings}>
                                    <span>Savings:</span>
                                    <span>
                                      {`$${
                                        item?.Discount
                                          ? item?.Discount?.toFixed(2)
                                          : "0.00"
                                      }`}
                                    </span>
                                  </p>
                                </div>
                              )
                          )}
                        </div>
                      </div>
                      <div className={style.totalPromotionPrice}>
                        {order?.Promotions.length > 0 && (
                          <>
                            <div></div>
                            <p className={style.totalAfterSavings}>
                              <span>Total:</span>
                              <span>
                                {`$${
                                  order?.TotalAfterSavings
                                    ? order?.TotalAfterSavings?.toFixed(2)
                                    : "0.00"
                                }`}
                              </span>
                            </p>
                          </>
                        )}
                      </div>
                    </div>
                    {order?.ImageUrl && (
                      <div>
                        <Image
                          src={order?.ImageUrl}
                          alt="product img"
                          height={0}
                          width={0}
                          layout="responsive"
                          style={{
                            width: "100%",
                            height: "auto",
                            objectFit: "contain",
                          }}
                        />
                      </div>
                    )}
                  </div>
                ))}
              <div className={style.productServiceHeading}>
                <p>SUMMARY</p>
              </div>
              <div className={style.totals}>
                <div className={style.totalsTaxes}>
                  {services.map((item: servicesDTO, index: number) => (
                    <div
                      className={style.subTotalServices}
                      key={index + item.OrderTypeId}
                    >
                      <div>
                        <p>
                          {item?.OrderTextTypeName} #{item?.OrderNumber}
                        </p>
                      </div>
                      <div className={style.subTotalServicesPrice}>
                        <p className={style.subtotalServicesName}>
                          {item?.OrderType === "Exam" ? "Services" : ""}
                        </p>
                        <p className={style.finalPrice}>
                          <span></span>
                          <span>
                            {item?.TotalAfterSavings
                              ? `$${item?.TotalAfterSavings?.toFixed(2)}`
                              : "$0.00"}
                          </span>
                        </p>
                      </div>
                    </div>
                  ))}
                  {props.data?.ProfessionalService.ProfessionalDiscounts?.map(
                    (item: promotionDTO, index: number) => (
                      <div
                        className={style.subTotalServices}
                        key={index + item.PromotionId}
                      >
                        <div></div>
                        <div className={style.subTotalProductsPrice}>
                          <p>{item?.Description}</p>
                          <p className={style.finalPrice}>
                            <p></p>
                            <p>
                              {`-$${
                                item?.Discount
                                  ? item?.Discount?.toFixed(2)
                                  : "0.00"
                              }`}
                            </p>
                          </p>
                        </div>
                      </div>
                    )
                  )}
                  {products.map((item: ordersDTO, index: number) => (
                    <div
                      className={style.subTotalProducts}
                      key={index + item.OrderTypeId}
                    >
                      <div>
                        <p>
                          {item?.OrderTextTypeName} #{item?.OrderNumber}
                        </p>
                      </div>
                      <div className={style.subTotalProductsPrice}>
                        {item?.OrderTypeCode === "SP" && (
                          <p className={style.subtotalPairPrice}>
                            Pair #{++pairCounter}
                          </p>
                        )}
                        {item?.OrderTypeCode === "CL" && (
                          <p className={style.subtotalPairPrice}>Contacts</p>
                        )}
                        {item?.OrderTypeCode === "OC" && (
                          <p className={style.subtotalPairPrice}>
                            {item?.OrderLineItems[0]?.ProductTypeCode === "FR"
                              ? "Frame Only"
                              : item?.OrderLineItems[0]?.ProductName}
                          </p>
                        )}

                        {item?.OrderTypeCode === "LC" && (
                          <p className={style.subtotalPairPrice}>
                            {item?.OrderLineItems[0]?.ProductName}
                          </p>
                        )}
                        {item?.OrderTypeCode !== "SP" &&
                          item?.OrderTypeCode !== "OC" &&
                          item?.OrderTypeCode !== "CL" &&
                          item?.OrderTypeCode !== "LC" && (
                            <p>{item?.OrderType} Total</p>
                          )}
                        <p className={style.finalPrice}>
                          <span></span>
                          <span>
                            $
                            {item?.TotalAfterSavings
                              ? item?.TotalAfterSavings?.toFixed(2)
                              : "0.00"}
                          </span>
                        </p>
                      </div>
                    </div>
                  ))}
                  {props.data.Products?.ProductDiscounts?.map(
                    (item: promotionDTO, index: number) => (
                      <div
                        className={style.subTotalProducts}
                        key={index + item.PromotionId}
                      >
                        <div></div>
                        <div className={style.subTotalProductsPrice}>
                          <p>{item?.Description}</p>
                          <p className={style.finalPrice}>
                            <p></p>
                            <p>
                              {`-$${
                                item?.Discount
                                  ? item?.Discount?.toFixed(2)
                                  : "0.00"
                              }`}
                            </p>
                          </p>
                        </div>
                      </div>
                    )
                  )}
                  {props.data?.ShippingCharges &&
                    props.data?.ShippingCharges !== 0 && (
                      <div className={style.subTotalProducts}>
                        <div>
                          <p>Shipping</p>
                        </div>
                        <div className={style.subTotalProductsPrice}>
                          <p></p>
                          <p className={style.finalPrice}>
                            <p></p>
                            <p>
                              {`$${
                                props.data?.ShippingCharges
                                  ? props.data?.ShippingCharges?.toFixed(2)
                                  : "0.00"
                              }`}
                            </p>
                          </p>
                        </div>
                      </div>
                    )}
                </div>
                {/** Note: Added common hardcoded condition for PEG UI. later we will handle from api. */}
                {isEnabledForTenant && (
                  <div
                    className={`${style.totalSavingsQr} ${style.qrCodeContainer} ${style.wordWrapContainer}`}
                  >
                    <QRCode
                      value={`${
                        window.location.origin.includes("pilot")
                          ? "https://www.stantonoptical.com"
                          : window.location.origin
                      }${props.data?.OrderStatusUrl}`}
                      size={60}
                    />
                    <p style={{ textAlign: "center", margin: "10px 0" }}>
                      <b>Scan QR for order status or visit:</b>
                      <Link
                        href={`${
                          window.location.origin.includes("pilot")
                            ? "https://www.stantonoptical.com"
                            : ""
                        }${props.data?.OrderStatusUrl}`}
                        passHref={window.location.origin.includes("pilot")}
                      >
                        {` ${
                          window.location.origin.includes("pilot")
                            ? "https://www.stantonoptical.com"
                            : window.location.origin
                        }${props.data?.OrderStatusUrl}`}
                      </Link>
                    </p>
                  </div>
                )}
              </div>
              <div className={style.patientResponsibiltyHeading}></div>
              <div className={style.totals}>
                <div className={style.totalsTaxes}>
                  <div className={style.tax}>
                    <p>TAX</p>
                    <p className={style.itemWrapper}>
                      <p></p>
                      <p className={style.finalPrice}>
                        <span></span>
                        <span>
                          $
                          {props?.data?.TotalTax
                            ? `${props?.data?.TotalTax.toFixed(2)}`
                            : "0.00"}
                        </span>
                      </p>
                    </p>
                  </div>
                  <div className={style.total} style={{ marginBottom: "30px" }}>
                    <p>
                      <b>TOTAL</b>
                    </p>
                    <p className={style.itemWrapper}>
                      <p></p>
                      <p className={style.finalPrice}>
                        <span></span>
                        <span>
                          <b>
                            $
                            {props?.data?.TotalPatientResponsibility
                              ? `${props?.data?.TotalPatientResponsibility.toFixed(
                                  2
                                )}`
                              : "0.00"}
                          </b>
                        </span>
                      </p>
                    </p>
                  </div>
                  {props.data?.PaymentRecords?.map((item, index) => (
                    <div className={style.total} key={index}>
                      <div>
                        <p>
                          PAYMENT {dayjs(item?.PaymentDate).format(DATE_FORMAT)}
                        </p>
                      </div>
                      <div className={style.itemWrapper}>
                        <p>
                          {item?.PaymentTypeName && item?.PaymentTypeName}{" "}
                          {item?.CloverReferenceId &&
                            `(${item?.CloverReferenceId})`}
                        </p>
                        <p className={style.finalPrice}>
                          <span></span>
                          <span>
                            {item?.PaidAmount &&
                              `-$${item?.PaidAmount.toFixed(2)}`}
                          </span>
                        </p>
                      </div>
                    </div>
                  ))}
                  {props.data?.WriteOffRecords?.map((item, index) => (
                    <div className={style.total} key={index}>
                      <div>
                        <p>
                          ADJUSTMENT{" "}
                          {dayjs(item?.CreatedOn).format(DATE_FORMAT)}
                        </p>
                      </div>
                      <div className={style.itemWrapper}>
                        <p></p>
                        <p className={style.finalPrice}>
                          <span></span>
                          <span>
                            {item?.Ammount && `-$${item?.Ammount.toFixed(2)}`}
                          </span>
                        </p>
                      </div>
                    </div>
                  ))}
                  <div className={style.total}>
                    <p>
                      <b>BALANCE {dayjs().format(DATE_FORMAT)}</b>
                    </p>
                    <p className={style.itemWrapper}>
                      <p></p>
                      <p className={style.finalPrice}>
                        <span></span>
                        <span>
                          <b>
                            $
                            {props?.data?.IsPaymentDue
                              ? (props?.data?.BalanceDue).toFixed(2)
                              : "0.00"}
                          </b>
                        </span>
                      </p>
                    </p>
                  </div>
                  {props.data?.RefundRecords?.map((item, index) => (
                    <div className={style.total} key={index}>
                      <div>
                        <p>
                          REFUND {dayjs(item?.RefundDate).format(DATE_FORMAT)}
                        </p>
                      </div>
                      <div className={style.itemWrapper}>
                        <p>
                          {item?.RefundType && item?.RefundType}{" "}
                          {item?.CloverReferenceId &&
                            `(${item?.CloverReferenceId})`}
                        </p>
                        <p className={style.finalPrice}>
                          <span></span>
                          <span>
                            {item?.RefundAmount &&
                              `$${item?.RefundAmount.toFixed(2)}`}
                          </span>
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
                {/** Note: Added common hardcoded condition for PEG UI. later we will handle from api. */}
                {isEnabledForTenant && (
                  <div className={style.totalSavingsQr}>
                    <div className={style.totalSavingsWrapper}>
                      <p>Total Savings</p>
                      <p>
                        {`$${props?.data?.TotalSavings?.toFixed(2) || "0.00"}`}
                      </p>
                    </div>
                    <p>
                      Thank you for choosing {brandName}
                      . <br />
                    </p>
                  </div>
                )}
              </div>
              {/** Note: Added common hardcoded condition for PEG UI. later we will handle from api. */}
              {isEnabledForTenant && props?.data?.BannerImageUrl && (
                <div className={style.footer}>
                  <Image
                    src={props?.data?.BannerImageUrl}
                    alt="logo"
                    height={0}
                    width={0}
                    layout="responsive"
                    style={{
                      width: "100%",
                      height: "auto",
                      objectFit: "contain",
                    }}
                  />
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
      {viewJobSheetModal && allJobSheetData && (
        <PrimaryModal
          modalOpen={viewJobSheetModal}
          setModalOpen={setViewJobSheetModal}
          modalInner={
            <AllJobSheet
              data={allJobSheetData}
              setModalOpenClose={setViewJobSheetModal}
            />
          }
          cstmStyle="allJobSheetModal"
        />
      )}
    </div>
  );
};

export default OrderHistoryReceipt;
