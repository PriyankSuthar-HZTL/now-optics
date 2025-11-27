import { Fragment, FunctionComponent, useEffect, useState } from "react";
import style from "./autoShipSideBar.module.scss";
import { AlertColor, Drawer } from "@mui/material";
import {
  AutoShipSideBarPropsDTO,
  FrequencyOptionsDTO,
} from "@/types/autoship.types";
import dynamic from "next/dynamic";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
const IconSVG = dynamic(() => import("host/IconSVG"), {
  ssr: false,
}) as FunctionComponent<IconDTO>;
import minusIcon from "../../../../../assets/Images/icons/minus.svg";
import plusIcon from "../../../../../assets/Images/icons/plus.svg";
import ReloadIconBlue from "../../../../../assets/Images/icons/reloadIconBlue.svg";

import Image from "next/image";
import { orderTypeCode } from "@/constants/productDetail.constants";
import { LineItem, updateAutoShipFrequencyDTO } from "@/types/Cart.types";
import {
  getAutoShipFrequencies,
  updateAutoShipFrequency,
} from "@/service/cart.service";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import { ERROR_MESSAGE } from "@root/host/src/constants/auth.constants";
import {
  SNACKBAR_COLOR_TYPE,
  USER_TYPE,
} from "@root/host/src/constants/common.constants";
import { useRecaptchaToken } from "@root/host/src/hooks/useGoogleRecaptcha";

