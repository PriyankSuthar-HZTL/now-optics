import {
  Box,
  Button,
  Checkbox,
  FormControlLabel,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TableSortLabel,
  Typography,
} from "@mui/material";
import style from "./CptCodeMapping.module.scss";
import {
  cptCodeMappingTableHeader,
  links,
} from "../../constants/cptCodeMapping.constants";
import dynamic from "next/dynamic";
import { FunctionComponent, useState } from "react";
import { BreadcrumbProps } from "../../../../host/src/types/Breadcrumb.types";
import { IconDTO } from "../../../../host/src/types/IconSVG.types";
import Image from "next/image";
import { CptCodeMappingTableMock } from "../../mocks/cptCodeMapping.mocks";
import {
  CptCodeMappingDataDTO,
  CptCodeMappingTableHeaderDTO,
} from "../../types/cptCodeMapping.types";
import deleteIcon from "../../../../assets/Images/icons/deleteIcon.svg";
import editIcon from "../../../../assets/Images/icons/editIcon.svg";
import { PrimaryModalDTO } from "../../../../host/src/types/PrimaryModal.types";
import AddNewCptCodeMapping from "./AddNewCptCodeMapping/AddNewCptCodeMapping";

const Breadcrumb = dynamic(() => import("host/Breadcrumb"), {
  ssr: false,
}) as FunctionComponent<BreadcrumbProps>;

const IconSVG = dynamic(() => import("host/IconSVG"), {
  ssr: false,
}) as React.FunctionComponent<IconDTO>;

const PrimaryModal = dynamic(() => import("host/PrimaryModal"), {
  ssr: false,
}) as FunctionComponent<PrimaryModalDTO>;

function CptCodeMapping() {
  const [addNewCptCodeMapping, setAddNewCptCodeMapping] = useState(false);
  const handleAddNewCptCodeMappingModalOpen = () =>
    setAddNewCptCodeMapping(true);

  return (
    <Box className={style.cptCodeMappingWrapper}>
      <Breadcrumb links={links} />
      <Box className={style.cptCodeMappingContainer}>
        <Box className={style.tableContainer}>
          <Box className={style.cptCodeMappingHeader}>
            <Box className={style.headerLeft}>
              <Typography className={style.cptCodeMappingHeading}>
                CPT Code Mapping
              </Typography>
              <Button className={`${style.reloadButton} reloadButton`}>
                <IconSVG
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="#7B7E7B"
                  name="refresh_button"
                />
              </Button>
            </Box>
            <Box className={style.headerRight}>
              <FormControlLabel
                className={style.viewDeactivatedRecordsCheckBoxLabel}
                control={
                  <Checkbox className={style.viewDeactivatedRecordsCheckBox} />
                }
                label={
                  <span
                    className={style.viewDeactivatedRecordsCheckBoxLabelText}
                  >
                    View Deactivated
                  </span>
                }
              />
              <Button
                className={style.addButton}
                data-testid="add-new-cpt-code-mapping-modal-open-button"
                onClick={handleAddNewCptCodeMappingModalOpen}
              >
                ADD NEW
              </Button>
              <PrimaryModal
                cstmStyle={"managedCareAddNewCptCodeMappingModal"}
                modalOpen={addNewCptCodeMapping}
                setModalOpen={setAddNewCptCodeMapping}
                modalInner={
                  <AddNewCptCodeMapping
                    setModalOpen={setAddNewCptCodeMapping}
                  />
                }
              />
            </Box>
          </Box>
          <Box className={style.cptCodeMappingBody}>
            <div className="iris_table">
              <TableContainer sx={{ overflow: "scroll" }}>
                <Table sx={{ minWidth: 500 }}>
                  <TableHead>
                    <TableRow>
                      {cptCodeMappingTableHeader.map(
                        (
                          header: CptCodeMappingTableHeaderDTO,
                          index: number
                        ) => (
                          <TableCell key={index} className="tableHeadContent">
                            <div
                              className={`${style.cptCodeMappingTableTextIconWrapper} textIconWrapper`}
                            >
                              <div
                                className={`${style.cptCodeMappingTableHeadIcons} tableHeadIcons`}
                              >
                                {header.sorting ? (
                                  <div
                                    data-testid={`sort-click-${header.label}`}
                                  >
                                    <TableSortLabel
                                      // TODO - Once sort functionality added un-comment the below
                                      // active={orderBy === header.label}
                                      // direction={
                                      //   orderBy === header.label ? order : "asc"
                                      // }
                                    >
                                      <span className="tableHeadText">
                                        {header.label}
                                      </span>
                                    </TableSortLabel>
                                  </div>
                                ) : <span className="tableHeadText">
                                      {header.label}
                                    </span>}
                              </div>
                            </div>
                          </TableCell>
                        )
                      )}
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {CptCodeMappingTableMock.map(
                      (row: CptCodeMappingDataDTO, index: number) => {
                        return (
                          <TableRow key={index}>
                            <TableCell className="tableRowContent">
                              {row.carrier}
                            </TableCell>
                            <TableCell className="tableRowContent">
                              {row.plan}
                            </TableCell>
                            <TableCell className="tableRowContent">
                              {row.productType}
                            </TableCell>
                            <TableCell className="tableRowContent">
                              {row.cptCode}
                            </TableCell>
                            <TableCell className="tableRowContent">
                              {row.billingCptCode}
                            </TableCell>
                            <TableCell className="tableRowContent">
                              {row.billingModifier}
                            </TableCell>
                            <TableCell className="tableRowContent">
                              {row.action && (
                                <div
                                  className={
                                    style.cptCodeMappingTableActionButtonContainer
                                  }
                                >
                                  <Button>
                                    <Image
                                      src={editIcon}
                                      width={19}
                                      height={20}
                                      alt={""}
                                    />
                                  </Button>
                                  <Button>
                                    <Image
                                      src={deleteIcon}
                                      width={19}
                                      height={20}
                                      alt={""}
                                    />
                                  </Button>
                                </div>
                              )}
                            </TableCell>
                          </TableRow>
                        );
                      }
                    )}
                  </TableBody>
                </Table>
              </TableContainer>
            </div>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}

export default CptCodeMapping;
