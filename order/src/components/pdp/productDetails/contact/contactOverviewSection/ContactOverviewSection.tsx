import { ContactLensOverviewSectionProps } from "@/types/ProductDetail.types";
import React, { useState, useEffect, FunctionComponent } from "react";
import { useRouter } from "next/router";
import styles from "./ContactOverviewSection.module.scss";
import Image from "next/image";
import {
  ColorType,
  SelectedLensType,
} from "../../../../../types/ProductDetail.types";
import {
  Product_Detail_Errors,
  productTypeCode,
} from "../../../../../constants/productDetail.constants";
import { USER_TYPE } from "@root/host/src/constants/common.constants";
import { Alert, Box, Button, FormHelperText } from "@mui/material";
import { generateProductLink } from "@root/host/src/utils/common.utils";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import { ERROR_MESSAGE } from "@root/host/src/constants/auth.constants";
import DeleteIcon from "@root/assets/Images/icons/delete.svg";
import Link from "next/link";
import Select from "@mui/material/Select";
import MenuItem from "@mui/material/MenuItem";
import dynamic from "next/dynamic";
import ProductColorProp from "@root/host/src/types/productColor.types";
import { useAppSelector } from "@root/host/src/store/useStore";
import { PackType } from "@root/host/src/types/order-common.types";
import ReorderAndSaveSection from "../../common/reorderAndSaveSection/ReorderAndSaveSection";
import plusIcon from "@root/assets/Images/icons/circle-plus.svg";
import minusIcon from "@root/assets/Images/icons/circle-minus.svg";

const EASY_REORDER_ENABLE = process.env.NEXT_PUBLIC_EASY_REORDER_ENABLE;

