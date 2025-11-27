import {
  AddTransferLoyaltyClubPayloadType,
  RedemptionRulesDTO,
  TransferClubFormPageProps,
} from "@/types/overview.types";
import style from "./TransferClubFormPage.module.scss";
import {
  AlertColor,
  Box,
  Button,
  Divider,
  Grid,
  TextField,
} from "@mui/material";
import {
  DATE_FORMAT,
  SNACKBAR_COLOR_TYPE,
} from "@root/host/src/constants/common.constants";
import dayjs from "dayjs";
import { useState } from "react";
import { ERROR_MESSAGE } from "@/constants/patientOverview.constants";
import { addTransferLoyaltyClub } from "@/service/overview.service";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import { useAppSelector } from "@root/host/src/store/useStore";

const TransferClubFormPage = (props: TransferClubFormPageProps) => {
  const {
    patientDataSelectedForTransfer,
    setOpenTransferClubModal,
    patientFrameClubDeatils,
    getLoyaltyClub,
    patientId,
  } = props;
  const isCDC = useAppSelector((state) => state.cdcView.data.isCDCView);
  const { showSnackBar } = useSnackBar();
  const [transferQuanytity, setTransferQuantity] = useState({
    value: "",
    error: false,
    errorMessage: ERROR_MESSAGE.TRANSFER_QUANTITY,
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target as HTMLInputElement;
    setTransferQuantity({
      value: value,
      error: false,
      errorMessage: "",
    });
  };

  const addTransferLoyaltyClubDetailsForOverview = async () => {
    const payload: AddTransferLoyaltyClubPayloadType = {
      PatientLoyaltyClubDetailId: patientFrameClubDeatils?.Id
        ? patientFrameClubDeatils?.Id
        : 0,
      Quantity: Number(transferQuanytity.value),
      TransferToPatientId: +props?.patientId,
    };
    await addTransferLoyaltyClub(payload)
      .then((res) => {
        setOpenTransferClubModal(false);
        getLoyaltyClub();
        showSnackBar(
          res.data?.SuccessMessage,
          SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
        );
      })
      .catch((error) => {
        showSnackBar(
          error.response
            ? error.response.data.Error.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };
  function formatDiscountValue(redemptionRule: RedemptionRulesDTO) {
    const { DiscountTypeCode, DiscountValue } = redemptionRule;
    if (DiscountTypeCode === "Fixed") {
      return `$${DiscountValue}`;
    } else if (DiscountTypeCode === "Percentage") {
      return `${DiscountValue}%`;
    } else if (DiscountTypeCode === "Flat") {
      return `${DiscountValue} OFF`;
    } else {
      return "";
    }
  }
  const handleTransfer = (
    e: React.MouseEvent<HTMLButtonElement, MouseEvent>
  ) => {
    e.preventDefault();
    const newTransferQty = { ...transferQuanytity };
    if (!transferQuanytity.value) {
      newTransferQty.error = true;
      newTransferQty.errorMessage = ERROR_MESSAGE.TRANSFER_QUANTITY;
    }
    if (
      parseFloat(transferQuanytity.value) >
      (patientFrameClubDeatils?.AvailableQuantity || 0)
    ) {
      newTransferQty.error = true;
      newTransferQty.errorMessage = ERROR_MESSAGE.TRANSFER_QUANTITY_UPPER_LIMIT;
    }
    if (parseFloat(transferQuanytity.value) === 0) {
      newTransferQty.error = true;
      newTransferQty.errorMessage = ERROR_MESSAGE.TRANSFER_QUANTITY_LOWER_LIMIT;
    }
    setTransferQuantity(newTransferQty);
    if (!newTransferQty.error) {
      addTransferLoyaltyClubDetailsForOverview();
    }
  };

  return (
    <div className={style.transferClubFormPageContainer}>
      <div className={style.dataWrapper}>
        <div className={style.profileDataSection}>
          <div className={style.circleWrapper}>
            <div className={style.circle}>
              <span>{patientDataSelectedForTransfer?.FirstName.charAt(0)}</span>
            </div>
            <span className={style.nameSpan}>
              {patientDataSelectedForTransfer?.FirstName +
                " " +
                patientDataSelectedForTransfer?.LastName}
            </span>
          </div>
          <div className={style.contentSection}>
            <Grid container spacing={2}>
              <Grid item xs={6}>
                <span className={style.labelStyle}>First Name</span>
              </Grid>
              <Grid item xs={6}>
                <span
                  className={`${style.profileDataStyle} ${style.captitalize}`}
                >
                  {patientDataSelectedForTransfer?.FirstName}
                </span>
              </Grid>
              <Grid item xs={6}>
                <span className={style.labelStyle}>Last Name</span>
              </Grid>
              <Grid item xs={6}>
                <span
                  className={`${style.profileDataStyle} ${style.captitalize}`}
                >
                  {patientDataSelectedForTransfer?.LastName}
                </span>
              </Grid>
              <Grid item xs={6}>
                <span className={style.labelStyle}>Phone Number</span>
              </Grid>
              <Grid item xs={6}>
                <span className={style.profileDataStyle}>
                  {patientDataSelectedForTransfer?.PrimaryPhoneNo?.PhoneNumber}
                </span>
              </Grid>
              <Grid item xs={6}>
                <span className={style.labelStyle}>Gender</span>
              </Grid>
              <Grid item xs={6}>
                <span className={style.profileDataStyle}>
                  {patientDataSelectedForTransfer?.GenderCode
                    ? patientDataSelectedForTransfer?.GenderCode === "M"
                      ? "Male"
                      : "Female"
                    : "-"}
                </span>
              </Grid>
              <Grid item xs={6}>
                <span className={style.labelStyle}>DOB</span>
              </Grid>
              <Grid item xs={6}>
                <span className={style.profileDataStyle}>
                  {dayjs(patientDataSelectedForTransfer?.Dob).format(
                    DATE_FORMAT
                  )}
                </span>
              </Grid>
              <Grid item xs={6}>
                <span className={style.labelStyle}>Email</span>
              </Grid>
              <Grid item xs={6}>
                <span className={style.profileDataStyle}>
                  {patientDataSelectedForTransfer?.Email}
                </span>
              </Grid>
              <Grid item xs={6}>
                <span className={style.labelStyle}>Zip Code</span>
              </Grid>
              <Grid item xs={6}>
                <span className={style.profileDataStyle}>
                  {patientDataSelectedForTransfer?.ZipCode}
                </span>
              </Grid>
              <Grid item xs={6}>
                <span className={style.labelStyle}>Address</span>
              </Grid>
              <Grid item xs={6}>
                {patientDataSelectedForTransfer?.ShippingAddress ? (
                  <>
                    {" "}
                    <span className={style.profileDataStyle}>
                      {patientDataSelectedForTransfer?.ShippingAddress
                        ?.AddressLine1 +
                        " " +
                        patientDataSelectedForTransfer?.ShippingAddress
                          ?.AddressLine2}
                    </span>
                    <span className={style.profileDataStyle}>
                      {patientDataSelectedForTransfer?.ShippingAddress?.City +
                        ", " +
                        patientDataSelectedForTransfer?.ShippingAddress?.State +
                        ", " +
                        patientDataSelectedForTransfer?.ShippingAddress
                          ?.Country}
                    </span>{" "}
                  </>
                ) : (
                  "-"
                )}
              </Grid>
            </Grid>
          </div>
          {patientFrameClubDeatils && (
            <div className={style.frameClubDataSection}>
              <Box sx={{ flexGrow: 1 }} className={style.frameClubContent}>
                <Grid container spacing={2}>
                  <Grid item xs={12}>
                    <h2 className={style.frameClubStyle}>Frame Club</h2>
                  </Grid>
                  {patientFrameClubDeatils?.RedemptionRules.length > 0 &&
                    patientFrameClubDeatils?.RedemptionRules?.map(
                      (redemptionRule: RedemptionRulesDTO, index: number) => {
                        return (
                          <>
                            <Grid item xs={9}>
                              <span className={style.frameClubDetailText}>
                                {`${redemptionRule.ProductType} ${
                                  redemptionRule.OrderType &&
                                  redemptionRule.ProductType === "Frame"
                                    ? `[${redemptionRule.OrderType}]`
                                    : ""
                                } ${
                                  redemptionRule.ProductGroup
                                    ? `(${redemptionRule.ProductGroup})`
                                    : ""
                                }`}
                              </span>
                            </Grid>
                            <Grid item xs={3}>
                              <span className={style.frameClubDetailText}>
                                {formatDiscountValue(redemptionRule)}
                              </span>
                            </Grid>
                          </>
                        );
                      }
                    )}
                  <Grid item xs={9}>
                    <span className={style.frameClubDetailText}>
                      Available Quantity
                    </span>
                  </Grid>
                  <Grid item xs={3}>
                    <span className={style.frameClubDetailText}>
                      {patientFrameClubDeatils?.AvailableQuantity}
                    </span>
                  </Grid>
                </Grid>
              </Box>
            </div>
          )}
        </div>
      </div>
      <Divider />
      <div className={style.formWrapper}>
        <div className={style.formFieldsWrapper}>
          <div className={style.labelFieldSection}>
            <label className={style.formLabel}>Available Quantity</label>
            <TextField
              margin="normal"
              required
              type="text"
              id="availableQuantity"
              name="availableQuantity"
              inputProps={{
                maxLength: 10,
                pattern: "[0-9]*",
              }}
              onInput={(e: React.ChangeEvent<HTMLInputElement>) => {
                e.target.value = e.target.value.replace(/\D/g, "");
              }}
              className={style.textInput}
              value={
                patientFrameClubDeatils?.AvailableQuantity &&
                patientFrameClubDeatils?.AvailableQuantity
              }
            />
          </div>
          <div className={style.labelFieldSection}>
            <label className={style.formLabel}>Transfer Quantity</label>
            <TextField
              margin="normal"
              required
              type="text"
              id="transferQuantity"
              name="transferQuantity"
              placeholder="Enter Quantity"
              inputProps={{
                maxLength: 10,
                pattern: "[0-9]*",
              }}
              onInput={(e: React.ChangeEvent<HTMLInputElement>) => {
                e.target.value = e.target.value.replace(/\D/g, "");
              }}
              className={style.textInput}
              value={transferQuanytity.value}
              onChange={handleChange}
              data-testid="mobile-number"
              error={transferQuanytity.error}
              helperText={
                transferQuanytity.error && transferQuanytity.errorMessage
              }
            />
          </div>
        </div>
        {!isCDC && (
          <Button
            variant="contained"
            className={`${style.transferBtn} rightAlignedActionBtn`}
            data-testid="transfer-btn"
            onClick={handleTransfer}
          >
            Transfer
          </Button>
        )}
      </div>
    </div>
  );
};

export default TransferClubFormPage;
