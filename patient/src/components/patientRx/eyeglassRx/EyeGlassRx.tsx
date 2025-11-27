import dayjs from "dayjs";
import dynamic from "next/dynamic";
import * as React from "react";

import Image from "next/image";
import IconView from "@root/assets/Images/icons/printIcon.svg";
import DeleteIcon from "@root/assets/Images/icons/deleteIcon.svg";
import useTableFilter from "@root/host/src/hooks/useTableFilter";
import { AddPrescriptionDTO, Order } from "@/types/MyAccount.types";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import { EyeGlassType } from "@/types/rx.types";
import { ERROR_MESSAGE } from "@root/host/src/constants/auth.constants";
import { TableFilterDTO } from "@root/host/src/types/TableFilter.types";
import { PrimaryModalDTO } from "@root/host/src/types/PrimaryModal.types";
import { GetQueryParamsType } from "@/types/common.types";
import { ConfirmationModalProps } from "@root/host/src/types/confirmationModal.types";
import { CustomTablePaginationDTO } from "@root/host/src/types/customTablePagination.types";
import {
  addPatientPrescription,
  deletePrescription,
  emailPrescription,
  getAllPrescriptions,
  getPrescriptionById,
  updatePatientPrescription,
} from "@/service/rx.servics";
import {
  DATE_FORMAT,
  NO_RECORD_FOUND,
  SNACKBAR_COLOR_TYPE,
  USER_TYPE,
  LOADING,
} from "@root/host/src/constants/common.constants";
import {
  EyeGlassRxHeader,
  ViewEyeGlassOptions,
} from "@/constants/patientRx.constants";
import {
  AlertColor,
  MenuItem,
  Select,
  SelectChangeEvent,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Tooltip,
  TableSortLabel,
} from "@mui/material";

import style from "./EyeGlassRx.module.scss";
import commonStyle from "../../../styles/Patient.module.scss";
import AddNewRxPrescriptionModal from "../addNewRxPrescriptionModal/AddNewRxPrescriptionModal";
import {
  ADD_HELP_TEXT_CONFIG_CODE,
  ADD_MAX_CONFIG_CODE,
  ADD_MIN_CONFIG_CODE,
  AXIS_HELP_TEXT_CONFIG_CODE,
  AXIS_MAX_CONFIG_CODE,
  AXIS_MIN_CONFIG_CODE,
  CYLINDER_HELP_TEXT_CONFIG_CODE,
  CYLINDER_MAX_CONFIG_CODE,
  CYLINDER_MIN_CONFIG_CODE,
  MONO_PD_HELP_TEXT_CONFIG_CODE,
  MONO_PD_MAX_CONFIG_CODE,
  MONO_PD_MIN_CONFIG_CODE,
  PRISM_HELP_TEXT_CONFIG_CODE,
  PRISM_MAX_CONFIG_CODE,
  PRISM_MIN_CONFIG_CODE,
  SPHERE_HELP_TEXT_CONFIG_CODE,
  SPHERE_MAX_CONFIG_CODE,
  SPHERE_MIN_CONFIG_CODE,
} from "@/constants/account.constants";
import { getPrescriptionOptionsArray } from "@root/host/src/utils/getPrescriptionOptions";
import { getRxSelectConfig } from "@/service/myAccountProfile.service";
import {
  getPatientEyeGlassHeaders,
} from "@/utils/getRxHeaders";
import { useAppSelector } from "@root/host/src/store/useStore";
import { Permission } from "@/constants/patient-permission.constant";
import { GetPermissionConfig } from "@root/host/src/config/permissionConfig";

import useAxiosLoader from "@/hooks/useAxiosLoader";
import { LoadingScreenPropsDTO } from "@root/host/src/types/loadingScreen.types";
import { convertToPrescriptionDataAssociatePatient } from "@root/order/src/utils/rx.utils";
import { getDefaultStoreIdFromLocalStorage } from "@root/host/src/utils/common.utils";

