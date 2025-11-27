import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import { CommonTableSkeletonProps } from "@/types/ProductDetail.types";
import {
  AlertColor,
  Button,
  Checkbox,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Tooltip,
  Typography,
} from "@mui/material";
import PrintIcon from "@root/assets/Images/icons/printIcon.svg";
import { ERROR_MESSAGE } from "@root/host/src/constants/auth.constants";
import {
  DATE_FORMAT,
  NO_RECORD_FOUND,
  SNACKBAR_COLOR_TYPE,
} from "@root/host/src/constants/common.constants";
import { getRxSelectConfig } from "@root/order/src/service/order.service";
import {
  ADD_HELP_TEXT_CONFIG_CODE,
  ADD_MAX_CONFIG_CODE,
  ADD_MIN_CONFIG_CODE,
  AXIS_HELP_TEXT_CONFIG_CODE,
  AXIS_MAX_CONFIG_CODE,
  AXIS_MIN_CONFIG_CODE,
  BASE_CURVE_HELP_TEXT_CONFIG_CODE,
  BRAND_HELP_TEXT_CONFIG_CODE,
  CYLINDER_HELP_TEXT_CONFIG_CODE,
  CYLINDER_MAX_CONFIG_CODE,
  CYLINDER_MIN_CONFIG_CODE,
  DIAMETER_HELP_TEXT_CONFIG_CODE,
  MONO_PD_HELP_TEXT_CONFIG_CODE,
  MONO_PD_MAX_CONFIG_CODE,
  MONO_PD_MIN_CONFIG_CODE,
  PRISM_HELP_TEXT_CONFIG_CODE,
  PRISM_MAX_CONFIG_CODE,
  PRISM_MIN_CONFIG_CODE,
  SPHERE_HELP_TEXT_CONFIG_CODE,
  SPHERE_MAX_CONFIG_CODE,
  SPHERE_MIN_CONFIG_CODE,
} from "@root/patient/src/constants/account.constants";
import dayjs from "dayjs";
import Image from "next/image";
import React, { FunctionComponent, useState } from "react";
import crossIcon from "../../../../../assets/Images/icons/crossIcon.svg";
import styles from "./cartPrescriptionGrid.module.scss";
import { RxGridInGuestCart } from "@/constants/productDetail.constants";
import useAxiosLoader from "@/hooks/useAxiosLoader";
import {
  convertRxForLocalStorageInGuest,
  convertToPrescriptionDataGuest,
} from "@/utils/rx.utils";
import rightArrow from "@root/assets/Images/icons/arrow.svg";
import { CustomTablePaginationDTO } from "@root/host/src/types/customTablePagination.types";
import { PrimaryModalDTO } from "@root/host/src/types/PrimaryModal.types";
import { getPrescriptionOptionsArray } from "@root/host/src/utils/getPrescriptionOptions";
import { AddNewRxPrescriptionModalPropsDTO } from "@root/patient/src/types/Patient.types";
import { getPatientEyeGlassHeaders } from "@root/patient/src/utils/getRxHeaders";
import dynamic from "next/dynamic";
import { UsedRxListItemFromCartDTO } from "@/types/Cart.types";
import { getGuestRxPaperCaptue } from "@/service/rx.service";
import { getDefaultStoreIdFromLocalStorage } from "@root/host/src/utils/common.utils";

const AddNewRxPrescriptionModal = dynamic(
  () => import("patient/AddNewPrescriptionModal"),
  {
    ssr: false,
    loading: () => (
      <div style={{ minHeight: window.innerWidth > 900 ? "380px" : "500px" }}>
        <CommonTableSkeleton
          rows={window.innerWidth > 900 ? 5 : 10}
          columns={window.innerWidth > 600 ? 5 : 1}
          headSkeletonHeight={20}
          bodySkeletonHeight={50}
        />
      </div>
    ),
  }
) as React.FunctionComponent<AddNewRxPrescriptionModalPropsDTO>;
const CommonTableSkeleton = dynamic(
  () => import("host/CommonTableSkeleton"),
  {
    ssr: false,
  }
) as React.FunctionComponent<CommonTableSkeletonProps>;

