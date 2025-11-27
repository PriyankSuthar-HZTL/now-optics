import { AlertColor, Button, Checkbox } from "@mui/material";
import style from "./reorderPreviousSidePanel.module.scss";
import { Dispatch, Fragment, useState } from "react";
import {
  FrequencyDTO,
  selectedReorderProductsDTO,
} from "@/types/easyReorder.types";
import { CheckCircle, RadioButtonUnchecked } from "@mui/icons-material";
import FrequencyBox from "../FrequencyBox";
import {
  SNACKBAR_COLOR_TYPE,
  USER_TYPE,
} from "@root/host/src/constants/common.constants";
import { getAutoShipFrequencies } from "@/service/easyReorder.service";
import { ERROR_MESSAGE } from "@/constants/patientInsurance.constants";
import Image from "next/image";
import ReloadIconBlue from "../../../../../../assets/Images/icons/reloadIconBlue.svg";
import { orderTypeCode } from "@root/host/src/constants/order-common.constant";
import { productTypeConstants } from "@/constants/easyReorder.constants";
import minusIcon from "../../../../../../assets/Images/icons/minus.svg";
import plusIcon from "../../../../../../assets/Images/icons/plus.svg";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";

export const ReorderCheckout = ({
  savingsPercentage,
  productList: selectedProducts,
  setSelectedProducts,
  getToken,
}: {
  savingsPercentage: number;
  productList: selectedReorderProductsDTO[];
  setSelectedProducts: React.Dispatch<
    React.SetStateAction<selectedReorderProductsDTO[]>
  >;
  getToken: () => void;
}) => {
  const { showSnackBar } = useSnackBar();

  const getFrequencies = (masterProductIdCsv: string, id: string) => {
    getAutoShipFrequencies(masterProductIdCsv)
      .then((response) => {
        const frequencyOptions =
          response?.data?.Result[0]?.EasyReOrder?.Frequencies.map(
            (option: { MonthValue: number; MonthText: string }) => {
              return {
                MonthText: option.MonthText,
                MonthValue: option.MonthValue,
              };
            }
          );
        const savingsPercentage =
          response?.data?.Result[0]?.EasyReOrder?.CurrentDiscountPercentage;

        setSelectedProducts((prev) =>
          prev.map((p) =>
            p.orderId === id
              ? {
                  ...p,
                  availableFrequencies: frequencyOptions,
                  isSelected: !p.isSelected,
                  savingsPercentage: savingsPercentage,
                }
              : p
          )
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

  function CalculateDiscountedPrice(originalPrice: number): number {
    if (!savingsPercentage || savingsPercentage <= 0) {
      return originalPrice;
    }
    const discount = (originalPrice * savingsPercentage) / 100;
    return originalPrice - discount;
  }

  const handleCheckoutButton = () => {
    if (!Validate()) return;
    getToken();
  };

  const handleUpdateQuantity = (
    orderId: string,
    action: "increase" | "decrease",
    eye?: "right" | "left"
  ) => {
    setSelectedProducts((prev) =>
      prev.map((p) => {
        if (p.orderId !== orderId || !p.isSelected) return p;
        if (p.isSelected) {
          if (p.productType === orderTypeCode.CONTACT.code) {
            if (eye === "right" && p.rightEyeQuantity !== null) {
              const newQuantity =
                action === "increase"
                  ? p.rightEyeQuantity + 1
                  : p.rightEyeQuantity > 0
                  ? p.rightEyeQuantity - 1
                  : 0;
              return { ...p, rightEyeQuantity: newQuantity };
            }
            if (eye === "left" && p.leftEyeQuantity !== null) {
              const newQuantity =
                action === "increase"
                  ? p.leftEyeQuantity + 1
                  : p.leftEyeQuantity > 0
                  ? p.leftEyeQuantity - 1
                  : 0;
              return { ...p, leftEyeQuantity: newQuantity };
            }
          } else if (p.productType === "OC") {
            if (p.otcQuantity !== null) {
              const newQuantity =
                action === "increase"
                  ? p.otcQuantity + 1
                  : p.otcQuantity > 0
                  ? p.otcQuantity - 1
                  : 0;
              return { ...p, otcQuantity: newQuantity };
            }
          }
        }
        return p;
      })
    );
  };

  const Validate = () => {
    let isValid = true;
    let isAnyProductSelected = false;
    selectedProducts.forEach((product) => {
      if (product.isSelected) {
        isAnyProductSelected = true;
        if (product.frequency <= 0) {
          isValid = false;
        }
        if (product.productType === "CL") {
          if (
            product.leftEyeMasterProductId &&
            product.leftEyeQuantity <= 0 &&
            product.rightEyeMasterProductId &&
            product.rightEyeQuantity <= 0
          ) {
            isValid = false;
          }
        } else if (product.productType === "OC") {
          if (product.otcQuantity <= 0) {
            isValid = false;
          }
        }
      }
    });

    if (!isAnyProductSelected) {
      isValid = false;
      showSnackBar(
        "Please select at least one product to proceed.",
        SNACKBAR_COLOR_TYPE.ERROR as AlertColor
      );
      return isValid;
    }
    if (!isValid) {
      showSnackBar(
        "Please ensure all selected products have a quantity greater than zero and a frequency selected.",
        SNACKBAR_COLOR_TYPE.ERROR as AlertColor
      );
      return isValid;
    }
    return isValid;
  };

  return (
    <div className={style.reorderCheckoutWrapper}>
      <div className={style.reorderCheckoutHeader}>
        <p className={style.reorderCheckoutTitle}>
          Select which product you would like to add, then select quantity and
          frequency for Reorder & Save.{" "}
        </p>
      </div>
      <div className={style.reorderCheckoutBody}>
        {selectedProducts.map((item: selectedReorderProductsDTO) => (
          <>
            <div key={item.orderId} className={style.productItem}>
              <div className={style.productInfo}>
                <div>
                  <Checkbox
                    checked={item.isSelected}
                    icon={<RadioButtonUnchecked />}
                    checkedIcon={<CheckCircle />}
                    name="reorderAndSave"
                    color="default"
                    style={{ padding: "0px" }}
                    onChange={(e) => {
                      if (e.target.checked) {
                        const masterProductIdCsv =
                          item.productType === "CL"
                            ? `${item.rightEyeMasterProductId},${item.leftEyeMasterProductId}`
                            : item.productType === "OC"
                            ? `${item.otcMasterProductId}`
                            : "";
                        getFrequencies(masterProductIdCsv, item.orderId);
                      } else {
                        setSelectedProducts((prev) =>
                          prev.map((p) =>
                            p.orderId === item.orderId
                              ? { ...p, isSelected: !p.isSelected }
                              : p
                          )
                        );
                      }
                    }}
                  />
                </div>
                <div className={style.productDetails}>
                  {item.leftEyeProductName && (
                    <p className={style.productName}>
                      {item.leftEyeProductName} <span>(Left Eye)</span>
                    </p>
                  )}

                  {item.rightEyeProductName && (
                    <p className={style.productName}>
                      {item.rightEyeProductName} <span>(Right Eye)</span>
                    </p>
                  )}

                  {item.otcProductName && (
                    <p className={style.productName}>
                      {item.otcProductName} <span>(OTC)</span>
                    </p>
                  )}
                </div>
              </div>
              <div className={style.price}>
                {item.productType === "CL" ? (
                  <>
                    {
                      <p className={style.strikedPrice}>
                        $
                        {(
                          item.leftEyeQuantity * item.leftEyePrice +
                          item.rightEyeQuantity * item.rightEyePrice
                        ).toFixed(2)}
                      </p>
                    }
                    <p className={style.discountedPrice}>
                      $
                      {CalculateDiscountedPrice(
                        item.leftEyeQuantity * item.leftEyePrice +
                          item.rightEyeQuantity * item.rightEyePrice
                      ).toFixed(2)}
                    </p>
                  </>
                ) : (
                  <>
                    {
                      <p className={style.strikedPrice}>
                        ${(item.otcQuantity * item.otcPrice).toFixed(2)}
                      </p>
                    }
                    <p className={style.discountedPrice}>
                      $
                      {CalculateDiscountedPrice(
                        item.otcQuantity * item.otcPrice
                      ).toFixed(2)}
                    </p>
                  </>
                )}
              </div>
            </div>
            {item.isSelected && (
              <div className={style.freqQtySection}>
                {item.productType === orderTypeCode.CONTACT.code && (
                  <div className={style.qtyDetailsWrapper}>
                    {item.rightEyeQuantity !== null &&
                      item.rightEyeQuantity >= 0 && (
                        <div className={style.qtyUpdateWrapper}>
                          <span
                            className={style.eyeLabel}
                          >{`Right eye (OD)`}</span>
                          <div className={style.qtyUpdate}>
                            <Image
                              src={minusIcon}
                              alt="decrese-otcQuantity"
                              height={20}
                              width={20}
                              className={style.updateImage}
                              onClick={() => {
                                handleUpdateQuantity(
                                  item.orderId,
                                  "decrease",
                                  "right"
                                );
                              }}
                            />
                            <span className={style.box}>{`${
                              item.rightEyeQuantity
                            } ${
                              item.rightEyeQuantity > 1 ? "Boxes" : "Box"
                            }`}</span>
                            <Image
                              src={plusIcon}
                              alt="increase-otcQuantity"
                              height={20}
                              width={20}
                              className={style.updateImage}
                              onClick={() => {
                                handleUpdateQuantity(
                                  item.orderId,
                                  "increase",
                                  "right"
                                );
                              }}
                            />
                          </div>
                        </div>
                      )}
                    {item.leftEyeQuantity !== null &&
                      item.leftEyeQuantity >= 0 && (
                        <div className={style.qtyUpdateWrapper}>
                          <span
                            className={style.eyeLabel}
                          >{`Left eye (OS)`}</span>
                          <div className={style.qtyUpdate}>
                            <Image
                              src={minusIcon}
                              alt="decrese-otcQuantity"
                              height={20}
                              width={20}
                              className={style.updateImage}
                              onClick={() => {
                                handleUpdateQuantity(
                                  item.orderId,
                                  "decrease",
                                  "left"
                                );
                              }}
                            />
                            <span className={style.box}>{`${
                              item.leftEyeQuantity
                            } ${
                              item.leftEyeQuantity > 1 ? "Boxes" : "Box"
                            }`}</span>
                            <Image
                              src={plusIcon}
                              alt="increase-otcQuantity"
                              height={20}
                              width={20}
                              className={style.updateImage}
                              onClick={() => {
                                handleUpdateQuantity(
                                  item.orderId,
                                  "increase",
                                  "left"
                                );
                              }}
                            />
                          </div>
                        </div>
                      )}
                  </div>
                )}
                {item.productType === "OC" &&
                  item.otcQuantity !== null &&
                  item.otcQuantity >= 0 && (
                    <div className={style.qtyDetailsWrapper}>
                      <div className={style.qtyUpdateWrapper}>
                        <span className={style.eyeLabel}>Quantity</span>
                        <div className={style.qtyUpdate}>
                          <Image
                            src={minusIcon}
                            alt="decrese-otcQuantity"
                            height={20}
                            width={20}
                            className={style.updateImage}
                            onClick={() => {
                              handleUpdateQuantity(item.orderId, "decrease");
                            }}
                          />
                          <span className={style.box}>{`${item.otcQuantity} ${
                            item.otcQuantity > 1 ? "Boxes" : "Box"
                          }`}</span>
                          <Image
                            src={plusIcon}
                            alt="increase-otcQuantity"
                            height={20}
                            width={20}
                            className={style.updateImage}
                            onClick={() => {
                              handleUpdateQuantity(item.orderId, "increase");
                            }}
                          />
                        </div>
                      </div>
                    </div>
                  )}
                <div className={style.frequencySection}>
                  {item.availableFrequencies?.map((freq, index) => {
                    return (
                      <div
                        key={`pack_${index}`}
                        onClick={() => {
                          setSelectedProducts((prev) =>
                            prev.map((p) =>
                              p.orderId === item.orderId
                                ? { ...p, frequency: freq.MonthValue }
                                : p
                            )
                          );
                        }}
                        className={
                          item.frequency === freq.MonthValue
                            ? `${style.frequencySectionItem} ${style.itemSelected}`
                            : style.frequencySectionItem
                        }
                      >
                        <div className={style.itemName}>
                          <Image
                            src={ReloadIconBlue}
                            alt="reloadIcon"
                            height={18}
                            width={18}
                          />
                          {freq.MonthText}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </>
        ))}
      </div>
      <div className={style.reorderCheckoutActions}>
        <Button className={style.checkoutButton} onClick={handleCheckoutButton}>
          Checkout
        </Button>
      </div>
    </div>
  );
};
export default ReorderCheckout;
