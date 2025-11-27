import {
  Box,
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from "@mui/material";
import style from "./PromotionCodeTable.module.scss";
import dynamic from "next/dynamic";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import { PromotionCodeTableHeader } from "@/constants/PromotionSetup.constants";
import {
  PromotionCodeDataDTO,
  PromotionsTableHeaderDTO,
} from "@/types/PromotionSetup.types";
import { useState, useEffect } from "react";
import { CustomTablePaginationDTO } from "@root/host/src/types/customTablePagination.types";
import { GetPromotionCodeGridById } from "@/service/promotionsSetup.service";
import { useSnackBar } from "../../../../../contexts/Snackbar/SnackbarContext";
import { SNACKBAR_COLOR_TYPE } from "../../../../../../../host/src/constants/common.constants";
import { AlertColor } from "@mui/material";
import { ERROR_MESSAGE } from "../../../../../../../host/src/constants/auth.constants";

const IconSVG = dynamic(() => import("Host/IconSVG"), {
  ssr: false,
}) as React.FunctionComponent<IconDTO>;

const CustomTablePagination = dynamic(
  () => import("Host/CustomTablePagination"),
  {
    ssr: false,
  }
) as React.FunctionComponent<CustomTablePaginationDTO>;

const PromotionCodeTable = (props: {
  setModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
  promotionId: number | null;
}) => {
  const { showSnackBar } = useSnackBar();
  const { setModalOpen, promotionId } = props;
  const [promotionCodeData, setPromotionCodeData] = useState<
    PromotionCodeDataDTO[]
  >([]);
  const [promotionsDataRowCount, setPromotionsDataRowCount] = useState(0);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);

  const rowsPerPageChange = (rowsPerPage: number) => {
    setPage(0);
    setRowsPerPage(rowsPerPage);
  };

  const getPromotionCodes = async (promotionId: number) => {
    GetPromotionCodeGridById(promotionId, {
      pageNumber: page + 1,
      pageSize: rowsPerPage,
    })
      .then((res) => {
        const data = res?.data?.Result;
        setPromotionCodeData(data?.Results);
        setPromotionsDataRowCount(data?.RowCount);
      })
      .catch((err) => {
        showSnackBar(
          err.response
            ? err.response.data?.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };

  const handleClose = () => {
    setModalOpen(false);
  };

  useEffect(() => {
    if (promotionId) {
      getPromotionCodes(promotionId);
    }
  }, [page, rowsPerPage, promotionId]);

  return (
    <Box className={style.modalWrapper}>
      <Box className={style.modalHeader}>
        <Typography className={style.modalHeading} variant="h6" component="h2">
          View Codes
        </Typography>
        <Button
          className={style.crossBtn}
          data-testid="add-new-carrier-modal-close-button"
          aria-label="close"
          onClick={handleClose}
        >
          <IconSVG
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="var(--black)"
            name="modal_cross"
          />
        </Button>
      </Box>
      <Box className={style.modalBody}>
        <div className="iris_table">
          <TableContainer sx={{ overflow: "auto" }}>
            <Table sx={{ minWidth: 500 }}>
              <TableHead>
                <TableRow>
                  {PromotionCodeTableHeader.map(
                    (header: PromotionsTableHeaderDTO, index: number) => (
                      <TableCell key={index} className="tableHeadContent">
                        <div className="textIconWrapper">
                          <span className="tableHeadText">{header.label}</span>
                        </div>
                      </TableCell>
                    )
                  )}
                </TableRow>
              </TableHead>
              <TableBody>
                {promotionCodeData && promotionCodeData?.length ? (
                  promotionCodeData.map((row: PromotionCodeDataDTO) => (
                    <TableRow key={row.Code}>
                      <TableCell className="tableRowContent">
                        {row.Code}
                      </TableCell>
                      <TableCell className="tableRowContent">
                        {row.CanBeUsedMultipleTimes ? "True" : "False"}
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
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
        </div>
        <CustomTablePagination
          dataCount={promotionsDataRowCount}
          page={page}
          setPage={setPage}
          setRowsPerPage={rowsPerPageChange}
          rowsPerPage={rowsPerPage}
        />
      </Box>
    </Box>
  );
};

export default PromotionCodeTable;
