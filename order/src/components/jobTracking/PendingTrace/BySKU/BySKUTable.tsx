import {
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableRow,
  TableSortLabel,
} from "@mui/material";
import useTableFilter from "@root/host/src/hooks/useTableFilter";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import { CustomTablePaginationDTO } from "@root/host/src/types/customTablePagination.types";
import dynamic from "next/dynamic";
import { FC, FunctionComponent, useState } from "react";
import style from "./BySKUTable.module.scss";
import useAxiosLoader from "@/hooks/useAxiosLoader";
import { TableFilterDTO } from "@root/host/src/types/TableFilter.types";
import BySKUTableRow from "./BySKUTableRows";

const CustomTablePagination = dynamic(
  () => import("host/CustomTablePagination"),
  {
    ssr: false,
  }
) as React.FunctionComponent<CustomTablePaginationDTO>;
const IconSVG = dynamic(() => import("host/IconSVG"), {
  ssr: false,
}) as React.FunctionComponent<IconDTO>;
const BackdropLoader = dynamic(() => import("host/BackdropLoader"), {
  ssr: false,
}) as FunctionComponent<{ openLoader: boolean }>;
const TableFilter = dynamic(() => import("host/TableFilter"), {
  ssr: false,
}) as React.FunctionComponent<TableFilterDTO>;

const BySKUTable: FC<{ tab: string; tabHeader: any }> = ({
  tab,
  tabHeader,
}) => {
  const [totalCount, setTotalCount] = useState<number | null>(null);
  const [order, setOrder] = useState<"asc" | "desc">("desc");
  const [orderBy, setOrderBy] = useState<string | null>("Id");
  const [page, setPage] = useState<number>(0);
  const [rowsPerPage, setRowsPerPage] = useState<number>(5);
  const [filters, setFilter] = useState("");
  const [selectedId, setSelectedId] = useState<number>(0);
  const [cancelConfirmationModal, setCancelConfirmationModal] = useState(false);
  const loading = useAxiosLoader();
  const [allBySkuData, setAllBySkuData] = useState<any[]>([]);
  const [reloadButtonDisabled, setReloadButtonDisabled] =
    useState<boolean>(false);
  const { anchorEl, filterOptions, filterOpen, activeFilter, methods } =
    useTableFilter(tabHeader, (filters) => {
      setPage(0);
      setFilter(filters);
    });

  const handleTableSort = (property: string) => {
    const isAsc = orderBy === property && order === "asc";
    setOrder(isAsc ? "desc" : "asc");
    setOrderBy(property);
  };

  function handleCancel(Id: number) {
    setSelectedId(Id);
    setCancelConfirmationModal(true);
  }

  const rowsPerPageChange = (rowsPerPage: number) => {
    setPage(0);
    setRowsPerPage(rowsPerPage);
  };

  const handleReload = () => {
    // getCountyTableData();
  };

  return (
    <div>
      <BackdropLoader openLoader={loading} />
      <div className={style.tableWrapper}>
        <div className={style.tableHeader}>
          <h2 className="iris_table_heading">{tab}</h2>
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
        </div>
        <div className="iris_table">
          <TableContainer sx={{ overflow: "auto" }} className={style.table}>
            <Table>
              <TableBody>
                <TableRow>
                  {tabHeader?.map((header: any, index: any) => (
                    <TableCell key={header.id} className="tableHeadContent">
                      <div className="textIconWrapper">
                          {header.isSort ? (
                            <div
                              className="tableHeadIcons"
                              data-testid={`sort-click`}
                              onClick={(e) => handleTableSort(header.id)}
                            >
                                <TableSortLabel
                                  active={orderBy === header.id}
                                  direction={
                                    orderBy === header.id ? order : "asc"
                                  }
                                >
                                  <span className="tableHeadText">{header.name}</span>
                                </TableSortLabel>
                            </div>
                          ) : <span className="tableHeadText">{header.name}</span>}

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
                {allBySkuData &&
                  allBySkuData.length > 0 &&
                  allBySkuData.map((data, index) => (
                    <BySKUTableRow
                      data={data}
                      key={data?.Id}
                      handleCancel={handleCancel}
                      canViewSheetHistory={true}
                      canDownLoadFile={false}
                    />
                  ))}
                {allBySkuData.length === 0 && (
                  <TableRow
                    sx={{
                      "&:last-child td, &:last-child th": { border: 0 },
                    }}
                  >
                    <TableCell colSpan={6}>No Record Found</TableCell>
                  </TableRow>
                )}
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
    </div>
  );
};

export default BySKUTable;
