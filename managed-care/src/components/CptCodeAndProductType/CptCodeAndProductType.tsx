import {
  Box,
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TableSortLabel,
  Tooltip,
  Typography,
} from "@mui/material";
import style from "./CptCodeAndProductType.module.scss";
import dynamic from "next/dynamic";
import { FunctionComponent, useEffect, useState } from "react";
import { BreadcrumbProps } from "../../../../host/src/types/Breadcrumb.types";
import { IconDTO } from "../../../../host/src/types/IconSVG.types";
import Image from "next/image";
import tableActionIcon from "../../../../assets/Images/icons/tableActionIcon.svg";
import deleteIcon from "../../../../assets/Images/icons/deleteIcon.svg";
import {
  CptCodeAndProductTypeTableHeader,
  links,
} from "../../constants/cptCodeAndProductType.constants";
import {
  CptCodeAndProductTypeDataDTO,
  CptCodeAndProductTypeTableHeaderDTO,
} from "../../types/cptCodeAndProductType.types";
import { PrimaryModalDTO } from "../../../../host/src/types/PrimaryModal.types";
import AddNewCptCodeAndProductType from "./AddNewCptCodeAndProductType/AddNewCptCodeAndProductType";
import { CustomTablePaginationDTO } from "../../../../host/src/types/customTablePagination.types";
import {
  DeleteCptCode,
  GetCptCodeGridData,
} from "../../service/cptCode.service";
import { tableQueryParams } from "../../../../host/src/utils/getTableQueryParams";
import { useSnackBar } from "../../contexts/Snackbar/SnackbarContext";
import {
  LOADING_TEXT,
  SNACKBAR_COLOR_TYPE,
} from "../../../../host/src/constants/common.constants";
import { AlertColor } from "@mui/material";
import { ERROR_MESSAGE } from "../../../../host/src/constants/auth.constants";
import { ConfirmationModalProps } from "../../../../host/src/types/confirmationModal.types";
import { TableFilterDTO } from "@root/host/src/types/TableFilter.types";
import useTableFilter from "../../../../host/src/hooks/useTableFilter";
import { useAppSelector } from "../../hooks/useStore";
import { GetPermissionConfig } from "../../../../host/src/config/permissionConfig";
import usePermission from "@root/host/src/hooks/usePermission";
import Permissions from "@/constants/managedCarePermission.constant";
import useAxiosLoader from "@/hooks/useAxiosLoader";

const Breadcrumb = dynamic(() => import("host/Breadcrumb"), {
  ssr: false,
}) as FunctionComponent<BreadcrumbProps>;

const IconSVG = dynamic(() => import("host/IconSVG"), {
  ssr: false,
}) as React.FunctionComponent<IconDTO>;

const PrimaryModal = dynamic(() => import("host/PrimaryModal"), {
  ssr: false,
}) as FunctionComponent<PrimaryModalDTO>;

const CustomTablePagination = dynamic(
  () => import("host/CustomTablePagination"),
  {
    ssr: false,
  }
) as React.FunctionComponent<CustomTablePaginationDTO>;

const ConfirmationModal = dynamic(
  () => import("host/ConfirmationModal"),
  { ssr: false }
) as React.FunctionComponent<ConfirmationModalProps>;

const TableFilter = dynamic(() => import("host/TableFilter"), {
  ssr: false,
}) as React.FunctionComponent<TableFilterDTO>;

