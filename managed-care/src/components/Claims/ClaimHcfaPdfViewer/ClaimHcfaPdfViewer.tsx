import { GetClaimHcfaPdf } from "../../../service/claims.service";
import { useSnackBar } from "../../../contexts/Snackbar/SnackbarContext";
import { SNACKBAR_COLOR_TYPE } from "../../../../../host/src/constants/common.constants";
import { AlertColor, Box, Button, Typography } from "@mui/material";
import { ERROR_MESSAGE } from "../../../../../host/src/constants/auth.constants";
import { FunctionComponent, useEffect, useState } from "react";
import style from "./ClaimHcfaPdfViewer.module.scss";
import dynamic from "next/dynamic";
import ClaimHcfaForm from "../ClaimHcfaForm/CalimHcfaForm";
import { useRouter } from "next/router";
import { BreadcrumbProps } from "../../../../../host/src/types/Breadcrumb.types";
import { hcfaLinks } from "../../../constants/claims.constants";
import { useAppSelector } from "../../../hooks/useStore";
import { GetPermissionConfig } from "../../../../../host/src/config/permissionConfig";
import usePermission from "@root/host/src/hooks/usePermission";
import Permissions from "@/constants/managedCarePermission.constant";

const Breadcrumb = dynamic(() => import("host/Breadcrumb"), {
  ssr: false,
}) as FunctionComponent<BreadcrumbProps>;

const BackdropLoader = dynamic(() => import("host/BackdropLoader"), {
  ssr: false,
}) as FunctionComponent<{ openLoader: boolean }>;

const ClaimHcfaPdfViewer = (props: {}) => {
  const router = useRouter();
  const { showSnackBar } = useSnackBar();
  const [pdfData, setPdfData] = useState<string | null>(null);
  const [editMode, setEditMode] = useState<boolean>(false);
  const claimId = parseInt(router.query?.claimId as string);
  const [loading, setLoading] = useState<boolean>(true);
  const [isFormBlank, setIsFormBlank] = useState<boolean>(false);

  const getClaimHcfaPdf = async (claimId: number, isFormBlank: boolean) => {
    GetClaimHcfaPdf(claimId, isFormBlank)
      .then((res) => {
        const fileDetails = res?.data?.Result;
        setPdfData(fileDetails.FileData);
        setLoading(false);
      })
      .catch((err) => {
        showSnackBar(
          err.response
            ? err.response.data?.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };

  const handleTougleEdit = () => {
    setEditMode(editMode ? false : true);
  };

  const handleIsBlankFormToggle = () => {
    setIsFormBlank(isFormBlank ? false : true);
  };

  const [isUpdateClaimHcfaPermission] = useAppSelector((state) =>
    GetPermissionConfig({
      ...state,
      permissionName: [Permissions.CLAIM_HCFA.EDIT_HCFA],
    })
  ) as boolean[];

  usePermission({
    PAGE: Permissions.CLAIM_HCFA.PAGE,
    TABS: [],
  });

  useEffect(() => {
    if (claimId && !editMode) {
      getClaimHcfaPdf(claimId, isFormBlank);
    }
  }, [claimId, editMode, isFormBlank]);

  return (
    <>
      <BackdropLoader openLoader={loading} />
      <Box className={style.claimHcfaWrapper}>
        <Breadcrumb links={hcfaLinks} />
        <Box className={style.claimHcfaContainer}>
          <Box className={style.tableContainer}>
            <Box className={style.claimHcfaHeader}>
              <Box className={style.headerLeft}>
                <Typography className={style.claimHcfaHeading}>
                  Claim
                </Typography>
              </Box>
              <Box className={style.headerRight}>
                {isUpdateClaimHcfaPermission && (
                  <Button
                    onClick={handleTougleEdit}
                    className={style.editBtn}
                    data-testid="edit-button"
                    aria-label="edit"
                  >
                    {editMode ? "View PDF" : "Edit"}
                  </Button>
                )}
                {editMode === false ? (
                  <Button
                    onClick={handleIsBlankFormToggle}
                    className={style.formToggleBtn}
                    data-testid="blank-form-toggle-button"
                    aria-label="toggle form"
                  >
                    Toggle Form
                  </Button>
                ) : null}
              </Box>
            </Box>
            <Box className={style.claimHcfaBody}>
              {editMode ? (
                <ClaimHcfaForm claimId={claimId} />
              ) : (
                <Box className={style.claimHcfaPdfViewerWrapper}>
                  {pdfData ? (
                    <object
                      data={`data:application/pdf;base64,${pdfData}`}
                      type="application/pdf"
                      className={style.claimHcfaPdfViewerObject}
                    ></object>
                  ) : null}
                </Box>
              )}
            </Box>
          </Box>
        </Box>
      </Box>
    </>
  );
};

export default ClaimHcfaPdfViewer;
