import {
  PatientCreditModalProps,
  patientCreditDataType,
} from "@/types/Patient.types";
import style from "./PatientCreditGridModal.module.scss";
import dynamic from "next/dynamic";
import { FunctionComponent, useEffect, useState } from "react";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import {
  AlertColor,
  Divider,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TableSortLabel,
} from "@mui/material";
import { CustomTablePaginationDTO } from "@root/host/src/types/customTablePagination.types";
import { PrimaryModalDTO } from "@root/host/src/types/PrimaryModal.types";
import { TableFilterDTO } from "@root/host/src/types/TableFilter.types";
import useTableFilter from "@root/host/src/hooks/useTableFilter";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import { Order } from "@/types/MyAccount.types";
import dayjs from "dayjs";
import { PatientCreditTableHeader } from "@/constants/patientOverview.constants";
import { tableQueryParams } from "@root/host/src/utils/getTableQueryParams";
import { ERROR_MESSAGE } from "@/constants/patientInsurance.constants";
import {
  DATE_FORMAT,
  SNACKBAR_COLOR_TYPE,
} from "@root/host/src/constants/common.constants";
import { getPatientCredits } from "@/service/overview.service";
import PatientAddCreditModal from "../patientAddCreditModal/PatientAddCreditModal";
import { useAppSelector } from "@root/host/src/store/useStore";
const IconSVG = dynamic(() => import("host/IconSVG"), {
  ssr: false,
}) as FunctionComponent<IconDTO>;

const CustomTablePagination = dynamic(
  () => import("host/CustomTablePagination"),
  {
    ssr: false,
  }
) as React.FunctionComponent<CustomTablePaginationDTO>;

const PrimaryModal = dynamic(() => import("host/PrimaryModal"), {
  ssr: false,
}) as FunctionComponent<PrimaryModalDTO>;

const TableFilter = dynamic(() => import("host/TableFilter"), {
  ssr: false,
}) as React.FunctionComponent<TableFilterDTO>;