const PrimaryModal = dynamic(() => import("host/PrimaryModal"), {
  ssr: false,
}) as React.FunctionComponent<PrimaryModalDTO>;
const BackdropLoader = dynamic(() => import("host/BackdropLoader"), {
  ssr: false,
}) as FunctionComponent<{ openLoader: boolean }>;
const CustomTablePagination = dynamic(
  () => import("host/CustomTablePagination"),
  {
    ssr: false,
  }
) as React.FunctionComponent<CustomTablePaginationDTO>;

const CartPrescriptionGrid = ({
  setModalOpen,
  rxList,
  handleAddNewRx,
  savePrescriptionAddToCart,
  handleContinueWithoutPrescription,
  rxCount,
  page,
  setPage,
  rowsPerPage,
  rowsPerPageChange,
  fromCart,
}: {
  setModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
  rxList: UsedRxListItemFromCartDTO[];
  handleAddNewRx: () => void;
  savePrescriptionAddToCart: (
    data: any,
    id?: string,
    cartPrescriptionGrid?: boolean
  ) => void;
  handleContinueWithoutPrescription?: () => void;
  page: number;
  setPage: React.Dispatch<React.SetStateAction<number>>;
  rowsPerPage: number;
  rowsPerPageChange: (rowsPerPage: number) => void;
  rxCount: number;
  fromCart?: boolean;
}) => {
  const loading = useAxiosLoader();
  const [selectedPrescription, setSelectedPrescription] =
    React.useState<number>(-1);
  const [selectedRx, setSelectedRx] = React.useState<any>(
    rxList?.length === 1 ? rxList[0] : null
  );
  const { showSnackBar } = useSnackBar();
  const [pdfSrc, setPdfSrc] = useState<string | null>(null);
  const [isPdfFile, setIsPdfFile] = useState<boolean>(false);
  const [prescriptionValues, setPrescriptionValues] = useState<any>(null);
  const [brandHelpText, setBrandHelpText] = useState<string>("");
  const [baseCurveHelpText, setBaseCurveHelpText] = useState<string>("");
  const [diameterHelpText, setDiameterHelpText] = useState<string>("");
  const [accountEyeGlassRxHeaders, setAccountEyeGlassRxHeaders] = useState<any>(
    []
  );
  const [editEyeglassModalOpen, setEditEyeglassModalOpen] =
    useState<boolean>(false);

  const handleAddRxPrescriptionEyeglass = () => {
    getRxSelectConfig()
      .then((res) => {
        const result = res?.data?.Result;

        const brandHelpText = result?.filter(
          (item: { ConfigCode: string; ConfigValue: string }) =>
            item.ConfigCode === BRAND_HELP_TEXT_CONFIG_CODE
        )[0].ConfigValue;
        setBrandHelpText(brandHelpText);
        const baseCurveHelpText = result?.filter(
          (item: { ConfigCode: string; ConfigValue: string }) =>
            item.ConfigCode === BASE_CURVE_HELP_TEXT_CONFIG_CODE
        )[0].ConfigValue;
        setBaseCurveHelpText(baseCurveHelpText);
        const diameterHelpText = result?.filter(
          (item: { ConfigCode: string; ConfigValue: string }) =>
            item.ConfigCode === DIAMETER_HELP_TEXT_CONFIG_CODE
        )[0].ConfigValue;
        setDiameterHelpText(diameterHelpText);
        // SPHERE
        const sphereMin = result?.filter(
          (item: { ConfigCode: string; ConfigValue: string }) =>
            item.ConfigCode === SPHERE_MIN_CONFIG_CODE
        )[0].ConfigValue;
        const sphereMax = result?.filter(
          (item: { ConfigCode: string; ConfigValue: string }) =>
            item.ConfigCode === SPHERE_MAX_CONFIG_CODE
        )[0].ConfigValue;
        const sphereHelpText = result?.filter(
          (item: { ConfigCode: string; ConfigValue: string }) =>
            item.ConfigCode === SPHERE_HELP_TEXT_CONFIG_CODE
        )[0].ConfigValue;
        const sphereOptions = getPrescriptionOptionsArray(
          Number(sphereMin),
          Number(sphereMax),
          0.25,
          2
        );
        // CYLINDER
        const cylinderMin = result?.filter(
          (item: { ConfigCode: string; ConfigValue: string }) =>
            item.ConfigCode === CYLINDER_MIN_CONFIG_CODE
        )[0].ConfigValue;
        const cylinderMax = result?.filter(
          (item: { ConfigCode: string; ConfigValue: string }) =>
            item.ConfigCode === CYLINDER_MAX_CONFIG_CODE
        )[0].ConfigValue;
        const cylinderHelpText = result?.filter(
          (item: { ConfigCode: string; ConfigValue: string }) =>
            item.ConfigCode === CYLINDER_HELP_TEXT_CONFIG_CODE
        )[0].ConfigValue;
        const cylinderOptions = getPrescriptionOptionsArray(
          Number(cylinderMin),
          Number(cylinderMax),
          0.25,
          2
        );

        // ADD
        const addMin = result?.filter(
          (item: { ConfigCode: string; ConfigValue: string }) =>
            item.ConfigCode === ADD_MIN_CONFIG_CODE
        )[0].ConfigValue;
        const addMax = result?.filter(
          (item: { ConfigCode: string; ConfigValue: string }) =>
            item.ConfigCode === ADD_MAX_CONFIG_CODE
        )[0]?.ConfigValue;
        const addHelpText = result?.filter(
          (item: { ConfigCode: string; ConfigValue: string }) =>
            item.ConfigCode === ADD_HELP_TEXT_CONFIG_CODE
        )[0].ConfigValue;
        const addOptions = getPrescriptionOptionsArray(
          Number(addMin),
          Number(addMax),
          0.25,
          2
        );

        // AXIS
        const axisMin = result?.filter(
          (item: { ConfigCode: string; ConfigValue: string }) =>
            item.ConfigCode === AXIS_MIN_CONFIG_CODE
        )[0].ConfigValue;
        const axisMax = result?.filter(
          (item: { ConfigCode: string; ConfigValue: string }) =>
            item.ConfigCode === AXIS_MAX_CONFIG_CODE
        )[0].ConfigValue;
        const axisHelpText = result?.filter(
          (item: { ConfigCode: string; ConfigValue: string }) =>
            item.ConfigCode === AXIS_HELP_TEXT_CONFIG_CODE
        )[0].ConfigValue;
        const axisOptions = getPrescriptionOptionsArray(
          Number(axisMin),
          Number(axisMax),
          1,
          0
        );

        // MONO PD
        const monoPdMin = result?.filter(
          (item: { ConfigCode: string; ConfigValue: string }) =>
            item.ConfigCode === MONO_PD_MIN_CONFIG_CODE
        )[0].ConfigValue;
        const monoPdMax = result?.filter(
          (item: { ConfigCode: string; ConfigValue: string }) =>
            item.ConfigCode === MONO_PD_MAX_CONFIG_CODE
        )[0].ConfigValue;
        const monoPdHelpText = result?.filter(
          (item: { ConfigCode: string; ConfigValue: string }) =>
            item.ConfigCode === MONO_PD_HELP_TEXT_CONFIG_CODE
        )[0].ConfigValue;
        const monoPdOptions = getPrescriptionOptionsArray(
          Number(monoPdMin),
          Number(monoPdMax),
          0.5,
          2
        );
        // PRISM
        const prismMin = result?.filter(
          (item: { ConfigCode: string; ConfigValue: string }) =>
            item.ConfigCode === PRISM_MIN_CONFIG_CODE
        )[0].ConfigValue;
        const prismMax = result?.filter(
          (item: { ConfigCode: string; ConfigValue: string }) =>
            item.ConfigCode === PRISM_MAX_CONFIG_CODE
        )[0].ConfigValue;
        const prismHelpText = result?.filter(
          (item: { ConfigCode: string; ConfigValue: string }) =>
            item.ConfigCode === PRISM_HELP_TEXT_CONFIG_CODE
        )[0].ConfigValue;
        const prismOptions = getPrescriptionOptionsArray(
          Number(prismMin),
          Number(prismMax),
          0.5,
          2
        );

        const headers = getPatientEyeGlassHeaders(
          sphereOptions,
          axisOptions,
          cylinderOptions,
          addOptions,
          monoPdOptions,
          prismOptions,
          sphereHelpText,
          cylinderHelpText,
          axisHelpText,
          addHelpText,
          monoPdHelpText,
          prismHelpText
        );
        setAccountEyeGlassRxHeaders(headers);
        setEditEyeglassModalOpen(true);
      })
      .catch((err) => {
        showSnackBar(
          err.response
            ? err.response.data.Error.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };

  const handleRxFileThenView = (rxData: any) => {
    getGuestRxPaperCaptue(rxData?.CartPrescriptionPaperCaptureId)
      .then((res) => {
        const response = res?.data?.Result?.BlobFile;
        const octetStream = response?.FileContents;
        if (response.FileDownloadName.includes(".pdf")) {
          setIsPdfFile(true);
        } else {
          setIsPdfFile(false);
        }
        const blob = new Blob([Buffer.from(octetStream, "base64")], {
            type: "application/pdf",
          }),
          url = URL.createObjectURL(blob);
        setPdfSrc(url);
        handleViewPrescription(rxData);
      })
      .catch((err) => {
        showSnackBar(
          err.response
            ? err.response.data.Error.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };

  const handleViewPrescription = (rxData: any) => {
    const values = convertToPrescriptionDataGuest(rxData);
    setPrescriptionValues(values);
    handleAddRxPrescriptionEyeglass();
  };

  return (
    <div className={styles.selectPatientModalContainer}>
      <BackdropLoader openLoader={loading} />
      <Image
        src={crossIcon}
        alt="cross-icon"
        height={12}
        width={12}
        className={styles.crossIcon}
        onClick={() => setModalOpen(false)}
        data-testid="prescriptionLoadingView-cross"
      />
      <span className={styles.heading}>
        Welcome{" "}
        {/* {selectedPatient?.FirstName
          ? `${selectedPatient?.FirstName} ${selectedPatient?.LastName}`
          : patientNameFromLocalStorage}{" "} */}
        !
      </span>
      {
        <div className="iris_table">
          <TableContainer
            className={styles.prescriptionTable}
            sx={{ overflow: "auto" }}
          >
            <Table sx={{ minWidth: 500 }}>
              <TableHead>
                <TableRow>
                  {RxGridInGuestCart.map((header, index) => (
                    <TableCell
                      key={header.id + index}
                      className="tableHeadContent"
                    >
                      <div className="textIconWrapper">
                        <span className="tableHeadText">{header.name}</span>
                      </div>
                    </TableCell>
                  ))}
                </TableRow>
              </TableHead>
              <TableBody>
                {rxList?.length > 0 ? (
                  rxList?.map(
                    (row: UsedRxListItemFromCartDTO, index: number) => {
                      return (
                        <TableRow key={index}>
                          <TableCell
                            className={`tableRowContent ${styles.borderLeft}`}
                          >
                            <Checkbox
                              color="primary"
                              checked={
                                selectedPrescription ===
                                rowsPerPage * page + (index + 1)
                              }
                              onChange={(e) => {
                                if (selectedPrescription === index) {
                                  setSelectedPrescription(-1);
                                  setSelectedRx(null);
                                } else {
                                  setSelectedPrescription(
                                    rowsPerPage * page + (index + 1)
                                  );
                                  setSelectedRx(row);
                                }
                              }}
                            />
                          </TableCell>
                          <TableCell className="tableRowContent">
                            {`Pair ${rowsPerPage * page + (index + 1)}`}
                          </TableCell>
                          <TableCell className="tableRowContent">
                            {dayjs(row?.ExpirationDate).format(DATE_FORMAT)}
                          </TableCell>
                          <TableCell className="tableRowContent">
                            {(row.LeftAdd !== null && row.LeftAdd > 0) ||
                            (row.RightAdd !== null && row.RightAdd > 0) ||
                            row?.RightAddPowerText != null ||
                            row?.LeftAddPowerText != null
                              ? "Multi-Focal"
                              : "Single Vision"}
                          </TableCell>
                          <TableCell className="tableRowContent">
                            Outside
                          </TableCell>
                          <TableCell className="tableRowContent">
                            <Tooltip title="View" arrow>
                              <Image
                                src={PrintIcon}
                                alt="Print"
                                height={24}
                                width={23}
                                style={{ cursor: "pointer" }}
                                className={styles.view}
                                onClick={() => handleRxFileThenView(row)}
                              />
                            </Tooltip>
                          </TableCell>
                        </TableRow>
                      );
                    }
                  )
                ) : (
                  <Typography>{NO_RECORD_FOUND}</Typography>
                )}
              </TableBody>
            </Table>
          </TableContainer>
          <CustomTablePagination
            dataCount={rxCount}
            page={page}
            setPage={setPage}
            setRowsPerPage={rowsPerPageChange}
            rowsPerPage={rowsPerPage}
          />
        </div>
      }
      <div className={!(rxList.length > 0) ? styles.alignButtons : ""}>
        <div className={styles.modalButtons}>
          <Button
            className={styles.addPresButton}
            data-testid="prescriptionNotFoundView-button-two"
            onClick={() => {
              setModalOpen(false);
              handleAddNewRx();
            }}
          >
            Add New Prescription
          </Button>
          {rxList.length > 0 && (
            <div
              className={
                selectedPrescription ? "" : styles.loadingCloseButtonDisabled
              }
            >
              <Button
                className={styles.loadingCloseButton}
                onClick={() => {
                  const data = convertRxForLocalStorageInGuest(selectedRx);
                  if (fromCart) savePrescriptionAddToCart(data, "", true);
                  else savePrescriptionAddToCart(data);
                }}
                data-testid="prescriptionLoadingView-continue"
                disabled={!selectedPrescription}
              >
                CONTINUE
              </Button>
            </div>
          )}
        </div>
        {handleContinueWithoutPrescription ? (
          <div
            className={styles.bottomButton}
            data-testid="prescriptionNotFoundView-continue"
            onClick={() => {
              setModalOpen(false);
              handleContinueWithoutPrescription();
            }}
          >
            Continue without Prescription
            <Image src={rightArrow} alt="arrow" height={12} width={8} />
          </div>
        ) : (
          <></>
        )}
      </div>
      {editEyeglassModalOpen && (
        <PrimaryModal
          modalOpen={editEyeglassModalOpen}
          modalInner={
            <AddNewRxPrescriptionModal
              showDescription={false}
              uploadImage={true}
              showDropdown={true}
              disableAllInputs={true}
              viewMode={true}
              headingTitle="View Spectacle Prescription"
              setModalOpen={setEditEyeglassModalOpen}
              prescriptionHeaders={accountEyeGlassRxHeaders}
              addPrescription={() => {}}
              brandHelpText={brandHelpText}
              baseCurveHelpText={baseCurveHelpText}
              patientId={""}
              storeId={getDefaultStoreIdFromLocalStorage().toString()}
              diameterHelpText={diameterHelpText}
              userType={""}
              noDiagnosisCode={
                prescriptionValues?.description?.sourceType === "EHR"
                  ? false
                  : true
              }
              noDoctorName={
                prescriptionValues?.description?.sourceType === "EHR"
                  ? false
                  : true
              }
              noEmployeeName={
                prescriptionValues?.description?.sourceType === "EHR"
                  ? false
                  : true
              }
              formValues={prescriptionValues}
              pdfSrc={pdfSrc || ""}
              isPdfFile={isPdfFile}
            />
          }
          cstmStyle={"patientAddNewPrescriptionModal"}
        />
      )}
    </div>
  );
};

export default CartPrescriptionGrid;
