import { FunctionComponent, useEffect, useState } from "react";
import style from "./import.module.scss";
import dynamic from "next/dynamic";
import { BreadcrumbProps } from "@root/host/src/types/Breadcrumb.types";
import {
  DOWNLOAD_IMPORT_FILE_CONSTANT,
  IMPORT_BREADCRUMB_LINKS,
  UPLOAD_TYPE_CONSTANT,
  importTableHeaderConstants,
} from "@/constants/import.constants";
import { CustomTablePaginationDTO } from "@root/host/src/types/customTablePagination.types";
import {
  AlertColor,
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TableSortLabel,
  Box,
} from "@mui/material";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import { Order } from "@/types/BaseInput.types";
import useTableFilter from "@root/host/src/hooks/useTableFilter";
import { AllImportFileDataDTO } from "@/types/importSetup.types";
import {
  GetAllFileImports,
  UploadImportFile,
  cancelImport,
} from "@/service/importSetup.service";
import ImportTableRow from "./ImportTableRow";
import { tableQueryParams } from "@root/host/src/utils/getTableQueryParams";
import useAxiosLoader from "@/hooks/useAxiosLoader";
import {
  useSnackBar,
} from "@/contexts/Snackbar/SnackbarContext";
import { ERROR_MESSAGE } from "@root/host/src/constants/auth.constants";
import {
  LOADING,
  NO_RECORD_FOUND,
  SNACKBAR_COLOR_TYPE,
} from "@root/host/src/constants/common.constants";
import { TableFilterDTO } from "@root/host/src/types/TableFilter.types";
import { PrimaryModalDTO } from "@root/host/src/types/PrimaryModal.types";
import ImportModal from "./importModal/ImportModal";
import { ConfirmationModalProps } from "@root/host/src/types/confirmationModal.types";
import { Permission } from "@/constants/setup-permission.constant";
import { useAppSelector } from "@root/host/src/store/useStore";
import { GetPermissionConfig } from "@root/host/src/config/permissionConfig";
import { LoadingScreenPropsDTO } from "@root/host/src/types/loadingScreen.types";

const Breadcrumb = dynamic(() => import("Host/Breadcrumb"), {
  ssr: false,
}) as FunctionComponent<BreadcrumbProps>;
const CustomTablePagination = dynamic(
  () => import("Host/CustomTablePagination"),
  {
    ssr: false,
  }
) as React.FunctionComponent<CustomTablePaginationDTO>;
const IconSVG = dynamic(() => import("Host/IconSVG"), {
  ssr: false,
}) as React.FunctionComponent<IconDTO>;
const BackdropLoader = dynamic(() => import("Host/BackdropLoader"), {
  ssr: false,
}) as FunctionComponent<{ openLoader: boolean }>;
const TableFilter = dynamic(() => import("Host/TableFilter"), {
  ssr: false,
}) as React.FunctionComponent<TableFilterDTO>;
const PrimaryModal = dynamic(() => import("Host/PrimaryModal"), {
  ssr: false,
}) as FunctionComponent<PrimaryModalDTO>;
const ConfirmationModal = dynamic(() => import("Host/ConfirmationModal"), {
  ssr: false,
}) as React.FunctionComponent<ConfirmationModalProps>;
const LoadingScreen = dynamic(() => import("Host/LoadingScreen"), {
  ssr: false,
}) as FunctionComponent<LoadingScreenPropsDTO>;

