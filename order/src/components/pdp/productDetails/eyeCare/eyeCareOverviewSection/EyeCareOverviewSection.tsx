import { EyecareverviewSectionProps } from "@/types/ProductDetail.types";
import React, { useState, useEffect } from "react";
import style from "./EyeCareOverviewSection.module.scss";
import { USER_TYPE } from "@root/host/src/constants/common.constants";
import { Box, Button, Skeleton } from "@mui/material";
import { useAppSelector } from "@root/host/src/store/useStore";
import Image from "next/image";
import plusIcon from "@root/assets/Images/icons/circle-plus.svg";
import minusIcon from "@root/assets/Images/icons/circle-minus.svg";
import { useRouter } from "next/router";
import ReorderAndSaveSection from "@/components/pdp/productDetails/common/reorderAndSaveSection/ReorderAndSaveSection";

const EASY_REORDER_ENABLE = process.env.NEXT_PUBLIC_EASY_REORDER_ENABLE;

function EyeCareOverviewSection(props: EyecareverviewSectionProps) {
  const { eyeCareDetails } = props;
  const {
    userType,
    setSelectedOtcProductQty,
    IsDirectSupplyFromVendor,
    currentStockQuantity,
    patientGuestStockQuantity,
    storeDcStockQty,
    handleAddToCart,
    setSelectedPatient,
    selectedOtcProductQty,
    toggleSelectPatientModal,
    isloading,
    easyReorderData,
    selectedEasyReorderFrequency,
    setSelectedEasyReorderFrequency,
  } = props.overviewProps;
  const isAgent = useAppSelector((state) => state.cdcView.data.isAgent);
  const isCDC = useAppSelector((state) => state.cdcView.data.isCDCView);

  const [selectedQuantity, setSelectedQuantity] = useState<number>(
    (eyeCareDetails?.OtcDetail?.Quantity as number) || 1
  );
  const [selectedPack, setSelectedPack] = useState<{
    NumberOfMonths: number;
    Quantity: number;
  } | null>(null);

  const router = useRouter();

  useEffect(() => {
    const orderId = router?.query?.ParentOrderId as string;
    if (orderId) {
      if (Number(eyeCareDetails?.OtcDetail?.SupplyDetails?.length) > 0) {
        const selectedPack = eyeCareDetails?.OtcDetail?.SupplyDetails?.find(
          (supply) => supply?.Quantity === selectedQuantity
        );
        setSelectedOtcProductQty && setSelectedOtcProductQty(selectedQuantity);
        selectedPack && setSelectedPack(selectedPack);
      }
    } else {
      if (
        Number(eyeCareDetails?.OtcDetail?.SupplyDetails?.length) > 0 &&
        eyeCareDetails?.OtcDetail?.SupplyDetails[0]
      ) {
        setSelectedPack(eyeCareDetails?.OtcDetail?.SupplyDetails[0]);
        setSelectedQuantity(
          eyeCareDetails?.OtcDetail?.SupplyDetails[0]?.Quantity as number
        );
        setSelectedOtcProductQty &&
          setSelectedOtcProductQty(
            eyeCareDetails?.OtcDetail?.SupplyDetails[0]?.Quantity as number
          );
      }
    }
  }, [eyeCareDetails?.OtcDetail?.SupplyDetails]);

  function handleOtcAddToCart(): void {
    if (userType === USER_TYPE.PATIENT) {
      handleAddToCart && handleAddToCart(false, "OC", selectedQuantity, "N");
    } else if (userType === USER_TYPE.ASSOCIATE) {
      if (router?.query?.PatientId && router?.query?.Ordercategory === "E") {
        const patient = {
          Id: parseInt(router?.query?.PatientId as string),
          FirstName: "",
          LastName: "",
          Email: "",
          Dob: "",
          PhoneNumber: {
            IsdCode: "",
            PhoneNumber: "",
          },
        };
        setSelectedPatient && setSelectedPatient(patient);
        return (
          handleAddToCart &&
          handleAddToCart(
            false,
            "OC",
            selectedQuantity,
            router?.query?.Ordercategory as string
          )
        );
      }
      if (
        typeof window !== "undefined" &&
        JSON.parse(localStorage.getItem("CurrentSelectedPatient") as string)
          ?.Id &&
        localStorage.getItem("isContinueShopping") === "true"
      ) {
        handleAddToCart &&
          handleAddToCart(
            false,
            "OC",
            selectedOtcProductQty,
            router?.query?.Ordercategory as string
          );
      } else {
        toggleSelectPatientModal && toggleSelectPatientModal(true);
      }
    } else {
      handleAddToCart && handleAddToCart(false, "OC", selectedQuantity, "N");
    }
  }

  function stockQuantityValidation() {
    if (IsDirectSupplyFromVendor) {
      return false;
    }

    if (userType === USER_TYPE.ASSOCIATE) {
      if (isCDC && !isAgent) {
        return true;
      } else if (currentStockQuantity) {
        return Number(currentStockQuantity) <= 0;
      } else {
        return true;
      }
    } else if (patientGuestStockQuantity) {
      return patientGuestStockQuantity <= 0;
    } else {
      return true;
    }
  }

  function getStockQtyBtnText() {
    if (IsDirectSupplyFromVendor) {
      return "STORE STOCK: AVAILABLE";
    }
    if (storeDcStockQty && storeDcStockQty.storeStockQty > 0) {
      return `STORE STOCK: ${storeDcStockQty.storeStockQty}`;
    } else if (storeDcStockQty && storeDcStockQty.dcStockQty > 0) {
      return "DC IN STOCK";
    }
  }

  function showButton() {
    if (
      IsDirectSupplyFromVendor ||
      (storeDcStockQty && storeDcStockQty.storeStockQty > 0) ||
      (storeDcStockQty && storeDcStockQty.dcStockQty > 0)
    ) {
      return true;
    }
    return false;
  }

  const onChangePackSize = (supply: {
    NumberOfMonths: number;
    Quantity: number;
  }) => {
    setSelectedPack(supply);
    setSelectedQuantity(supply?.Quantity as number);
    setSelectedOtcProductQty &&
      setSelectedOtcProductQty(supply?.Quantity as number);
  };

  const handleQtyChange = (e: any, action: string) => {
    if (action === "decrement") {
      selectedQuantity > 1 && setSelectedQuantity(selectedQuantity - 1);
    } else if (action === "increment") {
      if (eyeCareDetails?.OtcDetail?.MaxSaleQuanity) {
        selectedQuantity < eyeCareDetails?.OtcDetail?.MaxSaleQuanity &&
          setSelectedQuantity(selectedQuantity + 1);
      }
    }
  };

  useEffect(() => {
    const currentSupply = eyeCareDetails?.OtcDetail?.SupplyDetails?.find(
      (supply) => supply?.Quantity === selectedQuantity
    );
    if (currentSupply?.Quantity) {
      setSelectedPack(currentSupply);
    } else {
      setSelectedPack(null);
    }
    setSelectedOtcProductQty && setSelectedOtcProductQty(selectedQuantity);
  }, [selectedQuantity]);

  return (
    <div className={style.overviewWrapper}>
      <h1 className={style.name}>{eyeCareDetails?.OtcDetail?.ProductName}</h1>
      <Box className={style.middleContainer}>
        <Box className={style.priceTagContainer}>
          {(userType !== USER_TYPE.ASSOCIATE || isAgent) &&
            eyeCareDetails?.OtcDetail?.ListPrice !==
              eyeCareDetails?.OtcDetail?.Price && (
              <Box className={style.lineThroughPrice}>
                <span className={style.oldPrice}>
                  ${eyeCareDetails?.OtcDetail?.ListPrice?.toFixed(2)}
                </span>
              </Box>
            )}
          <span className={style.price}>
            ${eyeCareDetails?.OtcDetail?.Price?.toFixed(2)}
          </span>
        </Box>

        {!stockQuantityValidation() && (
          <>
            {(userType !== USER_TYPE.ASSOCIATE || isAgent) && (
              <Box className={style.highlightedTag}>
                {eyeCareDetails?.OtcDetail?.DiscountText && (
                  <Box className={style.tagWrapper}>
                    <span className={style.tagText}>
                      {eyeCareDetails?.OtcDetail?.DiscountText}
                    </span>
                  </Box>
                )}
                {eyeCareDetails?.FreeShippingText && (
                  <Box className={style.tagWrapper}>
                    <span className={style.tagText}>Free shipping *</span>
                  </Box>
                )}
              </Box>
            )}
          </>
        )}
      </Box>
      {userType === USER_TYPE.ASSOCIATE &&
        !isAgent &&
        !isCDC &&
        showButton() && (
          <div>
            <Button
              className={`${style.stockCountButton} ${style.disabled} ${style.qtyStatusButton}`}
              disabled={true}
            >
              {getStockQtyBtnText()}
            </Button>
          </div>
        )}
      {userType === USER_TYPE.ASSOCIATE &&
        !isAgent &&
        !isCDC &&
        currentStockQuantity === "0" &&
        !IsDirectSupplyFromVendor &&
        (isloading ? (
          <Skeleton variant="text" width="100px" height={"25px"} />
        ) : (
          <p className={style.outOfStockMessage}>Out of Stock</p>
        ))}
      {(userType !== USER_TYPE.ASSOCIATE || isAgent) &&
        currentStockQuantity === "0" &&
        patientGuestStockQuantity === 0 &&
        !IsDirectSupplyFromVendor &&
        (isloading ? (
          <Skeleton variant="text" width="100px" height={"25px"} />
        ) : (
          <p className={style.outOfStockMessage}>Out of Stock</p>
        ))}

      {!stockQuantityValidation() && (
        <>
          {eyeCareDetails?.OtcDetail?.SupplyDetails &&
            eyeCareDetails?.OtcDetail?.SupplyDetails?.length > 0 && (
              <div className={style.packsContainer}>
                {eyeCareDetails?.OtcDetail?.SupplyDetails?.map((supply) => {
                  return (
                    <div
                      className={`${style.pack} ${
                        selectedPack?.Quantity === supply?.Quantity
                          ? style.active
                          : ""
                      }`}
                      onClick={() => onChangePackSize(supply)}
                      key={`pack_${supply?.Quantity}`}
                    >
                      {/* {selectedPack?.Quantity === supply?.Quantity && (
                    highlight this pack with style
                  )} */}
                      {supply?.NumberOfMonths === 12
                        ? `Annual`
                        : `${supply?.NumberOfMonths} months`}
                    </div>
                  );
                })}
              </div>
            )}
          <div className={style.otcQuantity}>
            <p className={style.quantityLabel}>Quantity</p>
            <div className={style.quantityIncrement}>
              <Image
                src={minusIcon}
                alt="decrese-quantity"
                height={20}
                width={20}
                className={style.updateImage}
                onClick={(e) => {
                  handleQtyChange(e, "decrement");
                }}
              />
              <span>{selectedQuantity}</span>
              <Image
                src={plusIcon}
                alt="increase-quantity"
                height={20}
                width={20}
                className={style.updateImage}
                onClick={(e) => {
                  handleQtyChange(e, "increment");
                }}
              />
            </div>
          </div>
        </>
      )}

      <div className={style.buttonSection}>
        <Button
          className={`${style.addToCartButton} ${
            stockQuantityValidation() && style.disableForStockZero
          }`}
          onClick={() => handleOtcAddToCart()}
          disabled={stockQuantityValidation() ? true : false}
        >
          Add to cart
        </Button>
        {/* EASY REORDER COMPONENT */}

        {EASY_REORDER_ENABLE === "true" &&
          easyReorderData &&
          !stockQuantityValidation() && (
            <ReorderAndSaveSection
              easyReorderData={easyReorderData}
              selectedFrequency={selectedEasyReorderFrequency}
              setSelectedFrequency={setSelectedEasyReorderFrequency}
            />
          )}
      </div>
    </div>
  );
}

export default EyeCareOverviewSection;