const PatientCreditGridModal = (props: PatientCreditModalProps) => {
  const isCDC = useAppSelector((state) => state.cdcView.data.isCDCView);
  const {
    patientOverviewData,
    setIsOverviewApiCall,
    isOverviewApiCall,
    canAddCredit,
  } = props;
  const { showSnackBar } = useSnackBar();
  const [page, setPage] = useState<number>(0);
  const [rowsPerPage, setRowsPerPage] = useState<number>(5);
  const [order, setOrder] = useState<Order | null>("desc");
  const [orderBy, setOrderBy] = useState<string | null>("Id");
  const [filters, setFilter] = useState("");
  const [relationshipsCount, setRelationshipsCount] = useState<number | null>(
    null
  );
  const [patientCreditData, setPatientCreditData] = useState<
    patientCreditDataType[] | null
  >(null);
  const [addCreditModalOpen, setAddCreditModalOpen] = useState<boolean>(false);
  const [isGridReload, setIsGridReload] = useState<boolean>(false);

  const { anchorEl, filterOptions, filterOpen, activeFilter, methods } =
    useTableFilter(PatientCreditTableHeader, (filters) => {
      setPage(0);
      setFilter(filters);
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

  const handleClose = () => props.setCreditModalOpen(false);

  const getPatientCreditGridData = (patientId: string) => {
    const params = tableQueryParams(page, rowsPerPage, order, orderBy);
    getPatientCredits(patientId, params, filters)
      .then((res) => {
        const data = res?.data?.Result;
        setPatientCreditData(data?.Results);
        setRelationshipsCount(data?.RowCount);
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

  useEffect(() => {
    if (patientOverviewData && patientOverviewData?.PatientId) {
      getPatientCreditGridData(patientOverviewData?.PatientId.toString());
    }
  }, [page, rowsPerPage, order, orderBy, filters, isGridReload]);

  const handleAddNewCreditClick = () => {
    setAddCreditModalOpen(true);
  };

  return (
    <div className={style.patientCreditModalCOntainer}>
      <div className={style.headingwrapper}>
        <h1 className={style.headingText}>Patient Credit</h1>
        <div
          className={style.closeIconWrapper}
          onClick={handleClose}
          data-testid="close-icon"
        >
          <IconSVG
            width="20"
            height="20"
            viewBox="0 0 20 20"
            fill="#4d4d4d"
            name="modal_cross"
          />
        </div>
      </div>
      <Divider className={style.lineColor} />
      <div className={style.modalContentWrapper}>
        <div className={style.topSection}>
          <div className={style.availableCreditSection}>
            <span className={style.availableTextStyle}>
              Available Patient Credit: $
              {patientOverviewData?.TotalPatientCredit}
            </span>
            {patientOverviewData?.TotalExamCredit
              ? patientOverviewData?.TotalExamCredit > 0 && (
                  <span className={style.availableTextStyle}>
                    Available Eye Exam Credit: $
                    {patientOverviewData?.TotalExamCredit}
                  </span>
                )
              : null}
          </div>
          {!isCDC && canAddCredit && (
            <button
              className={style.addNewCreditBtn}
              onClick={handleAddNewCreditClick}
              data-testid="add-credit-btn"
            >
              ADD CREDIT
            </button>
          )}
        </div>
        <div className="iris_table">
          <TableContainer sx={{ overflow: "auto" }}>
            <Table sx={{ minWidth: 500 }}>
              <TableHead>
                <TableRow>
                  {PatientCreditTableHeader.map((header, index) => (
                    <TableCell key={index} className="tableHeadContent">
                      <div className="textIconWrapper">
                        {header.isSort ? (
                          <div
                            data-testid={`sort-click-${header.id}`}
                            onClick={(e) => handleRequestSort(e, header.id)}
                          >
                            <TableSortLabel
                              active={orderBy === header.id}
                              direction={orderBy === header.id ? order! : "asc"}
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
                            onClick={(e) =>
                              methods?.handleFilterClick(e, header, index)
                            }
                            className={style.headerIcon}
                            data-testid={`filter-icon-${header.id}`}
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
                {patientCreditData && patientCreditData.length > 0
                  ? patientCreditData.map((row, index) => {
                      return (
                        <TableRow key={index}>
                          <TableCell
                            className="tableRowContent"
                            data-testid={`rowData-relatedPatientId-${row?.Id}`}
                          >
                            {dayjs(row?.Date).format(DATE_FORMAT)}
                          </TableCell>
                          <TableCell
                            className="tableRowContent"
                            data-testid={`rowData-name-${row?.Id}`}
                          >
                            {row?.CreatedBy}
                          </TableCell>
                          <TableCell
                            className="tableRowContent"
                            data-testid={`rowData-relation-${row?.Id}`}
                          >
                            ${row?.Amount}
                          </TableCell>
                          <TableCell
                            className="tableRowContent"
                            data-testid={`rowData-date-${row?.Id}`}
                          >
                            {row?.Remarks}
                          </TableCell>
                          <TableCell
                            className="tableRowContent"
                            data-testid={`rowData-date-${row?.Id}`}
                          >
                            {row?.Source}
                          </TableCell>
                          <TableCell
                            className="tableRowContent"
                            data-testid={`rowData-date-${row?.Id}`}
                          >
                            {row?.OrderNumber}
                          </TableCell>
                        </TableRow>
                      );
                    })
                  : patientCreditData &&
                    patientCreditData.length === 0 && (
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
                    )}
              </TableBody>
            </Table>
          </TableContainer>
          {relationshipsCount ? (
            <CustomTablePagination
              dataCount={relationshipsCount}
              page={page}
              setPage={setPage}
              setRowsPerPage={rowsPerPageChange}
              rowsPerPage={rowsPerPage}
            />
          ) : null}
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
      </div>
      {addCreditModalOpen && (
        <PrimaryModal
          modalOpen={addCreditModalOpen}
          setModalOpen={setAddCreditModalOpen}
          modalInner={
            <PatientAddCreditModal
              setAddCreditModalOpen={setAddCreditModalOpen}
              patientOverviewData={patientOverviewData}
              setIsGridReload={setIsGridReload}
              isGridReload={isGridReload}
              setIsOverviewApiCall={setIsOverviewApiCall}
              isOverviewApiCall={isOverviewApiCall}
            />
          }
          cstmStyle={"patientAddCreditModal"}
        />
      )}
    </div>
  );
};

export default PatientCreditGridModal;
