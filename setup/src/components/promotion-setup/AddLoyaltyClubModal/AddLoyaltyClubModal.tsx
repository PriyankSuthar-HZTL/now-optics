import React, { FunctionComponent, useEffect, useState } from "react";
import style from "./AddLoyaltyClubModal.module.scss";
import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  AlertColor,
  Box,
  Button,
  Typography,
} from "@mui/material";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import dynamic from "next/dynamic";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import Specifications from "../Specifications/Specifications";
import PurchaseCondition from "../PurchaseCondition/PurchaseCondition";
import RedemptionRules from "../RedemptionRules/RedemptionRules";
import {
  editLoyaltyClubSpecifications,
  getLoyaltyClubDetails,
  getLoyaltyClubHistoryDetails,
} from "@/service/loyaltyClub.services";
import {
  LoyaltyClubDetailsAPI,
  PurchaseConditionHeaderFormData,
  RedemptionRulesHeaderFormData,
  SpecficationErrors,
  SpecficationsFormData,
  SpecficationsFormDataAPI,
} from "@/types/loyaltyClub.types";
import { SNACKBAR_COLOR_TYPE } from "@root/host/src/constants/common.constants";
import { ERROR_MESSAGE } from "@root/host/src/constants/auth.constants";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import { LABELS } from "@/constants/loyaltyClubs.constants";
import { ConfirmationModalProps } from "@root/host/src/types/confirmationModal.types";

const IconSVG = dynamic(() => import("Host/IconSVG"), {
  ssr: false,
}) as FunctionComponent<IconDTO>;

const ConfirmationModal = dynamic(() => import("Host/ConfirmationModal"), {
  ssr: false,
}) as React.FunctionComponent<ConfirmationModalProps>;

interface AddLoyaltyClubModalProps {
  selectedLoyaltyClubId: number;
  handleCloseModal: () => void;
  getLoyaltyClubData: () => void;
  historyMode?: boolean | undefined;
  version?: number;
  code?: string;
  clubIdentifier?: string;
}

