import React from "react";
import {
  Box,
  Skeleton,
  Stack,
  AccordionDetails,
  Accordion,
  AccordionSummary,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableRow,
} from "@mui/material";
import styles from "./ProductDetailsSkeleton.module.scss";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";

const ProductPageSkeleton = () => {
  return (
    <Box className={styles.productDetailPage}>
      <Box>
        <Box className={styles.pdpBreadcrumb}>
          <Skeleton variant="text" width={300} height={24} />
        </Box>
        {/* // PRODUCT DETAILS SECTION */}
        <Box className={styles.productDetailContainer}>
          <Box className={styles.productWrapper}>
            <section className={styles.leftSection}>
              <Stack spacing={2}>
                <Skeleton
                  variant="rectangular"
                  width="100%"
                  className={styles.productImageSkeleton}
                />
                <Box className={styles.descriptionWrapper}>
                  <Accordion elevation={0} defaultExpanded>
                    <AccordionSummary
                      expandIcon={<ExpandMoreIcon />}
                      aria-controls="panel1-content"
                      id="panel1-header"
                    >
                      <Skeleton variant="rectangular" width={150} height={30} />
                    </AccordionSummary>
                    <AccordionDetails className={styles.accordionDetails}>
                      <Skeleton
                        variant="rectangular"
                        width="100%"
                        height={30}
                      />
                    </AccordionDetails>
                  </Accordion>
                  <Accordion elevation={0} defaultExpanded>
                    <AccordionSummary
                      expandIcon={<ExpandMoreIcon />}
                      aria-controls="panel2-content"
                      id="panel2-header"
                    >
                      <Skeleton variant="rectangular" width={150} height={30} />
                    </AccordionSummary>
                    <AccordionDetails className={styles.accordionDetails}>
                      <Box className={styles.specificationsWrapper}>
                        <Box className={styles.productDetails}>
                          <Box className={styles.specificationLabel}>
                            <Skeleton
                              variant="rectangular"
                              width={100}
                              height={12}
                            />
                          </Box>
                          <Box className={styles.specificationValue}>
                            <TableContainer component={Paper} elevation={0}>
                              <Table aria-label="product table">
                                <TableBody>
                                  {Array.from({ length: 6 }).map((_, index) => (
                                    <TableRow key={index}>
                                      <TableCell
                                        component="th"
                                        scope="row"
                                        className={styles.rowTitle}
                                      >
                                        <Skeleton
                                          variant="rectangular"
                                          width={100}
                                          height={15}
                                        />
                                      </TableCell>
                                      <TableCell className={styles.rowDesc}>
                                        <Skeleton
                                          variant="rectangular"
                                          width={100}
                                          height={15}
                                        />
                                      </TableCell>
                                    </TableRow>
                                  ))}
                                </TableBody>
                              </Table>
                            </TableContainer>
                          </Box>
                        </Box>
                        <Box className={styles.frameDetails}>
                          <Box className={styles.specificationLabel}>
                            <Skeleton
                              variant="rectangular"
                              width={100}
                              height={12}
                            />
                          </Box>
                          <Box className={styles.specificationValue}>
                            {Array.from({ length: 4 }).map((_, index) => (
                              <Box
                                className={styles.frameDetailCard}
                                key={index}
                              >
                                <Box>
                                  <Skeleton
                                    variant="rectangular"
                                    width={91}
                                    height={58}
                                  />
                                </Box>
                                <Box>
                                  <Box className={styles.frameDetailName}>
                                    <Skeleton
                                      variant="rectangular"
                                      width={100}
                                      height={15}
                                    />
                                  </Box>
                                  <Box className={styles.frameDetailValue}>
                                    <Skeleton
                                      variant="rectangular"
                                      width={100}
                                      height={15}
                                    />
                                  </Box>
                                </Box>
                              </Box>
                            ))}
                          </Box>
                        </Box>
                      </Box>
                    </AccordionDetails>
                  </Accordion>
                </Box>
              </Stack>
            </section>
            <section className={styles.rightSection}>
              <Box className={styles.overviewWrapper}>
                <Box component={"h1"} className={styles.name}>
                  <Skeleton variant="rectangular" width={200} height={26} />
                </Box>
                <Box className={styles.middleContainer}>
                  <Box className={styles.priceTagContainer}>
                    <Box className={styles.lineThroughPrice}>
                      <span className={styles.oldPrice}>
                        <Skeleton
                          variant="rectangular"
                          width={80}
                          height={25}
                        />
                      </span>
                    </Box>
                    <span className={styles.price}>
                      <Skeleton variant="rectangular" width={80} height={25} />
                    </span>
                  </Box>
                  <Box className={styles.highlightedTag}>
                    <Box className={styles.tagWrapper}>
                      <span className={styles.tagText}>
                        <Skeleton
                          variant="rectangular"
                          width={50}
                          height={20}
                        />
                      </span>
                    </Box>
                    <Box className={styles.tagWrapper}>
                      <span className={styles.tagText}>
                        <Skeleton
                          variant="rectangular"
                          width={100}
                          height={20}
                        />
                      </span>
                    </Box>
                  </Box>
                </Box>
                <Skeleton variant="text" width={300} height={30} />
                <Skeleton variant="text" width={300} height={30} />
                <Skeleton variant="text" width={300} height={30} />
                <Box className={styles.buttonSection}>
                  <Box className={`${styles.selectButtonsContainer} `}>
                    <Skeleton variant="rectangular" width={150} height={40} />
                    <Skeleton variant="rectangular" width={150} height={40} />
                  </Box>
                  <br />
                  <Box className={`${styles.selectButtonsContainer} `}>
                    <Skeleton variant="rectangular" width={150} height={40} />
                    <Skeleton variant="rectangular" width={150} height={40} />
                  </Box>
                </Box>
              </Box>
              <Box className={styles.needEyeExamWrapper} component="section">
                <Box component={"h2"} className={styles.heading}>
                  <Skeleton variant="rectangular" width={250} height={26} />
                </Box>
                <p>
                  <Skeleton variant="rectangular" width={400} height={25} />
                </p>
                <Skeleton variant="rectangular" width={150} height={30} />
                <br />
                <Skeleton variant="rectangular" width={300} height={25} />
              </Box>
            </section>
          </Box>
        </Box>
      </Box>
    </Box>
  );
};

export default ProductPageSkeleton;
