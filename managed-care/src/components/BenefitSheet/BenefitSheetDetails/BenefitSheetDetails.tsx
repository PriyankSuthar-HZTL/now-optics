import { useRef } from "react";
import {
  Box,
  Button,
  Grid,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from "@mui/material";
import style from "./BenefitSheetDetails.module.scss";
import dynamic from "next/dynamic";
import { IconDTO } from "../../../../../host/src/types/IconSVG.types";
import {
  DISCLAIMER_MESSAGE,
  benefitSheetDetailsConstants,
} from "../../../constants/benefitSheet.constants";
import { DATE_FORMAT } from "../../../../../host/src/constants/common.constants";
import { BenefitSheetDetailsDTO } from "../../../types/benefitSheet.types";
import dayjs from "dayjs";
import { useReactToPrint } from "react-to-print";

const IconSVG = dynamic(() => import("host/IconSVG"), {
  ssr: false,
}) as React.FunctionComponent<IconDTO>;

const BenefitSheetDetails = (props: BenefitSheetDetailsDTO) => {
  const { setModalOpen, benefitSheetDetails } = props;
  const printComponentRef = useRef<any>(null);

  const handleClose = () => {
    setModalOpen(false);
  };
  const handlePrint = useReactToPrint({
    content: () => {
      return printComponentRef.current;
    },
  });

  return (
    <>
      <Box className={style.modalWrapper}>
        <Box className={style.modalHeader}>
          <Typography
            className={style.modalHeading}
            variant="h6"
            component="h2"
          >
            Benefit Summary Details
          </Typography>
          <Box>
            <Button
              onClick={handlePrint}
              className={style.printBtn}
              data-testid="print-button"
              aria-label="print"
            >
              Print
            </Button>
            <Button
              onClick={handleClose}
              className={style.crossBtn}
              data-testid="close-button"
              aria-label="close"
            >
              <IconSVG
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="var(--black)"
                name="modal_cross"
              />
            </Button>
          </Box>
        </Box>
        <Box
          className={style.benefitSheetDetailsModalBody}
          ref={printComponentRef}
        >
          <Box className={style.section}>
            <Grid container>
              <Grid item xs={12} md={6}>
                <Box display={"flex"}>
                  <Typography className={style.label}>
                    {benefitSheetDetailsConstants.LABEL.INSURANCE_CARRIER}
                  </Typography>
                  <Typography className={style.value}>
                    {benefitSheetDetails?.InsuranceCarrier?.Description}
                  </Typography>
                </Box>
              </Grid>
              <Grid item xs={12} md={6}>
                <Box display={"flex"}>
                  <Typography className={style.label}>
                    {benefitSheetDetailsConstants.LABEL.PLAN_NAME}
                  </Typography>
                  <Typography className={style.value}>
                    {benefitSheetDetails?.InsurancePlan?.Description}
                  </Typography>
                </Box>
              </Grid>
              <Grid item xs={12} md={6}>
                <Box display={"flex"}>
                  <Typography className={style.label}>
                    {benefitSheetDetailsConstants.LABEL.DATE_LAST_UPDATED}
                  </Typography>
                  <Typography className={style.value}>
                    {benefitSheetDetails?.ModifiedOn
                      ? dayjs(benefitSheetDetails?.ModifiedOn).format(
                          DATE_FORMAT
                        )
                      : ""}
                  </Typography>
                </Box>
              </Grid>
              <Grid item xs={12} md={6}>
                <Box display={"flex"}>
                  <Typography className={style.label}>
                    {
                      benefitSheetDetailsConstants.LABEL
                        .IS_AUTHORIZATION_REQUIRED
                    }
                  </Typography>
                  <Typography className={style.value}>
                    {benefitSheetDetails?.IsAuthRequired ? "Yes" : "No"}
                  </Typography>
                </Box>
              </Grid>
            </Grid>
          </Box>
          <Box className={style.section}>
            <div className="iris_table">
              <TableContainer sx={{ overflow: "auto" }}>
                <Table sx={{ minWidth: 500 }}>
                  <TableHead>
                    <TableRow>
                      <TableCell className="tableHeadContent">
                        <div className="textIconWrapper">
                          <span className="tableHeadText">Description</span>
                        </div>
                      </TableCell>
                      <TableCell className="tableHeadContent">
                        <div className="textIconWrapper">
                          <span className="tableHeadText">
                            {" "}
                            Patient Out-of-Pocket
                          </span>
                        </div>
                      </TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {benefitSheetDetails?.BillingBenefitSheetDetails &&
                    benefitSheetDetails?.BillingBenefitSheetDetails?.length > 0
                      ? benefitSheetDetails?.BillingBenefitSheetDetails?.map(
                          (row, index) => (
                            <TableRow key={index}>
                              <TableCell className={`tableBodyContent`}>
                                <Typography variant="body1" component="span">
                                  {row.Description}
                                </Typography>
                              </TableCell>
                              <TableCell className={`tableBodyContent`}>
                                <Typography variant="body1" component="span">
                                  {row.CopayText}
                                </Typography>
                              </TableCell>
                            </TableRow>
                          )
                        )
                      : benefitSheetDetails?.BillingBenefitSheetDetails &&
                        benefitSheetDetails?.BillingBenefitSheetDetails
                          ?.length === 0 && (
                          <TableRow
                            className={style.noRecordFoundText}
                            sx={{
                              "&:last-child td, &:last-child th": {
                                border: 0,
                              },
                            }}
                          >
                            <TableCell colSpan={6} data-testid="empty-cell">
                              No Record found
                            </TableCell>
                          </TableRow>
                        )}
                  </TableBody>
                </Table>
              </TableContainer>
            </div>
          </Box>
        </Box>
        <Box className={style.disclaimer}>
          <Typography className={style.label}>{DISCLAIMER_MESSAGE}</Typography>
        </Box>
      </Box>
    </>
  );
};

export default BenefitSheetDetails;
