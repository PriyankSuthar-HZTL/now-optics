import * as React from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TableSortLabel,
} from "@mui/material";
import style from "./AfterVisitSummary.module.scss";
import { AfterVisitRxHeader } from "@/constants/patientRx.constants";
import dayjs from "dayjs";
import { DATE_FORMAT } from "@root/host/src/constants/common.constants";
import dynamic from "next/dynamic";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import { Order } from "@/types/MyAccount.types";
import { CustomTablePaginationDTO } from "@root/host/src/types/customTablePagination.types";
import { afterVisitRxMockData } from "@/mocks/patientRx.mock";
import Image from "next/image";
import IconView from "@root/assets/Images/icons/icon-view.svg";
import DeleteIcon from "@root/assets/Images/icons/deleteIcon.svg";
import {
  TableFilterDTO,
  FilterPropsDTO,
  SelectOptions,
} from "@root/host/src/types/TableFilter.types";
import { TableHeaderOptions } from "@/types/BaseInput.types";
import { VARIABLE_TYPES } from "@root/host/src/constants/common.constants";
import {
  NumberFilterOperatorOptions,
  StringFilterOperatorOptions,
} from "@/constants/patientCart.constants";

import commonStyle from "../../../styles/Patient.module.scss";

const IconSVG = dynamic(() => import("host/IconSVG"), {
  ssr: false,
}) as React.FunctionComponent<IconDTO>;

const CustomTablePagination = dynamic(
  () => import("host/CustomTablePagination"),
  {
    ssr: false,
  }
) as React.FunctionComponent<CustomTablePaginationDTO>;

const TableFilter = dynamic(() => import("host/TableFilter"), {
  ssr: false,
}) as React.FunctionComponent<TableFilterDTO>;

const AfterVisitRx = () => {
  const [page, setPage] = React.useState<number>(0);
  const [rowsPerPage, setRowsPerPage] = React.useState<number>(5);
  const [order, setOrder] = React.useState<Order>("asc");
  const [orderBy, setOrderBy] = React.useState<string>("order");
  const [anchorEl, setAnchorEl] = React.useState<HTMLElement | null>(null);
  const [filterOptions, setFilterOptions] = React.useState<SelectOptions[]>([]);
  const [filterStateValues, setFilterStateValues] =
    React.useState<FilterPropsDTO>({
      tableHeader: "",
      filterOpertor: "",
      filterTextValue: "",
    });

  // TODO - optimize click function further
  const handleFilterClick = (
    event: React.MouseEvent<HTMLElement>,
    header: TableHeaderOptions
  ) => {
    if (header.type === VARIABLE_TYPES.NUMBER) {
      setFilterOptions(NumberFilterOperatorOptions);
    } else {
      setFilterOptions(StringFilterOperatorOptions);
    }
    setAnchorEl(event.currentTarget);
    setFilterStateValues({
      tableHeader: header.id,
      filterOpertor: "",
      filterTextValue: "",
    });
  };

  const handleFilterClose = () => {
    setAnchorEl(null);
  };
  const filterOpen = Boolean(anchorEl);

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

  const visibleRows = React.useMemo(
    () =>
      afterVisitRxMockData.slice(
        page * rowsPerPage,
        page * rowsPerPage + rowsPerPage
      ),
    [page, rowsPerPage]
  );

  const emptyRows =
    page > 0
      ? Math.max(0, (1 + page) * rowsPerPage - afterVisitRxMockData.length)
      : 0;

  return (
    <div
      className={`${commonStyle.patientPageContainer} ${style.afterVisitRxWrapper}`}
    >
      <div className={style.pageHeadingSection}>
        <span className={style.headingText}>After Visit Summary </span>
        <IconSVG
          width="16"
          height="16"
          viewBox="0 0 16 16"
          fill="#7B7E7B"
          name="reload_icon"
        />
      </div>
      <div className="iris_table">
        <TableContainer sx={{ overflow: "auto" }}>
          <Table sx={{ minWidth: 500 }}>
            <TableHead>
              <TableRow>
                {AfterVisitRxHeader.map((header, index) => (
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
                        <div onClick={(e) => handleFilterClick(e, header)}>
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
              {visibleRows.map((row, index) => {
                return (
                  <TableRow key={index}>
                    <TableCell className="tableRowContent">
                      {dayjs(row.date).format(DATE_FORMAT)}
                    </TableCell>

                    <TableCell className="tableRowContent">
                      {row.name}
                    </TableCell>
                    <TableCell className="tableRowContent">
                      <div className={style.actionWrapper}>
                        <Image
                          src={IconView}
                          alt="print"
                          height={24}
                          width={24}
                          className={style.viewImageStyle}
                        />
                        <Image
                          src={DeleteIcon}
                          alt="print"
                          height={20}
                          width={16}
                          className={style.delImageStyle}
                        />
                      </div>
                    </TableCell>
                  </TableRow>
                );
              })}
              {emptyRows > 0 && (
                <TableRow
                  style={{ height: 42 * emptyRows }}
                  sx={{ "&:last-child td, &:last-child th": { border: 0 } }}
                >
                  <TableCell colSpan={6} />
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>
        <CustomTablePagination
          dataCount={afterVisitRxMockData.length}
          page={page}
          setPage={setPage}
          setRowsPerPage={rowsPerPageChange}
          rowsPerPage={rowsPerPage}
        />
        {anchorEl ? (
          <TableFilter
            open={filterOpen}
            anchorEl={anchorEl}
            handleClose={handleFilterClose}
            options={filterOptions}
            filterStateValues={filterStateValues}
            setFilterStateValues={setFilterStateValues}
          />
        ) : null}
      </div>
    </div>
  );
};

export default AfterVisitRx;