function CptCodeAndProductType() {
  const isLoading = useAxiosLoader();
  const { showSnackBar } = useSnackBar();
  const [addNewCptCodeAndProductType, setAddNewCptCodeAndProductType] =
    useState(false);
  const handleAddNewCptCodeAndProductCodeModalOpen = () =>
    setAddNewCptCodeAndProductType(true);
  const [page, setPage] = useState<number>(0);
  const [rowsPerPage, setRowsPerPage] = useState<number>(5);
  const [order, setOrder] = useState<"asc" | "desc">("desc");
  const [orderBy, setOrderBy] = useState<string | null>("Id");
  const [cptCodeAndProductTypeData, setCptCodeAndProductTypeData] = useState<
    CptCodeAndProductTypeDataDTO[]
  >([]);
  const [
    cptCodeAndProductTypeDataRowCount,
    setCptCodeAndProductTypeDataRowCount,
  ] = useState<number>(0);
  const [reloadButtonDisabled, setReloadButtonDisabled] =
    useState<boolean>(false);
  const [editCptCodeId, setEditCptCodeId] = useState<number>(0);
  const [openEditCptCodeModal, setOpenEditCptCodeModal] =
    useState<boolean>(false);
  const [openCptCodeDeleteModal, setOpenCptCodeDeleteModal] =
    useState<boolean>(false);
  const [deleteCptCodeId, setDeleteCptCodeId] = useState<number>(0);

  const [filters, setFilter] = useState("");
  const { anchorEl, filterOptions, filterOpen, activeFilter, methods } =
    useTableFilter(
      CptCodeAndProductTypeTableHeader.map(
        (header: CptCodeAndProductTypeTableHeaderDTO) => {
          return {
            id: header.dataKey,
            name: header.label,
            isSort: header.sorting,
            isFilter: header.isFilter,
            type: header.type,
          };
        }
      ),
      (filters) => {
        setPage(0);
        setFilter(filters);
      }
    );

  const deletePlan = (id: number) => {
    DeleteCptCode(id)
      .then((res) => {
        const data = res?.data;
        showSnackBar(
          data.SuccessMessage,
          SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
        );
        getCptCodeData();
        setOpenCptCodeDeleteModal(false);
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

  const getCptCodeData = async () => {
    setReloadButtonDisabled(true);
    const params = tableQueryParams(page, rowsPerPage, order, orderBy);
    GetCptCodeGridData({ ...params, filters })
      .then((res) => {
        const data = res?.data?.Result;
        setCptCodeAndProductTypeData(data?.Results);
        setCptCodeAndProductTypeDataRowCount(data?.RowCount);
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

  const rowsPerPageChange = (rowsPerPage: number) => {
    setPage(0);
    setRowsPerPage(rowsPerPage);
  };

  const handleSort = (fieldKey: keyof CptCodeAndProductTypeDataDTO) => {
    const isAsc = orderBy === fieldKey && order === "asc";
    setOrder(isAsc ? "desc" : "asc");
    setOrderBy(fieldKey);
  };

  const handleReload = () => {
    getCptCodeData();
  };

  const handleEdit = (id: number) => {
    setEditCptCodeId(id);
    setOpenEditCptCodeModal(true);
  };

  const handleDelete = (id: number) => {
    setDeleteCptCodeId(id);
    setOpenCptCodeDeleteModal(true);
  };

  const [
    isSaveCptCodePermission,
    isUpdateCptCodePermission,
    isRemoveCptCodePermission,
  ] = useAppSelector((state) =>
    GetPermissionConfig({
      ...state,
      permissionName: [
        Permissions.CPT_CODE.ADD,
        Permissions.CPT_CODE.EDIT,
        Permissions.CPT_CODE.DELETE,
      ],
    })
  ) as boolean[];

  usePermission({
    PAGE: Permissions.CPT_CODE.PAGE,
    TABS: [],
  });

  const showActionColumn = () => {
    if (isRemoveCptCodePermission || isUpdateCptCodePermission) {
      return true;
    } else {
      return false;
    }
  };

  const headers = () => {
    return CptCodeAndProductTypeTableHeader.filter(
      (header: CptCodeAndProductTypeTableHeaderDTO) => {
        if (header.label !== "Action") {
          return header;
        } else if (header.label === "Action" && showActionColumn()) {
          return header;
        }
      }
    );
  };

  useEffect(() => {
    getCptCodeData();
  }, [page, rowsPerPage, order, filters, orderBy]);

  return (
    <>
      {openCptCodeDeleteModal && (
        <ConfirmationModal
          content="Are you sure you want to deactivate cpt code?"
          open={openCptCodeDeleteModal}
          handleClose={() => {
            setOpenCptCodeDeleteModal(false);
            setDeleteCptCodeId(0);
          }}
          performAction={() => {
            deletePlan(deleteCptCodeId);
          }}
          Id={deleteCptCodeId}
          btnOneText="CANCEL"
          btnTwoText="YES"
        />
      )}
      <PrimaryModal
        cstmStyle={"managedCareAddNewCptCodeAndProductTypeModal"}
        modalOpen={openEditCptCodeModal}
        setModalOpen={setOpenEditCptCodeModal}
        modalInner={
          <AddNewCptCodeAndProductType
            setModalOpen={setOpenEditCptCodeModal}
            isInEditMode={true}
            editCptCodeId={editCptCodeId}
            getCptCodeData={getCptCodeData}
          />
        }
      />
      <Box className={style.cptCodeAndProductTypeWrapper}>
        <Breadcrumb links={links} />
        <Box className={style.cptCodeAndProductTypeContainer}>
          <Box className={style.tableContainer}>
            <Box className={style.cptCodeAndProductTypeHeader}>
              <Box className={style.headerLeft}>
                <Typography className="iris_table_heading">
                  CPT Code and Product Type
                </Typography>
                <Button
                  className={`${style.reloadButton} reloadButton`}
                  onClick={handleReload}
                  disabled={reloadButtonDisabled}
                  data-testid="reload-button"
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
                {isSaveCptCodePermission && (
                  <Button
                    className={style.addButton}
                    data-testid="add-cpt-code-modal-open-button"
                    onClick={handleAddNewCptCodeAndProductCodeModalOpen}
                  >
                    ADD New
                  </Button>
                )}
                <PrimaryModal
                  cstmStyle={"managedCareAddNewCptCodeAndProductTypeModal"}
                  modalOpen={addNewCptCodeAndProductType}
                  setModalOpen={setAddNewCptCodeAndProductType}
                  modalInner={
                    <AddNewCptCodeAndProductType
                      setModalOpen={setAddNewCptCodeAndProductType}
                      getCptCodeData={getCptCodeData}
                    />
                  }
                />
              </Box>
            </Box>
            <Box className={style.cptCodeAndProductTypeBody}>
              <div className="iris_table">
                <TableContainer sx={{ overflow: "auto" }}>
                  <Table sx={{ minWidth: 500 }}>
                    <TableHead>
                      <TableRow>
                        {headers().map(
                          (
                            header: CptCodeAndProductTypeTableHeaderDTO,
                            index: number
                          ) => (
                            <TableCell
                              key={index}
                              className="tableHeadContent"
                              width={header.label === "Action" ? "10%" : "45%"}
                            >
                              <div className="textIconWrapper">
                                {header.sorting ? (
                                  <div
                                    className="tableHeadIcons"
                                    data-testid={`sort-click-${header.dataKey}`}
                                    onClick={() =>
                                      handleSort(
                                        header.dataKey as keyof CptCodeAndProductTypeDataDTO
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
                                        {header.label}
                                      </span>
                                    </TableSortLabel>
                                  </div>
                                ) : (
                                  <span className="tableHeadText">
                                    {header.label}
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
                      {cptCodeAndProductTypeData &&
                      cptCodeAndProductTypeData?.length > 0
                        ? cptCodeAndProductTypeData.map(
                            (
                              row: CptCodeAndProductTypeDataDTO,
                              index: number
                            ) => {
                              return (
                                <TableRow key={index}>
                                  <TableCell className="tableRowContent">
                                    {row.CptCode}
                                  </TableCell>
                                  <TableCell className="tableRowContent">
                                    {row.ProductType}
                                  </TableCell>
                                  {isUpdateCptCodePermission &&
                                    isRemoveCptCodePermission && (
                                      <TableCell className="tableRowContent">
                                        <div
                                          className={
                                            style.cptCodeAndProductTypeActionButtonContainer
                                          }
                                        >
                                          {isUpdateCptCodePermission && (
                                            <Tooltip title="Edit">
                                              <Button
                                                onClick={() =>
                                                  handleEdit(row.Id)
                                                }
                                                data-testid="edit-button"
                                              >
                                                <Image
                                                  src={tableActionIcon}
                                                  width={19}
                                                  height={20}
                                                  alt={""}
                                                />
                                              </Button>
                                            </Tooltip>
                                          )}
                                          {isRemoveCptCodePermission && (
                                            <Tooltip title="Deactivate ">
                                              <Button
                                                onClick={() =>
                                                  handleDelete(row.Id)
                                                }
                                                data-testid="delete-button"
                                              >
                                                <Image
                                                  src={deleteIcon}
                                                  width={19}
                                                  height={20}
                                                  alt={"Deactivate"}
                                                />
                                              </Button>
                                            </Tooltip>
                                          )}
                                        </div>
                                      </TableCell>
                                    )}
                                </TableRow>
                              );
                            }
                          )
                        : null}
                      {isLoading &&
                      cptCodeAndProductTypeData &&
                      cptCodeAndProductTypeData?.length === 0 ? (
                        <TableRow
                          sx={{
                            "&:last-child td, &:last-child th": {
                              border: 0,
                            },
                          }}
                        >
                          <TableCell colSpan={6}>{LOADING_TEXT}</TableCell>
                        </TableRow>
                      ) : null}
                      {!isLoading &&
                      cptCodeAndProductTypeData &&
                      cptCodeAndProductTypeData?.length === 0 ? (
                        <TableRow
                          sx={{
                            "&:last-child td, &:last-child th": {
                              border: 0,
                            },
                          }}
                        >
                          <TableCell colSpan={6}>No Record Found</TableCell>
                        </TableRow>
                      ) : null}
                    </TableBody>
                  </Table>
                </TableContainer>
              </div>
              <CustomTablePagination
                dataCount={cptCodeAndProductTypeDataRowCount}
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
}

export default CptCodeAndProductType;
