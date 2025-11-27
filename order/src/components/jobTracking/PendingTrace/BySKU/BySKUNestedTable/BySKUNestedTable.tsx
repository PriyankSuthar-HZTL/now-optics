import { BySKUNestedTableHeaderConstants } from "@/constants/jobTracking.constants";
import {
  Table,
  TableCell,
  TableContainer,
  TableRow,
  TableSortLabel,
  Typography,
} from "@mui/material";
import useTableFilter from "@root/host/src/hooks/useTableFilter";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import dynamic from "next/dynamic";
import { useState } from "react";
import style from "../BySKUTable.module.scss";
const IconSVG = dynamic(() => import("host/IconSVG"), {
  ssr: false,
}) as React.FunctionComponent<IconDTO>;

const BySKUNestedTable = ({ data }: { data: any[] | null }) => {
  const [order, setOrder] = useState<"asc" | "desc">("desc");
  const [orderBy, setOrderBy] = useState<string | null>("");
  const [page, setPage] = useState<number>(0);
  const [rowsPerPage, setRowsPerPage] = useState<number>(5);
  const [filters, setFilter] = useState("");
  const { anchorEl, filterOptions, filterOpen, activeFilter, methods } =
    useTableFilter(BySKUNestedTableHeaderConstants, (filters) => {
      setPage(0);
      setFilter(filters);
    });

  const handleTableSort = (property: string) => {
    const isAsc = orderBy === property && order === "asc";
    setOrder(isAsc ? "desc" : "asc");
    setOrderBy(property);
  };

  return (
    <div className={style.nestedImportTableWrapper}>
      <TableContainer sx={{ overflow: "auto" }}>
        <Table className={style.nestedTable}>
          <TableRow>
            {BySKUNestedTableHeaderConstants.map((header: any, index: any) => (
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
          {/* TODO add rows here */}
        </Table>
        {data && data.length === 0 && (
          <Typography className={style.noRecord}>No Records found</Typography>
        )}
      </TableContainer>
    </div>
  );
};

export default BySKUNestedTable;
