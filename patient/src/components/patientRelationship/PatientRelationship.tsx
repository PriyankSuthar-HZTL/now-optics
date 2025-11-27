import style from "./PatientRelationship.module.scss";
import dynamic from "next/dynamic";
import { IconDTO } from "@root/host/src/types/IconSVG.types";
import React, { FunctionComponent, useEffect } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Tooltip,
  TableSortLabel,
} from "@mui/material";
import { RelationTableHeader } from "@/constants/patientRelationship.constants";
import EditIcon from "@root/assets/Images/icons/editIcon.svg";
import DeleteIcon from "@root/assets/Images/icons/deleteIcon.svg";
import Image from "next/image";
import dayjs from "dayjs";
import {
  DATE_FORMAT,
  LOADING,
  NO_RECORD_FOUND,
} from "@root/host/src/constants/common.constants";
import { CustomTablePaginationDTO } from "@root/host/src/types/customTablePagination.types";
import { Order } from "@/types/MyAccount.types";
import DeleteItemModal from "../common/deleteItemModal/DeleteItemModal";
import { tableQueryParams } from "@root/host/src/utils/getTableQueryParams";
import { getPatientRelationships } from "@/service/relationships.service";
import {
  PatientDataDTO,
  PatientRelationshipDTO,
  patientRelationshipType,
} from "@/types/Patient.types";
import { useSnackBar } from "../../contexts/Snackbar/SnackbarContext";
import { SNACKBAR_COLOR_TYPE } from "@root/host/src/constants/common.constants";
import { AlertColor } from "@mui/material";
import { ERROR_MESSAGE } from "@root/host/src/constants/auth.constants";
import { PrimaryModalDTO } from "@root/host/src/types/PrimaryModal.types";
import AddNewRelationModal from "./addNewRelationModal/AddNewRelationModal";
import { PatientType } from "@/types/demographics.types";
import { useRouter } from "next/router";
import { getPatient } from "@/service/demographics.service";
import commonStyle from "../../styles/Patient.module.scss";
import { TableFilterDTO } from "@root/host/src/types/TableFilter.types";
import useTableFilter from "@root/host/src/hooks/useTableFilter";
import { useAppSelector } from "@root/host/src/store/useStore";
import { Permission } from "@/constants/patient-permission.constant";
import { GetPermissionConfig } from "@root/host/src/config/permissionConfig";
import useAxiosLoader from "@/hooks/useAxiosLoader";
import { LoadingScreenPropsDTO } from "@root/host/src/types/loadingScreen.types";
import { isMaskedDOB } from "@root/host/src/utils/common.utils";

const IconSVG = dynamic(() => import("host/IconSVG"), {
  ssr: false,
}) as FunctionComponent<IconDTO>;

const CustomTablePagination = dynamic(
  () => import("host/CustomTablePagination"),
  {
    ssr: false,
  }
) as React.FunctionComponent<CustomTablePaginationDTO>;

const PrimaryModal = dynamic(() => import("host/PrimaryModal"), {
  ssr: false,
}) as FunctionComponent<PrimaryModalDTO>;

const TableFilter = dynamic(() => import("host/TableFilter"), {
  ssr: false,
}) as React.FunctionComponent<TableFilterDTO>;

const LoadingScreen = dynamic(() => import("host/LoadingScreen"), {
  ssr: false,
}) as React.FunctionComponent<LoadingScreenPropsDTO>;

