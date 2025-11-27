import {
  OtcProductDetailType,
  ProductDetailFrameDetailType,
  ProductDetailType,
} from "@/types/ProductDetail.types";
import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Box,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
  useMediaQuery,
} from "@mui/material";
import React from "react";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import styles from "./EyeCareDescriptionSection.module.scss";
import Image from "next/image";
import { eyeCareProductDetails } from "@/utils/pdp.utils";

function EyeCareDescriptionSection(props: { productData: ProductDetailType }) {
  const mobile = useMediaQuery("(max-width:600px)");
  return (
    <Box className={styles.descriptionWrapper}>
      {props.productData?.OtcDetail?.Description && (
        <Accordion elevation={0} defaultExpanded>
          <AccordionSummary
            expandIcon={<ExpandMoreIcon />}
            aria-controls="panel1-content"
            id="panel1-header"
          >
            <Typography component="span" className={styles.accordionTitle}>
              Description
            </Typography>
          </AccordionSummary>
          <AccordionDetails className={styles.accordionDetails}>
            {props.productData?.OtcDetail?.Description}
          </AccordionDetails>
        </Accordion>
      )}
      <Accordion elevation={0} defaultExpanded>
        <AccordionSummary
          expandIcon={<ExpandMoreIcon />}
          aria-controls="panel2-content"
          id="panel2-header"
        >
          <Typography component="span" className={styles.accordionTitle}>
            Specifications
          </Typography>
        </AccordionSummary>
        <AccordionDetails className={styles.accordionDetails}>
          <Box className={styles.specificationsWrapper}>
            {props?.productData?.OtcDetail?.Ingredients && (
              <Box className={styles.productDetails}>
                <Box className={styles.specificationLabel}>Ingredients</Box>
                <Box className={styles.specificationValue}>
                  <TableContainer component={Paper} elevation={0}>
                    <Table aria-label="product table">
                      <TableBody>
                        {props?.productData?.OtcDetail?.Ingredients?.split(
                          ":"
                        )?.map((ingredient, index) => {
                          return (
                            <TableRow key={`ingredient-${index}`}>
                              <TableCell className={styles.rowDesc}>
                                {ingredient}
                              </TableCell>
                            </TableRow>
                          );
                        })}
                      </TableBody>
                    </Table>
                  </TableContainer>
                </Box>
              </Box>
            )}
            <Box className={styles.productDetails}>
              <Box className={styles.specificationLabel}>Details</Box>
              <Box className={styles.specificationValue}>
                <TableContainer component={Paper} elevation={0}>
                  <Table aria-label="product table">
                    <TableBody>
                      {eyeCareProductDetails(
                        props?.productData
                          ?.OtcDetail as OtcProductDetailType | null
                      )
                        .filter(
                          (detail) =>
                            detail.data !== null &&
                            detail.data !== undefined &&
                            detail.data !== ""
                        )
                        .map((detail) => (
                          <TableRow key={detail.name}>
                            <TableCell
                              component="th"
                              scope="row"
                              className={styles.rowTitle}
                            >
                              {detail.name}
                            </TableCell>
                            <TableCell className={styles.rowDesc}>
                              {detail.data}
                            </TableCell>
                          </TableRow>
                        ))}
                    </TableBody>
                  </Table>
                </TableContainer>
              </Box>
            </Box>
          </Box>
          {props?.productData?.OtcDetail?.OtherIngredients && (
            <Box className={styles.otherDetails}>
              <Box className={styles.specificationLabel}>Other Ingredients</Box>
              <Box className={styles.otherValue}>
                {props?.productData?.OtcDetail?.OtherIngredients}
              </Box>
            </Box>
          )}
        </AccordionDetails>
      </Accordion>
      {(props?.productData?.OtcDetail?.RecommendedFor ||
        props?.productData?.OtcDetail?.Directions) && (
        <Accordion elevation={0} defaultExpanded>
          <AccordionSummary
            expandIcon={<ExpandMoreIcon />}
            aria-controls="panel2-content"
            id="panel2-header"
          >
            <Typography component="span" className={styles.accordionTitle}>
              Directions & Recommendations
            </Typography>
          </AccordionSummary>
          <AccordionDetails className={styles.accordionDetails}>
            <Box className={styles.specificationsWrapper}>
              {props?.productData?.OtcDetail?.RecommendedFor && (
                <Box className={styles.productDetails}>
                  <Box className={styles.specificationLabel}>
                    Recommended for
                  </Box>
                  <Box className={styles.specificationValue}>
                    <ul className={styles.descriptionList}>
                      {props?.productData?.OtcDetail?.RecommendedFor?.split(
                        ":"
                      )?.map((recommended, index) => {
                        return (
                          <li key={`recommended-${index}`}>{recommended}</li>
                        );
                      })}
                    </ul>
                  </Box>
                </Box>
              )}
              {props?.productData?.OtcDetail?.Directions && (
                <Box className={styles.productDetails}>
                  <Box className={styles.specificationLabel}>Directions</Box>
                  <Box className={styles.specificationValue}>
                    <span>{props?.productData?.OtcDetail?.Directions}</span>
                  </Box>
                </Box>
              )}
            </Box>
          </AccordionDetails>
        </Accordion>
      )}
    </Box>
  );
}

export default EyeCareDescriptionSection;
