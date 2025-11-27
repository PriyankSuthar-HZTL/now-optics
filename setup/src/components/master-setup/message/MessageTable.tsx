import Image from "next/image";
import dynamic from "next/dynamic";
import React, { FunctionComponent, useState, useEffect, FC } from "react";

import {
  IconButton,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Box,
  Tooltip,
  Typography,
  AlertColor,
  Button,
  TableSortLabel,
} from "@mui/material";

import useTableFilter from "@root/host/src/hooks/useTableFilter";
import { tableQueryParams } from "@root/host/src/utils/getTableQueryParams";

import EditIcon from "@root/assets/Images/icons/editIcon.svg";

import { ERROR_MESSAGE } from "@root/host/src/constants/auth.constants";
import {
  LOADING,
  NO_RECORD_FOUND,
  SNACKBAR_COLOR_TYPE,
} from "@root/host/src/constants/common.constants";

import { Order } from "@/types/BaseInput.types";

import { IconDTO } from "@root/host/src/types/IconSVG.types";

import { TableFilterDTO } from "@root/host/src/types/TableFilter.types";
import { PrimaryModalDTO } from "@root/host/src/types/PrimaryModal.types";
import { CustomTablePaginationDTO } from "@root/host/src/types/customTablePagination.types";

import useAxiosLoader from "@/hooks/useAxiosLoader";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";

import { ConfirmationModalProps } from "@root/host/src/types/confirmationModal.types";
import style from "../../master-setup/MasterSetup.module.scss";

import {
  GetAllMessage,
  GetMessageDetails,
} from "@/service/masterSetup.service";
import { MessageDTO, MessageFormDTO } from "@/types/masterSetup.types";
import AddMessage from "../add-new/message/AddMessageModel";
import { GetPermissionConfig } from "@root/host/src/config/permissionConfig";
import { useAppSelector } from "@root/host/src/store/useStore";
import { Permission } from "@/constants/setup-permission.constant";
import { LoadingScreenPropsDTO } from "@root/host/src/types/loadingScreen.types";

const IconSVG = dynamic(() => import("Host/IconSVG"), {
  ssr: false,
}) as FunctionComponent<IconDTO>;

const TableFilter = dynamic(() => import("Host/TableFilter"), {
  ssr: false,
}) as FunctionComponent<TableFilterDTO>;

const CustomTablePagination = dynamic(
  () => import("Host/CustomTablePagination"),
  {
    ssr: false,
  }
) as FunctionComponent<CustomTablePaginationDTO>;

const PrimaryModal = dynamic(() => import("Host/PrimaryModal"), {
  ssr: false,
}) as React.FunctionComponent<PrimaryModalDTO>;

const ConfirmationModal = dynamic(() => import("Host/ConfirmationModal"), {
  ssr: false,
}) as React.FunctionComponent<ConfirmationModalProps>;

const LoadingScreen = dynamic(() => import("Host/LoadingScreen"), {
  ssr: false,
}) as FunctionComponent<LoadingScreenPropsDTO>;

const BackdropLoader = dynamic(() => import("Host/BackdropLoader"), {
  ssr: false,
}) as FunctionComponent<{ openLoader: boolean }>;