const PatientRelationship = (props: PatientRelationshipDTO) => {
  const isLoading = useAxiosLoader();
  const [updateRelationShip, addRelationShip, deleteRelationShip] =
    useAppSelector((state) =>
      GetPermissionConfig({
        ...state,
        permissionName: Permission.RELATIONSHIP,
      })
    ) as boolean[];
  const isCDC = useAppSelector((state) => state.cdcView.data.isCDCView);
  const router = useRouter();
  const { id: patientId } = props.patientData;
  const { showSnackBar } = useSnackBar();
  const [page, setPage] = React.useState<number>(0);
  const [rowsPerPage, setRowsPerPage] = React.useState<number>(5);
  const [order, setOrder] = React.useState<Order | null>("desc");
  const [orderBy, setOrderBy] = React.useState<string | null>("Id");
  const [deleteModalOpen, setDeleteModalOpen] = React.useState(false);
  const [addNewRelationModal, setAddNewRelationModal] = React.useState(false);
  const [consentNotChange, setConsentNotChange] = React.useState(false);
  const [filters, setFilter] = React.useState("");

  const { anchorEl, filterOptions, filterOpen, activeFilter, methods } =
    useTableFilter(RelationTableHeader, (filters) => {
      setPage(0);
      setFilter(filters);
    });

  const [patientRelationshipData, setPatientRelationshipData] = React.useState<
    patientRelationshipType[]
  >([]);
  const [patientIdFromProps, setPatientIdFromProps] =
    React.useState<string>("");
  const [relationshipsCount, setRelationshipsCount] = React.useState<
    number | null
  >(null);
  const [rowDataForUnlink, setRowDataForUnlink] =
    React.useState<patientRelationshipType>();
  const [relatedPatientDataBySearch, setRelatedPatientDataBySearch] =
    React.useState<PatientType>();
  const [editRelationshipModalOpen, setEditRelationshipModalOpen] =
    React.useState(false);
  const [isAddEditRelationship, setIsAddEditRelationship] =
    React.useState(false);

  const getPatientData = async (patientIdForRoute: number) => {
    await getPatient(patientIdForRoute)
      .then((res) => {
        let patientDetails = res.data?.Result;
        let routeToPatientDetails: PatientDataDTO = {
          Id: patientDetails.Id,
          FirstName: patientDetails.FirstName,
          LastName: patientDetails.LastName,
          Email: patientDetails.Email,
          PhoneNumber: patientDetails.PrimaryPhoneNo.PhoneNumber,
          Dob: patientDetails.Dob,
          IsdCode: patientDetails.PrimaryPhoneNo.IsdCode,
        };
        router.push(
          {
            pathname: `/patient/${patientIdForRoute}`,
            query: { ...routeToPatientDetails },
          },
          `/patient/${patientIdForRoute}`
        );
      })
      .catch((err) => {
        showSnackBar(
          err.response
            ? err.response.data.Error.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };

  const handlePatientIdClickForRoute = (patientIdForRoute: number) => {
    getPatientData(patientIdForRoute);
  };

  const handleAddNewRelationClick = () => {
    setAddNewRelationModal(true);
  };

  const handleDeleteBtnClick = (e: any, row: patientRelationshipType) => {
    setRowDataForUnlink(row);
    setDeleteModalOpen(true);
  };

  const handleEditBtnClick = (e: any, row: patientRelationshipType) => {
    setRowDataForUnlink(row);
    setEditRelationshipModalOpen(true);
  };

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

  const getRelationshipGridData = (patientId: string) => {
    const params = tableQueryParams(page, rowsPerPage, order, orderBy);
    getPatientRelationships(patientId, params, filters)
      .then((res) => {
        const data = res?.data?.Result;
        setPatientRelationshipData(data?.Results);
        setRelationshipsCount(data?.RowCount);
      })
      .catch((err) => {
        showSnackBar(
          err.response
            ? err.response.data.Error.Message
            : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
          SNACKBAR_COLOR_TYPE.ERROR as AlertColor
        );
      });
  };

  useEffect(() => {
    setPatientIdFromProps(patientId);
  }, [patientId]);

  useEffect(() => {
    if (patientIdFromProps && patientIdFromProps !== "") {
      getRelationshipGridData(patientIdFromProps);
    }
  }, [
    page,
    rowsPerPage,
    order,
    orderBy,
    patientIdFromProps,
    consentNotChange,
    isAddEditRelationship,
    filters,
  ]);

  /**
   * Filter table header based on permission
   * @returns
   */
  const headers = () => {
    return RelationTableHeader.filter((header: any) => {
      if (header.id !== "action") {
        return header;
      } else if (
        header.id === "action" &&
        (updateRelationShip || deleteRelationShip) &&
        !isCDC
      ) {
        return header;
      }
    });
  };

  return (
    <div
      className={`cardSection ${commonStyle.patientPageContainer} ${style.relationshipContainer}`}
    >
      <div className={style.pageHeadingSection}>
        <div className={style.pageHeadingSection}>
          <h2 className="iris_table_heading">Relationships</h2>
          <div
            className={style.headingIcon}
            onClick={() => getRelationshipGridData(patientIdFromProps)}
          >
            <IconSVG
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="#7B7E7B"
              name="refresh_button"
            />
          </div>
        </div>
        {addRelationShip && !isCDC && (
          <button
            className={style.addNewRelationBtn}
            onClick={handleAddNewRelationClick}
            data-testid="add-new-relation-btn"
          >
            ADD NEW
          </button>
        )}
      </div>
      <div className="iris_table">
        <TableContainer sx={{ overflow: "auto" }}>
          <Table sx={{ minWidth: 500 }}>
            <TableHead>
              <TableRow>
                {headers().map((header, index) => (
                  <TableCell key={index} className="tableHeadContent">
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
                        <div
                          onClick={(e) =>
                            methods?.handleFilterClick(e, header, index)
                          }
                          className={style.headerIcon}
                          data-testid={`filter-icon-${header.id}`}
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
              {patientRelationshipData?.map((row, index) => {
                return (
                  <TableRow key={index}>
                    <TableCell
                      className={`tableRowContent ${style.idLinkStyle}`}
                      data-testid={`rowData-relatedPatientId-${row?.Id}`}
                    >
                      <span
                        className={style.viewImageStyle}
                        onClick={() =>
                          handlePatientIdClickForRoute(row.RelatedPatientId)
                        }
                      >
                        {row.RelatedPatientId}
                      </span>
                    </TableCell>
                    <TableCell
                      className="tableRowContent"
                      data-testid={`rowData-name-${row?.Id}`}
                    >
                      {row.Name}
                    </TableCell>
                    <TableCell
                      className="tableRowContent"
                      data-testid={`rowData-relation-${row?.Id}`}
                    >
                      {row.Relation}
                    </TableCell>
                    <TableCell
                      className="tableRowContent"
                      data-testid={`rowData-date-${row?.Id}`}
                    >
                      { isMaskedDOB(row.Date) ? '**/**/****' :dayjs(row.Date).format(DATE_FORMAT)}
                    </TableCell>
                    {(updateRelationShip || deleteRelationShip) && !isCDC && (
                      <TableCell className="tableRowContent">
                        <div className="actionIconWrapper">
                          {updateRelationShip && (
                            <Tooltip title="Edit">
                              <Image
                                src={EditIcon}
                                alt="Edit"
                                height={24}
                                width={24}
                                className={style.viewImageStyle}
                                data-testid={`edit-action-${row?.Id}`}
                                onClick={(e) => handleEditBtnClick(e, row)}
                              />
                            </Tooltip>
                          )}
                          {deleteRelationShip && (
                            <Tooltip title="Delete">
                              <Image
                                src={DeleteIcon}
                                alt="delete"
                                height={20}
                                width={16}
                                className={style.delImageStyle}
                                data-testid={`delete-action-${row?.Id}`}
                                onClick={(e) => handleDeleteBtnClick(e, row)}
                              />
                            </Tooltip>
                          )}
                        </div>
                      </TableCell>
                    )}
                  </TableRow>
                );
              })}
              {patientRelationshipData?.length === 0 && isLoading && (
                <LoadingScreen screenType={LOADING} />
              )}
              {!isLoading && patientRelationshipData?.length === 0 ? (
                <LoadingScreen screenType={NO_RECORD_FOUND} />
              ) : null}
            </TableBody>
          </Table>
        </TableContainer>
        {relationshipsCount ? (
          <CustomTablePagination
            dataCount={relationshipsCount}
            page={page}
            setPage={setPage}
            setRowsPerPage={rowsPerPageChange}
            rowsPerPage={rowsPerPage}
          />
        ) : null}
        {anchorEl ? (
          <TableFilter
            open={filterOpen}
            anchorEl={anchorEl}
            handleClose={methods?.handleFilterClose}
            options={filterOptions}
            filterStateValues={activeFilter}
            setFilterStateValues={methods.setFilterStateValue}
            handleFilterClear={methods.handleFilterClear}
          />
        ) : null}
      </div>
      {deleteModalOpen && (
        <DeleteItemModal
          deleteModalOpen={deleteModalOpen}
          setDeleteModalOpen={setDeleteModalOpen}
          rowDataForUnlink={rowDataForUnlink}
          patientId={patientIdFromProps}
          setPatientId={setPatientIdFromProps}
          isAddEditRelationship={isAddEditRelationship}
          setIsAddEditRelationship={setIsAddEditRelationship}
          deleteFromTableName="Relationship"
        />
      )}
      {addNewRelationModal && (
        <PrimaryModal
          modalOpen={addNewRelationModal}
          setModalOpen={setAddNewRelationModal}
          modalInner={
            <AddNewRelationModal
              setAddNewRelationModal={setAddNewRelationModal}
              patientId={patientIdFromProps}
              setPatientId={setPatientIdFromProps}
              patientData={props.patientData}
              relatedPatientDataBySearch={relatedPatientDataBySearch}
              setRelatedPatientDataBySearch={setRelatedPatientDataBySearch}
              setConsentNotChange={setConsentNotChange}
              consentNotChange={consentNotChange}
              isAddEditRelationship={isAddEditRelationship}
              setIsAddEditRelationship={setIsAddEditRelationship}
            />
          }
          cstmStyle={"patientRelationshipAddNewRelationModal"}
        />
      )}
      {editRelationshipModalOpen && (
        <PrimaryModal
          modalOpen={editRelationshipModalOpen}
          setModalOpen={setEditRelationshipModalOpen}
          modalInner={
            <AddNewRelationModal
              setAddNewRelationModal={setEditRelationshipModalOpen}
              rowDataForEdit={rowDataForUnlink}
              patientId={patientIdFromProps}
              setPatientId={setPatientIdFromProps}
              relatedPatientDataBySearch={relatedPatientDataBySearch}
              setRelatedPatientDataBySearch={setRelatedPatientDataBySearch}
              patientData={props.patientData}
              setIsAddEditRelationship={setIsAddEditRelationship}
              isAddEditRelationship={isAddEditRelationship}
            />
          }
          cstmStyle={"patientRelationshipEditRelationModal"}
        />
      )}
    </div>
  );
};

export default PatientRelationship;
