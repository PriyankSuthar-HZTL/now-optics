import { TableProps } from "@/types/packingSlip.types";
import {
  IconButton,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TableSortLabel,
} from "@mui/material";
import useTableFilter from "@root/host/src/hooks/useTableFilter";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import { TableFilterDTO } from "@root/host/src/types/TableFilter.types";
import { CustomTablePaginationDTO } from "@root/host/src/types/customTablePagination.types";
import dynamic from "next/dynamic";
import { FC, PropsWithChildren } from "react";
import styles from "./PackingSlipTable.module.scss";
import { TableHeaderOptions } from "@root/host/src/types/Header.types";
const TableFilter = dynamic(() => import("host/TableFilter"), {
  ssr: false,
}) as React.FunctionComponent<TableFilterDTO>;

const CustomTablePagination = dynamic(
  () => import("host/CustomTablePagination"),
  { ssr: false }
) as FC<CustomTablePaginationDTO>;
const IconSVG = dynamic(() => import("host/IconSVG"), {
  ssr: false,
}) as FC<IconDTO>;

const CommonTable = <T,>({
  data,
  columns,
  dataCount,
  handleRequestSort,
  isPaginated,
  page,
  setPage,
  rowsPerPage,
  setRowsPerPage,
  setFilters,
  order,
  orderBy,
  loading
}: PropsWithChildren<TableProps<T>>) => {
  const { anchorEl, filterOptions, filterOpen, activeFilter, methods } =
    useTableFilter(columns as TableHeaderOptions[], (filters) => {
      setPage && setPage(0);
      setFilters(filters);
    });

  return (
    <div className="iris_table">
      <TableContainer sx={{ overflow: "auto" }}>
        <Table sx={{ minWidth: 500 }}>
          <TableHead>
            <TableRow>
              {columns.map((header, index) => (
                <TableCell key={index} className="tableHeadContent">
                  <div className="textIconWrapper">
                      {header.isSort ? (
                        <div
                          className="tableHeadIcons"
                          data-testid={`sort-click-${String(header.id)}`}
                          onClick={(_e) => handleRequestSort(header.id)}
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
                        <IconButton
                          onClick={(e) =>
                            methods.handleFilterClick(e, header as TableHeaderOptions, index)
                          }
                          className={`tableHeadIcons`}
                          data-testid={`filter-icon-${String(header.id)}`}
                          aria-label="Filter icon"
                        >
                          <IconSVG
                            width="20"
                            height="16"
                            viewBox="0 0 20 16"
                            fill="#7B7E7B"
                            name="filter_solid_icon"
                          />
                        </IconButton>
                      ) : null}
                  </div>
                </TableCell>
              ))}
            </TableRow>
          </TableHead>
          <TableBody>
            {data?.map((row, index) => {
              return (
                <TableRow key={index}>
                  {columns.map((column, index) => {
                    return (
                      <TableCell key={index} className="tableRowContent">
                        {column.render
                          ? column.render(column, row)
                          : (row[column.id as keyof typeof row] as string)}
                      </TableCell>
                    );
                  })}
                </TableRow>
              );
            })}
            {
              (data?.length === 0 && (
                <span className={styles.emptyTableMessage}>
                  {/* {DEFAULT_EMPTY_TABLE_MESSAGE} */}
                  {loading ? "Loading..." : "No record found"}
                </span>
              ))}
          </TableBody>
        </Table>
      </TableContainer>
      {anchorEl ? (
        <TableFilter
          open={filterOpen}
          anchorEl={anchorEl}
          handleClose={methods.handleFilterClose}
          options={filterOptions}
          filterStateValues={activeFilter}
          setFilterStateValues={methods.setFilterStateValue}
          handleFilterClear={methods.handleFilterClear}
        />
      ) : null}
      {isPaginated && data && data?.length > 0 && (
        <CustomTablePagination
          dataCount={dataCount}
          rowsPerPage={rowsPerPage!}
          page={page!}
          setPage={setPage!}
          setRowsPerPage={setRowsPerPage!}
        />
      )}
    </div>
  );
};

export default CommonTable;