const IconSVG = dynamic(() => import("host/IconSVG"), {
  ssr: false,
}) as React.FunctionComponent<IconDTO>;

const LoadingScreen = dynamic(() => import("host/LoadingScreen"), {
  ssr: false,
}) as React.FunctionComponent<LoadingScreenPropsDTO>;

const CustomTablePagination = dynamic(
  () => import("host/CustomTablePagination"),
  {
    ssr: false,
  }
) as React.FunctionComponent<CustomTablePaginationDTO>;
const TableFilter = dynamic(() => import("host/TableFilter"), {
  ssr: false,
}) as React.FunctionComponent<TableFilterDTO>;

const PrimaryModal = dynamic(() => import("host/PrimaryModal"), {
  ssr: false,
}) as React.FunctionComponent<PrimaryModalDTO>;

const ConfirmationModal = dynamic(() => import("host/ConfirmationModal"), {
  ssr: false,
}) as React.FunctionComponent<ConfirmationModalProps>;

const EyeGlassRx = (props: { patientId: string }) => {
  const [canAdd, canView, canDelete, canUpdate, canEmail] = useAppSelector(
    (state) =>
      GetPermissionConfig({
        ...state,
        permissionName: Permission.RX_EYEGLASS,
      })
  ) as boolean[];
  const loading = useAxiosLoader();
  const isCDC = useAppSelector((state) => state.cdcView.data.isCDCView);
  const [prescriptions, setPrescriptions] = React.useState<EyeGlassType[]>([]);
  const [prescriptionCount, setPrescriptionCount] = React.useState<number>(0);
  const [eyeglassValues, setEyeglassValues] = React.useState<any>({});
  const [addPrescriptionHeaders, setAddPrescriptionHeaders] =
    React.useState<any>([]);
  const [viewPrescriptionsOption, setViewPrescriptionsOption] =
    React.useState<number>(0);
  const [openDeleteConfirmationModal, setOpenDeleteConfirmationModal] =
    React.useState<{ id: number | null }>({ id: null });
  const [page, setPage] = React.useState<number>(0);
  const [rowsPerPage, setRowsPerPage] = React.useState<number>(5);
  const [order, setOrder] = React.useState<Order>("desc");
  const [orderBy, setOrderBy] = React.useState<string>("Date");
  const [modalOpen, setModalOpen] = React.useState<boolean>(false);
  const [disableAllInputs, setDisableAllInputs] = React.useState(false);
  const [selectedPrescritionId, setSelectedPrescritionId] =
    React.useState<number>(0);
  const [viewPrescriptionModal, setViewPrscriptionModal] =
    React.useState<boolean>(false);
  const [filters, setFilter] = React.useState("");
  const { anchorEl, filterOptions, filterOpen, activeFilter, methods } =
    useTableFilter(EyeGlassRxHeader, (filters) => {
      setPage(0);
      setFilter(filters);
    });
  const [storeId, setStoreId] = React.useState<string | null>(null);

  const { showSnackBar } = useSnackBar();

  const patientId = props?.patientId;

  const getAllEyeGlass = async () => {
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

    getAllPrescriptions(patientId, true, showValid, params)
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
    if (
      typeof window !== "undefined" &&
      localStorage?.getItem("selectedStore")
    ) {
      setStoreId(
        JSON.parse(localStorage?.getItem("selectedStore") as string)?.Id
      );
    }
  }, [typeof window !== "undefined" && localStorage?.getItem("selectedStore")]);

  React.useEffect(() => {
    patientId && getAllEyeGlass();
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
          getAllEyeGlass();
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

  function handleAddEyeglassRx(view: boolean): void {
    getRxSelectConfig()
      .then((res) => {
        const result = res?.data?.Result;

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
          0.25,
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
        if (view) {
          setViewPrscriptionModal(true);
        } else {
          setModalOpen(true);
        }
        setAddPrescriptionHeaders(headers);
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
  const handleViewPrescription = (id: number) => {
    setSelectedPrescritionId(id);
    getPrescriptionById(id)
      .then((res) => {
        const result = res?.data?.Result;
        const values = convertToPrescriptionDataAssociatePatient(result);
        setEyeglassValues(values);
        handleAddEyeglassRx(true);
      })
      .catch((err) => {});
  };

  const addPatientRxData = (payload: AddPrescriptionDTO) => {
    addPatientPrescription(payload)
      .then((res) => {
        setModalOpen(false);
        setViewPrscriptionModal(false);
        if (patientId) {
          getAllEyeGlass();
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
  const updatePatientRxData = (payload: AddPrescriptionDTO) => {
    updatePatientPrescription(payload)
      .then((res) => {
        setModalOpen(false);
        setViewPrscriptionModal(false);
        if (patientId) {
          getAllEyeGlass();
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
          err?.response?.data?.Error?.Message
            ? err?.response?.data?.Error?.Message
            : "Something went wrong",
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };

  /**
   * Filter table header based on permission
   * @returns
   */
  const headers = () => {
    return EyeGlassRxHeader.filter((header: any) => {
      if (header.id !== "action") {
        return header;
      } else if (
        header.id === "action" &&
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
          <span className="iris_table_heading">Eyeglass Rx </span>
          <div
            className={style.headingIcon}
            onClick={() => {
              if (patientId) getAllEyeGlass();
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
              onClick={() => handleAddEyeglassRx(false)}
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
                          {canView && (
                            <Tooltip title="View" arrow>
                              <Image
                                src={IconView}
                                alt="view"
                                height={24}
                                width={24}
                                className={style.imageStyle}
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
                                  className={style.imageStyle}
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
                                  className={style.imageStyle}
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
        <PrimaryModal
          modalOpen={modalOpen}
          modalInner={
            <AddNewRxPrescriptionModal
              showDescription={true}
              showDropdown={false}
              uploadImage={true}
              viewMode={false}
              headingTitle="Add Spectacle Prescription"
              prescriptionType="eyeglass"
              setModalOpen={setModalOpen}
              prescriptionHeaders={addPrescriptionHeaders}
              type="patientEyeglass"
              addPrescription={addPatientRxData}
              storeId={storeId ? storeId : Number(getDefaultStoreIdFromLocalStorage())}
              patientId={props.patientId}
              userType={USER_TYPE.ASSOCIATE}
              noDiagnosisCode={true}
              noDoctorName={true}
              noEmployeeName={true}
            />
          }
          cstmStyle={"patientAddNewPrescriptionModal"}
        />
        <PrimaryModal
          modalOpen={viewPrescriptionModal}
          modalInner={
            <AddNewRxPrescriptionModal
              showDescription={true}
              showDropdown={false}
              uploadImage={false}
              disableAllInputs={disableAllInputs}
              headingTitle="Prescription Details"
              prescriptionType="eyeglass"
              setModalOpen={setViewPrscriptionModal}
              prescriptionHeaders={addPrescriptionHeaders}
              formValues={eyeglassValues}
              storeId={storeId ? storeId : Number(getDefaultStoreIdFromLocalStorage())}
              patientId={props.patientId}
              addPrescription={updatePatientRxData}
              selectedId={selectedPrescritionId}
              userType={USER_TYPE.ASSOCIATE}
              type="patientEyeglass"
              noDiagnosisCode={
                eyeglassValues?.description?.sourceType === "EHR" ? false : true
              }
              noDoctorName={
                eyeglassValues?.description?.sourceType === "EHR" ? false : true
              }
              noEmployeeName={
                eyeglassValues?.description?.sourceType === "EHR" ? false : true
              }
            />
          }
          cstmStyle={"patientAddNewPrescriptionModal"}
        />
      </div>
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

export default EyeGlassRx;
