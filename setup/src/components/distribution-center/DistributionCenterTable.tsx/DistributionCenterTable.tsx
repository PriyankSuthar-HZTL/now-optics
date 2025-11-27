import {
  DCTableHeader,
  MESSAGES,
} from "@/constants/DistributionCenter.constants";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import TableSortLabel from "@mui/material/TableSortLabel";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import dynamic from "next/dynamic";
import React, { FunctionComponent, useState } from "react";
import Image from "next/image";
import EditIcon from "../../../../../assets/Images/icons/editIcon.svg";
import DeleteIcon from "../../../../../assets/Images/icons/deleteIcon.svg";
import style from "./DistributionCenterTable.module.scss";
import {
  Distribution,
  DistributionTableProp,
} from "@/types/DistributionCenter.types";
import Switch from "@mui/material/Switch";
import { ConfirmationModalProps } from "@root/host/src/types/confirmationModal.types";
import {
  FormControlLabel,
  FormGroup,
  Tooltip,
} from "@mui/material";
import useAxiosLoader from "@/hooks/useAxiosLoader";
import { LoadingScreenPropsDTO } from "@root/host/src/types/loadingScreen.types";
import {
  LOADING,
  NO_RECORD_FOUND,
  ACTION_TOOLTIP_LABEL,
} from "@root/host/src/constants/common.constants";
import { formatPhoneNumber } from "@root/host/src/utils/common.utils";

const IconSVG = dynamic(() => import("Host/IconSVG"), {
  ssr: false,
}) as React.FunctionComponent<IconDTO>;

const ConfirmationModal = dynamic(() => import("Host/ConfirmationModal"), {
  ssr: false,
}) as React.FunctionComponent<ConfirmationModalProps>;

const LoadingScreen = dynamic(() => import("Host/LoadingScreen"), {
  ssr: false,
}) as FunctionComponent<LoadingScreenPropsDTO>;