const AddLoyaltyClubModal: React.FC<AddLoyaltyClubModalProps> = ({
  selectedLoyaltyClubId,
  handleCloseModal,
  getLoyaltyClubData,
  historyMode,
  version,
  code,
  clubIdentifier,
}) => {
  const [expanded, setExpanded] = React.useState<string | false>("panel1");
  const [specificationsFormData, setSpecificationsFormData] =
    useState<SpecficationsFormData>({
      code: "",
      name: "",
      canBeTransferredWithBalanceDue: false,
      isPurchaseAllowed: false,
      maxNoOfTransferAllowed: 0,
      maxSaleQtyPerOrdergroup: 0,
      validityPeriodInDays: 0,
      cartPopupMessageConfiguration: "",
      applyToPastLc: false,
    });
  const [specificationErrors, setSpecificationsError] =
    useState<SpecficationErrors>({
      maxNoOfTransferAllowed: false,
      maxSaleQtyPerOrdergroup: false,
      validityPeriodInDays: false,
    });

  const [purchaseConditionFormData, setPurchaseConditionFormData] =
    useState<PurchaseConditionHeaderFormData>({
      canBePurchasedAndAttachToExistingOrderGroup: false,
    });

  const [redemptionRulesFormData, setRedemptionRulesFormData] =
    useState<RedemptionRulesHeaderFormData>({
      canBeRedeemedDuringSale: false,
      canBeRedeemedWithBalanceDue: false,
    });
  const [showUpdateConfirmationModal, setShowUpdateConfirmationModal] =
    useState(false);

  const { showSnackBar } = useSnackBar();

  const handleErrors = () => {
    let isError = false;
    const newSpecificationErrors: SpecficationErrors = {
      maxNoOfTransferAllowed: false,
      maxSaleQtyPerOrdergroup: false,
      validityPeriodInDays: false,
    };

    if (isNaN(specificationsFormData.validityPeriodInDays))
      newSpecificationErrors.validityPeriodInDays = true;
    if (isNaN(specificationsFormData.maxNoOfTransferAllowed))
      newSpecificationErrors.maxNoOfTransferAllowed = true;
    if (isNaN(specificationsFormData.maxSaleQtyPerOrdergroup))
      newSpecificationErrors.maxSaleQtyPerOrdergroup = true;

    Object.values(newSpecificationErrors).forEach((val) => {
      if (val) isError = true;
    });

    setSpecificationsError(newSpecificationErrors);
    return isError;
  };

  const getData = async () => {
    let res: LoyaltyClubDetailsAPI;
    try {
      if (historyMode && version)
        res = await getLoyaltyClubHistoryDetails(
          selectedLoyaltyClubId,
          version
        );
      else res = await getLoyaltyClubDetails(selectedLoyaltyClubId.toString());
      const data = res.data.Result;
      const newSpecificationsFormData: SpecficationsFormData = {
        code: data?.MasterProduct?.Code || (code as string),
        name: data?.MasterProduct?.Description || (clubIdentifier as string),
        canBeTransferredWithBalanceDue: data.CanBeTransferredWithBalanceDue,
        isPurchaseAllowed: data.IsPurchaseAllowed,
        maxNoOfTransferAllowed: data.MaxNoOfTransferAllowed,
        maxSaleQtyPerOrdergroup: data.MaxSaleQtyPerOrdergroup,
        validityPeriodInDays: data.ValidityPeriodInDays,
        cartPopupMessageConfiguration: data.CartPopupMessageConfiguration,
        applyToPastLc: false,
      };
      const newPurchaseConditionFormData: PurchaseConditionHeaderFormData = {
        canBePurchasedAndAttachToExistingOrderGroup:
          data.CanBePurchasedAndAttachToExistingOrderGroup,
      };
      const newRedemptionRulesFormData: RedemptionRulesHeaderFormData = {
        canBeRedeemedDuringSale: data.CanBeRedeemedDuringSale,
        canBeRedeemedWithBalanceDue: data.CanBeRedeemedWithBalanceDue,
      };
      setSpecificationsFormData(newSpecificationsFormData);
      setPurchaseConditionFormData(newPurchaseConditionFormData);
      setRedemptionRulesFormData(newRedemptionRulesFormData);
    } catch (err: any) {
      showSnackBar(
        err?.response
          ? err?.response?.data?.Error?.Message
          : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
        SNACKBAR_COLOR_TYPE.ERROR as AlertColor
      );
    }
  };

  useEffect(() => {
    getData();
  }, []);

  const handleEditLoyaltyClub = () => {
    const isError = handleErrors();
    if (isError) return;

    const formData: SpecficationsFormDataAPI = {
      MasterProductId: selectedLoyaltyClubId,
      CanBeTransferredWithBalanceDue:
        specificationsFormData.canBeTransferredWithBalanceDue,
      IsPurchaseAllowed: specificationsFormData.isPurchaseAllowed,
      MaxNoOfTransferAllowed: specificationsFormData.maxNoOfTransferAllowed,
      MaxSaleQtyPerOrdergroup: specificationsFormData.maxSaleQtyPerOrdergroup,
      ValidityPeriodInDays: specificationsFormData.validityPeriodInDays,
      CanBePurchasedAndAttachToExistingOrderGroup:
        purchaseConditionFormData.canBePurchasedAndAttachToExistingOrderGroup,
      CanBeRedeemedDuringSale: redemptionRulesFormData.canBeRedeemedDuringSale,
      CanBeRedeemedWithBalanceDue:
        redemptionRulesFormData.canBeRedeemedWithBalanceDue,
      CanBeRedeemedWithDiscount: true,
      CanBeRedeemedWithPromotion: true,
      CartPopupMessageConfiguration:
        specificationsFormData.cartPopupMessageConfiguration,
      ApplyToPastLc: specificationsFormData.applyToPastLc,
    };
    editLoyaltyClubSpecifications(formData)
      .then((res) => {
        showSnackBar(
          res.data.SuccessMessage,
          SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
        );
        getLoyaltyClubData();
        handleCloseModal();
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

  const handleChange =
    (panel: string) => (event: React.SyntheticEvent, newExpanded: boolean) => {
      setExpanded(newExpanded ? panel : false);
    };

  return (
    <>
      <Box className={style.addStoreModalWrapper}>
        <Box className={style.modalHeader}>
          <Typography
            className={style.modalHeading}
            variant="h6"
            component="h4"
          >
            {historyMode
              ? LABELS.LOYALTY_CLUB_HISTORY_TITLE
              : LABELS.EDIT_LOYALTY_CLUB_TITLE}
          </Typography>
          <Button
            className={style.crossBtn}
            data-testid="add-store-modal-close-button"
            onClick={handleCloseModal}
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
        <div className={style.accordions}>
          <Accordion
            expanded={expanded === "panel1"}
            onChange={handleChange("panel1")}
            classes={{ root: style.accordionRoot }}
          >
            <AccordionSummary
              expandIcon={<ExpandMoreIcon />}
              aria-controls="panel1a-content"
              id="panel1a-header"
              classes={{
                content: style.accordionSummary,
                root: style.summaryRoot,
              }}
            >
              <Typography className={style.accordionTitle}>
                {LABELS.SPECIFICATIONS_TITLE}
              </Typography>
            </AccordionSummary>
            <AccordionDetails sx={{ paddingTop: "0px" }}>
              <Specifications
                formData={specificationsFormData}
                setFormData={setSpecificationsFormData}
                errors={specificationErrors}
                setErrors={setSpecificationsError}
                historyMode={historyMode}
              />
            </AccordionDetails>
          </Accordion>
          <Accordion
            expanded={expanded === "panel2"}
            onChange={handleChange("panel2")}
            classes={{ root: style.accordionRoot }}
          >
            <AccordionSummary
              expandIcon={<ExpandMoreIcon />}
              aria-controls="panel1a-content"
              id="panel1a-header"
              classes={{
                content: style.accordionSummary,
                root: style.summaryRoot,
              }}
            >
              <Typography className={style.accordionTitle}>
                {LABELS.PURCHASE_CONDITION_TITLE}
              </Typography>
            </AccordionSummary>
            <AccordionDetails sx={{ paddingTop: "0px" }}>
              <PurchaseCondition
                selectedLoyaltyClubId={selectedLoyaltyClubId}
                formData={purchaseConditionFormData}
                setFormData={setPurchaseConditionFormData}
                historyMode={historyMode}
                version={version}
              />
            </AccordionDetails>
          </Accordion>
          <Accordion
            expanded={expanded === "panel4"}
            onChange={handleChange("panel4")}
            classes={{ root: style.accordionRoot }}
          >
            <AccordionSummary
              expandIcon={<ExpandMoreIcon />}
              aria-controls="panel1a-content"
              id="panel1a-header"
              classes={{
                content: style.accordionSummary,
                root: style.summaryRoot,
              }}
            >
              <Typography className={style.accordionTitle}>
                {LABELS.REDEMPTION_RULE_TITLE}
              </Typography>
            </AccordionSummary>
            <AccordionDetails sx={{ paddingTop: "0px" }}>
              <RedemptionRules
                selectedLoyaltyClubId={selectedLoyaltyClubId}
                formData={redemptionRulesFormData}
                setFormData={setRedemptionRulesFormData}
                historyMode={historyMode}
                version={version}
              />
            </AccordionDetails>
          </Accordion>
        </div>
        {!historyMode && (
          <Button
            onClick={() => setShowUpdateConfirmationModal(true)}
            className={`rightAlignedActionBtn ${style.addButton}`}
            data-testid="add-new-store-modal-open-button"
          >
            {LABELS.UPDATE}
          </Button>
        )}
      </Box>
      <ConfirmationModal
        content={LABELS.UPDATE_LOYALTY_CLUB}
        open={showUpdateConfirmationModal}
        handleClose={() => {
          setShowUpdateConfirmationModal(false);
        }}
        performAction={() => {
          handleEditLoyaltyClub();
          setShowUpdateConfirmationModal(false);
        }}
        Id={selectedLoyaltyClubId}
        btnOneText="CANCEL"
        btnTwoText="UPDATE"
      />
    </>
  );
};

export default AddLoyaltyClubModal;