const AutoShipSideBar = (props: AutoShipSideBarPropsDTO) => {
  const {
    openAutoShipSideBar,
    setOpenAutoShipSideBar,
    productData,
    handleContactAddQuantity,
    selectedFrequency,
    setSelectedProductForAutoShip,
    cartId,
    userType,
    getCartDetails,
  } = props;
  const { showSnackBar } = useSnackBar();
  const [selectedFreq, setSelectedFreq] = useState<number | null>(
    selectedFrequency
  );
  const [discountPercentage, setDiscountPercentage] = useState<number>(0);
  const [frequencyOptions, setFrequencyOptions] = useState<
    FrequencyOptionsDTO[]
  >([]);
  const { fetchRecaptchaToken } = useRecaptchaToken();

  const getFrequencies = () => {
    const masterProductIds = Array.from(
      new Set(
        productData?.LineItems?.map(
          (lineItem: LineItem) => lineItem.MasterProductId
        )
      )
    ).join(",");
    getAutoShipFrequencies(masterProductIds)
      .then((response) => {
        const frequencyOptions =
          response?.data?.Result[0]?.EasyReOrder?.Frequencies.map(
            (option: { MonthValue: number; MonthText: string }) => {
              return {
                frequencyLabel: option.MonthText,
                frequencyValue: option.MonthValue,
              };
            }
          );
        setFrequencyOptions(frequencyOptions);
        setDiscountPercentage(
          response?.data?.Result[0]?.EasyReOrder?.CurrentDiscountPercentage
        );
      })
      .catch((err) => {
        showSnackBar(
          err?.response
            ? err?.response?.data?.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };
  useEffect(() => {
    getFrequencies();
  }, []);

  const closeDrawer = () => {
    setOpenAutoShipSideBar(false);
    setSelectedProductForAutoShip(null);
  };

  const CalculateDiscountedPrice = (
    price: number,
    discount: number = discountPercentage
  ): number => {
    return price - (price * discount) / 100;
  };

  const getProductLineItems = (): LineItem[] => {
    const lineItems = productData?.LineItems?.sort((lineItem1, lineItem2) =>
      (lineItem1?.Eye as string).toLowerCase() === "right" ? -1 : 1
    );
    if (
      productData?.LineItems[0]?.Brand !== productData?.LineItems[1]?.Brand ||
      productData?.LineItems[0].SubBrandId !==
        productData?.LineItems[1].SubBrandId
    ) {
      return lineItems;
    } else {
      return [lineItems[0]];
    }
  };

  const updateReorderFrequency = async (isRemove: boolean) => {
    if (!selectedFreq && !isRemove) {
      showSnackBar(
        "Please select frequency.",
        SNACKBAR_COLOR_TYPE.ERROR as AlertColor
      );
      return;
    }
    const payload: updateAutoShipFrequencyDTO = {
      cartid: cartId,
      OrderSubscriptionFrequency: selectedFreq,
      CartOrderId: productData?.Id,
      IsSubscriptionOrder: true,
    };
    if (isRemove) {
      payload.OrderSubscriptionFrequency = null;
      payload.IsSubscriptionOrder = false;
    }
    let capthcaToken = null;
    if (userType !== USER_TYPE.ASSOCIATE) {
      capthcaToken = await fetchRecaptchaToken("Save_Autoship_Frequency");
    }
    updateAutoShipFrequency(userType, payload, capthcaToken)
      .then(() => {
        showSnackBar(
          isRemove
            ? "Reorder removed successfully."
            : "Reorder updated successfully.",
          SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
        );
        closeDrawer();
        getCartDetails();
        setSelectedProductForAutoShip(null);
      })
      .catch((err) => {
        showSnackBar(
          err?.response
            ? err?.response?.data?.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };

  return (
    <div>
      <Fragment>
        <Drawer
          open={openAutoShipSideBar}
          anchor="right"
          className={style.autoShipDrawer}
          sx={{
            zIndex: 2001,
            "& .MuiDrawer-paper": {
              width: "500px",
              maxWidth: "100%",
              "@media (max-width: 768px)": {
                width: "100%",
              },
            },
          }}
        >
          <div className={style.autoShipSectionWrapper}>
            <div className={style.header}>
              {discountPercentage && (
                <p className={style.headingText}>
                  Reorder &amp; Save additional {discountPercentage}%
                </p>
              )}
              <div
                onClick={() => {
                  closeDrawer();
                }}
                className={style.closeIcon}
              >
                <IconSVG
                  width="20"
                  height="16"
                  viewBox="0 0 20 16"
                  name="white_close_icon"
                  fill="#FFFFFF"
                />
              </div>
            </div>
            <div className={style.autoShipBody}>
              <div className={style.productDetails}>
                <div className={style.product}>
                  {/* NOTE: CONTACT LENS DETAILS */}
                  {productData?.OrderTypeCode === orderTypeCode.CONTACT.code &&
                    getProductLineItems()?.map((lineItem, index) => (
                      <div className={style.productWrapper} key={index}>
                        <div className={style.productImageWrapper} key={index}>
                          {lineItem?.ProductImageUrl && (
                            <Image
                              src={lineItem?.ProductImageUrl as string}
                              alt="frame-image"
                              height={50}
                              width={105}
                              className={style.productImage}
                            />
                          )}
                        </div>
                        <div className={style.productDetailsWrapper}>
                          <p className={style.productName}>{lineItem?.Brand}</p>
                          <p className={style.productCode}>
                            {lineItem?.ProductName}
                          </p>
                        </div>
                      </div>
                    ))}
                  {/* NOTE: OTC DETAILS */}
                  {productData?.OrderTypeCode === orderTypeCode.OTC.code && (
                    <div className={style.productWrapper}>
                      <div className={style.productImageWrapper}>
                        {productData?.LineItems[0]?.ProductImageUrl && (
                          <Image
                            src={
                              productData?.LineItems[0]
                                ?.ProductImageUrl as string
                            }
                            alt="frame-image"
                            height={50}
                            width={105}
                            className={style.productImage}
                          />
                        )}
                      </div>
                      <div className={style.productDetailsWrapper}>
                        <p className={style.productName}>
                          {productData?.LineItems[0]?.Brand}
                        </p>
                        <p className={style.productCode}>
                          {productData?.LineItems[0]?.ProductName}
                        </p>
                      </div>
                    </div>
                  )}
                </div>
                <div className={style.price}>
                  <p className={style.strikedPrice}>
                    ${productData?.TotalAfterSaving?.toFixed(2)}
                  </p>
                  <p className={style.discountedPrice}>
                    $
                    {CalculateDiscountedPrice(
                      productData?.TotalAfterSaving as number
                    )?.toFixed(2)}
                  </p>
                </div>
              </div>
              <div className={style.qtyDetails}>
                {/* NOTE: CONTACT LENS QUANTITY DETAILS */}
                {productData?.OrderTypeCode === orderTypeCode.CONTACT.code && (
                  <div className={style.qtyDetailsWrapper}>
                    {productData?.LineItems?.sort((lineItem1, lineItem2) =>
                      (lineItem1?.Eye as string).toLowerCase() === "right"
                        ? -1
                        : 1
                    )?.map((lineItem, index) => (
                      <div className={style.qtyUpdateWrapper} key={index}>
                        <span className={style.eyeLabel}>{`${
                          (lineItem?.Eye as string).toLowerCase() === "left"
                            ? "Left eye (OS)"
                            : "Right eye (OD)"
                        }`}</span>
                        <div className={style.qtyUpdate}>
                          <Image
                            src={minusIcon}
                            alt="decrese-quantity"
                            height={20}
                            width={20}
                            className={style.updateImage}
                            onClick={() => {
                              handleContactAddQuantity(
                                productData?.Id,
                                lineItem?.Id,
                                -1
                              );
                            }}
                          />
                          <span className={style.box}>{`${lineItem?.Quantity} ${
                            lineItem?.Quantity > 1 ? "Boxes" : "Box"
                          }`}</span>
                          <Image
                            src={plusIcon}
                            alt="increase-quantity"
                            height={20}
                            width={20}
                            className={style.updateImage}
                            onClick={() => {
                              handleContactAddQuantity(
                                productData?.Id,
                                lineItem?.Id,
                                1
                              );
                            }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                )}
                {/* NOTE: OTC LENS QUANTITY DETAILS */}
                {productData?.OrderTypeCode === orderTypeCode.OTC.code && (
                  <div className={style.qtyDetailsWrapper}>
                    <div className={style.qtyUpdateWrapper}>
                      <span className={style.eyeLabel}>Qty</span>
                      <div className={style.qtyUpdate}>
                        <Image
                          src={minusIcon}
                          alt="decrese-quantity"
                          height={20}
                          width={20}
                          className={style.updateImage}
                          onClick={() => {
                            handleContactAddQuantity(
                              productData?.Id,
                              productData?.LineItems[0]?.Id,
                              -1
                            );
                          }}
                        />
                        <span
                          className={style.box}
                        >{`${productData?.LineItems[0]?.Quantity}`}</span>
                        <Image
                          src={plusIcon}
                          alt="increase-quantity"
                          height={20}
                          width={20}
                          className={style.updateImage}
                          onClick={() => {
                            handleContactAddQuantity(
                              productData?.Id,
                              productData?.LineItems[0]?.Id,
                              1
                            );
                          }}
                        />
                      </div>
                    </div>
                  </div>
                )}
              </div>
              <p className={style.selectText}>Select frequency</p>
              {frequencyOptions.length > 0 && (
                <div className={style.frequencyOptions}>
                  {frequencyOptions.map((option, index) => {
                    return (
                      <div
                        key={index}
                        className={`${style.frequencyOption} ${
                          selectedFreq === option.frequencyValue
                            ? style.selectedFrequency
                            : ""
                        }`}
                        onClick={() => {
                          if (option.frequencyValue !== selectedFreq) {
                            setSelectedFreq(option.frequencyValue);
                          }
                        }}
                      >
                        <IconSVG
                          name="reload_button"
                          width="20"
                          height="20"
                          viewBox="0 0 20 20"
                          fill="none"
                          stroke="var(--secondary-color)"
                        />
                        <p className={style.frequencyLabel}>
                          {option.frequencyLabel}
                        </p>
                      </div>
                    );
                  })}
                </div>
              )}
              <div className={style.footer}>
                <button
                  className={style.confirmButton}
                  onClick={() => updateReorderFrequency(false)}
                >
                  Confirm
                </button>
                {selectedFrequency && (
                  <p
                    className={style.removeLink}
                    onClick={() => updateReorderFrequency(true)}
                  >
                    Remove Reorder &amp; Save
                  </p>
                )}
              </div>
            </div>
          </div>
        </Drawer>
      </Fragment>
    </div>
  );
};

export default AutoShipSideBar;
