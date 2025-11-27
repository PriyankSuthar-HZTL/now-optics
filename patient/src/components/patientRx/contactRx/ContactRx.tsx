import dynamic from "next/dynamic";
import dayjs from "dayjs";
import Image from "next/image";
import * as React from "react";

import IconView from "@root/assets/Images/icons/printIcon.svg";
import DeleteIcon from "@root/assets/Images/icons/deleteIcon.svg";
import useTableFilter from "@root/host/src/hooks/useTableFilter";
import { AddPrescriptionDTO, Order } from "@/types/MyAccount.types";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import {
  addPatientPrescription,
  deletePrescription,
  emailPrescription,
  getAllPrescriptions,
  getPrescriptionById,
  getRxRangeBasedOnBrandIdItemNumber,
  updatePatientPrescription,
} from "@/service/rx.servics";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import { EyeGlassType } from "@/types/rx.types";
import { ERROR_MESSAGE } from "@root/host/src/constants/auth.constants";
import { TableFilterDTO } from "@root/host/src/types/TableFilter.types";
import { PrimaryModalDTO } from "@root/host/src/types/PrimaryModal.types";
import { GetQueryParamsType } from "@/types/common.types";
import { ConfirmationModalProps } from "@root/host/src/types/confirmationModal.types";
import { CustomTablePaginationDTO } from "@root/host/src/types/customTablePagination.types";
import {
  DATE_FORMAT,
  NO_RECORD_FOUND,
  SNACKBAR_COLOR_TYPE,
  USER_TYPE,
  LOADING,
} from "@root/host/src/constants/common.constants";
import {
  ContactRxHeader,
  ViewEyeGlassOptions,
  rxSpClConstants,
} from "@/constants/patientRx.constants";
import {
  AlertColor,
  Select,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Tooltip,
  TableSortLabel,
  SelectChangeEvent,
  MenuItem,
} from "@mui/material";

import style from "./ContactRx.module.scss";
import commonStyle from "../../../styles/Patient.module.scss";
import { getRxSelectConfig } from "@/service/myAccountProfile.service";
import {
  ADD_HELP_TEXT_CONFIG_CODE,
  AXIS_HELP_TEXT_CONFIG_CODE,
  BASE_CURVE_HELP_TEXT_CONFIG_CODE,
  BRAND_HELP_TEXT_CONFIG_CODE,
  CYLINDER_HELP_TEXT_CONFIG_CODE,
  DIAMETER_HELP_TEXT_CONFIG_CODE,
  SPHERE_HELP_TEXT_CONFIG_CODE,
} from "@/constants/account.constants";
import { useAppSelector } from "@root/host/src/store/useStore";
import { Permission } from "@/constants/patient-permission.constant";
import { GetPermissionConfig } from "@root/host/src/config/permissionConfig";

import useAxiosLoader from "@/hooks/useAxiosLoader";
import { LoadingScreenPropsDTO } from "@root/host/src/types/loadingScreen.types";
import {
  helpingTextsDTO,
  rxHeadersBasedOnBrandDTO,
} from "@/types/Patient.types";
import ContactRxPrescription from "../addNewRxPrescriptionModal/ContactRxPrescriptionModal";
import { convertToPrescriptionDataAssociatePatientContact } from "@root/order/src/utils/rx.utils";
import { getDefaultStoreIdFromLocalStorage } from "@root/host/src/utils/common.utils";

const IconSVG = dynamic(() => import("host/IconSVG"), {
  ssr: false,
}) as React.FunctionComponent<IconDTO>;

const PrimaryModal = dynamic(() => import("host/PrimaryModal"), {
  ssr: false,
}) as React.FunctionComponent<PrimaryModalDTO>;

const ConfirmationModal = dynamic(() => import("host/ConfirmationModal"), {
  ssr: false,
}) as React.FunctionComponent<ConfirmationModalProps>;

const CustomTablePagination = dynamic(
  () => import("host/CustomTablePagination"),
  {
    ssr: false,
  }
) as React.FunctionComponent<CustomTablePaginationDTO>;

const LoadingScreen = dynamic(() => import("host/LoadingScreen"), {
  ssr: false,
}) as React.FunctionComponent<LoadingScreenPropsDTO>;

const TableFilter = dynamic(() => import("host/TableFilter"), {
  ssr: false,
}) as React.FunctionComponent<TableFilterDTO>;