const DistributionCenterTable: React.FC<DistributionTableProp> = ({
  data,
  handleSort,
  handleDeleteDC,
  deletedDC,
  handleFilterClick,
  selectedDeletedDC,
  setSelectedDeletedDC,
  activateDeletedDC,
  openEditDC,
  shouldEditBasicDetails,
  shouldDeleteDC,
  shouldEditLabDetails,
  shouldActivateDC,
  order,
  orderBy,
}) => {
  const [deleteDC, setDeleteDC] = useState(false);
  const [selectedDC, setSelectedDC] = useState<Distribution | null>(null);
  const [showActivateDCAlert, setShowActivateDCAlert] =
    useState<boolean>(false);

  const isLoading = useAxiosLoader();

  /**
   * hide or un hide action column based on permission
   * @returns
   */
  const showActionColumn = () => {
    if (
      (shouldDeleteDC || shouldEditBasicDetails || shouldEditLabDetails) &&
      !deletedDC
    ) {
      return true;
    } else if (deletedDC && shouldActivateDC) {
      return true;
    } else {
      return false;
    }
  };
  /**
   * Filter table header based on permission
   * @returns
   */
  const headers = () => {
    return DCTableHeader.filter((header: any) => {
      if (header.id !== "Action") {
        return header;
      } else if (header.id === "Action" && showActionColumn()) {
        return header;
      }
    });
  };

  return (
    <>
      <div className="iris_table">
        <TableContainer sx={{ overflow: "auto" }}>
          <Table sx={{ minWidth: 500 }}>
            <TableHead>
              <TableRow>
                {headers().map((header, index) => (
                  <TableCell key={header.id} className="tableHeadContent">
                    <div className="textIconWrapper">
                      {header.isSort ? (
                        <div
                          className="tableHeadIcons"
                          data-testid="sort-click"
                          onClick={(e) => handleSort(header.id)}
                        >
                          <TableSortLabel
                            active={orderBy === header.id}
                            direction={orderBy === header?.id ? order! : "asc"}
                          >
                            <span className="tableHeadText">
                              {header.name === "Action" && deletedDC
                                ? "Reactivate"
                                : header.name}
                            </span>
                          </TableSortLabel>
                        </div>
                      ) : (
                        <span className="tableHeadText">
                          {header.name === "Action" && deletedDC
                            ? "Reactivate"
                            : header.name}
                        </span>
                      )}

                      {header.isFilter ? (
                        <div
                          className="tableHeadIcons"
                          data-testid="filter-click"
                          onClick={(e) => handleFilterClick(e, header, index)}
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
              {data.map((distribution) => (
                <TableRow key={distribution.Id} data-testid="dc-row">
                  <TableCell className="tableRowContent">
                    {distribution.DistributionNumber || "-"}
                  </TableCell>
                  <TableCell
                    className={`tableRowContent ${"displayWhiteSpace"}`}
                  >
                    {distribution.Name
                      ? distribution.Name.replace(/ /g, "\u00A0")
                      : "-"}
                  </TableCell>
                  <TableCell className="tableRowContent">
                    {distribution.CanShipToPatient ? "True" : "False"}
                  </TableCell>
                  <TableCell className="tableRowContent">
                    {distribution.InnovationLabNumber
                      ? distribution.InnovationLabNumber.replace(/ /g, "\u00A0")
                      : "-"}
                  </TableCell>
                  <TableCell className="tableRowContent">
                    {formatPhoneNumber(
                      distribution.PhoneNumber as string,
                      false
                    ) || "-"}
                  </TableCell>
                  {showActionColumn() && (
                    <TableCell className="tableRowContent">
                      {deletedDC ? (
                        <div className={style.switchWrapper}>
                          <FormGroup>
                            <FormControlLabel
                              control={
                                <Switch
                                  className="switchMuiRootStyle"
                                  classes={{
                                    track: "trackColor",
                                    thumb: "thumbColor",
                                  }}
                                  checked={
                                    selectedDeletedDC?.Id === distribution.Id
                                  }
                                  onChange={(event) => {
                                    setSelectedDeletedDC(distribution);
                                    setShowActivateDCAlert(true);
                                  }}
                                />
                              }
                              label={null}
                            />
                          </FormGroup>
                        </div>
                      ) : (
                        <div className={style.iconsContainer}>
                          {(shouldEditBasicDetails || shouldEditLabDetails) && (
                            <Tooltip title="Edit" placement="top">
                              <Image
                                src={EditIcon}
                                alt="Edit"
                                height={20}
                                width={20}
                                className={style.imageWrapper}
                                data-testid="edit-icon-btn"
                                onClick={() => {
                                  openEditDC(distribution);
                                }}
                              />
                            </Tooltip>
                          )}
                          {shouldDeleteDC && (
                            <Tooltip
                              title={`${ACTION_TOOLTIP_LABEL.DEACTIVATE}`}
                              placement="top"
                            >
                              <Image
                                src={DeleteIcon}
                                alt="Delete"
                                height={20}
                                width={20}
                                className={style.imageWrapper}
                                data-testid="delete-icon-btn"
                                onClick={() => {
                                  setDeleteDC(true);
                                  setSelectedDC(distribution);
                                }}
                              />
                            </Tooltip>
                          )}
                        </div>
                      )}
                    </TableCell>
                  )}
                </TableRow>
              ))}
              {data.length === 0 && isLoading && (
                <LoadingScreen screenType={LOADING} />
              )}
              {!isLoading && data.length === 0 ? (
                <LoadingScreen screenType={NO_RECORD_FOUND} />
              ) : null}
            </TableBody>
          </Table>
        </TableContainer>
      </div>
      {deleteDC && (
        <ConfirmationModal
          content={MESSAGES.DELETE_DC}
          open={deleteDC}
          handleClose={() => {
            setDeleteDC(false);
            setSelectedDC(null);
          }}
          performAction={() => {
            handleDeleteDC(selectedDC!);
            setDeleteDC(false);
            setSelectedDC(null);
          }}
          Id={selectedDC!.Id && (selectedDC!.Id as number)}
          btnOneText="CANCEL"
          btnTwoText="DELETE"
        />
      )}
      {showActivateDCAlert && (
        <ConfirmationModal
          content={MESSAGES.ARCHIVE_DC}
          open={selectedDeletedDC ? true : false}
          handleClose={() => {
            setSelectedDeletedDC(null);
            setShowActivateDCAlert(false);
          }}
          performAction={() => {
            activateDeletedDC(selectedDeletedDC!);
            setShowActivateDCAlert(false);
          }}
          Id={selectedDeletedDC!.Id && (selectedDeletedDC!.Id as number)}
          btnOneText={"CANCEL"}
          btnTwoText={"YES"}
        />
      )}
    </>
  );
};

export default DistributionCenterTable;
