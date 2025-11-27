import { AlertColor, Button, Tooltip } from "@mui/material";
import style from "../../account/myAccountOrderHistory/MyAccountOrderHistory.module.scss";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import TableSortLabel from "@mui/material/TableSortLabel";
import dynamic from "next/dynamic";
import { customPaginationDTO } from "@/types/customPagination.types";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import { TableFilterDTO } from "@root/host/src/types/TableFilter.types";
import useAxiosLoader from "@/hooks/useAxiosLoader";
import { useRecaptchaToken } from "@root/host/src/hooks/useGoogleRecaptcha";
import { useEffect, useState } from "react";
import { Order } from "@/types/MyAccount.types";
import useTableFilter from "@root/host/src/hooks/useTableFilter";
import {
  easyReorderTableHeaders,
  productTypeConstants,
  statusConstants,
} from "@/constants/easyReorder.constants";
import {
  EasyReorderTableRowDTO,
  ReorderAndSaveCompDTO,
} from "@/types/easyReorder.types";
import Image from "next/image";
const CustomTablePagination = dynamic(
  () => import("host/CustomTablePagination"),
  {
    ssr: false,
  }
) as React.FunctionComponent<customPaginationDTO>;
const IconSVG = dynamic(() => import("host/IconSVG"), {
  ssr: false,
}) as React.FunctionComponent<IconDTO>;
const TableFilter = dynamic(() => import("host/TableFilter"), {
  ssr: false,
}) as React.FunctionComponent<TableFilterDTO>;
import EditIcon from "../../../../../assets/Images/icons/editIcon.svg";
import dayjs from "dayjs";
import { tableQueryParams } from "@root/host/src/utils/getTableQueryParams";
import {
  getMyAccountEasyReorderTable,
  getReorderAndSaveTableForStoreUser,
} from "@/service/easyReorder.service";
import { ERROR_MESSAGE } from "@/constants/patientInsurance.constants";
import {
  DEBOUNCE_TIME_FOR_FUNCTION,
  SNACKBAR_COLOR_TYPE,
  USER_TYPE,
} from "@root/host/src/constants/common.constants";
import useDebounceFunction from "@root/host/src/hooks/useDebounceFunction";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import EasyReorderSidePanel from "./EasyReorderSidePanel";
import { getDetails } from "@root/host/src/utils/getSessionData";
const ReorderAndSave = (props: ReorderAndSaveCompDTO) => {
  const { patientId, refreshControl } = props;
  const loading = useAxiosLoader();
  const { showSnackBar } = useSnackBar();
  const { fetchRecaptchaToken } = useRecaptchaToken();
  const [page, setPage] = useState<number>(0);
  const [rowsPerPage, setRowsPerPage] = useState<number>(5);
  const [order, setOrder] = useState<Order>("desc");
  const [orderBy, setOrderBy] = useState<string>("Id");
  const [filters, setFilter] = useState("");
  const [easyReorderTableData, setEasyReorderTableData] = useState<
    EasyReorderTableRowDTO[]
  >([]);
  const [easyReorderTableDataCount, setEasyReorderTableDataCount] =
    useState<number>(0);
  const [showAutoShipSideBar, setShowAutoShipSideBar] =
    useState<boolean>(false);
  const { anchorEl, filterOptions, filterOpen, activeFilter, methods } =
    useTableFilter(easyReorderTableHeaders, (filters) => {
      setPage(0);
      setFilter(filters);
    });
  const [selectedAutoSubscription, setSelectedAutoSubscription] =
    useState<EasyReorderTableRowDTO>({} as EasyReorderTableRowDTO);
  const [userType, setUserType] = useState<string | undefined>();

  useEffect(() => {
    getDetails().then((data) => {
      setUserType(data?.authData?.userType ? data?.authData?.userType : null);
    });
  }, []);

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
  const handleReload = () => {
    if (
      page !== 0 ||
      order !== "desc" ||
      orderBy !== "Id" ||
      rowsPerPage !== 5 ||
      filters !== ""
    ) {
      methods.reset();
      setOrder("desc");
      setOrderBy("Id");
      setRowsPerPage(5);
      setPage(0);
    } else {
      getMyAccountEasyReordersDebounced();
    }
  };

  useEffect(() => {
    props.handleRefresh && props.handleRefresh(handleReload);
  }, [refreshControl]);

  const getMyAccountEasyReorder = async () => {
    const params = tableQueryParams(page, rowsPerPage, order, orderBy);
    if (userType === USER_TYPE.ASSOCIATE) {
      getReorderAndSaveTableForStoreUser(patientId, params, filters)
        .then((res) => {
          const data = res?.data?.Result;
          setEasyReorderTableData(data?.Results);
          setEasyReorderTableDataCount(data?.RowCount);
        })
        .catch((err) => {
          setEasyReorderTableDataCount(0);
          setEasyReorderTableData([]);
          showSnackBar(
            err.response
              ? err.response.data.Error.Message
              : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
            SNACKBAR_COLOR_TYPE.ERROR as AlertColor
          );
        });
    } else if (userType === USER_TYPE.PATIENT) {
      getMyAccountEasyReorderTable(patientId, params, filters)
        .then((res) => {
          const data = res?.data?.Result;
          setEasyReorderTableData(data?.Results);
          setEasyReorderTableDataCount(data?.RowCount);
        })
        .catch((err) => {
          setEasyReorderTableDataCount(0);
          setEasyReorderTableData([]);
          showSnackBar(
            err.response
              ? err.response.data.Error.Message
              : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
            SNACKBAR_COLOR_TYPE.ERROR as AlertColor
          );
        });
    }
  };

  const getMyAccountEasyReordersDebounced = useDebounceFunction(() => {
    if (patientId) {
      getMyAccountEasyReorder();
    }
  }, DEBOUNCE_TIME_FOR_FUNCTION);

  useEffect(() => {
    getMyAccountEasyReordersDebounced();
  }, [page, rowsPerPage, order, orderBy, patientId, filters, userType]);

  const sortGrid = () => {
    const statusOrder = {
      [statusConstants.EXPIRED]: 0,
      [statusConstants.PAUSED]: 1,
      [statusConstants.ACTIVE]: 2,
      [statusConstants.CANCELLED]: 3,
    };
    const sortedData = easyReorderTableData.sort((a, b) => {
      return statusOrder[a.Status] - statusOrder[b.Status];
    });
    return sortedData;
  };

  return (
    <div className={style.reorderAndSaveWrapper}>
      {userType !== USER_TYPE.ASSOCIATE && (
        <div className={style.header}>
          <h2 className="iris_table_heading">
            Reorder &amp; Save
            <Button
              className={`${style.reloadButton} reloadButton`}
              onClick={handleReload}
              data-testid="reload-button"
              aria-labelledby="refresh_button"
            >
              <IconSVG
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="#7B7E7B"
                name="refresh_button"
              />
            </Button>
          </h2>
        </div>
      )}
      <div className={`iris_table`}>
        <TableContainer sx={{ overflow: "auto" }}>
          <Table aria-label="a dense table" className={style.easyReorderTable}>
            <TableHead>
              <TableRow>
                {easyReorderTableHeaders.map((header, index) => (
                  <TableCell className="tableHeadContent" key={index}>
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
            {easyReorderTableData.length > 0 && (
              <TableBody>
                {sortGrid().map((row, index) => (
                  <TableRow key={index} className={style.easyReorderTableRow}>
                    <TableCell
                      className="tableRowContent"
                      sx={{ minWidth: "150px" }}
                    >
                      {row.ProductName.split(",").map((item, index) => (
                        <p key={index}>{item}</p>
                      ))}
                    </TableCell>
                    <TableCell className="tableRowContent">
                      {row.ProductType === productTypeConstants.CL ? (
                        <>
                          {row.LeftEyeQuantity && (
                            <p>{`L: ${row.LeftEyeQuantity} ${
                              row.LeftEyeQuantity > 1 ? "Boxes" : "Box"
                            }`}</p>
                          )}
                          {row.RightEyeQuantity && (
                            <p>{`R: ${row.RightEyeQuantity} ${
                              row.RightEyeQuantity > 1 ? "Boxes" : "Box"
                            }`}</p>
                          )}
                        </>
                      ) : row.Quantity && row.Quantity > 1 ? (
                        <p>{`${row.Quantity} Boxes`}</p>
                      ) : (
                        <p>{`${row.Quantity} Box`}</p>
                      )}
                    </TableCell>
                    <TableCell className="tableRowContent">
                      {row.Frequency}
                    </TableCell>
                    <TableCell className="tableRowContent">
                      {row.Savings ? `Additional ${row.Savings}%` : ""}
                    </TableCell>
                    <TableCell className="tableRowContent">
                      {row.Payment}
                    </TableCell>
                    <TableCell className="tableRowContent">
                      {dayjs(row.NextShipDate).format("MM/DD/YYYY")}
                    </TableCell>
                    <TableCell className="tableRowContent">
                      {row.Status == statusConstants.ACTIVE ||
                      statusConstants.PAUSED
                        ? `${row.Status} as of ${dayjs(row.StatusDate).format(
                            "MM/DD/YYYY"
                          )}`
                        : `${row.Status} on ${dayjs(row.StatusDate).format(
                            "MM/DD/YYYY"
                          )}`}
                    </TableCell>
                    <TableCell className="tableRowContent">
                      <div
                        className={style.editButton}
                        data-testid={`edit-button-${index}`}
                      >
                        {row.Status !== statusConstants.CANCELLED && (
                          <Tooltip title="Edit" arrow>
                            <Image
                              src={EditIcon}
                              alt="Edit"
                              height={24}
                              width={23}
                              data-testid={`${index}-popover`}
                              onClick={(e) => {
                                setShowAutoShipSideBar(true);
                                setSelectedAutoSubscription(row);
                              }}
                              style={{
                                cursor: "pointer",
                              }}
                              className={style.editIcon}
                            />
                          </Tooltip>
                        )}
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            )}
            {easyReorderTableData.length === 0 && (
              <p className={style.noRecordsFoundText}>No Records Found</p>
            )}
          </Table>
        </TableContainer>
        {easyReorderTableData.length > 0 && (
          <CustomTablePagination
            dataCount={
              easyReorderTableDataCount ? easyReorderTableDataCount : 0
            }
            page={page}
            setPage={setPage}
            setRowsPerPage={rowsPerPageChange}
            rowsPerPage={rowsPerPage}
          />
        )}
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
      {showAutoShipSideBar && (
        <EasyReorderSidePanel
          patientId={patientId}
          openAutoShipSideBar={showAutoShipSideBar}
          productTypeCode={selectedAutoSubscription.ProductType}
          setOpenAutoShipSideBar={setShowAutoShipSideBar}
          autoShipId={selectedAutoSubscription.Id}
          userType={userType ? (userType as string) : ""}
          savingsPercentage={selectedAutoSubscription.Savings}
          getMyAccountEasyReorder={getMyAccountEasyReorder}
        />
      )}
    </div>
  );
};

export default ReorderAndSave;
