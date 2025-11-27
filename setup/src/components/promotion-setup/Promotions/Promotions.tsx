import {
  Box,
  Typography,
  Button,
  FormControlLabel,
  Checkbox,
  TableContainer,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Switch,
  Tooltip,
  TableSortLabel,
} from "@mui/material";
import style from "./Promotions.module.scss";
import dynamic from "next/dynamic";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import { PrimaryModalDTO } from "@root/host/src/types/PrimaryModal.types";
import { TableFilterDTO } from "@root/host/src/types/TableFilter.types";
import { ConfirmationModalProps } from "@root/host/src/types/confirmationModal.types";
import { CustomTablePaginationDTO } from "@root/host/src/types/customTablePagination.types";
import { FunctionComponent, useState, useEffect } from "react";
import {
  PromotionDataDTO,
  PromotionsTableHeaderDTO,
} from "@/types/PromotionSetup.types";
import { PromotionsTableHeader } from "@/constants/PromotionSetup.constants";
import { tableQueryParams } from "@root/host/src/utils/getTableQueryParams";
import useTableFilter from "@root/host/src/hooks/useTableFilter";
import {
  ActivatePromotion,
  DeletePromotion,
  GetAllPromotions,
} from "@/service/promotionsSetup.service";
import { useSnackBar } from "../../../contexts/Snackbar/SnackbarContext";
import {
  DATE_FORMAT,
  LOADING_TEXT,
  NO_RECORD_FOUND,
  SNACKBAR_COLOR_TYPE,
  ACTION_TOOLTIP_LABEL,
} from "../../../../../host/src/constants/common.constants";
import { AlertColor } from "@mui/material";
import { ERROR_MESSAGE } from "../../../../../host/src/constants/auth.constants";
import Image from "next/image";
import deleteIcon from "../../../../../assets/Images/icons/deleteIcon.svg";
import copyIcon from "../../../../../assets/Images/icons/copy.svg";
import tableActionIcon from "../../../../../assets/Images/icons/tableActionIcon.svg";
import dayjs from "dayjs";
import { Permission } from "@/constants/setup-permission.constant";
import { GetPermissionConfig } from "@root/host/src/config/permissionConfig";
import { useAppSelector } from "@root/host/src/store/useStore";
import PromotionForm from "./PromotionForm/PromotionForm";
import useAxiosLoader from "@/hooks/useAxiosLoader";

const IconSVG = dynamic(() => import("Host/IconSVG"), {
  ssr: false,
}) as React.FunctionComponent<IconDTO>;

const PrimaryModal = dynamic(() => import("Host/PrimaryModal"), {
  ssr: false,
}) as FunctionComponent<PrimaryModalDTO>;

const CustomTablePagination = dynamic(
  () => import("Host/CustomTablePagination"),
  {
    ssr: false,
  }
) as React.FunctionComponent<CustomTablePaginationDTO>;

const ConfirmationModal = dynamic(() => import("Host/ConfirmationModal"), {
  ssr: false,
}) as React.FunctionComponent<ConfirmationModalProps>;

const TableFilter = dynamic(() => import("Host/TableFilter"), {
  ssr: false,
}) as React.FunctionComponent<TableFilterDTO>;

