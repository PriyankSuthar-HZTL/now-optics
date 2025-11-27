import { CCPA_MODAL_COLUMNS } from "@/constants/ccpaRequests.constants";
import { useSnackBar } from "@/contexts/SnackbarContext";
import { GetCCPAStatusGrid } from "@/service/patientCommunication.service";
import {
  GetCCPAStatusGridResult,
  GetCCPAStatusSortFields,
  GetGridQueryFields,
} from "@/types/ccpaRequests.types";
import { generateQueryString, getErrorMessage } from "@/utils/helpers";
import { TableBody, Typography } from "@mui/material";
import Button from "@mui/material/Button";
import IconButton from "@mui/material/IconButton";
import Table from "@mui/material/Table";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import TableSortLabel from "@mui/material/TableSortLabel";
import CloseIcon from "@root/assets/Images/icons/crossIcon.svg";
import {
  DATE_FORMAT,
  NO_RECORD_FOUND,
} from "@root/host/src/constants/common.constants";
import useTableFilter from "@root/host/src/hooks/useTableFilter";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import { PrimaryModalDTO } from "@root/host/src/types/PrimaryModal.types";
import { TableFilterDTO } from "@root/host/src/types/TableFilter.types";
import { CustomTablePaginationDTO } from "@root/host/src/types/customTablePagination.types";
import dayjs from "dayjs";
import dynamic from "next/dynamic";
import Image from "next/image";
import { Dispatch, FC, SetStateAction, useEffect, useState } from "react";
import styles from "./CCPARequests.module.scss";
import AddNoteModal from "./addNoteModal";
import { Permission } from "@/constants/patient-communication-permission.constant";
import { GetPermissionConfig } from "@root/host/src/config/permissionConfig";
import { useAppSelector } from "@root/host/src/store/useStore";
const CustomTablePagination = dynamic(
  () => import("Host/CustomTablePagination"),
  {
    ssr: false,
  }
) as FC<CustomTablePaginationDTO>;

const IconSVG = dynamic(() => import("Host/IconSVG"), {
  ssr: false,
}) as React.FunctionComponent<IconDTO>;

const PrimaryModal = dynamic(() => import("Host/PrimaryModal"), {
  ssr: false,
}) as FC<PrimaryModalDTO>;

const TableFilter = dynamic(() => import("Host/TableFilter"), {
  ssr: false,
}) as FC<TableFilterDTO>;