const MessageTable: FC<{ tab: string; tabHeader: any }> = ({
  tab,
  tabHeader,
}) => {
  const [canUpdate] = useAppSelector((state) =>
    GetPermissionConfig({
      ...state,
      permissionName: Permission.MASTER_SETUP.MESSAGE,
    })
  ) as boolean[];
  const loading = useAxiosLoader();
  const { showSnackBar } = useSnackBar();
  const [filters, setFilters] = useState("");
  const [order, setOrder] = useState<Order>("desc");
  const [page, setPage] = useState<number>(0);
  const [orderBy, setOrderBy] = useState<string>("id");
  const [modalOpen, setModalOpen] = useState(false);
  const [rowsPerPage, setRowsPerPage] = useState<number>(10);

  const [messageTable, setMessageTable] = useState<MessageDTO[]>([]);
  const [editFormData, setEditFormData] = useState<MessageFormDTO | null>(null);
  const [selectedMessage, setSelectedMessage] = useState<MessageDTO | null>(
    null
  );

  const [totalMessageCount, setTotalMessageCount] = useState<number>(0);
  const [reloadButtonDisabled, setReloadButtonDisabled] =
    useState<boolean>(false);

  const { anchorEl, filterOptions, filterOpen, activeFilter, methods } =
    useTableFilter(tabHeader, (filterText) => {
      setPage(0);
      setFilters(filterText);
    });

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

  const getMessageTableData = () => {
    const params = tableQueryParams(page, rowsPerPage, order, orderBy);
    GetAllMessage(filters || "", params)
      .then((res) => {
        const data = res?.data?.Result;
        setMessageTable(data?.Results);
        setTotalMessageCount(Number(data?.RowCount));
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

  useEffect(() => {
    getMessageTableData();
  }, [page, rowsPerPage, order, orderBy, filters]);

  const openEditMessageModal = (message: MessageDTO) => {
    GetMessageDetails(message.Id, message.Code)
      .then((resp) => {
        const data = resp?.data;
        const messageDetails = data?.Result;

        setSelectedMessage(messageDetails);
        setEditFormData({
          id: messageDetails.Id,
          code: messageDetails.Code,
          module: messageDetails.Module,
          subModule: messageDetails.SubModule,
          message: messageDetails.Message,
          description: messageDetails.Description,
          errorResolvingHelpText: messageDetails.ErrorResolvingHelpText,
        });
        setModalOpen(true);
      })
      .catch((error) => {
        const message =
          error && error.message
            ? error.message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE;
        showSnackBar(message, SNACKBAR_COLOR_TYPE.ERROR as AlertColor);
      });
  };

  const handleReload = () => {
    getMessageTableData();
  };

  /**
   * Filter table header based on permission
   * @returns
   */
  const headers = () => {
    return tabHeader.filter((header: any) => {
      if (header.id !== "action") {
        return header;
      } else if (header.id === "action" && canUpdate) {
        return header;
      }
    });
  };

  return (
    <>
      <BackdropLoader openLoader={loading} />
      <div>
        <Box className={style.storeHeader}>
          <Box className={style.headerLeft}>
            <Typography className="iris_table_heading">{tab}</Typography>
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
        </Box>
        <Box sx={{ maxWidth: 1620, overflow: "hidden" }}>
          <div className="iris_table">
            <TableContainer sx={{ overflow: "auto" }}>
              <Table sx={{ minWidth: 500 }}>
                <TableHead>
                  <TableRow>
                    {tabHeader.map((header: any, index: number) => {
                      return (
                        <TableCell
                          sx={{ width: header.width }}
                          key={header.id}
                          className="tableHeadContent"
                        >
                          <div className="textIconWrapper">
                            {header.isSort ? (
                              <div
                                className="tableHeadIcons"
                                data-testid="sort-click"
                                onClick={(e) => handleRequestSort(e, header.id)}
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
                              <span className="tableHeadText">
                                {header.name}
                              </span>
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
                      );
                    })}
                  </TableRow>
                </TableHead>
                <TableBody>
                  {messageTable.map((row, index) => {
                    return (
                      <>
                        <TableRow key={index}>
                          <TableCell className="tableRowContent">
                            {row?.Module}
                          </TableCell>
                          <TableCell className="tableRowContent">
                            {row?.SubModule}
                          </TableCell>
                          <TableCell className="tableRowContent">
                            {row?.Description}
                          </TableCell>
                          <TableCell className="tableRowContent">
                            {row?.Message}
                          </TableCell>
                          <TableCell className="tableRowContent">
                            {row?.ErrorResolvingHelpText}
                          </TableCell>
                          <TableCell className="tableRowContent">
                            {row?.Code}
                          </TableCell>
                          {canUpdate && (
                            <TableCell className="tableRowContent">
                              <div
                                className="actionIconWrapper"
                                style={{
                                  justifyContent: "start",
                                  gap: "10px",
                                }}
                              >
                                <Tooltip
                                  title="Edit"
                                  style={{ paddingLeft: "0px" }}
                                  arrow
                                >
                                  <IconButton
                                    onClick={(e) => openEditMessageModal(row)}
                                  >
                                    <Image
                                      src={EditIcon}
                                      alt="Edit-icon"
                                      height={20}
                                      width={20}
                                    />
                                  </IconButton>
                                </Tooltip>
                              </div>
                            </TableCell>
                          )}
                        </TableRow>
                      </>
                    );
                  })}
                  {messageTable.length === 0 && loading && (
                    <LoadingScreen screenType={LOADING} />
                  )}
                  {!loading && messageTable.length === 0 ? (
                    <LoadingScreen screenType={NO_RECORD_FOUND} />
                  ) : null}
                </TableBody>
              </Table>
            </TableContainer>
            <CustomTablePagination
              dataCount={totalMessageCount}
              page={page}
              setPage={setPage}
              setRowsPerPage={rowsPerPageChange}
              rowsPerPage={rowsPerPage}
            />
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

            <PrimaryModal
              modalOpen={modalOpen}
              setModalOpen={() => {
                setModalOpen(false);
                setEditFormData(null);
              }}
              modalInner={
                <AddMessage
                  setModalOpen={setModalOpen}
                  formData={editFormData!}
                  messageDetails={selectedMessage}
                  editMode={editFormData ? true : false}
                  handleCloseModal={(reload) => {
                    setModalOpen(false);
                    setEditFormData(null);
                    if (reload) {
                      getMessageTableData();
                    }
                  }}
                />
              }
              cstmStyle={"addAndEditCountyModal"}
            />
          </div>
        </Box>
      </div>
    </>
  );
};

export default MessageTable;
