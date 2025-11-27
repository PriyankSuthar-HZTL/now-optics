import React, { FunctionComponent, useState } from "react";
import styles from "./ItemsList.module.scss";
import {
  PRICE_BREAKUP_TABLE_HEADER,
  orderTypeCode,
} from "@/constants/productDetail.constants";
import Image from "next/image";
import rightArrow from "../../../../../assets/Images/icons/arrow.svg";
import { CartOrder } from "@/types/Cart.types";
import { itemsListProps } from "@/types/Checkout.types";
import {
  getLineItemProductNameForBreakdownOnCartAndCheckout,
  getSPOrderFRLineItem,
  groupedLineItemsForSPOrder,
} from "@/utils/cart.utils";
import { Box, Collapse, Grid } from "@mui/material";
import Link from "next/link";
import dynamic from "next/dynamic";
import { IconDTO } from "@root/host/src/types/IconSVG.types";

const IconSVG = dynamic(() => import("host/IconSVG"), {
  ssr: false,
}) as FunctionComponent<IconDTO>;

const ItemsList = ({ cartOrders, userType }: itemsListProps) => {
  const [openedItem, setOpenedItem] = useState<number | null>(null);
  const EASY_REORDER_ENABLE = process.env.NEXT_PUBLIC_EASY_REORDER_ENABLE;

  const newcartOrders =
    cartOrders &&
    cartOrders?.filter((item: CartOrder) => {
      return item?.IsShippingOrder !== true;
    });

  const handleDetailsOpening = (index: number) => {
    if (openedItem !== index) setOpenedItem(index);
    else setOpenedItem(null);
  };

  const getProductDisplayName = (product: CartOrder) => {
    const hasLineItemFR = getSPOrderFRLineItem(product);
    if (
      product?.LineItems[0]?.ProductTypeCode === orderTypeCode.CONTACT.code &&
      product?.LineItems?.length > 1
    ) {
      const isBrandSame = product?.LineItems?.every(
        (item) =>
          item?.Brand === product?.LineItems[0]?.Brand &&
          item?.ProductName === product?.LineItems[0]?.ProductName
      );

      return !isBrandSame &&
        product?.LineItems[0]?.Brand &&
        product?.LineItems[1]?.ProductName &&
        product?.LineItems[1]?.Brand
        ? `${product?.LineItems[0]?.ProductName} (${product?.LineItems[0]?.Brand}) * ${product?.LineItems[1]?.ProductName} (${product?.LineItems[1]?.Brand})`
        : product?.LineItems[0]?.ProductName;
    }
    if (hasLineItemFR) {
      return hasLineItemFR?.ProductName;
    }
    if (product?.Pof) {
      return product?.Pof?.ProductName;
    }

    return product?.LineItems[0]?.ProductName;
  };

  return (
    <div className={styles.itemsList}>
      <h2 className={styles.pageheading}>Item Details</h2>
      {newcartOrders &&
        newcartOrders?.map((product: CartOrder, productIndex: number) => {
          return (
            <div
              className={styles.dataContainer}
              key={`productSection_${productIndex}`}
            >
              <div className={styles.topContainer}>
                <div className={styles.productContainer}>
                  {(getSPOrderFRLineItem(product)?.ProductImageUrl ||
                    (product.LineItems.length > 0 &&
                      product.LineItems[0]?.ProductImageUrl)) && (
                    <Image
                      className={styles.productImage}
                      src={
                        getSPOrderFRLineItem(product)
                          ? (getSPOrderFRLineItem(product)
                              ?.ProductImageUrl as string)
                          : (product.LineItems[0].ProductImageUrl as string)
                      }
                      alt="frame-image"
                      height={80}
                      width={120}
                    />
                  )}
                  <div className={styles.nameContainer}>
                    <span
                      className={styles.name}
                      data-testid="cart-product-name"
                    >
                      {product?.OrderTypeCode === orderTypeCode.EXAM.code
                        ? "Professional Services"
                        : getProductDisplayName(product)}
                    </span>
                  </div>

                  <span className={styles.price}>
                    ${product?.TotalRetail?.toFixed(2)}
                  </span>
                  {
                    //glass selection data expand arrow conditionaly rendered for glass and contact
                    (product?.OrderTypeCode === orderTypeCode.SPECTACLE.code ||
                      product?.OrderTypeCode === orderTypeCode.EXAM.code ||
                      product?.OrderTypeCode ===
                        orderTypeCode.CONTACT.code) && (
                      <Image
                        src={rightArrow}
                        alt="right arrow"
                        width={12}
                        height={16}
                        style={{ cursor: "pointer" }}
                        className={
                          openedItem === productIndex
                            ? styles.rotatedArrow
                            : styles.arrow
                        }
                        onClick={() => handleDetailsOpening(productIndex)}
                        data-testid="prescription-detail-open"
                      />
                    )
                  }
                </div>
                {EASY_REORDER_ENABLE === "true" &&
                  product?.IsSubscriptionOrder &&
                  product?.OrderSubscriptionFrequency && (
                    <div className={styles.reorderContainer}>
                      <IconSVG
                        name="reload_button"
                        width="20"
                        height="20"
                        viewBox="0 0 20 20"
                        fill="none"
                        stroke="var(--secondary-color)"
                      />
                      <p className={styles.reorderText}>
                        {product?.OrderSubscriptionFrequency === 12
                          ? "Annual"
                          : `${product?.OrderSubscriptionFrequency} Month`}
                      </p>
                    </div>
                  )}
                <div className={styles.detailsContainer}>
                  {(product?.OrderTypeCode === orderTypeCode.SPECTACLE.code ||
                    product?.OrderTypeCode === orderTypeCode.CONTACT.code ||
                    product?.OrderTypeCode === orderTypeCode.EXAM.code) && (
                    <Collapse in={openedItem === productIndex}>
                      <Box className={styles.detailContainer}>
                        <Grid container spacing={2}>
                          <Grid
                            item
                            xs={4}
                            sm={5}
                            className={styles.heading}
                          ></Grid>
                          {PRICE_BREAKUP_TABLE_HEADER.map((header, index) => (
                            <Grid
                              key={index}
                              item
                              xs={header.spaceXS}
                              sm={header.spaceSM}
                              className={styles.heading}
                            >
                              {header.name}
                            </Grid>
                          ))}
                        </Grid>

                        {product?.OrderTypeCode === orderTypeCode.SPECTACLE.code
                          ? groupedLineItemsForSPOrder(product?.LineItems)
                              .filter(
                                (examTypes: any) =>
                                  examTypes?.DisplaySequence > 0
                              )
                              .map((examTypes: any, examTypesIndex: number) => (
                                <Grid
                                  container
                                  spacing={2}
                                  key={examTypesIndex}
                                >
                                  <Grid
                                    item
                                    xs={4}
                                    sm={5}
                                    className={styles.detailName}
                                  >
                                    {getLineItemProductNameForBreakdownOnCartAndCheckout(
                                      product,
                                      examTypes
                                    )}
                                  </Grid>
                                  <Grid
                                    item
                                    xs={3}
                                    sm={2}
                                    className={styles.detailPrice}
                                  >
                                    {!examTypes?.IsIncluded
                                      ? examTypes?.ListPrice > 0
                                        ? "$" + examTypes?.ListPrice?.toFixed(2)
                                        : "-"
                                      : "-"}
                                  </Grid>
                                  <Grid
                                    item
                                    xs={2}
                                    className={styles.detailPrice}
                                  >
                                    {!examTypes?.IsIncluded
                                      ? examTypes?.Saving > 0
                                        ? "($" +
                                          examTypes?.Saving?.toFixed(2) +
                                          ")"
                                        : "-"
                                      : "-"}
                                  </Grid>
                                  <Grid
                                    item
                                    xs={3}
                                    className={styles.detailPrice}
                                  >
                                    {!examTypes?.IsIncluded
                                      ? examTypes?.TotalAfterSaving > 0
                                        ? "$" +
                                          examTypes?.TotalAfterSaving?.toFixed(
                                            2
                                          )
                                        : "Included"
                                      : "Included"}
                                  </Grid>
                                </Grid>
                              ))
                          : product?.LineItems.map(
                              (examTypes: any, examTypesIndex: number) => (
                                <Grid
                                  container
                                  spacing={2}
                                  key={examTypesIndex}
                                >
                                  <Grid
                                    item
                                    xs={4}
                                    sm={5}
                                    className={styles.detailName}
                                  >
                                    {getLineItemProductNameForBreakdownOnCartAndCheckout(
                                      product,
                                      examTypes
                                    )}
                                  </Grid>
                                  <Grid
                                    item
                                    xs={3}
                                    sm={2}
                                    className={styles.detailPrice}
                                  >
                                    {!examTypes?.IsIncluded
                                      ? examTypes?.ListPrice > 0
                                        ? "$" + examTypes?.ListPrice?.toFixed(2)
                                        : "-"
                                      : "-"}
                                  </Grid>
                                  <Grid
                                    item
                                    xs={2}
                                    className={styles.detailPrice}
                                  >
                                    {!examTypes?.IsIncluded
                                      ? examTypes?.Saving > 0
                                        ? "($" +
                                          examTypes?.Saving?.toFixed(2) +
                                          ")"
                                        : "-"
                                      : "-"}
                                  </Grid>
                                  <Grid
                                    item
                                    xs={3}
                                    className={styles.detailPrice}
                                  >
                                    {!examTypes?.IsIncluded
                                      ? examTypes?.TotalAfterSaving > 0
                                        ? "$" +
                                          examTypes?.TotalAfterSaving?.toFixed(
                                            2
                                          )
                                        : "Included"
                                      : "Included"}
                                  </Grid>
                                </Grid>
                              )
                            )}
                      </Box>
                    </Collapse>
                  )}

                  <Collapse in={openedItem === productIndex}>
                    <Box className={styles.detailContainer}>
                      <Grid container spacing={2}>
                        <Grid item xs={4} sm={5} className={styles.detailName}>
                          Subtotal
                        </Grid>
                        <Grid item xs={3} sm={2} className={styles.detailPrice}>
                          ${product?.TotalRetail?.toFixed(2)}
                        </Grid>
                        <Grid item xs={2} className={styles.detailPrice}>
                          ($
                          {product?.Saving?.toFixed(2)})
                        </Grid>
                        <Grid item xs={3} className={styles.detailPrice}>
                          ${product?.TotalAfterSaving?.toFixed(2)}
                        </Grid>
                      </Grid>
                    </Box>
                  </Collapse>
                </div>

                {/* TODO: uncomment and update after getting lens material data in the API  */}
                {/* {openedItem === productIndex && product.prescription_type && (
                <div
                  className={styles.detailsContainer}
                  data-testid="checkout-product-prescription-type"
                >
                  <div className={styles.detailContainer}>
                    <span className={styles.detailName}>
                      {`${product.prescription_type.selectedOption}${
                        product.prescription_type.selectedRadio
                          ? `-${product.prescription_type.selectedRadio}`
                          : ""
                      }${
                        product.prescription_type.selectedCheckbox
                          ? `-${product.prescription_type.selectedCheckbox}`
                          : ""
                      }`}
                    </span>
                    <span className={styles.detailPrice}>
                      ${product.prescription_type.price}
                    </span>
                  </div>
                  <div className={styles.detailContainer}>
                    <span className={styles.detailName}>
                      {`${product.lens_material?.selectedOption}${
                        product?.lens_material?.selectedRadio
                          ? `-${product.lens_material.selectedRadio}`
                          : ""
                      }${
                        product?.lens_material?.selectedCheckbox
                          ? `-${product.lens_material.selectedCheckbox}`
                          : ""
                      }`}
                    </span>
                    <span className={styles.detailPrice}>
                      {product?.lens_material?.price
                        ? `$${product.lens_material.price}`
                        : "FREE"}
                    </span>
                  </div>

                  <div className={styles.detailContainer}>
                    <span className={styles.detailName}>UV Protection</span>
                    <span className={styles.detailPrice}>
                      {product.uv_protection ? "Included" : "Not Included"}
                    </span>
                  </div>
                  <div className={styles.detailContainer}>
                    <span className={styles.detailName}>Scratch Resistant</span>
                    <span className={styles.detailPrice}>
                      {product.scratch_resistant ? "Included" : "Not Included"}
                    </span>
                  </div>
                  <div className={styles.detailContainer}>
                    <span className={styles.detailName}>{`${
                      product?.lens_type?.selectedOption
                    }${
                      product?.lens_type?.selectedRadio
                        ? `-${product?.lens_type?.selectedRadio}`
                        : ""
                    }${
                      product?.lens_type?.selectedCheckbox
                        ? `-{product.lens_type.selectedCheckbox}`
                        : ""
                    }`}</span>
                    <span className={styles.detailPrice}>
                      {product?.lens_type?.price
                        ? `$${product?.lens_type?.price}`
                        : "FREE"}
                    </span>
                  </div>
                </div>
              )} */}
              </div>
              {(product.TotalPromotion + product?.TotalDiscount > 0 ||
                product.LineItems[0]?.IsShowRebateText) && (
                <>
                  <hr />
                  {
                    //Conditionally rendering for Rebate Text
                    product.LineItems[0]?.IsShowRebateText && (
                      <div className={styles.rebateAvailableText} tabIndex={0}>
                        Rebate available based on supply,{" "}
                        <Link
                          href="./available-rebates"
                          className={styles.linkText}
                        >
                          learn more!
                        </Link>
                      </div>
                    )
                  }
                  {product.TotalPromotion + product?.TotalDiscount > 0 && (
                    <div className={styles.summaryContainer}>
                      <div className={styles.summaryItem}>
                        <div className={styles.price}>
                          <span className={styles.priceTitle}>Savings:</span>
                          <span className={styles.price}>
                            $
                            {(
                              product?.TotalPromotion + product?.TotalDiscount
                            )?.toFixed(2)}
                          </span>
                        </div>
                      </div>
                      <div className={styles.summaryItem}>
                        <span className={styles.price}>
                          <span className={styles.priceTitle}>Total:</span>
                          <span className={styles.price}>
                            $
                            {(
                              product.TotalRetail -
                              product?.TotalPromotion -
                              product?.TotalDiscount
                            )?.toFixed(2)}
                          </span>
                        </span>
                      </div>
                    </div>
                  )}
                </>
              )}
            </div>
          );
        })}
    </div>
  );
};

export default ItemsList;