const ImportTable = () => {
  const { page: pagePermission } = {
    page: true,
  };
  // usePermission({
  //   TABS: [],
  //   PAGE: Permission.IMPORT_SETUP.PAGE,
  // });
  const [
    canViewSheetHistory,
    canDownLoadFile,
    canImportFile,
    canDownloadLayoutFile,
  ] = useAppSelector((state) =>
    GetPermissionConfig({
      ...state,
      permissionName: [
        Permission.IMPORT_SETUP.SHEET_HISTORY_GRID,
        Permission.IMPORT_SETUP.DOWNLOAD_FILE,
        Permission.IMPORT_SETUP.IMPORT_FILE,
        Permission.IMPORT_SETUP.DOWNLOAD_LAYOUT_FILE,
      ],
    })
  ) as boolean[];
  const [totalCount, setTotalCount] = useState<number | null>(null);
  const [order, setOrder] = useState<Order | null>("desc");
  const [orderBy, setOrderBy] = useState<string | null>("Id");
  const [page, setPage] = useState<number>(0);
  const [rowsPerPage, setRowsPerPage] = useState<number>(5);
  const [filters, setFilter] = useState("");
  const [modalComp, setModalComp] = useState<string>("");
  const [selectedId, setSelectedId] = useState<number>(0);
  const [cancelConfirmationModal, setCancelConfirmationModal] = useState(false);
  const [openImportModal, setOpenImportModal] = useState<boolean>(false);
  const [reloadButtonDisabled, setReloadButtonDisabled] =
    useState<boolean>(false);
  const loading = useAxiosLoader();
  const { showSnackBar } = useSnackBar();
  const [allImportFileData, setAllImportFileData] = useState<
    AllImportFileDataDTO[]
  >([]);
  const { anchorEl, filterOptions, filterOpen, activeFilter, methods } =
    useTableFilter(importTableHeaderConstants, (filters) => {
      setPage(0);
      setFilter(filters);
    });

  const handleTableSort = (property: string) => {
    const isAsc = orderBy === property && order === "asc";
    setOrder(isAsc ? "desc" : "asc");
    setOrderBy(property);
  };
  function uploadFile(formData: any): void {
    UploadImportFile(formData)
      .then((res) => {
        setOpenImportModal(false);
        if (page > 0) setPage(0);
        else getAllFiles();
        showSnackBar(
          res.data?.SuccessMessage
            ? res.data?.SuccessMessage
            : "Import Successfully",
          SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
        );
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

  function CancelImportFile() {
    if (selectedId) {
      cancelImport(selectedId.toString())
        .then((response) => {
          setCancelConfirmationModal(false);
          getAllFiles();
          showSnackBar(
            response.data?.SuccessMessage
              ? response.data?.SuccessMessage
              : "Import Cancelled",
            SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
          );
        })
        .catch((error) => {
          showSnackBar(
            error.response
              ? error.response.data.Error?.Message
              : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
            SNACKBAR_COLOR_TYPE.ERROR as AlertColor
          );
        });
    }
  }
  function handleCancel(Id: number) {
    setSelectedId(Id);
    setCancelConfirmationModal(true);
  }

  const rowsPerPageChange = (rowsPerPage: number) => {
    setPage(0);
    setRowsPerPage(rowsPerPage);
  };

  const getAllFiles = () => {
    setReloadButtonDisabled(true)
    const params = tableQueryParams(page, rowsPerPage, order, orderBy);
    GetAllFileImports(params, filters)
      .then((response) => {
        setReloadButtonDisabled(false)
        const result = response.data?.Result?.Results;
        const totalCount = response.data?.Result?.RowCount;
        setTotalCount(totalCount);
        setAllImportFileData(result);
      })
      .catch((error) => {
        setTotalCount(0);
        setReloadButtonDisabled(false)
        showSnackBar(
          error.response
            ? error.response.data.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };

  useEffect(() => {
    getAllFiles();
  }, [filters, order, orderBy, page, rowsPerPage]);

  const headers = () => {
    return importTableHeaderConstants.filter((header: any) => {
      if (header.id !== "download") {
        return header;
      } else if (header.id === "download" && canDownLoadFile) {
        return header;
      }
    });
  };

  return (
    <div>
      <BackdropLoader openLoader={loading} />
      <Breadcrumb
        links={IMPORT_BREADCRUMB_LINKS}
        data-testid="import-breadCrumb"
      />
      <div className={style.importWrapper}>
        <div className="cardSection">
          <div className={style.tableHeader}>
            <Box className={style.headerLeft}>
            <h2 className="iris_table_heading">Import</h2>
            <Button
              className={`${style.reloadButton} reloadButton`}
              disabled={reloadButtonDisabled}
              data-testid="reload-button"
              onClick={() => {
                if (filters) {
                  methods.reset();
                } else {
                  getAllFiles()
                }
              }}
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
            <div className={style.actionsWrapper}>
              {canImportFile && (
                <Button
                  className={style.actionButton}
                  onClick={() => {
                    setModalComp(UPLOAD_TYPE_CONSTANT);
                    setOpenImportModal(true);
                  }}
                >
                  Import
                </Button>
              )}
              {canDownloadLayoutFile && (
                <Button
                  className={style.actionButton}
                  onClick={() => {
                    setModalComp(DOWNLOAD_IMPORT_FILE_CONSTANT);
                    setOpenImportModal(true);
                  }}
                >
                  Download Layout File
                </Button>
              )}
            </div>
            </Box>
          </div>
          <div className="iris_table">
            <TableContainer sx={{ overflow: "auto" }} className={style.table}>
              <Table>
                <TableHead>
                  <TableRow>
                    {headers().map((header, index) => (
                      <TableCell key={header.id} className="tableHeadContent">
                        <div className="textIconWrapper">
                          {header.isSort ? (
                            <div
                              className="tableHeadIcons"
                              data-testid="sort-click"
                              onClick={(e) => handleTableSort(header.id)}
                            >
                              <TableSortLabel
                                active={orderBy === header.id}
                                direction={
                                  orderBy === header?.id ? order! : "asc"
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
                            <div
                              className="tableHeadIcons"
                              data-testid="filter-click"
                              onClick={(e) =>
                                methods.handleFilterClick(e, header, index)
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
                  {allImportFileData.map((data, index) => (
                    <ImportTableRow
                      data={data}
                      key={data?.Id}
                      handleCancel={handleCancel}
                      canViewSheetHistory={canViewSheetHistory}
                      canDownLoadFile={canDownLoadFile}
                    />
                  ))}
                  {allImportFileData.length === 0 && loading && (
                    <LoadingScreen screenType={LOADING} />
                  )}
                  {!loading && allImportFileData.length === 0 ? (
                    <LoadingScreen screenType={NO_RECORD_FOUND} />
                  ) : null}
                </TableBody>
              </Table>
            </TableContainer>
            <CustomTablePagination
              page={page}
              rowsPerPage={rowsPerPage}
              setPage={setPage}
              setRowsPerPage={rowsPerPageChange}
              dataCount={totalCount ? totalCount : 0}
            />
          </div>
        </div>
        {anchorEl ? (
          <TableFilter
            open={filterOpen}
            anchorEl={anchorEl}
            handleClose={methods.handleFilterClose}
            options={filterOptions}
            filterStateValues={activeFilter}
            setFilterStateValues={methods.setFilterStateValue}
            handleFilterClear={methods.handleFilterClear}
            data-testid="table-filter"
          />
        ) : null}
        {openImportModal && (
          <PrimaryModal
            modalOpen={openImportModal}
            setModalOpen={setOpenImportModal}
            modalInner={
              <ImportModal
                uploadFile={uploadFile}
                setModalOpen={setOpenImportModal}
                modalComp={modalComp}
              />
            }
          />
        )}
        {cancelConfirmationModal && (
          <ConfirmationModal
            content="Do you want to cancel the import?"
            open={cancelConfirmationModal}
            handleClose={() => {
              setCancelConfirmationModal(false);
              setSelectedId(0);
            }}
            performAction={CancelImportFile}
            Id={selectedId && (selectedId as number)}
            btnOneText="NO"
            btnTwoText="Yes"
          />
        )}
      </div>
    </div>
  );
};

export default ImportTable;