const CCPAModal: FC<{
  open: boolean;
  setOpen: Dispatch<SetStateAction<boolean>>;
  closeModal: () => void;
  CcpaId: number;
}> = ({ open, closeModal, CcpaId }) => {
  const [_canGetStatusGrid, canAddNote, _canUpdateCCPAGrid, _canGetCCPAGrid] =
    useAppSelector((state) =>
      GetPermissionConfig({
        ...state,
        permissionName: Permission.PATIENT_COMMUNICATION.CCPAREQUESTS,
      })
    ) as boolean[];
  const { showSnackBar } = useSnackBar();
  const [filters, setFilter] = useState("");
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);
  const [order, setOrder] = useState<"asc" | "desc">("desc");
  const [orderBy, setOrderBy] = useState<GetCCPAStatusSortFields>("CreatedOn");
  const [tableData, setTableData] = useState<GetCCPAStatusGridResult | null>(
    null
  );
  const [addNoteOpen, setAddNoteOpen] = useState(false);

  const { anchorEl, filterOptions, filterOpen, activeFilter, methods } =
    useTableFilter(CCPA_MODAL_COLUMNS, (filters) => {
      setPage(0);
      setFilter(filters);
    });

  const handleRequestSort = (
    event: React.MouseEvent<unknown>,
    property: GetCCPAStatusSortFields
  ) => {
    const isAsc = orderBy === property && order === "asc";
    setOrder(isAsc ? "desc" : "asc");
    setOrderBy(property);
  };

  const handleFetchStatusGrid = async () => {
    const queryString = generateQueryString({
      filters,
      pageNumber: page + 1,
      pageSize: rowsPerPage,
      sortDescending: order === "desc",
      sortField: orderBy,
    } as GetGridQueryFields<GetCCPAStatusSortFields>);
    try {
      const response = await GetCCPAStatusGrid(CcpaId, queryString);
      setTableData(response.data.Result);
    } catch (error) {
      const errorMessage = getErrorMessage(error);
      showSnackBar(errorMessage, "error");
    }
  };

  useEffect(() => {
    open && handleFetchStatusGrid();
  }, [open, page, rowsPerPage, order, orderBy, filters]);

  return (
    <PrimaryModal
      modalOpen={open}
      cstmStyle="paymentsModal"
      modalInner={
        <div className={styles.paymentsModalContainer}>
          <div className={styles.modalHeader}>
            <h4>Notes</h4>
            <IconButton onClick={closeModal}>
              <Image src={CloseIcon} alt="close icon" height={16} width={16} />
            </IconButton>
          </div>
          <div className={styles.modalContent}>
            <div className={styles.contentHeader}>
              <div className={styles.actionButtons}>
                {canAddNote && (
                  <button onClick={() => setAddNoteOpen(true)}>Add Note</button>
                )}
              </div>
            </div>

            <div className="iris_table">
              <TableContainer sx={{ overflow: "auto" }}>
                <Table sx={{ minWidth: 500 }}>
                  <TableHead>
                    <TableRow>
                      {CCPA_MODAL_COLUMNS.map((header, index) => (
                        <TableCell key={index} className="tableHeadContent">
                          <div className="textIconWrapper">
                            {header.isSort ? (
                              <div
                                data-testid={`sort-click-${header.id}`}
                                onClick={(e) =>
                                  handleRequestSort(
                                    e,
                                    header.id as GetCCPAStatusSortFields
                                  )
                                }
                              >
                                <TableSortLabel
                                  active={orderBy === header.id}
                                  direction={
                                    orderBy === header.id ? order! : "asc"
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
                              <Button
                                data-testid={`filter-click-${header.id}`}
                                onClick={(e) => {
                                  methods.handleFilterClick(e, header, index);
                                }}
                              >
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
                    {tableData?.Results.map((row, index) => {
                      // rowDate will be CreatedOn when ModifiedOn is not available
                      // and ModifiedOn when it is available
                      const rowDate = row.ModifiedOn || row.CreatedOn;
                      return (
                        <TableRow key={index}>
                          <TableCell className={`tableRowContent`}>
                            {row.PatientId}
                          </TableCell>
                          <TableCell className={`tableRowContent`}>
                            {row.Status}
                          </TableCell>
                          <TableCell className={`tableRowContent`}>
                            {dayjs(rowDate).isValid() &&
                              dayjs(rowDate).format(DATE_FORMAT)}
                          </TableCell>
                          <TableCell className={`tableRowContent`}>
                            {row.UpdatedBy}
                          </TableCell>
                          <TableCell className={`tableRowContent`}>
                            {row.Note}
                          </TableCell>
                        </TableRow>
                      );
                    })}
                    {tableData?.Results?.length === 0 && (
                      <TableRow>
                        <TableCell colSpan={13} className="tableRowContent">
                          <Typography component={"span"}>
                            {NO_RECORD_FOUND}
                          </Typography>
                        </TableCell>
                      </TableRow>
                    )}
                  </TableBody>
                </Table>
              </TableContainer>
              <CustomTablePagination
                dataCount={tableData?.RowCount || 0}
                page={page}
                setPage={setPage}
                setRowsPerPage={setRowsPerPage}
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
            </div>
          </div>
          <div className={styles.modalFooter}></div>
          <AddNoteModal
            closeModal={() => setAddNoteOpen(false)}
            open={addNoteOpen}
            setOpen={setAddNoteOpen}
            CcpaId={CcpaId}
            fetchStatusGrid={handleFetchStatusGrid}
          />
        </div>
      }
    />
  );
};

export default CCPAModal;
