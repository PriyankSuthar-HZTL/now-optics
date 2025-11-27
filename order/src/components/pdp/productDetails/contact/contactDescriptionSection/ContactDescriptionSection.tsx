import {
  ProductDetailType,
  ProductDetailContactDetailType,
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
import styles from "./ContactDescriptionSection.module.scss";
import Image from "next/image";
import { contactProductDetails } from "@/utils/pdp.utils";

function ContactDescriptionSection(props: { productData: ProductDetailType }) {
  const mobile = useMediaQuery("(max-width:600px)");
  return (
    <Box className={styles.descriptionWrapper}>
      {props.productData?.ContactLensDetail?.Description && (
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
            {props.productData?.ContactLensDetail?.Description}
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
            <Box className={styles.productDetails}>
              <Box className={styles.specificationLabel}>Product Details</Box>
              <Box className={styles.specificationValue}>
                <TableContainer component={Paper} elevation={0}>
                  <Table aria-label="product table">
                    <TableBody>
                      {contactProductDetails(
                        props?.productData
                          ?.ContactLensDetail as ProductDetailContactDetailType | null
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
        </AccordionDetails>
      </Accordion>
    </Box>
  );
}

export default ContactDescriptionSection;
