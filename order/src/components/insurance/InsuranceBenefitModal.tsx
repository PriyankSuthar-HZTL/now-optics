import React, { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import {
  Typography,
  Box,
  Button,
  TableBody,
  Table,
  TableContainer,
  TableHead,
  TableRow,
  TableCell,
  TextField,
  Tooltip,
  Select,
  MenuItem,
  SelectChangeEvent,
  AlertColor,
  TableFooter,
  TableSortLabel,
} from "@mui/material";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import { InsuranceCol, errorMessage } from "@/constants/insurance.constants";
import style from "./InsuranceBenefitModal.module.scss";
import {
  InsuranceDataDTO,
  OrderCartProductInsuranceDataDTO,
  PaperCaptureUploadModalProps,
  listOfInsuranceDTO,
  selectedInsuranceDTO,
} from "@/types/insurance.types";
import { PrimaryModalDTO } from "@root/host/src/types/PrimaryModal.types";
import Image from "next/image";
import deleteIcon from "@root/assets/Images/icons/deleteIcon.svg";
import StarIcon from "@root/assets/Images/icons/iconoir_page-star.svg";
import GalaIcon from "@root/assets/Images/icons/gala_insurance-info.svg";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";
import CollapsableInsuranceRow from "./CollapsableInsuranceRow/CollapsableInsuranceRow";
import ApplyInsurance from "./applyInsurance/ApplyInsurance";
import { ConfirmationModalProps } from "@root/host/src/types/confirmationModal.types";
import {
  deleteInsurance,
  fetchInsuranceByPatientId,
  fetchInsuranceGrid,
  getBenefitSheetByInsurancePlanId,
  updateCopay,
  updateCopayAsPerPlanSetup,
} from "@/service/insurance.service";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import {
  LOADING_TEXT,
  SNACKBAR_COLOR_TYPE,
} from "@root/host/src/constants/common.constants";
import {
  formatToTwoDecimalPlaces,
  getApplyInsurancePayload,
  getCopayForFooter,
  getErrorMessage,
  getOptionForInsuranceApply,
  getPatientResponsibilityForFooter,
  getSavingsForFooter,
  getTotalCopay,
  getTotalPatientResponsibility,
  getTotalProductRetailPrice,
  getTotalPurchasePrice,
  getTotalSavings,
  labelForPatientResponsibility,
  labelForSavings,
} from "@/utils/common.utils";
import {
  BenefitSheetDetailsDTO,
  BenefitSheetDetailsData,
} from "@root/managed-care/src/types/benefitSheet.types";
import AddInsuranceWrapper from "./AddInsuranceWrapper/AddInsuranceWrapper";
import { useRecaptchaToken } from "@root/host/src/hooks/useGoogleRecaptcha";
import { initialPayloadForApplyInsurance } from "@/constants/applyinsurance.constants";
import { BillingAddressModalProps } from "@root/host/src/types/billingAddressModal.types";

const IconSVG = dynamic(() => import("host/IconSVG"), {
  ssr: false,
}) as React.FunctionComponent<IconDTO>;

const PaperCaptureUploadModal = dynamic(
  () => import("patient/PaperCaptureUploadModal"),
  { ssr: false }
) as React.FunctionComponent<PaperCaptureUploadModalProps>;

const PrimaryModal = dynamic(() => import("host/PrimaryModal"), {
  ssr: false,
}) as React.FunctionComponent<PrimaryModalDTO>;

const BillingAddressModal = dynamic(() => import("host/BillingAddressModal"), {
  ssr: false,
}) as React.FunctionComponent<BillingAddressModalProps>;

const ConfirmationModal = dynamic(() => import("host/ConfirmationModal"), {
  ssr: false,
}) as React.FunctionComponent<ConfirmationModalProps>;

const BenefitSheetDetails = dynamic(
  () => import("managedCare/BenefitSheetDetails"),
  {
    ssr: false,
  }
) as React.FunctionComponent<BenefitSheetDetailsDTO>;

function InsuranceBenefitModal(props: {
  handleClose: (refetchRequred: boolean) => void;
  cartId: string;
}) {
  const { handleClose } = props;
  const { fetchRecaptchaToken } = useRecaptchaToken();
  const [openPaperCaptureUploadModal, setOpenPaperCaptureUploadModal] =
    React.useState(false);
  const [currentOrderGroup, setCurrentOrderGroup] = React.useState(false);
  const [showDeleteModal, setShowDeleteModal] = React.useState(false);
  const [activeCollapse, setActiveCollapse] = React.useState<{
    [key: string]: boolean;
  }>({});
  const [insuranceDataGrid, setInsuranceDataGrid] = React.useState<
    InsuranceDataDTO[]
  >([]);
  const [listOfInsurance, setListOfInsurance] = React.useState<
    listOfInsuranceDTO[]
  >([]);
  const [selectedInsurance, setSelectedInsurance] =
    React.useState<selectedInsuranceDTO | null>(null);
  const [Id, setId] = React.useState<number>(0);
  const [selectedOrderCartId, setSelectedOrderCartId] = React.useState<
    string | number
  >("");
  //benefit sheet state
  const [benefitSheetOpen, setBenefitSheetOpen] = React.useState(false);
  const [benefitSheetData, setBenefitSheetData] =
    React.useState<BenefitSheetDetailsData | null>(null);
  const [showAddInsuranceModal, setShowAddInsuranceModal] =
    React.useState(false);
  const [order, setOrder] = useState<"asc" | "desc">("desc");
  const [orderBy, setOrderBy] = useState<string>("Id");
  const [refetchCartDetails, setRefetchCartDetails] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [isInsuranceChange, setIsInsuranceChange] = useState(false);
  const [isBillingAddressModalOpen, setIsBillingAddressModalOpen] =
    useState(false);

  const { showSnackBar } = useSnackBar();

  const patientDetails = localStorage.getItem("CurrentSelectedPatient");
  const handleCloseInsurance = () => {
    setCurrentOrderGroup(false);
    setSelectedOrderCartId("");
  };

  const handleChangeCollapse = (id: string) => {
    if (activeCollapse[id]) {
      setActiveCollapse((prevState) => ({
        ...prevState,
        [id]: !prevState[id],
      }));
      return;
    }
    setActiveCollapse((prevState) => ({
      ...prevState,
      [id]: true,
    }));
  };

  useEffect(() => {
    if (isInsuranceChange && selectedInsurance && selectedOrderCartId) {
      updateCopayValueAsPerPlanSetup(selectedOrderCartId);
      setIsInsuranceChange(false);
    }
  }, [isInsuranceChange]);

  const handleChangeInsurance = (
    event: SelectChangeEvent<number | string>,
    key: string
  ) => {
    event.stopPropagation();
    const selectedId = event.target.value as string;
    const selectedInsuranceObj = listOfInsurance.find(
      (item) => item.Id === parseInt(selectedId)
    );

    setSelectedInsurance((prevState) => {
      const updatedState = {
        ...prevState,
        [key]: selectedInsuranceObj || null,
      };
      return updatedState;
    });
    setSelectedOrderCartId(key);
    setIsInsuranceChange(true);
  };

  const fetchInsuranceDataGrid = async () => {
    try {
      if (patientDetails) {
        const response = await Promise.all([
          fetchInsuranceGrid(JSON.parse(patientDetails).storeCartId),
          fetchInsuranceByPatientId(JSON.parse(patientDetails).Id),
        ]);
        const list = response[0]?.data?.Result?.OrderCartInsuranceData?.map(
          (obj: InsuranceDataDTO) => {
            return {
              ...obj,
              OrderCartProductInsuranceData:
                obj.OrderCartProductInsuranceData.map(
                  (item: OrderCartProductInsuranceDataDTO) => {
                    return {
                      ...item,
                      CopayInString:
                        item?.Copay || typeof item?.Copay === "number"
                          ? item?.Copay?.toString()
                          : "",
                    };
                  }
                ),
            };
          }
        );
        setIsLoading(false);
        setInsuranceDataGrid(list);
        setListOfInsurance(response[1]?.data?.Result);
        const createOnsuranceObj: { [key: string]: null } = {};
        list?.forEach(
          (item: { OrderCartId: string; InsurancePlanId: number }) => {
            if (item.InsurancePlanId === null) {
              createOnsuranceObj[item.OrderCartId] = null;
              return;
            }
            createOnsuranceObj[item.OrderCartId] =
              response[1]?.data?.Result?.find(
                (insurance: { Id: number }) =>
                  insurance.Id === item.InsurancePlanId
              );
          }
        );
        setSelectedInsurance(createOnsuranceObj);
      }
    } catch (error) {
      const message = getErrorMessage(error);
      showSnackBar(message, SNACKBAR_COLOR_TYPE.ERROR as AlertColor);
    }
  };

  const copayOnInputChange = (
    rootIndex: number,
    subIndex: number,
    value: string
  ) => {
    const updatedInsuranceDataGrid = [...insuranceDataGrid];
    updatedInsuranceDataGrid[rootIndex].OrderCartProductInsuranceData[
      subIndex
    ].CopayInString = value;
    setInsuranceDataGrid(updatedInsuranceDataGrid);
  };

  const changeCopay = (
    rootIndex: number,
    subIndex: number,
    valueAsString: string
  ) => {
    let value2 = valueAsString;
    const updatedInsuranceDataGrid = [...insuranceDataGrid];
    const retailProductPrice =
      updatedInsuranceDataGrid[rootIndex].OrderCartProductInsuranceData[
        subIndex
      ].ProductRetailPrice;
    if (
      isNaN(+value2) ||
      value2.toString().at(-1) === " " ||
      value2.toString().at(0) === " "
    ) {
      updatedInsuranceDataGrid[rootIndex].OrderCartProductInsuranceData[
        subIndex
      ].Copay = null;
      updatedInsuranceDataGrid[rootIndex].OrderCartProductInsuranceData[
        subIndex
      ].CopayInString = "";
      updatedInsuranceDataGrid[rootIndex].OrderCartProductInsuranceData[
        subIndex
      ].PatientResponsibility = retailProductPrice;
      updatedInsuranceDataGrid[rootIndex].OrderCartProductInsuranceData[
        subIndex
      ].Savings = 0;
      setInsuranceDataGrid(updatedInsuranceDataGrid);
      return;
    }
    let value = +value2;
    if (valueAsString === "") {
      updatedInsuranceDataGrid[rootIndex].OrderCartProductInsuranceData[
        subIndex
      ].Copay = null;
      updatedInsuranceDataGrid[rootIndex].OrderCartProductInsuranceData[
        subIndex
      ].CopayInString = "";
      updatedInsuranceDataGrid[rootIndex].OrderCartProductInsuranceData[
        subIndex
      ].PatientResponsibility = retailProductPrice;
      updatedInsuranceDataGrid[rootIndex].OrderCartProductInsuranceData[
        subIndex
      ].Savings = 0;
      setInsuranceDataGrid(updatedInsuranceDataGrid);
      return;
    }

    const savings = retailProductPrice - value;
    updatedInsuranceDataGrid[rootIndex].OrderCartProductInsuranceData[
      subIndex
    ].Copay = value;

    updatedInsuranceDataGrid[rootIndex].OrderCartProductInsuranceData[
      subIndex
    ].CopayInString = value.toString();

    updatedInsuranceDataGrid[rootIndex].OrderCartProductInsuranceData[
      subIndex
    ].PatientResponsibility = labelForPatientResponsibility(value, 0);

    updatedInsuranceDataGrid[rootIndex].OrderCartProductInsuranceData[
      subIndex
    ].Savings = labelForSavings(value, savings, retailProductPrice);

    updatedInsuranceDataGrid[rootIndex].TotalPatientResponsibility =
      getTotalPatientResponsibility(updatedInsuranceDataGrid[rootIndex]);
    updatedInsuranceDataGrid[rootIndex].TotalSavings = getTotalSavings(
      updatedInsuranceDataGrid[rootIndex]
    );
    updatedInsuranceDataGrid[rootIndex].TotalCopay = getTotalCopay(
      updatedInsuranceDataGrid[rootIndex]
    );
    updatedInsuranceDataGrid[rootIndex].TotalRetailPrice =
      getTotalProductRetailPrice(updatedInsuranceDataGrid[rootIndex]);
    setInsuranceDataGrid(updatedInsuranceDataGrid);
  };

  const deleteInsuranceHandler = (params: (number | string)[]) => {
    let helperString = "";
    params.forEach((item) => {
      helperString += "/" + item;
    });
    deleteInsurance(helperString)
      .then(() => {
        showSnackBar(
          errorMessage.REMOVE_INSURANCE,
          SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
        );
        setShowDeleteModal(false);
        setId(0);
        fetchInsuranceDataGrid();
        setRefetchCartDetails(true);
      })
      .catch((error) => {
        const message = getErrorMessage(error);
        showSnackBar(message, SNACKBAR_COLOR_TYPE.ERROR as AlertColor);
      });
  };

  const setSnackBar = (message: string, type: AlertColor) => {
    showSnackBar(message, type);
  };

  const checkIfInsuranceSelected = (id: string, msg: string) => {
    if (selectedInsurance?.[id] === null) {
      showSnackBar(msg, SNACKBAR_COLOR_TYPE.ERROR as AlertColor);
      return false;
    }
    return true;
  };

  const getBenefitSheet = (id: string) => {
    const currentInsurance = selectedInsurance?.[id];
    if (currentInsurance) {
      getBenefitSheetByInsurancePlanId(currentInsurance.Id.toString())
        .then((res) => {
          setBenefitSheetData(res.data.Result);
          setBenefitSheetOpen(true);
        })
        .catch((error) => {
          const message = getErrorMessage(error);
          showSnackBar(message, SNACKBAR_COLOR_TYPE.ERROR as AlertColor);
        });
    }
  };

  const anyCopayObjectNull = (row: InsuranceDataDTO) => {
    const copayNull = row["OrderCartProductInsuranceData"].find(
      (item: { Copay: number | null }) => item.Copay === null
    );
    return copayNull;
  };

  const anyCopayIsGreaterThanRetailPrice = (row: InsuranceDataDTO) => {
    const copayGreaterThanRetailPrice = row[
      "OrderCartProductInsuranceData"
    ].find(
      (item: { Copay: number | null; ProductRetailPrice: number }) =>
        item.Copay && item.Copay > item.ProductRetailPrice
    );
    return copayGreaterThanRetailPrice;
  };

  const applyInsuranceWithOutOpeningModal = async (
    orderCartId: string | number
  ) => {
    const currentInsuranceData = insuranceDataGrid.find(
      (obj) => obj.OrderCartId == orderCartId
    );
    let insuranceData = selectedInsurance && selectedInsurance[orderCartId];

    const payload = getApplyInsurancePayload(
      currentInsuranceData,
      initialPayloadForApplyInsurance,
      insuranceData,
      false
    );

    try {
      const token = await fetchRecaptchaToken("Update_Copay");
      const response = await updateCopay(payload, token);
      if (response) {
        if (
          optionsObjectForInsurance?.IsBillingAddressRequired &&
          !response.data.Result.IsBillingAddressExist
        ) {
          setIsBillingAddressModalOpen(true);
        } else {
          showSnackBar(
            errorMessage.SUCCESS,
            SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
          );
          fetchInsuranceDataGrid();
          setRefetchCartDetails(true);
        }
      }
    } catch (error) {
      const message = getErrorMessage(error);
      showSnackBar(message, SNACKBAR_COLOR_TYPE.ERROR as AlertColor);
    }
  };

  const updateInsuranceGridData = (responseData: {
    OrderCartId: string;
    TotalCopay: number;
    OrderCartProductInsuranceData: {
      OrderCartProductId: string;
      Copay: number | null;
    }[];
  }) => {
    setInsuranceDataGrid((prevData) =>
      prevData.map((data) => {
        if (data.OrderCartId === responseData.OrderCartId) {
          return {
            ...data,
            TotalCopay: responseData.OrderCartProductInsuranceData.reduce(
              (acc, item, index) => {
                return (
                  acc +
                  (item.Copay
                    ? item.Copay
                    : data.OrderCartProductInsuranceData[index].Copay ?? 0)
                );
              },
              0
            ),
            OrderCartProductInsuranceData:
              data.OrderCartProductInsuranceData.map((product) => {
                const updatedProduct =
                  responseData.OrderCartProductInsuranceData.find(
                    (respProduct) =>
                      respProduct.OrderCartProductId ===
                      product.OrderCartProductId
                  );
                return updatedProduct
                  ? {
                      ...product,
                      Copay: updatedProduct.Copay
                        ? updatedProduct.Copay
                        : product.Copay
                        ? product.Copay
                        : null,
                      CopayInString:
                        updatedProduct.Copay ||
                        typeof updatedProduct?.Copay === "number"
                          ? updatedProduct.Copay?.toString()
                          : product.Copay || typeof product?.Copay === "number"
                          ? product.Copay?.toString()
                          : "",
                      IsCopayFieldDisabled:
                        updatedProduct.Copay ||
                        typeof updatedProduct?.Copay === "number"
                          ? true
                          : false,
                    }
                  : product;
              }),
          };
        }
        return data;
      })
    );
  };

  const updateCopayValueAsPerPlanSetup = async (
    orderCartId: string | number
  ) => {
    const currentInsuranceData = insuranceDataGrid.find(
      (obj) => obj.OrderCartId == orderCartId
    );
    let insuranceData = selectedInsurance && selectedInsurance[orderCartId];

    const payload = getApplyInsurancePayload(
      currentInsuranceData,
      initialPayloadForApplyInsurance,
      insuranceData,
      true
    );
    try {
      const token = await fetchRecaptchaToken("Update_Copay_AS_PER_PLAN_SETUP");
      const response = await updateCopayAsPerPlanSetup(payload, token);
      updateInsuranceGridData(response.data.Result);
    } catch (error) {
      const message = getErrorMessage(error);
      showSnackBar(message, SNACKBAR_COLOR_TYPE.ERROR as AlertColor);
    }
  };

  useEffect(() => {
    fetchInsuranceDataGrid();
  }, []);

  const optionsObjectForInsurance = getOptionForInsuranceApply(
    selectedInsurance,
    selectedOrderCartId.toString()
  );

  const patientId = JSON.parse(patientDetails || "{}").Id ?? 0;
  return (
    <Box className={style.insuranceModalContainer}>
      <Box
        className={style.borderBtm}
        sx={{ display: "flex", justifyContent: "space-between" }}
      >
        <Typography className={style.modalHeading}>Apply Insurance</Typography>
        <Button onClick={() => handleClose(refetchCartDetails)}>
          <IconSVG
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="var(--black)"
            name="modal_cross"
          />
        </Button>
      </Box>
      <Box className={style.modalInner}>
        <Box className={style.addInsuranceGrid}>
          <Typography className={style.orderGroupId}>
            Cart Group Id: <span>{props.cartId}</span>
          </Typography>
          <Box>
            <Button
              onClick={() => setShowAddInsuranceModal(true)}
              className={style.addInsuranceBtn}
            >
              Add Insurance
            </Button>
            <Button onClick={() => fetchInsuranceDataGrid()}>
              <IconSVG
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="#7B7E7B"
                name="refresh_button"
              />
            </Button>
          </Box>
        </Box>
        <Box>
          <div className="iris_table">
            <TableContainer sx={{ overflow: "auto", mb: 2 }}>
              <Table sx={{ minWidth: 500 }}>
                <TableHead>
                  <TableRow>
                    {InsuranceCol.map((header, index) => (
                      <TableCell key={index} className="tableHeadContent">
                        <div className="textIconWrapper">
                          {header.isSort ? (
                            <div
                              className="tableHeadIcons"
                              data-testid={`sort-click-${header.id}`}
                            >
                              <TableSortLabel
                                active={orderBy === header.id}
                                direction={
                                  orderBy === header.id ? order : "asc"
                                }
                              >
                                <span className="tableHeadText">
                                  {header.name}
                                </span>
                              </TableSortLabel>
                            </div>
                          ) : (
                            <span className="tableHeadText">{header.name}</span>
                          )}
                          {header.isFilter ? (
                            <Button data-testid={`filter-click-${header.id}`}>
                              <IconSVG
                                width="20"
                                height="16"
                                viewBox="0 0 20 16"
                                fill="#7B7E7B"
                                name="filter_solid_icon"
                              />
                            </Button>
                          ) : null}
                        </div>
                      </TableCell>
                    ))}
                  </TableRow>
                </TableHead>
                <TableBody>
                  {isLoading &&
                  insuranceDataGrid &&
                  insuranceDataGrid?.length === 0 ? (
                    <TableRow
                      sx={{
                        "&:last-child td, &:last-child th": { border: 0 },
                      }}
                    >
                      <TableCell colSpan={6}>{LOADING_TEXT}</TableCell>
                    </TableRow>
                  ) : insuranceDataGrid.length > 0 ? (
                    insuranceDataGrid.map((row, index) => {
                      return (
                        <>
                          <TableRow key={index} className={style.disabledRow}>
                            <TableCell
                              className={`tableRowContent ${style.cursorPointer}`}
                              data-testid={`rowData-${row["OrderCartId"]}`}
                              onClick={() =>
                                handleChangeCollapse(row["OrderCartId"])
                              }
                            >
                              <Box className={style.collapsableCell}>
                                <span>{row["OrderCartNo"]}</span>
                                {activeCollapse[row["OrderCartId"]] ? (
                                  <KeyboardArrowUpIcon />
                                ) : (
                                  <KeyboardArrowDownIcon />
                                )}
                              </Box>
                            </TableCell>
                            <TableCell
                              className="tableRowContent"
                              data-testid={`rowData-description-${index}}`}
                            >
                              {row["OrderType"]}
                            </TableCell>
                            <TableCell
                              className="tableRowContent"
                              data-testid={`rowData-${row["TotalRetailPrice"]}`}
                            >
                              {formatToTwoDecimalPlaces(
                                row["TotalRetailPrice"]
                              )}
                            </TableCell>
                            <TableCell
                              className="tableRowContent"
                              data-testid={`rowData-copy`}
                            >
                              <TextField
                                size="small"
                                type="text"
                                disabled={true}
                                value={formatToTwoDecimalPlaces(
                                  row["TotalCopay"]
                                )}
                                className={style.copayInput}
                              />
                            </TableCell>
                            <TableCell className="tableRowContent">
                              {formatToTwoDecimalPlaces(
                                row["TotalPatientResponsibility"]
                              )}
                            </TableCell>
                            <TableCell className="tableRowContent">
                              {formatToTwoDecimalPlaces(row["TotalSavings"])}
                            </TableCell>
                            <TableCell
                              className="tableRowContent"
                              data-testid={`rowData-Insurance-${index}}`}
                            >
                              <Select
                                id="pickInsurance"
                                name="pickInsurance"
                                value={
                                  selectedInsurance?.[
                                    row["OrderCartId"]
                                  ]?.Id.toString() || ""
                                }
                                className={style.selectInput}
                                data-testid="department-select"
                                displayEmpty
                                size="small"
                                IconComponent={() => <KeyboardArrowDownIcon />}
                                onChange={(e) => {
                                  handleChangeInsurance(e, row["OrderCartId"]);
                                }}
                              >
                                <MenuItem value="" disabled={true}>
                                  Select Insurance
                                </MenuItem>
                                {listOfInsurance.map((item) => (
                                  <MenuItem key={item.Id} value={item.Id}>
                                    {item.Description}
                                  </MenuItem>
                                ))}
                              </Select>
                            </TableCell>
                            <TableCell className="tableRowContent">
                              <div className="actionIconWrapper">
                                {row["InsurancePlanId"] === null && (
                                  <Tooltip
                                    title="Apply Insurance"
                                    placement="top"
                                  >
                                    <Button
                                      onClick={(event) => {
                                        event.stopPropagation();
                                        const applied =
                                          checkIfInsuranceSelected(
                                            row["OrderCartId"],
                                            "Please select insurance to apply"
                                          );
                                        if (!applied) return;
                                        const copayNull =
                                          anyCopayObjectNull(row);
                                        if (copayNull) {
                                          showSnackBar(
                                            "Please enter copay for all products.",
                                            SNACKBAR_COLOR_TYPE.ERROR as AlertColor
                                          );
                                          return;
                                        }
                                        const copayGreaterThanRetailPrice =
                                          anyCopayIsGreaterThanRetailPrice(row);
                                        if (copayGreaterThanRetailPrice) {
                                          showSnackBar(
                                            "Copay cannot be greater than retail price.",
                                            SNACKBAR_COLOR_TYPE.ERROR as AlertColor
                                          );
                                          return;
                                        }
                                        setSelectedOrderCartId(
                                          row["OrderCartId"]
                                        );
                                        let optionsObjectForInsurance =
                                          getOptionForInsuranceApply(
                                            selectedInsurance,
                                            row["OrderCartId"].toString()
                                          );
                                        if (
                                          optionsObjectForInsurance?.IsReferringPhysicianNameMandatory ||
                                          optionsObjectForInsurance?.IsReferringPhysicianNpiMandatory ||
                                          optionsObjectForInsurance?.IsSurgeryDateMandatory
                                        )
                                          setCurrentOrderGroup(true);
                                        else {
                                          applyInsuranceWithOutOpeningModal(
                                            row["OrderCartId"]
                                          );
                                        }
                                      }}
                                      disabled={row["InsurancePlanId"] !== null}
                                      data-testid="table-apply-insurance-button"
                                    >
                                      <Image
                                        src={StarIcon}
                                        width="20"
                                        height="20"
                                        alt={"edit icon"}
                                      />
                                    </Button>
                                  </Tooltip>
                                )}

                                <Tooltip
                                  title="View Benefit Sheet"
                                  placement="top"
                                >
                                  <Button
                                    onClick={(event) => {
                                      event.stopPropagation();
                                      const applied = checkIfInsuranceSelected(
                                        row["OrderCartId"],
                                        "Please select insurance to apply"
                                      );
                                      if (!applied) return;

                                      getBenefitSheet(row["OrderCartId"]);
                                    }}
                                    data-testid="table-view-benefit-button"
                                  >
                                    <Image
                                      src={GalaIcon}
                                      width="20"
                                      height="20"
                                      alt={"delete icon"}
                                    />
                                  </Button>
                                </Tooltip>
                                <Tooltip title="Delete" placement="top">
                                  <Button
                                    onClick={(event) => {
                                      event.stopPropagation();
                                      if (
                                        selectedInsurance?.[
                                          row["OrderCartId"]
                                        ] === null
                                      ) {
                                        showSnackBar(
                                          "Please select insurance to apply",
                                          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
                                        );
                                        return;
                                      }
                                      setShowDeleteModal(true);
                                      setSelectedOrderCartId(
                                        row["OrderCartId"]
                                      );
                                    }}
                                    data-testid="table-delete-button"
                                  >
                                    <Image
                                      src={deleteIcon}
                                      width="20"
                                      height="20"
                                      alt={"delete icon"}
                                    />
                                  </Button>
                                </Tooltip>
                              </div>
                            </TableCell>
                          </TableRow>
                          {activeCollapse[row["OrderCartId"]] && (
                            <CollapsableInsuranceRow
                              data={row["OrderCartProductInsuranceData"]}
                              changeCopay={changeCopay}
                              rootIndex={index}
                              copayOnInputChange={copayOnInputChange}
                              copayDisabled={row["InsurancePlanId"] !== null}
                            />
                          )}
                        </>
                      );
                    })
                  ) : (
                    insuranceDataGrid.length === 0 && (
                      <TableRow
                        className={style.noRecordFoundText}
                        sx={{
                          "&:last-child td, &:last-child th": { border: 0 },
                        }}
                      >
                        <TableCell colSpan={6} data-testid="empty-cell">
                          No Record found
                        </TableCell>
                      </TableRow>
                    )
                  )}
                </TableBody>
                {!isLoading && (
                  <TableFooter>
                    <TableRow>
                      <TableCell></TableCell>
                      <TableCell></TableCell>
                      <TableCell>
                        <span>{getTotalPurchasePrice(insuranceDataGrid)}</span>
                      </TableCell>
                      <TableCell>
                        <span>{getCopayForFooter(insuranceDataGrid)}</span>
                      </TableCell>
                      <TableCell>
                        <span>
                          {getPatientResponsibilityForFooter(insuranceDataGrid)}
                        </span>
                      </TableCell>
                      <TableCell>
                        <span>{getSavingsForFooter(insuranceDataGrid)}</span>
                      </TableCell>
                      <TableCell></TableCell>
                      <TableCell></TableCell>
                    </TableRow>
                  </TableFooter>
                )}
              </Table>
            </TableContainer>
          </div>
        </Box>
      </Box>
      <Box className={style.endButtonGrid}>
        <div>
          <Button
            onClick={() => setOpenPaperCaptureUploadModal(true)}
            className={style.paperCaptureBtn}
          >
            Paper Capture
          </Button>
        </div>
      </Box>
      {openPaperCaptureUploadModal && (
        <PrimaryModal
          modalOpen={openPaperCaptureUploadModal}
          setModalOpen={setOpenPaperCaptureUploadModal}
          modalInner={
            <PaperCaptureUploadModal
              setOpenPaperCaptureUploadModal={setOpenPaperCaptureUploadModal}
              headingText={"Add Insurance Documents"}
              descriptionText={
                "Please Upload Insurance documents to avail the Insurance benefits."
              }
              sectionHeading={"Paper Capture"}
              patientId={patientId}
              dragNDropText={"Insurance documents"}
              setSnackbar={setSnackBar}
              isFromOrder={true}
              cartId={props.cartId}
              fetchRecaptchaToken={fetchRecaptchaToken}
            />
          }
          cstmStyle={"patientPaperCaptureUploadModal"}
        />
      )}
      {currentOrderGroup && (
        <PrimaryModal
          modalOpen={currentOrderGroup}
          setModalOpen={setCurrentOrderGroup}
          modalInner={
            <ApplyInsurance
              handleClose={handleCloseInsurance}
              fetchInsuranceDataGrid={fetchInsuranceDataGrid}
              IsReferringPhysicianNameMandatory={
                optionsObjectForInsurance
                  ? optionsObjectForInsurance.IsReferringPhysicianNameMandatory
                  : false
              }
              IsReferringPhysicianNpiMandatory={
                optionsObjectForInsurance
                  ? optionsObjectForInsurance.IsReferringPhysicianNpiMandatory
                  : false
              }
              IsAdvancedBeneficiaryNoticeMandatory={
                optionsObjectForInsurance
                  ? optionsObjectForInsurance.IsAdvancedBeneficiaryNoticeMandatory
                  : false
              }
              IsSurgeryDateMandatory={
                optionsObjectForInsurance
                  ? optionsObjectForInsurance.IsSurgeryDateMandatory
                  : false
              }
              selectedOrderCartId={selectedOrderCartId}
              insuranceDataGrid={insuranceDataGrid}
              insuranceData={
                selectedInsurance && selectedInsurance[selectedOrderCartId]
              }
              setRefetchCartDetails={setRefetchCartDetails}
            />
          }
        />
      )}
      {showDeleteModal && (
        <div data-testid="show-delete-modal">
          <ConfirmationModal
            content={"Are you sure you want to remove this insurance?"}
            open={showDeleteModal}
            handleClose={() => {
              setShowDeleteModal(false);
              setId(0);
            }}
            performAction={(id: number) => {
              deleteInsuranceHandler([props.cartId, selectedOrderCartId]);
            }}
            Id={0}
            btnOneText="CANCEL"
            btnTwoText="YES"
          />
        </div>
      )}
      {/* Info: hide for now */}
      {/* {showApplyInsuranceModal && (
        <div data-testid="show-apply-insurance-modal">
          <ConfirmationModal
            content={"Are you sure you want to apply this insurance?"}
            open={showApplyInsuranceModal}
            handleClose={() => {
              setShowApplyInsuranceModal(false);
              setId(0);
            }}
            performAction={() => {}}
            Id={0}
            btnOneText="SAVE"
            btnTwoText="CANCEL"
          />
        </div>
      )} */}
      {benefitSheetData && (
        <PrimaryModal
          modalOpen={benefitSheetOpen}
          setModalOpen={setBenefitSheetOpen}
          modalInner={
            <BenefitSheetDetails
              setModalOpen={setBenefitSheetOpen}
              benefitSheetDetails={benefitSheetData}
            />
          }
        />
      )}
      {showAddInsuranceModal && (
        <div data-testid="show-apply-insurance-modal">
          <PrimaryModal
            modalOpen={showAddInsuranceModal}
            setModalOpen={setShowAddInsuranceModal}
            modalInner={
              <AddInsuranceWrapper
                handleClose={() => setShowAddInsuranceModal(false)}
                patientId={patientId}
                setSnackBar={setSnackBar}
                isAddInsuranceFromOrder={true}
                handleCloseInsurance={() => {
                  setShowAddInsuranceModal(false);
                  fetchInsuranceDataGrid();
                }}
              />
            }
            cstmStyle="addInsuranceForm"
          />
        </div>
      )}
      {isBillingAddressModalOpen && (
        <PrimaryModal
          modalOpen={isBillingAddressModalOpen}
          setModalOpen={setIsBillingAddressModalOpen}
          modalInner={
            <BillingAddressModal
              setIsBillingAddressModalOpen={setIsBillingAddressModalOpen}
              patientId={patientId}
              setSnackBar={setSnackBar}
            />
          }
          cstmStyle={"billingAddressModal"}
        />
      )}
    </Box>
  );
}

export default InsuranceBenefitModal;
