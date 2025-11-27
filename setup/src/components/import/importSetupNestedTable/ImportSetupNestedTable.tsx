import { useState } from "react";
import dynamic from "next/dynamic";
import {
  Table,
  TableCell,
  TableContainer,
  TableRow,
  TableSortLabel,
  Typography,
} from "@mui/material";
import { importSetupNestedTableHeaderConstants } from "@/constants/import.constants";
import useTableFilter from "@root/host/src/hooks/useTableFilter";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import { GetAllSheetHistoryDataDTO } from "@/types/importSetup.types";
import style from "../import.module.scss";
const IconSVG = dynamic(() => import("Host/IconSVG"), {
  ssr: false,
}) as React.FunctionComponent<IconDTO>;

const ImportSetupNestedTable = ({
  data,
}: {
  data: GetAllSheetHistoryDataDTO[] | null;
}) => {
  const [order, setOrder] = useState<"asc" | "desc">("desc");
  const [orderBy, setOrderBy] = useState<string | null>("");
  const [page, setPage] = useState<number>(0);
  const [rowsPerPage, setRowsPerPage] = useState<number>(5);
  const [filters, setFilter] = useState("");
  const { anchorEl, filterOptions, filterOpen, activeFilter, methods } =
    useTableFilter(importSetupNestedTableHeaderConstants, (filters) => {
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
            {importSetupNestedTableHeaderConstants.map((header, index) => (
              <TableCell key={header.id} className="tableHeadContent">
                <div className="textIconWrapper">
                  <div className="tableHeadIcons">
                    {header.isSort ? (
                      <div
                        data-testid={`sort-click`}
                        onClick={(e) => handleTableSort(header.id)}
                      >
                        <TableSortLabel
                          active={orderBy === header.id}
                          direction={orderBy === header.id ? order : "asc"}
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
                </div>
              </TableCell>
            ))}
          </TableRow>
          {data &&
            data.length > 0 &&
            data.map((data) => (
              <TableRow key={data?.Id}>
                <TableCell className="tableRowContent">{data?.Name}</TableCell>
                <TableCell className="tableRowContent">
                  {data?.TotalRows}
                </TableCell>
                <TableCell className="tableRowContent">
                  {data?.CorruptRows}
                </TableCell>
              </TableRow>
            ))}
        </Table>
        {data && data.length === 0 && (
          <Typography className={style.noRecord}>No Records found</Typography>
        )}
      </TableContainer>
    </div>
  );
};

export default ImportSetupNestedTable;