const ContactRx = (props: { patientId: string }) => {
  const [canAdd, canView, canDelete, canUpdate, canEmail] = useAppSelector(
    (state) =>
      GetPermissionConfig({
        ...state,
        permissionName: Permission.RX_CONTACT,
      })
  ) as boolean[];
  const isCDC = useAppSelector((state) => state.cdcView.data.isCDCView);
  const [prescriptions, setPrescriptions] = React.useState<EyeGlassType[]>([]);
  const [storeId, setStoreId] = React.useState<string | null>(null);
  const [rxHeadersBasedOnBrand, setRxHeadersBasedOnBrand] =
    React.useState<rxHeadersBasedOnBrandDTO>({
      leftBrand: null,
      rightBrand: null,
    });
  const [rxHelpingTexts, setRxHelpingTexts] = React.useState<helpingTextsDTO>({
    sphereHelpText: "",
    cylinderHelpText: "",
    addHelpText: "",
    axisHelpText: "",
    baseCurveHelpText: "",
    diameterHelpText: "",
    brandHelpText: "",
  });
  const [prescriptionCount, setPrescriptionCount] = React.useState<number>(0);
  const [page, setPage] = React.useState<number>(0);
  const loading = useAxiosLoader();
  const [rowsPerPage, setRowsPerPage] = React.useState<number>(5);
  const [order, setOrder] = React.useState<Order>("desc");
  const [orderBy, setOrderBy] = React.useState<string>("Date");
  const [modalOpen, setModalOpen] = React.useState<boolean>(false);
  const [selectedPrescritionId, setSelectedPrescritionId] =
    React.useState<number>(0);
  const [contactValues, setContactValues] = React.useState<any>({});
  const [viewPrescriptionsOption, setViewPrescriptionsOption] =
    React.useState<number>(0);
  const [openDeleteConfirmationModal, setOpenDeleteConfirmationModal] =
    React.useState<{ id: number | null }>({ id: null });
  const [viewPrescriptionModalOpen, setViewPrescriptionModalOpen] =
    React.useState<boolean>(false);
  const [filters, setFilter] = React.useState("");
  const [disableAllInputs, setDisableAllInputs] = React.useState(false);
  const { anchorEl, filterOptions, filterOpen, activeFilter, methods } =
    useTableFilter(ContactRxHeader, (filters) => {
      setPage(0);
      setFilter(filters);
    });

  const { showSnackBar } = useSnackBar();

  const patientId = props?.patientId;
  const updatePatientRxData = (payload: AddPrescriptionDTO) => {
    updatePatientPrescription(payload)
      .then((res) => {
        setModalOpen(false);
        setViewPrescriptionModalOpen(false);
        if (patientId) {
          getAllContactRx();
        }
        showSnackBar(
          res.data.SuccessMessage
            ? res.data.SuccessMessage
            : "Prescription updated successfully",
          SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
        );
      })
      .catch((err) => {
        showSnackBar(
          err?.response?.data?.Message
            ? err?.response?.data?.Message
            : "Something went wrong",
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };
  const addPatientRxData = (payload: AddPrescriptionDTO) => {
    addPatientPrescription(payload)
      .then((res) => {
        setModalOpen(false);
        setViewPrescriptionModalOpen(false);
        if (patientId) {
          getAllContactRx();
        }
        showSnackBar(
          res.data.SuccessMessage
            ? res.data.SuccessMessage
            : "Prescription added successfully",
          SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
        );
      })
      .catch((err) => {
        showSnackBar(
          err.response
            ? err?.response?.data?.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };

  const getAllContactRx = async () => {
    const params: GetQueryParamsType = {
      pageNumber: page + 1,
      pageSize: rowsPerPage,
    };

    if (orderBy) {
      const sortDescending = order === "desc";
      params.sortField = orderBy;
      params.sortDescending = sortDescending;
    } else {
      delete params.sortField;
      delete params.sortDescending;
    }

    if (filters) {
      params.filters = filters;
    } else {
      delete params.filters;
    }

    const showValid = viewPrescriptionsOption === 0 ? true : false;

    getAllPrescriptions(patientId, false, showValid, params)
      .then((response) => {
        const data = response?.data?.Result;
        setPrescriptions(data?.Results);
        setPage(data?.CurrentPage - 1);
        setPrescriptionCount(data?.RowCount);
      })
      .catch((error) => {
        showSnackBar(
          error.response
            ? error?.response?.data?.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };

  React.useEffect(() => {
    if (patientId) getAllContactRx();
  }, [
    patientId,
    page,
    rowsPerPage,
    order,
    orderBy,
    filters,
    viewPrescriptionsOption,
  ]);

  const openDeleteModal = (id: number) => {
    setOpenDeleteConfirmationModal({ id: id });
  };

  const onCloseDeleteModal = () => {
    setOpenDeleteConfirmationModal({ id: null });
  };

  const onDeletePrsecription = async () => {
    deletePrescription(parseInt(`${openDeleteConfirmationModal?.id}`))
      .then((response) => {
        if (response?.status === 200) {
          getAllContactRx();
          onCloseDeleteModal();
          showSnackBar(
            response?.data?.SuccessMessage,
            SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
          );
        }
      })
      .catch((error) => {
        showSnackBar(
          error.response
            ? error?.response?.data?.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };
  React.useEffect(() => {
    if (
      typeof window !== "undefined" &&
      localStorage?.getItem("selectedStore")
    ) {
      setStoreId(
        JSON.parse(localStorage?.getItem("selectedStore") as string)?.Id
      );
    }
  }, [typeof window !== "undefined" && localStorage?.getItem("selectedStore")]);

  const handleRequestSort = (
    event: React.MouseEvent<unknown>,
    property: string
  ) => {
    const isAsc = orderBy === property && order === "asc";
    setOrder(isAsc ? "desc" : "asc");
    setOrderBy(property);
  };

  const rowsPerPageChange = (rowsPerPage: number) => {
    setPage(0);
    setRowsPerPage(rowsPerPage);
  };

  function handlePatientAddNewRx(): void {
    getRxSelectConfig()
      .then((res) => {
        const result = res?.data?.Result;
        const brandHelpText = result?.filter(
          (item: { ConfigCode: string; ConfigValue: string }) =>
            item.ConfigCode === BRAND_HELP_TEXT_CONFIG_CODE
        )[0].ConfigValue;
        const baseCurveHelpText = result?.filter(
          (item: { ConfigCode: string; ConfigValue: string }) =>
            item.ConfigCode === BASE_CURVE_HELP_TEXT_CONFIG_CODE
        )[0].ConfigValue;
        const diameterHelpText = result?.filter(
          (item: { ConfigCode: string; ConfigValue: string }) =>
            item.ConfigCode === DIAMETER_HELP_TEXT_CONFIG_CODE
        )[0].ConfigValue;
        const sphereHelpText = result?.filter(
          (item: { ConfigCode: string; ConfigValue: string }) =>
            item.ConfigCode === SPHERE_HELP_TEXT_CONFIG_CODE
        )[0].ConfigValue;
        const cylinderHelpText = result?.filter(
          (item: { ConfigCode: string; ConfigValue: string }) =>
            item.ConfigCode === CYLINDER_HELP_TEXT_CONFIG_CODE
        )[0].ConfigValue;
        const addHelpText = result?.filter(
          (item: { ConfigCode: string; ConfigValue: string }) =>
            item.ConfigCode === ADD_HELP_TEXT_CONFIG_CODE
        )[0].ConfigValue;
        const axisHelpText = result?.filter(
          (item: { ConfigCode: string; ConfigValue: string }) =>
            item.ConfigCode === AXIS_HELP_TEXT_CONFIG_CODE
        )[0].ConfigValue;
        setRxHelpingTexts({
          sphereHelpText: sphereHelpText,
          cylinderHelpText: cylinderHelpText,
          addHelpText: addHelpText,
          axisHelpText: axisHelpText,
          baseCurveHelpText: baseCurveHelpText,
          diameterHelpText: diameterHelpText,
          brandHelpText: brandHelpText,
        });

        setModalOpen(true);
      })
      .catch((err) => {
        showSnackBar(
          err.response
            ? err.response.data.Error.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  }

  const setHelpRxTexts = (result: any) => {
    const brandHelpText = result?.filter(
      (item: { ConfigCode: string; ConfigValue: string }) =>
        item.ConfigCode === BRAND_HELP_TEXT_CONFIG_CODE
    )[0].ConfigValue;
    const baseCurveHelpText = result?.filter(
      (item: { ConfigCode: string; ConfigValue: string }) =>
        item.ConfigCode === BASE_CURVE_HELP_TEXT_CONFIG_CODE
    )[0].ConfigValue;
    const diameterHelpText = result?.filter(
      (item: { ConfigCode: string; ConfigValue: string }) =>
        item.ConfigCode === DIAMETER_HELP_TEXT_CONFIG_CODE
    )[0].ConfigValue;
    const sphereHelpText = result?.filter(
      (item: { ConfigCode: string; ConfigValue: string }) =>
        item.ConfigCode === SPHERE_HELP_TEXT_CONFIG_CODE
    )[0].ConfigValue;
    const cylinderHelpText = result?.filter(
      (item: { ConfigCode: string; ConfigValue: string }) =>
        item.ConfigCode === CYLINDER_HELP_TEXT_CONFIG_CODE
    )[0].ConfigValue;
    const addHelpText = result?.filter(
      (item: { ConfigCode: string; ConfigValue: string }) =>
        item.ConfigCode === ADD_HELP_TEXT_CONFIG_CODE
    )[0].ConfigValue;
    const axisHelpText = result?.filter(
      (item: { ConfigCode: string; ConfigValue: string }) =>
        item.ConfigCode === AXIS_HELP_TEXT_CONFIG_CODE
    )[0].ConfigValue;
    setRxHelpingTexts({
      sphereHelpText: sphereHelpText,
      cylinderHelpText: cylinderHelpText,
      addHelpText: addHelpText,
      axisHelpText: axisHelpText,
      baseCurveHelpText: baseCurveHelpText,
      diameterHelpText: diameterHelpText,
      brandHelpText: brandHelpText,
    });
  };

  const getRightLeftBrandData = async (
    leftBrandId: number,
    rightBrandId: number
  ) => {
    if (leftBrandId && rightBrandId) {
      const [leftBrand, rightBrand] = await Promise.all([
        getRxRangeBasedOnBrandIdItemNumber(
          "",
          0,
          rxSpClConstants.CL,
          leftBrandId
        ),
        getRxRangeBasedOnBrandIdItemNumber(
          "",
          0,
          rxSpClConstants.CL,
          rightBrandId
        ),
      ]);
      setViewPrescriptionModalOpen(true);
      const leftBrandData = leftBrand?.data?.Result;
      const rightBrandData = rightBrand?.data?.Result;
      setRxHeadersBasedOnBrand({
        leftBrand: leftBrandData,
        rightBrand: rightBrandData,
      });
      setHelpRxTexts(leftBrandData?.RxHelpingTexts);
    } else if (leftBrandId && !rightBrandId) {
      const [leftBrand] = await Promise.all([
        getRxRangeBasedOnBrandIdItemNumber(
          "",
          0,
          rxSpClConstants.CL,
          leftBrandId
        ),
      ]);
      setViewPrescriptionModalOpen(true);
      const leftBrandData = leftBrand?.data?.Result;
      setRxHeadersBasedOnBrand({
        leftBrand: leftBrandData,
        rightBrand: null,
      });
      setHelpRxTexts(leftBrandData?.RxHelpingTexts);
    } else if (rightBrandId && !leftBrandId) {
      const [rightBrand] = await Promise.all([
        getRxRangeBasedOnBrandIdItemNumber(
          "",
          0,
          rxSpClConstants.CL,
          rightBrandId
        ),
      ]);
      setViewPrescriptionModalOpen(true);
      const rightBrandData = rightBrand?.data?.Result;
      setRxHeadersBasedOnBrand({
        leftBrand: null,
        rightBrand: rightBrandData,
      });
      setHelpRxTexts(rightBrandData?.RxHelpingTexts);
    }
  };

  const handleViewPrescription = (id: number) => {
    setSelectedPrescritionId(id);
    getPrescriptionById(id)
      .then((res) => {
        const result = res?.data?.Result;
        const values = convertToPrescriptionDataAssociatePatientContact(result);
        getRightLeftBrandData(
          result?.LeftEyeEntity?.BrandId,
          result?.RightEyeEntity?.BrandId
        );
        setContactValues(values);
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

  const onEmailPrescription = async (rxId: number) => {
    const payload = {
      RxId: rxId,
      storeId: storeId,
    };

    emailPrescription(payload)
      .then((response) => {
        if (response?.status === 200) {
          showSnackBar(
            response?.data?.SuccessMessage,
            SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
          );
        }
      })
      .catch((error) => {
        showSnackBar(
          error.response
            ? error?.response?.data?.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };

  /**
   * Filter table header based on permission
   * @returns
   */
  const headers = () => {
    return ContactRxHeader.filter((header: any) => {
      if (header.id !== "cta") {
        return header;
      } else if (
        header.id === "cta" &&
        (canView || ((canDelete || canEmail) && !isCDC))
      ) {
        return header;
      }
    });
  };

  return (
    <div
      className={`cardSection ${commonStyle.patientPageContainer} ${style.eyeGlassRxWrapper}`}
    >
      <div className={style.pageHeadingSection}>
        <div className={style.pageHeadingItems}>
          <span className="iris_table_heading">Contact Rx </span>
          <div
            className={style.headingIcon}
            onClick={() => {
              if (patientId) getAllContactRx();
            }}
          >
            <IconSVG
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="#7B7E7B"
              name="refresh_button"
            />
          </div>
        </div>
        <div className={style.pageHeadingItems}>
          <Select
            className={style.selectInput}
            onChange={(event: SelectChangeEvent) =>
              setViewPrescriptionsOption(Number(event?.target?.value))
            }
            value={viewPrescriptionsOption.toString()}
            data-testid={"select-view-notes-option"}
          >
            {ViewEyeGlassOptions.map(({ value, label }, index) => {
              return (
                <MenuItem
                  className={style.viewPrescriptionOptions}
                  key={index}
                  value={value}
                  data-testid={`select-view-notes-option-${value}`}
                >
                  {label}
                </MenuItem>
              );
            })}
          </Select>
          {canAdd && !isCDC && (
            <button
              className={style.addNewButton}
              onClick={() => handlePatientAddNewRx()}
            >
              Add New
            </button>
          )}
        </div>
      </div>
      <div className="iris_table">
        <TableContainer sx={{ overflow: "auto" }}>
          <Table sx={{ minWidth: 500 }}>
            <TableHead>
              <TableRow>
                {headers().map((header, index) => (
                  <TableCell
                    key={header.id + index}
                    className="tableHeadContent"
                  >
                    <div className="textIconWrapper">
                      {header.isSort ? (
                        <div
                          data-testid={`sort-click-${header.id}`}
                          onClick={(e) => handleRequestSort(e, header.id)}
                        >
                          <TableSortLabel
                            active={orderBy === header.id}
                            direction={orderBy === header?.id ? order! : "asc"}
                          >
                            <span className="tableHeadText">{header.name}</span>
                          </TableSortLabel>
                        </div>
                      ) : (
                        <span className="tableHeadText">{header.name}</span>
                      )}
                      {header.isFilter ? (
                        <div
                          onClick={(e) =>
                            methods?.handleFilterClick(e, header, index)
                          }
                        >
                          <IconSVG
                            width="20"
                            height="16"
                            viewBox="0 0 20 16"
                            fill="#7B7E7B"
                            name="filter_solid_icon"
                          />
                        </div>
                      ) : null}
                    </div>
                  </TableCell>
                ))}
              </TableRow>
            </TableHead>
            <TableBody>
              {prescriptions?.map((row, index) => {
                return (
                  <TableRow key={index}>
                    <TableCell className="tableRowContent">
                      {dayjs(row?.Date).format(DATE_FORMAT)}
                    </TableCell>
                    <TableCell className="tableRowContent">
                      {dayjs(row?.ExpirationDate).format(DATE_FORMAT)}
                    </TableCell>
                    <TableCell className="tableRowContent">
                      {row?.RxType}
                    </TableCell>
                    <TableCell className="tableRowContent">
                      {row?.SourceType}
                    </TableCell>
                    {(canView || ((canDelete || canEmail) && !isCDC)) && (
                      <TableCell className="tableRowContent">
                        <div className={style.actionWrapper}>
                          {row.SourceType === "EHR"
                            ? canView && (
                                <Tooltip title="View" arrow>
                                  <Image
                                    src={IconView}
                                    alt="View"
                                    height={24}
                                    width={24}
                                    className={style.viewImageStyle}
                                    onClick={() => {
                                      handleViewPrescription(row?.Id);
                                      setDisableAllInputs(!row?.CanBeEdited);
                                    }}
                                  />
                                </Tooltip>
                              )
                            : canView && (
                                <Tooltip title="View" arrow>
                                  <Image
                                    src={IconView}
                                    alt="View"
                                    height={24}
                                    width={24}
                                    className={style.viewImageStyle}
                                    onClick={() => {
                                      handleViewPrescription(row?.Id);
                                      setDisableAllInputs(!row?.CanBeEdited);
                                    }}
                                  />
                                </Tooltip>
                              )}
                          {canEmail && !isCDC && (
                            <Tooltip title="Email" arrow>
                              <div onClick={() => onEmailPrescription(row?.Id)}>
                                <IconSVG
                                  width="24"
                                  height="24"
                                  viewBox="0 0 24 24"
                                  fill="#7B7E7B"
                                  name="email_icon"
                                  className={style.delImageStyle}
                                />
                              </div>
                            </Tooltip>
                          )}
                          {canDelete && row?.CanBeEdited && !isCDC && (
                            <div onClick={() => openDeleteModal(row?.Id)}>
                              <Tooltip title="Delete" arrow>
                                <Image
                                  src={DeleteIcon}
                                  alt="delete"
                                  height={20}
                                  width={16}
                                  className={style.delImageStyle}
                                />
                              </Tooltip>
                            </div>
                          )}
                        </div>
                      </TableCell>
                    )}
                  </TableRow>
                );
              })}
              {prescriptions.length === 0 && loading && (
                <LoadingScreen screenType={LOADING} />
              )}
              {!loading && prescriptions.length === 0 ? (
                <LoadingScreen screenType={NO_RECORD_FOUND} />
              ) : null}
            </TableBody>
          </Table>
        </TableContainer>
        <CustomTablePagination
          dataCount={prescriptionCount}
          page={page}
          setPage={setPage}
          setRowsPerPage={rowsPerPageChange}
          rowsPerPage={rowsPerPage}
        />
        {anchorEl ? (
          <TableFilter
            open={filterOpen}
            anchorEl={anchorEl}
            handleClose={methods?.handleFilterClose}
            options={filterOptions}
            filterStateValues={activeFilter}
            setFilterStateValues={methods.setFilterStateValue}
            handleFilterClear={methods.handleFilterClear}
          />
        ) : null}
      </div>
      <PrimaryModal
        modalOpen={modalOpen}
        setModalOpen={setModalOpen}
        modalInner={
          <ContactRxPrescription
            userType={USER_TYPE.ASSOCIATE}
            setModalOpen={setModalOpen}
            headingTitle="Add New Prescription"
            patientId={patientId}
            storeId={storeId ? storeId : Number(getDefaultStoreIdFromLocalStorage())}
            uploadImage={true}
            isOrderFlow={false}
            helpingTexts={rxHelpingTexts}
            addPrescription={addPatientRxData}
            disableAllInputs={false}
            noDiagnosisCode={true}
            noDoctorName={true}
            noEmployeeName={true}
          />
        }
        cstmStyle={"patientMarketingTableModal"}
      />
      <PrimaryModal
        modalOpen={viewPrescriptionModalOpen}
        setModalOpen={setViewPrescriptionModalOpen}
        modalInner={
          <ContactRxPrescription
            userType={USER_TYPE.ASSOCIATE}
            setModalOpen={setViewPrescriptionModalOpen}
            headingTitle="Add New Prescription"
            patientId={patientId}
            storeId={storeId ? storeId : Number(getDefaultStoreIdFromLocalStorage())}
            uploadImage={false}
            isOrderFlow={false}
            helpingTexts={rxHelpingTexts}
            addPrescription={updatePatientRxData}
            formvalues={contactValues}
            rxHeadersBasedOnBrand={rxHeadersBasedOnBrand}
            disableAllInputs={disableAllInputs}
            selectedId={selectedPrescritionId}
            noDiagnosisCode={
              contactValues?.description?.sourceType === "EHR" ? false : true
            }
            noDoctorName={
              contactValues?.description?.sourceType === "EHR" ? false : true
            }
            noEmployeeName={
              contactValues?.description?.sourceType === "EHR" ? false : true
            }
          />
        }
        cstmStyle={"patientAddNewPrescriptionModal"}
      />
      {openDeleteConfirmationModal && (
        <ConfirmationModal
          open={!!openDeleteConfirmationModal?.id}
          handleClose={onCloseDeleteModal}
          performAction={onDeletePrsecription}
          content={"Are you sure you want to delete this prescription ?"}
          Id={parseInt(`${openDeleteConfirmationModal?.id}`)}
          btnOneText={"CANCEL"}
          btnTwoText={"YES"}
        />
      )}
    </div>
  );
};

export default ContactRx;
