import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { Grid } from "@mui/material";
import { ProductCarousel } from "@/components/home/productSection/productSection";
import ProductWrap from "../ProductWrap/ProductWrap";
import styles from "./Product.module.scss";

/**
 * Renders a product section with a localized heading, carousel of products,
 * and a call-to-action button. The section supports two product types:
 * Contact Lenses (`CL`) and All Eye Health (`ALL_EYE_HEALTH`).
 *
 * @param type - The type of product data to display. Determines translation keys and flags.
 * @param productData - The product data array to display in the carousel.
 * @returns A section wrapped in `ProductWrap`, showing a heading, carousel, and button.
 */
function Product({
  type,
  productData,
}: {
  type: "CL" | "ALL_EYE_HEALTH";
  productData: any[];
}) {
  const { t } = useTranslation();
  const [products, setProducts] = useState([] as any[]);

  useEffect(() => {
    if (productData?.length) {
      setProducts(productData);
    }
  }, [productData]);

  return (
    <ProductWrap
      heading={t(`EASY_REORDER_PAGE.PRODUCT.${type}.HEADING`)}
      btnName={t(`EASY_REORDER_PAGE.PRODUCT.${type}.BTN_NAME`)}
      btnURL={t(`EASY_REORDER_PAGE.PRODUCT.${type}.BTN_HREF`)}
      mobViewSmall={
        t(`EASY_REORDER_PAGE.PRODUCT.${type}.MOB_VIEW_SMALL`) ? true : false
      }
    >
      <Grid
        width={"100%"}
        paddingTop={{ xs: 0, md: 3 }}
        paddingBottom={{ xs: 5, md: 10 }}
      >
        <ProductCarousel
          alignment={"Contacts"}
          products={products}
          productClassName={styles.productsCard}
          isOtc={type === "ALL_EYE_HEALTH"}
          applyImgBGColor={false}
        />
      </Grid>
    </ProductWrap>
  );
}

export default Product;
