import { fetchAvailableRebates } from "@/service/availableRebates.service";
import style from "./AvailableRebates.module.scss";
import { ERROR_MESSAGE } from "@root/host/src/constants/auth.constants";
import {
  NO_RECORD_FOUND,
  SNACKBAR_COLOR_TYPE,
} from "@root/host/src/constants/common.constants";
import {
  AlertColor,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from "@mui/material";
import { useEffect, useState } from "react";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import { availableRebatesType } from "@/types/availableRebates.types";
import Link from "next/link";
import { RebateInfoTableHeader } from "@/constants/availableRebates.constants";
import useAxiosLoader from "@/hooks/useAxiosLoader";
import { LoadingScreenPropsDTO } from "@root/host/src/types/loadingScreen.types";
import dynamic from "next/dynamic";
import { getTenantDetails } from "@root/host/src/utils/tenant.utils";

const LoadingScreen = dynamic(() => import("host/LoadingScreen"), {
  ssr: false,
}) as React.FunctionComponent<LoadingScreenPropsDTO>;

const BackdropLoader = dynamic(() => import("host/BackdropLoader"), {
  ssr: false,
}) as React.FunctionComponent<{ openLoader: boolean }>;

const AvailableRebates = () => {
  const { showSnackBar } = useSnackBar();
  const isLoading = useAxiosLoader();
  const [availableRebates, setAvailableRebates] = useState<
    availableRebatesType[]
  >([]);
  const [brandName, setBrandName] = useState("");

  useEffect(() => {
    setBrandName(getTenantDetails().name);
  }, []);

  useEffect(() => {
    getAvailableRebates();
  }, []);

  const getAvailableRebates = () => {
    fetchAvailableRebates()
      .then((response) => {
        const data = response?.data?.Result;
        setAvailableRebates(data);
      })
      .catch((error) => {
        showSnackBar(
          error.response
            ? error?.response?.data?.Error?.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };

  return (
    <div className={`cardSection ${style.tableWrapper}`}>
      <BackdropLoader openLoader={isLoading} />
      <div className={style.rebateNoteText}>
        <span className={`${style.heading}`}>
          To apply for the rebate, please keep your receipt and visit the
          manufacturer&apos;s website for more details
        </span>
        <span className={style.exclusiveText}>*Exclusive to {brandName}</span>
      </div>
      {availableRebates && availableRebates.length > 0
        ? availableRebates.map((rebate, index) => {
            return (
              <div key={index} className={style.rebateCard}>
                <div className={style.rebateHeading}>
                  <span
                    className={style.manufacturerDetails}
                  >{`${rebate?.Manufacturer}: `}</span>
                  <Link
                    target="_blank"
                    href={rebate?.RebateUrl as string}
                    className={style.manufacturerUrlDetails}
                  >
                    {rebate?.RebateUrl}
                  </Link>
                </div>
                {rebate?.RebateInfo && rebate?.RebateInfo.length > 0 && (
                  <>
                    <div className={style.rebateContent}></div>
                    <div className="iris_table">
                      <TableContainer sx={{ overflow: "auto" }}>
                        <Table sx={{ minWidth: 500 }}>
                          <TableHead>
                            <TableRow>
                              {RebateInfoTableHeader.map((header, index) => (
                                <TableCell
                                  key={index}
                                  className="tableHeadContent"
                                >
                                  <div className="textIconWrapper">
                                    <span className="tableHeadText">
                                      {header.name}
                                    </span>
                                  </div>
                                </TableCell>
                              ))}
                            </TableRow>
                          </TableHead>
                          <TableBody>
                            {rebate.RebateInfo.map((row, index) => {
                              return (
                                <TableRow key={index}>
                                  <TableCell className="tableRowContent">
                                    {row?.Brand}
                                  </TableCell>
                                  <TableCell className="tableRowContent">
                                    {row?.Product}
                                  </TableCell>
                                  <TableCell className="tableRowContent">
                                    {row?.AnnualNewWearer
                                      ? `$${row.AnnualNewWearer} `
                                      : "-"}
                                    {row?.AnnualNewWearer &&
                                      row?.IsExclusive && (
                                        <span className={style.orangeAsterik}>
                                          *
                                        </span>
                                      )}
                                  </TableCell>
                                  <TableCell className="tableRowContent">
                                    {row?.SixMonthNewWearer
                                      ? `$${row.SixMonthNewWearer} `
                                      : "-"}
                                    {row?.SixMonthNewWearer &&
                                      row?.IsExclusive && (
                                        <span className={style.orangeAsterik}>
                                          *
                                        </span>
                                      )}
                                  </TableCell>
                                  <TableCell className="tableRowContent">
                                    {row?.ThreeMonthNewWearer
                                      ? `$${row.ThreeMonthNewWearer} `
                                      : "-"}
                                    {row.ThreeMonthNewWearer &&
                                      row?.IsExclusive && (
                                        <span className={style.orangeAsterik}>
                                          *
                                        </span>
                                      )}
                                  </TableCell>
                                  <TableCell className="tableRowContent">
                                    {row?.AnnualRepurchase
                                      ? `$${row.AnnualRepurchase} `
                                      : "-"}
                                    {row.AnnualRepurchase &&
                                      row?.IsExclusive && (
                                        <span className={style.orangeAsterik}>
                                          *
                                        </span>
                                      )}
                                  </TableCell>
                                </TableRow>
                              );
                            })}
                            {!isLoading && rebate?.RebateInfo.length === 0 ? (
                              <LoadingScreen screenType={NO_RECORD_FOUND} />
                            ) : null}
                          </TableBody>
                        </Table>
                      </TableContainer>
                    </div>
                  </>
                )}
              </div>
            );
          })
        : !isLoading &&
          availableRebates.length === 0 && (
            <LoadingScreen screenType={NO_RECORD_FOUND} />
          )}
    </div>
  );
};

export default AvailableRebates;