function ContactOverviewSection(props: ContactLensOverviewSectionProps) {
  const { contactDetails } = props;
  const {
    userType,
    userId,
    selectedLens,
    setSelectedLens,
    easyreorderData,
    warningAlertForEasyReorder,
    setWarningAlertForEasyReorder,
    contactBoxSelection,
    setContactBoxSelection,
    selectedContactColor,
    toggleSelectLensesModal,
    handleAddToCart,
    setSelectedLensPack,
    selectedColor,
    setShowSingleLensWarningModel,
    setShowSearchScreen,
    toggleSelectPatientModal,
    handleContactLensColorChange,
    isCDC,
    selectedEasyReorderFrequency,
    setSelectedEasyReorderFrequency,
  } = props.overviewProps;
  const [showColorError, setShowColorError] = useState<boolean>(false);
  const isAgent = useAppSelector((state) => state.cdcView.data.isAgent);
  const router = useRouter();
  const [isTryItOnEnabled, setIsTryItOnEnabled] = useState<boolean>(false);
  const { showSnackBar } = useSnackBar();
  const [sortedPackSizes, setSortedPackSizes] = useState<PackType[]>([]);

  useEffect(() => {
    if (
      !contactDetails ||
      contactDetails?.ContactLensDetail?.PackSizes.length === 0
    )
      return;

    const nonDiagnostic = contactDetails?.ContactLensDetail
      ? contactDetails?.ContactLensDetail?.PackSizes.filter(
          (item) => item.SupplyText !== "Diagnostic"
        )
      : [];
    const diagnostic = contactDetails?.ContactLensDetail
      ? contactDetails?.ContactLensDetail?.PackSizes.filter(
          (item) => item.SupplyText === "Diagnostic"
        )
      : [];

    const sortedNonDiagnostic = [...nonDiagnostic].sort(
      (a, b) => b.BoxQty - a.BoxQty
    );
    const sortedDiagnostic = [...diagnostic].sort(
      (a, b) => b.BoxQty - a.BoxQty
    );

    setSortedPackSizes([...sortedNonDiagnostic, ...sortedDiagnostic]);
  }, [contactDetails?.ContactLensDetail]);

  useEffect(() => {
    if (
      typeof window !== "undefined" &&
      contactDetails?.ProductType === productTypeCode.CONTACT
    ) {
      const selectedLens: SelectedLensType[] = JSON.parse(
        localStorage.getItem("selectedLens") as string
      )
        ? JSON.parse(localStorage.getItem("selectedLens") as string) || []
        : [];

      if (selectedLens?.length > 0) {
        if (userType === USER_TYPE.PATIENT) {
          const lens = selectedLens.find((lens) => lens?.patientId === userId);
          if (!lens?.lensType) {
            return setSelectedLens && setSelectedLens(undefined);
          }
          setSelectedLens && setSelectedLens(lens);
        } else if (userType === USER_TYPE.ASSOCIATE) {
          const lens = selectedLens[selectedLens.length - 1];
          if (!lens?.lensType) {
            return setSelectedLens && setSelectedLens(undefined);
          }
          setSelectedLens && setSelectedLens(lens);
        } else {
          const lens = selectedLens.find((lens) => lens?.patientId === null);
          if (!lens?.lensType) {
            return setSelectedLens && setSelectedLens(undefined);
          }
          setSelectedLens && setSelectedLens(lens);
        }
      } else {
        setSelectedLens && setSelectedLens(undefined);
      }
    }
  }, [typeof window !== "undefined" && localStorage.getItem("selectedLens")]);

  useEffect(() => {
    if (selectedLens) {
      if (
        (selectedLens?.productEligibleForEasyReorder && !easyreorderData) ||
        (!selectedLens?.productEligibleForEasyReorder && easyreorderData)
      ) {
        // when one product is ineligible
        const ineligibleProductName =
          selectedLens?.productEligibleForEasyReorder
            ? contactDetails?.ContactLensDetail?.ProductName
            : selectedLens?.productName;
        setWarningAlertForEasyReorder &&
          setWarningAlertForEasyReorder(
            `${ineligibleProductName} is unavailable so Reorder & Save cannot be selected.`
          );
      } else if (
        selectedLens?.productEligibleForEasyReorder &&
        easyreorderData
      ) {
        // when both product are eligible
        if (selectedLens?.selectedEasyReorderFrequency) {
          setSelectedEasyReorderFrequency &&
            setSelectedEasyReorderFrequency(
              selectedLens?.selectedEasyReorderFrequency
            );
        }
      }
    } else {
      setWarningAlertForEasyReorder && setWarningAlertForEasyReorder("");
    }
  }, [selectedLens, easyreorderData]);

  useEffect(() => {
    if (contactDetails?.ProductType === productTypeCode.CONTACT) {
      if (selectedLens?.lensType === "left") {
        setContactBoxSelection &&
          setContactBoxSelection({
            ...contactBoxSelection,
            left: 0,
          });
      } else if (selectedLens?.lensType === "right") {
        setContactBoxSelection &&
          setContactBoxSelection({
            ...contactBoxSelection,
            right: 0,
          });
      }
    }
  }, [selectedLens]);

  useEffect(() => {
    if (
      contactDetails?.ProductType === productTypeCode.CONTACT &&
      Array.isArray(contactDetails?.ContactLensDetail?.Colors) &&
      contactDetails?.ContactLensDetail?.Colors?.length &&
      contactDetails?.ContactLensDetail?.Colors?.length > 0 &&
      !!selectedContactColor?.ColorId
    ) {
      setShowColorError(false);
    }
  }, [selectedContactColor?.ColorId]);

  // Looks for a query param in the url to display the select lenses modal
  // immediately, this query param is set when clicking on "Buy Now" in VTO modal.
  useEffect(() => {
    const doOpenSelectLensesModal: boolean = Boolean(router.query.slm);
    if (doOpenSelectLensesModal)
      toggleSelectLensesModal && toggleSelectLensesModal();
  }, [router.query]);

  const handleContactBoxSelection = (e: any) => {
    let { value, name } = e.target;
    setContactBoxSelection &&
      setContactBoxSelection((prev) => ({ ...prev, [name]: Number(value) }));
  };

  const handleContactBoxQtyChange = (e: any, eye: string, type: string) => {
    e.preventDefault();
    e.stopPropagation();
    let currentValue = contactBoxSelection?.[eye] || 0;
    if (type === "increment") {
      if (currentValue < availableLimit) {
        setContactBoxSelection &&
          setContactBoxSelection((prev) => ({
            ...prev,
            [eye]: currentValue + 1,
          }));
      }
    } else if (type === "decrement") {
      if (currentValue > 0) {
        setContactBoxSelection &&
          setContactBoxSelection((prev) => ({
            ...prev,
            [eye]: currentValue - 1,
          }));
      }
    }
  };

  const onChangePackSize = (masterProductId: number) => {
    setSelectedLensPack && setSelectedLensPack(masterProductId);
    const lensPack = contactDetails?.ContactLensDetail?.PackSizes?.find(
      (pack) => pack?.MasterProductId === masterProductId
    );

    router.replace(
      {
        pathname: `/product/${generateProductLink(
          contactDetails?.ProductType === "CL"
            ? (contactDetails?.ContactLensDetail?.SubBrand as string)
            : (lensPack?.Model as string),
          lensPack?.ProductName || "",
          contactDetails?.ProductType === "CL"
            ? lensPack?.Model
            : selectedColor?.VariantNumber,
          contactDetails?.ProductType
        )}`,
        query: {
          ...router?.query,
          pid: selectedColor?.VariantNumber,
          requestId: selectedColor?.Id,
          sku: selectedColor?.VariantNumber,
        },
      },
      `/product/${generateProductLink(
        contactDetails?.ProductType === "CL"
          ? (contactDetails?.ContactLensDetail?.SubBrand as string)
          : (lensPack?.Model as string),
        lensPack?.ProductName || "",
        contactDetails?.ProductType === "CL"
          ? lensPack?.Model
          : selectedColor?.VariantNumber,
        contactDetails?.ProductType
      )}`
    );
  };

  // const handleContactBoxCheck = (name: string) => {
  //   setContactBoxSelection &&
  //     setContactBoxSelection({
  //       ...contactBoxSelection,
  //       [name]:
  //         (contactBoxSelection && contactBoxSelection[name] > 0) ||
  //         availableLimit === 0
  //           ? 0
  //           : 1,
  //     });
  // };

  const availableLimit =
    contactDetails?.ContactLensDetail &&
    contactDetails?.ContactLensDetail?.DaysSupply &&
    contactDetails?.ContactLensDetail?.DaysSupply > 0
      ? Number.isInteger(360 / contactDetails?.ContactLensDetail?.DaysSupply)
        ? 360 / contactDetails?.ContactLensDetail?.DaysSupply
        : Math.trunc(360 / contactDetails?.ContactLensDetail?.DaysSupply) + 1
      : 0;

  useEffect(() => {
    if (availableLimit === 0) {
      setContactBoxSelection &&
        setContactBoxSelection({
          left: 0,
          right: 0,
        });
    } else {
      let RightQty = contactDetails?.ContactLensDetail?.RightQty || 0;
      let LeftQty = contactDetails?.ContactLensDetail?.LeftQty || 0;
      const orderId = router?.query?.ParentOrderId as string;
      if (orderId === null || orderId === undefined) {
        RightQty = 1;
        LeftQty = 1;
      }
      setContactBoxSelection &&
        setContactBoxSelection({
          left: LeftQty,
          right: RightQty,
        });
    }
  }, [availableLimit]);

  const onSelectLens = () => {
    if (
      contactDetails?.ProductType === productTypeCode.CONTACT &&
      Array.isArray(contactDetails?.ContactLensDetail?.Colors) &&
      contactDetails?.ContactLensDetail?.Colors?.length &&
      contactDetails?.ContactLensDetail?.Colors?.length > 0
    ) {
      if (!selectedContactColor?.ColorId) {
        return setShowColorError(true);
      } else {
        setShowColorError(false);
      }
    }

    if (
      contactDetails?.ProductType === productTypeCode.CONTACT &&
      (contactBoxSelection?.left === 0 || contactBoxSelection?.right === 0) &&
      !selectedLens
    ) {
      return (
        setShowSingleLensWarningModel && setShowSingleLensWarningModel(true)
      );
    }

    toggleSelectLensesModal && toggleSelectLensesModal(false);
  };

  const onAssociateSelectLens = () => {
    if (
      contactDetails?.ProductType === productTypeCode.CONTACT &&
      Array.isArray(contactDetails?.ContactLensDetail?.Colors) &&
      contactDetails?.ContactLensDetail?.Colors?.length &&
      contactDetails?.ContactLensDetail?.Colors?.length > 0
    ) {
      if (!selectedContactColor?.ColorId) {
        return setShowColorError(true);
      } else {
        setShowColorError(false);
      }
    }

    if (
      contactDetails?.ProductType === productTypeCode.CONTACT &&
      (contactBoxSelection?.left === 0 || contactBoxSelection?.right === 0) &&
      !selectedLens
    ) {
      return (
        setShowSingleLensWarningModel && setShowSingleLensWarningModel(true)
      );
    }
    if (
      userType === USER_TYPE.ASSOCIATE &&
      typeof window !== "undefined" &&
      JSON.parse(localStorage.getItem("CurrentSelectedPatient") as string)
        ?.Id &&
      localStorage.getItem("isContinueShopping") === "true"
    ) {
      toggleSelectPatientModal && toggleSelectPatientModal(true);
      setShowSearchScreen && setShowSearchScreen(true);
    } else {
      toggleSelectPatientModal && toggleSelectPatientModal(true);
    }
  };

  const onRemoveSelectedLens = () => {
    const selectedLens: SelectedLensType[] = JSON.parse(
      localStorage.getItem("selectedLens") as string
    )
      ? JSON.parse(localStorage.getItem("selectedLens") as string)
      : [];

    if (userType === USER_TYPE.PATIENT) {
      const lens = selectedLens?.filter((lens) => lens?.patientId !== userId);
      localStorage.setItem("selectedLens", JSON.stringify(lens));
    } else if (userType === USER_TYPE.ASSOCIATE) {
      const latestLens = selectedLens[selectedLens.length - 1];
      const lens = selectedLens?.filter(
        (lens) => lens?.patientId !== latestLens?.patientId
      );
      localStorage.setItem("selectedLens", JSON.stringify(lens));
    } else {
      const lens = selectedLens?.filter((lens) => lens?.patientId !== null);
      localStorage.setItem("selectedLens", JSON.stringify(lens));
    }

    setSelectedLens && setSelectedLens(undefined);
  };

  const getRebatePriceMessage = (packData: PackType[]) => {
    const selectedPackSize = packData.find((pack) => pack.IsSelected);

    return {
      AnnualPromotionalPriceText:
        selectedPackSize?.AnnualPromotionalPriceText || "",
      AnnualRebatePriceText: selectedPackSize?.AnnualRebatePriceText || "",
      AnnualRebatePrice: selectedPackSize?.AnnualRebatePrice || 0,
      AnnualPromotionalPrice: selectedPackSize?.AnnualPromotionalPrice || 0,
      isDiagnostic: selectedPackSize?.IsDiagnostic,
    };
  };
  return (
    <div className={styles.overviewWrapper}>
      <h1 className={styles.name}>
        {contactDetails?.ContactLensDetail?.SubBrand}
      </h1>

      <Box className={styles.middleContainer}>
        <Box className={styles.priceTagContainer}>
          {contactDetails?.ContactLensDetail?.PackSizes &&
            (getRebatePriceMessage(contactDetails?.ContactLensDetail?.PackSizes)
              ?.AnnualPromotionalPrice > 0 ||
              getRebatePriceMessage(
                contactDetails?.ContactLensDetail?.PackSizes
              )?.AnnualRebatePrice > 0) && (
              <Box className={styles.lineThroughPrice}>
                <span className={styles.oldPrice}>
                  ${contactDetails?.ContactLensDetail?.ListPrice?.toFixed(2)}
                </span>
              </Box>
            )}
          {!(
            contactDetails?.ContactLensDetail?.PackSizes &&
            (getRebatePriceMessage(contactDetails?.ContactLensDetail?.PackSizes)
              ?.AnnualPromotionalPrice > 0 ||
              getRebatePriceMessage(
                contactDetails?.ContactLensDetail?.PackSizes
              )?.AnnualRebatePrice > 0)
          ) && (
            <span className={styles.price}>
              ${contactDetails?.ContactLensDetail?.Price?.toFixed(2) || 0}
            </span>
          )}
          {contactDetails?.ContactLensDetail?.PackSizes &&
            getRebatePriceMessage(contactDetails?.ContactLensDetail?.PackSizes)
              ?.AnnualPromotionalPrice > 0 &&
            !getRebatePriceMessage(contactDetails?.ContactLensDetail?.PackSizes)
              ?.isDiagnostic && (
              <span className={styles.price}>
                $
                {getRebatePriceMessage(
                  contactDetails?.ContactLensDetail?.PackSizes
                )?.AnnualPromotionalPrice?.toFixed(2) || 0}
              </span>
            )}
        </Box>
        {contactDetails?.ContactLensDetail?.PackSizes && (
          <>
            {(userType !== USER_TYPE.ASSOCIATE || isAgent) && (
              <Box className={styles.highlightedTag}>
                <Box className={styles.tagWrapper}>
                  <span className={styles.tagText}>
                    {
                      getRebatePriceMessage(
                        contactDetails?.ContactLensDetail?.PackSizes
                      )?.AnnualPromotionalPriceText
                    }
                  </span>
                </Box>
                {contactDetails?.FreeShippingText && (
                  <Box className={styles.tagWrapper}>
                    <span className={styles.tagText}>Free shipping *</span>
                  </Box>
                )}
              </Box>
            )}
          </>
        )}
      </Box>

      {contactDetails?.ContactLensDetail?.PackSizes && (
        <>
          {getRebatePriceMessage(contactDetails?.ContactLensDetail?.PackSizes)
            ?.AnnualRebatePrice > 0 &&
            !getRebatePriceMessage(contactDetails?.ContactLensDetail?.PackSizes)
              ?.isDiagnostic && (
              <Box
                component={"div"}
                className={styles.rebatePriceContainer}
                sx={{ mt: 2, mb: "20px" }}
              >
                <span
                  className={styles.rebatePrice}
                  data-testid="product-price"
                >
                  $
                  {getRebatePriceMessage(
                    contactDetails?.ContactLensDetail?.PackSizes
                  )?.AnnualRebatePrice?.toFixed(2) || 0}
                </span>
                <Link
                  href={"/available-rebates"}
                  className={styles.rebatePriceText}
                  target="_blank"
                >
                  {
                    getRebatePriceMessage(
                      contactDetails?.ContactLensDetail?.PackSizes
                    )?.AnnualRebatePriceText
                  }
                </Link>
              </Box>
            )}
        </>
      )}

      {/* color section */}
      {contactDetails?.ProductType === productTypeCode.CONTACT &&
      Array.isArray(contactDetails?.ContactLensDetail?.Colors) &&
      contactDetails?.ContactLensDetail?.Colors?.length &&
      contactDetails?.ContactLensDetail?.Colors?.length > 0 ? (
        <div className={styles.colors}>
          <div>
            <Select
              fullWidth
              name="Colors"
              className={styles.colorSelect}
              value={
                selectedContactColor !== undefined &&
                selectedContactColor.ColorId
                  ? selectedContactColor.ColorId.toString()
                  : "default"
              }
              onChange={(event: any) => {
                const currentColor =
                  contactDetails?.ContactLensDetail?.Colors?.find(
                    (color) =>
                      color.ColorId.toString() ===
                      event?.target?.value?.toString()
                  );
                handleContactLensColorChange &&
                  currentColor?.ColorId &&
                  handleContactLensColorChange(currentColor);
              }}
              MenuProps={{ elevation: 0, classes: { paper: styles.menuPaper } }}
              renderValue={(selected) => {
                if (selected === "default") {
                  return (
                    <span className={styles.placeholder}>Select Color</span>
                  );
                }
                return contactDetails?.ContactLensDetail?.Colors?.find(
                  (color) => color.ColorId.toString() === selected
                )?.Color;
              }}
            >
              <MenuItem disabled key={`select-color-default`} value={"default"}>
                {"Select Color"}
              </MenuItem>
              {contactDetails?.ContactLensDetail?.Colors?.map(
                (color: ColorType) => {
                  return (
                    <MenuItem
                      key={`available-pack-${color.ColorId}`}
                      value={color?.ColorId}
                    >
                      {color.Color}
                    </MenuItem>
                  );
                }
              )}
            </Select>
          </div>
          {showColorError && (
            <FormHelperText error={true}>
              {Product_Detail_Errors.Select_Color}
            </FormHelperText>
          )}
        </div>
      ) : (
        <></>
      )}
      <div className={styles.boxSelectorContainer}>
        <div className={styles.contactQuantity}>
          <p className={styles.quantityLabel}>Right Eye</p>
          <div className={styles.quantityIncrement}>
            {selectedLens?.lensType === "right" ? (
              <div className={styles.lensBoxContainer}>
                <div className={styles.lensBoxProductName}>
                  {`${selectedLens?.productName} (${selectedLens?.model}) X ${selectedLens?.lensQuantity}`}
                </div>
                <button onClick={onRemoveSelectedLens}>
                  <Image
                    height={14}
                    width={14}
                    src={DeleteIcon}
                    alt="delete-icon"
                  />
                </button>
              </div>
            ) : (
              <>
                <button
                  disabled={contactBoxSelection?.right === 0}
                  style={
                    contactBoxSelection?.right === 0
                      ? { cursor: "not-allowed" }
                      : { cursor: "pointer" }
                  }
                  className={`${styles.updateImage} ${
                    contactBoxSelection?.right === 0 || availableLimit === 0
                      ? "add disable class"
                      : ""
                  }`}
                  onClick={(e) => {
                    handleContactBoxQtyChange(e, "right", "decrement");
                  }}
                  aria-label="Decrease number of right-eye contact lens boxes"
                >
                  <Image
                    src={minusIcon}
                    alt="decrese-quantity"
                    height={20}
                    width={20}
                  />
                </button>
                <span>
                  {contactBoxSelection?.right}{" "}
                  {contactBoxSelection?.right && contactBoxSelection?.right > 1
                    ? "boxes"
                    : "box"}
                </span>
                <button
                  type="button"
                  onClick={(e) => {
                    handleContactBoxQtyChange(e, "right", "increment");
                  }}
                  aria-label="Increase number of right-eye contact lens boxes"
                  style={{ cursor: "pointer" }}
                  className={styles.updateImage}
                >
                  <Image
                    src={plusIcon}
                    alt="increase-quantity"
                    height={20}
                    width={20}
                  />
                </button>
              </>
            )}
          </div>
        </div>
        <div className={styles.contactQuantity}>
          <p className={styles.quantityLabel}>Left Eye</p>
          <div className={styles.quantityIncrement}>
            {selectedLens?.lensType === "left" ? (
              <div className={styles.lensBoxContainer}>
                <div className={styles.lensBoxProductName}>
                  {`${selectedLens?.productName} (${selectedLens?.model}) X ${selectedLens?.lensQuantity}`}
                </div>
                <button onClick={onRemoveSelectedLens}>
                  <Image
                    height={14}
                    width={14}
                    src={DeleteIcon}
                    alt="delete-icon"
                  />
                </button>
              </div>
            ) : (
              <>
                <button
                  disabled={contactBoxSelection?.left === 0}
                  style={
                    contactBoxSelection?.left === 0
                      ? { cursor: "not-allowed" }
                      : { cursor: "pointer" }
                  }
                  className={styles.updateImage}
                  onClick={(e) => {
                    handleContactBoxQtyChange(e, "left", "decrement");
                  }}
                  aria-label="Decrease number of left-eye contact lens boxes"
                >
                  <Image
                    src={minusIcon}
                    alt="decrese-quantity"
                    height={20}
                    width={20}
                  />
                </button>
                <span>
                  {contactBoxSelection?.left}{" "}
                  {contactBoxSelection?.left && contactBoxSelection?.left > 1
                    ? "boxes"
                    : "box"}
                </span>
                <button
                  className={styles.updateImage}
                  onClick={(e) => {
                    handleContactBoxQtyChange(e, "left", "increment");
                  }}
                  aria-label="Increase number of left-eye contact lens boxes"
                  type="button"
                  style={{ cursor: "pointer" }}
                >
                  <Image
                    src={plusIcon}
                    alt="increase-quantity"
                    height={20}
                    width={20}
                  />
                </button>
              </>
            )}
          </div>
        </div>
      </div>

      <div className={styles.packsContainer}>
        {sortedPackSizes?.map((pack, packIndex) => {
          return (
            <button
              className={`${styles.pack} ${
                pack?.IsSelected ? styles.active : ""
              }`}
              onClick={() => onChangePackSize(pack?.MasterProductId)}
              key={`pack_${packIndex}`}
              aria-label={`${pack?.BoxQty} pack size`}
            >
              <div className={styles.packName}>{pack?.BoxQty} Pack</div>
              <div className={styles.supply}>{pack?.SupplyText as string}</div>
            </button>
          );
        })}
      </div>
      {warningAlertForEasyReorder && (
        <Alert severity="warning" className={styles.warningAlert}>
          {warningAlertForEasyReorder}
        </Alert>
      )}
      <Box className={styles.buttonSection}>
        <Button
          className={styles.addToCartButton}
          onClick={() => {
            if (userType !== USER_TYPE.ASSOCIATE || isAgent) {
              onSelectLens();
            } else {
              onAssociateSelectLens();
            }
          }}
          disabled={
            (contactBoxSelection?.left === 0 &&
              contactBoxSelection?.right === 0) ||
            isCDC ||
            availableLimit === 0
          }
          style={
            (contactBoxSelection?.left === 0 &&
              contactBoxSelection?.right === 0) ||
            isCDC ||
            availableLimit === 0
              ? {
                  cursor: "not-allowed",
                }
              : { cursor: "pointer" }
          }
        >
          <span>Add to Cart</span>{" "}
        </Button>
        {/* EASY REORDER COMPONENT */}
        {EASY_REORDER_ENABLE === "true" && easyreorderData && (
          <ReorderAndSaveSection
            easyReorderData={easyreorderData}
            selectedFrequency={selectedEasyReorderFrequency}
            setSelectedFrequency={setSelectedEasyReorderFrequency}
            warningAlertForEasyReorder={warningAlertForEasyReorder}
          />
        )}
      </Box>

      {contactDetails?.ContactLensDetail?.PackSizes &&
        getRebatePriceMessage(contactDetails?.ContactLensDetail?.PackSizes)
          ?.AnnualRebatePrice > 0 &&
        !getRebatePriceMessage(contactDetails?.ContactLensDetail?.PackSizes)
          ?.isDiagnostic &&
        contactDetails.ContactLensDetail?.RebateUrl && (
          <p className={styles.rebateMessageDesc}>
            To apply for the rebate, please keep your receipt and visit the
            manufacturer’s website for more{" "}
            <Link
              href={contactDetails.ContactLensDetail?.RebateUrl}
              target="_blank"
              className={styles.rebateLink}
            >
              details
            </Link>
            .
          </p>
        )}
    </div>
  );
}

export default ContactOverviewSection;