const Promotions = () => {
  const { showSnackBar } = useSnackBar();
  const [page, setPage] = useState<number>(0);
  const [rowsPerPage, setRowsPerPage] = useState<number>(5);
  const [showDeleted, setShowDeleted] = useState(false);
  const [order, setOrder] = useState<"asc" | "desc">("desc");
  const [orderBy, setOrderBy] = useState<string>("Id");
  const [reloadButtonDisabled, setReloadButtonDisabled] =
    useState<boolean>(false);
  const [promotionsData, setPromotionsData] = useState<PromotionDataDTO[]>([]);
  const [promotionsDataRowCount, setPromotionsDataRowCount] =
    useState<number>(0);
  const [
    selectedDeletedPromotionToReactivate,
    setSelectedDeletedPromotionToReactivate,
  ] = useState<PromotionDataDTO | null>(null);
  const [selectedPromotionToDelete, setSelectedPromotionToDelete] =
    useState<PromotionDataDTO | null>(null);
  const [addNewPromotionModalOpen, setAddNewPromotionModalOpen] =
    useState<boolean>(false);
  const [selectedPromotionToEdit, setSelectedPromotionToEdit] =
    useState<PromotionDataDTO | null>(null);
  const [selectedPromotionToCopy, setSelectedPromotionToCopy] =
    useState<PromotionDataDTO | null>(null);

  const [filters, setFilter] = useState("");
  const { anchorEl, filterOptions, filterOpen, activeFilter, methods } =
    useTableFilter(
      PromotionsTableHeader.map((header: PromotionsTableHeaderDTO) => {
        return {
          id: header.dataKey,
          name: header.label,
          isSort: header.sorting,
          isFilter: header.isFilter,
          type: header.type,
        };
      }),
      (filters) => {
        setPage(0);
        setFilter(filters);
      }
    );

  const isLoading = useAxiosLoader();

  const rowsPerPageChange = (rowsPerPage: number) => {
    setPage(0);
    setRowsPerPage(rowsPerPage);
  };

  const handleReload = () => {
    getPromotions();
  };

  const handleSort = (fieldKey: keyof PromotionDataDTO) => {
    const isAsc = orderBy === fieldKey && order === "asc";
    setOrder(isAsc ? "desc" : "asc");
    setOrderBy(fieldKey);
  };

  const handleShowDeletedCheckboxChange = () => {
    setPromotionsData([]);
    setPromotionsDataRowCount(0);
    setPage(0);
    setShowDeleted(!showDeleted);
  };

  const getPromotions = async () => {
    setReloadButtonDisabled(true);
    const params = tableQueryParams(page, rowsPerPage, order, orderBy);
    GetAllPromotions(showDeleted, { ...params, filters })
      .then((res) => {
        const data = res?.data?.Result;
        setPromotionsData(data?.Results);
        setPromotionsDataRowCount(data?.RowCount);
        setReloadButtonDisabled(false);
      })
      .catch((err) => {
        showSnackBar(
          err.response
            ? err.response.data?.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
        setReloadButtonDisabled(false);
      });
  };

  const deletePromotion = (id: number) => {
    DeletePromotion(id)
      .then((res) => {
        const data = res?.data;
        showSnackBar(
          data.SuccessMessage,
          SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
        );
        getPromotions();
        setSelectedPromotionToDelete(null);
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

  const activateDeletedPromotion = (promotionId: number) => {
    ActivatePromotion(promotionId)
      .then((resp) => {
        const data = resp?.data;
        showSnackBar(
          data.SuccessMessage,
          SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
        );
        setShowDeleted(false);
        getPromotions();
        setSelectedDeletedPromotionToReactivate(null);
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

  const [
    isAddPromotionPermission,
    isUpdatePromotionPermission,
    isRemovePromotionPermission,
    isReactivePromotionByIdPermission,
  ] = useAppSelector((state) =>
    GetPermissionConfig({
      ...state,
      permissionName: [
        Permission.PROMOTIONS_SETUP.PROMOTION_ADD,
        Permission.PROMOTIONS_SETUP.PROMOTION_UPDATE,
        Permission.PROMOTIONS_SETUP.PROMOTION_DELETE,
        Permission.PROMOTIONS_SETUP.PROMOTION_REACTIVATE,
      ],
    })
  ) as boolean[];

  useEffect(() => {
    getPromotions();
  }, [page, rowsPerPage, order, orderBy, showDeleted, filters]);

  return (
    <>
      {selectedPromotionToDelete && (
        <ConfirmationModal
          content="Are you sure you want to delete promotion?"
          open={selectedPromotionToDelete ? true : false}
          handleClose={() => {
            setSelectedPromotionToDelete(null);
          }}
          performAction={() => {
            deletePromotion(selectedPromotionToDelete.Id!);
          }}
          Id={selectedPromotionToDelete && selectedPromotionToDelete.Id}
          btnOneText="CANCEL"
          btnTwoText="DELETE"
        />
      )}
      {selectedDeletedPromotionToReactivate && (
        <ConfirmationModal
          content={"Are you sure you want to reactivate this promotion?"}
          open={selectedDeletedPromotionToReactivate ? true : false}
          handleClose={() => {
            setSelectedDeletedPromotionToReactivate(null);
          }}
          performAction={() => {
            activateDeletedPromotion(
              selectedDeletedPromotionToReactivate.Id &&
                selectedDeletedPromotionToReactivate.Id
            );
          }}
          Id={
            selectedDeletedPromotionToReactivate!.Id &&
            (selectedDeletedPromotionToReactivate!.Id as number)
          }
          btnOneText={"CANCEL"}
          btnTwoText={"YES"}
        />
      )}
      <PrimaryModal
        cstmStyle={"promotionSetupModal"}
        modalOpen={addNewPromotionModalOpen}
        setModalOpen={setAddNewPromotionModalOpen}
        modalInner={
          <PromotionForm
            setModalOpen={setAddNewPromotionModalOpen}
            getPromotions={getPromotions}
          />
        }
      />

      <PrimaryModal
        cstmStyle={"promotionSetupModal"}
        modalOpen={selectedPromotionToEdit ? true : false}
        setModalOpen={(status) => {
          status !== true ? setSelectedPromotionToEdit(null) : null;
        }}
        modalInner={
          <PromotionForm
            setModalOpen={(status) => {
              status !== true ? setSelectedPromotionToEdit(null) : null;
            }}
            promotionId={selectedPromotionToEdit?.Id}
            editMode={true}
            getPromotions={getPromotions}
          />
        }
      />

      <PrimaryModal
        cstmStyle={"promotionSetupModal"}
        modalOpen={selectedPromotionToCopy ? true : false}
        setModalOpen={(status) => {
          status !== true ? setSelectedPromotionToCopy(null) : null;
        }}
        modalInner={
          <PromotionForm
            setModalOpen={(status) => {
              status !== true ? setSelectedPromotionToCopy(null) : null;
            }}
            promotionId={selectedPromotionToCopy?.Id}
            copyMode={true}
            getPromotions={getPromotions}
          />
        }
      />
      <Box className={style.PromotionsWrapper}>
        <Box className={style.PromotionsContainer}>
          <Box className={style.tableContainer}>
            <Box className={style.PromotionsHeader}>
              <Box className={style.headerLeft}>
                <Typography
                  className="iris_table_heading"
                  variant="h1"
                  component="h1"
                >
                  Promotions
                </Typography>
                <Button
                  className={`${style.reloadButton} reloadButton`}
                  onClick={() => {
                    if (filters) {
                      methods.reset();
                    } else {
                      handleReload();
                    }
                  }}
                  disabled={reloadButtonDisabled}
                  data-testid="reload-button"
                  aria-label="Reload Button"
                >
                  <IconSVG
                    width="16"
                    height="16"
                    viewBox="0 0 16 16"
                    fill="#7B7E7B"
                    name="refresh_button"
                  />
                </Button>
              </Box>
              <Box className={style.headerRight}>
                <FormControlLabel
                  className={style.viewDeactivatedRecordsCheckBoxLabel}
                  control={
                    <Checkbox
                      checked={showDeleted}
                      className={style.viewDeactivatedRecordsCheckBox}
                      onChange={handleShowDeletedCheckboxChange}
                      data-testid="view-deactivated-records-checkbox"
                    />
                  }
                  label={
                    <span
                      className={style.viewDeactivatedRecordsCheckBoxLabelText}
                    >
                      View Deactivated
                    </span>
                  }
                />
                {isAddPromotionPermission && (
                  <Button
                    className={style.addButton}
                    data-testid="add-new-modal-open-button"
                    onClick={() => setAddNewPromotionModalOpen(true)}
                  >
                    ADD NEW
                  </Button>
                )}
              </Box>
            </Box>
            <Box className={style.promotionsBody}>
              <div className="iris_table">
                <TableContainer sx={{ overflow: "auto" }}>
                  <Table sx={{ minWidth: 500 }}>
                    <TableHead>
                      <TableRow>
                        {PromotionsTableHeader.map(
                          (header: PromotionsTableHeaderDTO, index: number) => (
                            <TableCell key={index} className="tableHeadContent">
                              <div className="textIconWrapper">
                                {header.sorting ? (
                                  <div
                                    className="tableHeadIcons"
                                    aria-label="Sort Button"
                                    data-testid={`sort-button-${header.dataKey}`}
                                    onClick={() =>
                                      handleSort(
                                        header.dataKey as keyof PromotionDataDTO
                                      )
                                    }
                                  >
                                    <TableSortLabel
                                      active={orderBy === header.dataKey}
                                      direction={
                                        orderBy === header.dataKey
                                          ? order
                                          : "asc"
                                      }
                                    >
                                      <span className="tableHeadText">
                                        {header.label === "Action" &&
                                        showDeleted &&
                                        isReactivePromotionByIdPermission
                                          ? "Reactivate"
                                          : header.label}
                                      </span>
                                    </TableSortLabel>
                                  </div>
                                ) : (
                                  <span className="tableHeadText">
                                    {header.label === "Action" &&
                                    showDeleted &&
                                    isReactivePromotionByIdPermission
                                      ? "Reactivate"
                                      : header.label}
                                  </span>
                                )}
                                {header.isFilter ? (
                                  <div
                                    onClick={(e) =>
                                      methods?.handleFilterClick(
                                        e,
                                        {
                                          id: header.dataKey,
                                          name: header.label,
                                          type: header.type,
                                          isSort: header.sorting,
                                          isFilter: header.isFilter,
                                        },
                                        index
                                      )
                                    }
                                    className="tableHeadIcons"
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
                          )
                        )}
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {promotionsData && promotionsData?.length ? (
                        promotionsData.map((row: PromotionDataDTO) => (
                          <TableRow key={row.Code}>
                            <TableCell
                              className="tableRowContent"
                              data-testid={`table-cell-code`}
                            >
                              {row.Code}
                            </TableCell>
                            <TableCell
                              className="tableRowContent"
                              data-testid={`table-cell-description`}
                            >
                              {row.Description}
                            </TableCell>
                            <TableCell
                              className="tableRowContent"
                              data-testid={`table-cell-start-date`}
                            >
                              {dayjs(row.StartDate).isValid()
                                ? dayjs(row.StartDate).format(DATE_FORMAT)
                                : ""}
                            </TableCell>
                            <TableCell
                              className="tableRowContent"
                              data-testid={`table-cell-end-date`}
                            >
                              {dayjs(row.EndDate).isValid()
                                ? dayjs(row.EndDate).format(DATE_FORMAT)
                                : ""}
                            </TableCell>
                            <TableCell
                              className="tableRowContent"
                              data-testid={`table-cell-is-employer-name-mandatory`}
                            >
                              {row.PromotionCategory}
                            </TableCell>
                            <TableCell
                              className="tableRowContent"
                              data-testid={`table-cell-is-employer-name-mandatory`}
                            >
                              {row.IsAutomaticPromotion ? "Yes" : "No"}
                            </TableCell>
                            <TableCell
                              className="tableRowContent"
                              data-testid={`table-cell-is-authorization-required`}
                            >
                              {row.IsCodeRequired ? "Yes" : "No"}
                            </TableCell>
                            <TableCell
                              className="tableRowContent"
                              data-testid={`table-cell-process-mode`}
                            >
                              {row.IsInStoreSpecial ? "Yes" : "No"}
                            </TableCell>
                            <>
                              {showDeleted &&
                              isReactivePromotionByIdPermission ? (
                                <TableCell
                                  className="tableRowContent"
                                  id={style.actionContainer}
                                >
                                  <Switch
                                    className={`${style.customSwitchStyle} switchMuiRootStyle `}
                                    classes={{
                                      track: "trackColor",
                                      thumb: "thumbColor",
                                    }}
                                    checked={
                                      row.Id ===
                                      selectedDeletedPromotionToReactivate?.Id
                                    }
                                    onChange={() =>
                                      setSelectedDeletedPromotionToReactivate(
                                        row
                                      )
                                    }
                                  />
                                </TableCell>
                              ) : (
                                <TableCell className="tableRowContent">
                                  <Box
                                    display={"flex"}
                                    flexDirection={"row"}
                                    justifyContent={"space-around"}
                                    alignItems={"center"}
                                  >
                                    {isAddPromotionPermission && (
                                      <Tooltip title="Copy" arrow>
                                        <Button
                                          className={style.tableActionButton}
                                          data-testid={`copy-button`}
                                          onClick={() => {
                                            setSelectedPromotionToCopy(row);
                                          }}
                                        >
                                          <Image
                                            src={copyIcon}
                                            width={20}
                                            height={20}
                                            alt={"Copy"}
                                          />
                                        </Button>
                                      </Tooltip>
                                    )}
                                    {isUpdatePromotionPermission && (
                                      <Tooltip title="Edit" arrow>
                                        <Button
                                          className={style.tableActionButton}
                                          data-testid={`edit-button`}
                                          onClick={() => {
                                            setSelectedPromotionToEdit(row);
                                          }}
                                        >
                                          <Image
                                            src={tableActionIcon}
                                            width={20}
                                            height={20}
                                            alt={"Edit"}
                                          />
                                        </Button>
                                      </Tooltip>
                                    )}
                                    {isRemovePromotionPermission && (
                                      <Tooltip
                                        title={`${ACTION_TOOLTIP_LABEL.DEACTIVATE}`}
                                        arrow
                                      >
                                        <Button
                                          className={style.tableActionButton}
                                          onClick={() => {
                                            setSelectedPromotionToDelete(row);
                                          }}
                                          data-testid={`delete-button`}
                                        >
                                          <Image
                                            src={deleteIcon}
                                            width={20}
                                            height={20}
                                            alt={"Delete"}
                                          />
                                        </Button>
                                      </Tooltip>
                                    )}
                                  </Box>
                                </TableCell>
                              )}
                            </>
                          </TableRow>
                        ))
                      ) : isLoading ? (
                        <TableRow className={style.statusText}>
                          <TableCell
                            sx={{ border: "none", padding: "7.5px" }}
                            colSpan={6}
                          >
                            <Typography
                              variant="body1"
                              component="p"
                              className={style.statusText}
                            >
                              {LOADING_TEXT}
                            </Typography>
                          </TableCell>
                        </TableRow>
                      ) : (
                        <TableRow className={style.statusText}>
                          <TableCell
                            sx={{ border: "none", padding: "7.5px" }}
                            colSpan={6}
                          >
                            <Typography
                              variant="body1"
                              component="p"
                              className={style.statusText}
                            >
                              {NO_RECORD_FOUND}
                            </Typography>
                          </TableCell>
                        </TableRow>
                      )}
                    </TableBody>
                  </Table>
                </TableContainer>
              </div>
              <CustomTablePagination
                dataCount={promotionsDataRowCount}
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
            </Box>
          </Box>
        </Box>
      </Box>
    </>
  );
};

export default Promotions;
