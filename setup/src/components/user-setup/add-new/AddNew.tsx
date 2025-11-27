import {
  Box,
  Button,
  Card,
  CardContent,
  CardHeader,
  Checkbox,
  Collapse,
  FormControlLabel,
  Grid,
  InputLabel,
  MenuItem,
  Select,
  TextField,
  Typography,
  AlertColor,
  FormHelperText,
  Autocomplete,
} from "@mui/material";
import style from "./AddNew.module.scss";
import dynamic from "next/dynamic";
import { IconDTO } from "../../../../../host/src/types/IconSVG.types";

import { useEffect, useState } from "react";
import arrowDown from "../../../../../assets/Images/icons/arrow-down.svg";
import Image from "next/image";
import DoctorInformationTable from "./DoctorInformationTable/DoctorInformationTable";
import {
  DefaultFormData,
  DefaultDoctorFormData,
  DefaultFormDataError,
  FormConstants,
  SetupUserConstants,
  PsDefaultFormData,
} from "@/constants/user.constants";
import {
  AddUserTableContentDTO,
  CommonDropdownDTO,
  FormDataUserSetupDTO,
  SelectOptionDTO,
  FormDataDoctorDTO,
  UserSetupFormDataErrorDTO,
  SelectOption,
  PsFormDataUserSetupDTO,
  FormDataUserSetupUpdateDTO,
  FormDataUserSetupUpdateAvailablityDTO,
  PsFormDataDoctorStorePayInfosDTO,
  PsFormDataDoctorLicensesDTO,
} from "@/types/userSetup.types";
import MultiSelect from "@/components/common/multiselect/MultiSelect";
import AddUserTabPanel from "@/components/common/addUserTabPanel/AddUserTabPanel";
import { PrimaryModalDTO } from "@root/host/src/types/PrimaryModal.types";
import AddLicenseModal from "./addLicense/AddLicenseModal";

import {
  GetCompanyDropdown,
  GetStoreDropdown,
  GetDistrictDropdown,
  GetCommunicationType,
} from "../../../../../host/src/service/common.service";
import { GetAllRoles } from "@/service/setup.service";

import {
  GetUserTypesDropdownApi,
  AddUserSetupApi,
  GetUserSetupDetailByIDApi,
  PutUserSetupBasicInfoApi,
  PutUserSetupAvailablityInfoApi,
} from "@/service/userSetup.service";
import { AddPayInformationArrayDTO } from "@/types/PayInformation.types";
import { getPayInformationPayload } from "@/utils/helper";
import { VALID_EMAIL } from "../../../../../host/src/constants/regex.constants";
import { ERROR_MESSAGE } from "../../../../../host/src/constants/auth.constants";
import { useSnackBar } from "@/contexts/Snackbar/SnackbarContext";
import {
  SNACKBAR_COLOR_TYPE,
  isAlphaNumeric,
  isNameValidRegex,
  middleNameRegex,
  npiNumberRegex,
} from "../../../../../host/src/constants/common.constants";
const IconSVG = dynamic(() => import("Host/IconSVG"), {
  ssr: false,
}) as React.FunctionComponent<IconDTO>;

const PrimaryModal = dynamic(() => import("Host/PrimaryModal"), {
  ssr: false,
}) as React.FunctionComponent<PrimaryModalDTO>;
import UpdateConfirmationCard from "./UpdateConfirmationCard/UpdateConfirmationCard";
function AddNew(props: {
  setModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
  getAddUpdateStatus: string;
  getUserId: string | number;
  setIsReload: React.Dispatch<React.SetStateAction<boolean>>;
  isReload: boolean;
  shouldEditBasicAvailability: boolean;
  shouldEditBasicInfo: boolean;
}) {
  const { showSnackBar } = useSnackBar();
  const [getDoctorInformation, setDoctorInformation] = useState<
    AddUserTableContentDTO[]
  >([]);
  const [claimHeaderOpen, setClaimHeaderOpen] = useState(false);

  const [storeSelectData, setStoreSelectData] = useState<SelectOption[]>([]);
  const [companySelectData, setCompanySelectData] = useState<SelectOption[]>(
    []
  );
  const [districtSelectData, setDistrictSelectData] = useState<SelectOption[]>(
    []
  );
  const [rolesSelectData, setRolesSelectData] = useState<SelectOption[]>([]);

  const [addCheckOrPaymentInfoOpen, setAddCheckOrPaymentInfoOpen] =
    useState(true);
  const [getALModalOpen, setALModalOpen] = useState(false);
  const handleClose = () => props.setModalOpen(false);
  const [getDoctorLicenseType, setDoctorLicenseType] = useState<
    CommonDropdownDTO[]
  >([]);
  const [getDoctorLicenseCode, setDoctorLicenseCode] = useState<
    CommonDropdownDTO[]
  >([]);
  const [getDoctorLicenseNumber, setDoctorLicenseNumber] = useState<string>("");
  const [getDoctorLicenseId, setDoctorLicenseId] = useState<string>("");

  const [companySelectOptions, setCompanySelectOptions] = useState<
    SelectOption[]
  >([]);
  const [storeOptions, setStoreOptions] = useState<SelectOption[]>([]);
  const [defaultStoreOptions, setDefaultStoreOptions] = useState<SelectOption[]>([]);
  const [districtSelectOptions, setDistrictSelectOptions] = useState<
    SelectOption[]
  >([]);
  const [rolesSelectOptions, setRolesSelectOptions] = useState<SelectOption[]>(
    []
  );
  const [doctorTypeOptions, setDoctorTypeOptions] = useState<SelectOption[]>(
    []
  );
  const [userTypeOptions, setUserTypeOptions] = useState<SelectOption[]>([]);

  const [getFormData, setFormData] =
    useState<FormDataUserSetupDTO>(DefaultFormData);
  
  const [getFormDataPS, setFormDataPS] =
    useState<PsFormDataUserSetupDTO>(PsDefaultFormData);
  
  const [doctoreFormData, setDoctoreFormData] = useState<FormDataDoctorDTO>(
    DefaultDoctorFormData
  );
  const [payinformationArray, setPayinformationArray] = useState<
    AddPayInformationArrayDTO[]
  >([]);
  const [formValuesError, setFormValuesError] =
    useState<UserSetupFormDataErrorDTO>(DefaultFormDataError);
  const [getTabStatus, setTabStatus] = useState<number>(0);
  const [getUpdateConfirmationModalOpen, setUpdateConfirmationModalOpen] =
    useState<boolean>(false);
  const [
    getUpdateConfirmationModalOpenStatus,
    setUpdateConfirmationModalOpenStatus,
  ] = useState<boolean>(false);
  const [getUpdateCO, setUpdateCO] = useState<boolean>(false);
  const [getRolesText, setRolesText] = useState<string>("");
  const [defaultStoreText, setDefaultStoreText] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  const [defaultStore, setDefaultStore] = useState<SelectOption>();

  const handleClaimHeaderToggle = () => setClaimHeaderOpen(!claimHeaderOpen);
  const handleAddCheckOrPaymentInfoToggle = () =>
    setAddCheckOrPaymentInfoOpen(!addCheckOrPaymentInfoOpen);

  const _isDoctorInformation =
    userTypeOptions?.filter(
      (obj: SelectOptionDTO) =>
        obj.Id === getFormData.userTypeId &&
        obj.IsDoctorLicenseAndPayInfoRequired
    )?.length !== 0
      ? true
      : false;
  const _isVirtualOpticianUserType = () => {
    if (userTypeOptions) {
      const VirtualOpticianCode = userTypeOptions.find(
        (userType) => userType.Id === getFormData.userTypeId
      )?.Code;
      return VirtualOpticianCode === "VO";
    } else {
      return false;
    }
  };

  const handleChangeMultiselectDropDown = (
    newValue: SelectOption[],
    keyName: string
  ) => {
    switch (keyName) {
      case "role":
        setRolesSelectData(newValue);
        getBasicInformationFormData(
          newValue?.map((obj) => obj.Id),
          "userRoleMappings"
        );
        break;
      case "store":
        setStoreSelectData(newValue);
        getBasicInformationFormData(
          newValue?.map((obj) => obj.Id),
          "userStoreAvailabilities"
        );
        break;
      case "company_type":
        setCompanySelectData(newValue);
        getBasicInformationFormData(
          newValue?.map((obj) => obj.Id),
          "userCompanyCategoryAvailabilities"
        );
        break;
      case "district":
        setDistrictSelectData(newValue);
        getBasicInformationFormData(
          newValue?.map((obj) => obj.Id),
          "userStoreDistrictAvailabilities"
        );
        break;
    }
  };

  useEffect(() => {
    if (getDoctorLicenseNumber !== "" || getDoctorLicenseId !== "") {
      setALModalOpen(true);
    }
  }, [getDoctorLicenseNumber, getDoctorLicenseId]);

  useEffect(() => {
    if (getALModalOpen === false) {
      setDoctorLicenseNumber("");
      setDoctorLicenseId("");
    }
  }, [getALModalOpen]);

  const getAvailablity = async () => {
    const result = await Promise.all([
      GetCompanyDropdown(),

      GetDistrictDropdown(),
      GetAllRoles(),
      GetCommunicationType("DoctorType"),
      GetUserTypesDropdownApi(),
    ]);
    setCompanySelectOptions(result[0].data.Result);

    setDistrictSelectOptions(result[1].data.Result);
    setRolesSelectOptions(result[2].data.Result);
    setDoctorTypeOptions(result[3].data.Result);
    setUserTypeOptions(result[4].data.Result);
  };
  useEffect(() => {
    getAvailablity();
  }, []);

  useEffect(() => {
    
    if (props.getUserId !== 0) {
      
      if (props.shouldEditBasicInfo && !props.shouldEditBasicAvailability) {
        
        setAddCheckOrPaymentInfoOpen(addCheckOrPaymentInfoOpen);
      } else if (
        props.shouldEditBasicAvailability &&
        !props.shouldEditBasicInfo
      ) {
        
        setAddCheckOrPaymentInfoOpen(!addCheckOrPaymentInfoOpen);
      }
    }
  }, []);

  useEffect(() => {
    if (getRolesText.length >= 3) {
      setLoading(true);
      GetStoreDropdown(getRolesText)
        .then((res) => {
          setStoreOptions(res.data.Result);
          setLoading(false);
        })
        .catch((err) => {
          setLoading(false);
          showSnackBar(
            err.response
              ? err?.response?.data?.Error?.Message
              : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
            SNACKBAR_COLOR_TYPE.ERROR as AlertColor
          );
        });
    }
  }, [getRolesText]);

  useEffect(() => {
    if (defaultStoreText && (defaultStoreText.length >= 3)) {
      setLoading(true);
      GetStoreDropdown(defaultStoreText)
        .then((res) => {
          setDefaultStoreOptions(res.data.Result);
          setLoading(false);
        })
        .catch((err) => {
          setLoading(false);
          showSnackBar(
            err.response
              ? err?.response?.data?.Error?.Message
              : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
            SNACKBAR_COLOR_TYPE.ERROR as AlertColor
          );
        });
    } else {
      setDefaultStore(undefined);
      getBasicInformationFormData(
        undefined,
        "DefaultStore"
      )

    }
  }, [defaultStoreText]);

  useEffect(() => {
    let object = {};
    
    if (
      props.getAddUpdateStatus === SetupUserConstants.ADD_UPDATE_STATUS.UPDATE
    ) {
      
      GetUserSetupDetailByIDApi(props.getUserId)
        .then((res: any) => {
          setFormDataPS(res.data.Result);
          const _getFormDataPS = res.data.Result;
          let _formData: any = { ...getFormData };
          _formData = {
            id: _getFormDataPS?.Id,
            firstName: _getFormDataPS?.FirstName,
            middleName: _getFormDataPS?.MiddleName,
            lastName: _getFormDataPS?.LastName,
            email: _getFormDataPS?.Email.trim(),
            payrollId: _getFormDataPS?.PayrollId,
            isLocked: _getFormDataPS?.IsLocked,
            isPresaleDiscountAllowed: _getFormDataPS?.IsPresaleDiscountAllowed,
            isWriteOffAllowed: _getFormDataPS?.IsWriteOffAllowed,
            userTypeId: _getFormDataPS?.UserTypeId,
            userRoleMappings: _getFormDataPS?.UserRoleMappings,
            userStoreAvailabilities:
              _getFormDataPS?.UserStoreAvailabilities.map(
                (obj: SelectOption) => obj.Id
              ),
            userCompanyCategoryAvailabilities:
              _getFormDataPS?.UserCompanyCategoryAvailabilities,
            userStoreDistrictAvailabilities:
              _getFormDataPS?.UserStoreDistrictAvailabilities,
           DefaultStore: _getFormDataPS?.DefaultStore?.Id,
            doctor: {
              doctorTypeId: _getFormDataPS?.Doctor?.DoctorTypeId,
              npinumber: _getFormDataPS?.Doctor?.Npinumber,
              doctorLicenses: _getFormDataPS?.Doctor?.DoctorLicenses,
              doctorStorePayInfos: _getFormDataPS?.Doctor?.DoctorStorePayInfos,
              doctorId: _getFormDataPS?.Doctor?.DoctorId,
            },
          };
          setFormValuesError({
            firstName: {
              value: _getFormDataPS?.FirstName,
              error: false,
              errorMessage: FormConstants.ERROR.FIRST_NAME,
            },
            lastName: {
              value: _getFormDataPS?.LastName,
              error: false,
              errorMessage: FormConstants.ERROR.LAST_NAME,
            },
            email: {
              value: _getFormDataPS?.Email.trim(),
              error: false,
              errorMessage: FormConstants.ERROR.EMAIL,
            },
            payrollId: {
              value: _getFormDataPS?.PayrollId,
              error: false,
              errorMessage: FormConstants.ERROR.PAYROLL_ID,
            },
            userTypeId: {
              value: (_getFormDataPS?.UserTypeId as number) || "",
              error: false,
              errorMessage: FormConstants.ERROR.USER_TYPE_ID,
            },
            doctorTypeId: {
              value: _getFormDataPS?.Doctor?.DoctorTypeId || "",
              error: false,
              errorMessage: FormConstants.ERROR.DOCTOR_TYPE_ID,
            },
            npinumber: {
              value: _getFormDataPS?.Doctor?.Npinumber || "",
              error: false,
              errorMessage: FormConstants.ERROR.NPI_NUMBER,
            },
            DefaultStore: {
              value: _getFormDataPS?.DefaultStore?.Id || "",
              error: false,
              errorMessage:"",
            },
          });

          let _rolesSelectData = rolesSelectOptions?.filter(
            (obj: SelectOption) => {
              for (
                let i = 0;
                i < _getFormDataPS?.UserRoleMappings?.length;
                i++
              ) {
                if (_getFormDataPS?.UserRoleMappings[i] === obj.Id) {
                  return obj.Id;
                }
              }
            }
          );
          setRolesSelectData(_rolesSelectData);

          setStoreSelectData(_getFormDataPS?.UserStoreAvailabilities);
          setStoreOptions(_getFormDataPS?.UserStoreAvailabilities);
          let _companySelectData = companySelectOptions?.filter(
            (obj: SelectOption) => {
              for (
                let i = 0;
                i < _getFormDataPS?.UserCompanyCategoryAvailabilities?.length;
                i++
              ) {
                if (
                  _getFormDataPS?.UserCompanyCategoryAvailabilities[i] ===
                  obj.Id
                ) {
                  return obj.Id;
                }
              }
            }
          );
          setCompanySelectData(_companySelectData);

          let _districtSelectData = districtSelectOptions?.filter(
            (obj: SelectOption) => {
              for (
                let i = 0;
                i < _getFormDataPS?.UserStoreDistrictAvailabilities?.length;
                i++
              ) {
                if (
                  _getFormDataPS?.UserStoreDistrictAvailabilities[i] === obj.Id
                ) {
                  return obj.Id;
                }
              }
            }
          );
          setDistrictSelectData(_districtSelectData);

          let _doctoreFormData: FormDataDoctorDTO = { ...doctoreFormData };
          _doctoreFormData = {
            doctorTypeId: _getFormDataPS?.Doctor?.DoctorTypeId,
            npinumber: _getFormDataPS?.Doctor?.Npinumber,
            doctorLicenses:
              _getFormDataPS.Doctor?.DoctorLicenses !== undefined
                ? _getFormDataPS.Doctor.DoctorLicenses?.map(
                    (obj: PsFormDataDoctorLicensesDTO) => {
                      return {
                        id: obj.Id,
                        doctorId: obj.DoctorId,
                        licenseNumber: obj.LicenseNumber,
                        licenseTypeId: obj.LicenseTypeId,
                        expirationDate: obj.ExpirationDate,
                        licenseCodeId: obj.LicenseCodeId,
                        isOnlineVerified: obj.IsOnlineVerified,
                      };
                    }
                  )
                : [],
            doctorStorePayInfos:
              _getFormDataPS?.Doctor?.DoctorStorePayInfos !== undefined
                ? _getFormDataPS?.Doctor?.DoctorStorePayInfos?.map(
                    (obj: PsFormDataDoctorStorePayInfosDTO) => {
                      return {
                        storeId: obj.StoreId,
                        doctorDeptId: obj.DoctorDeptId,
                        payRateTypeId: obj.PayRateTypeId,
                        payRate: obj.PayRate,
                        bonusRatePerExam: obj.BonusRatePerExam,
                        bonusExamLimit: obj.BonusExamLimit,
                        mrsexamPayRate: obj.MrsexamPayRate,
                        mrsexamAuditRate: obj.MrsexamAuditRate,
                        mrsexamrateWhenAudited: obj.MrsexamrateWhenAudited,
                        startDate: obj.StartDate,
                        dayOfWeek: obj.DayOfWeek,
                        clexamPayrate: obj.ClexamPayrate,
                        doctorId: obj.DoctorId,
                        id: obj.Id,
                      };
                    }
                  )
                : [],
            doctorId: _getFormDataPS?.Doctor?.DoctorId,
          };
          setDoctoreFormData(_doctoreFormData);
          setFormData(_formData);
          if(_getFormDataPS?.DefaultStore) {
            setDefaultStore(_getFormDataPS?.DefaultStore);
            setDefaultStoreText(_getFormDataPS?.DefaultStore?.Code);
          }
        })
        .catch((err) => {
          showSnackBar(
            err.response
              ? err?.response?.data?.Error?.Message
              : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
            SNACKBAR_COLOR_TYPE.ERROR as AlertColor
          );
        });
    }
  }, [props.getAddUpdateStatus]);

  useEffect(() => {
    if (
      props.getAddUpdateStatus === SetupUserConstants.ADD_UPDATE_STATUS.UPDATE
      && getFormDataPS?.Id !== undefined 
    ) {
      let _formData: any = { ...getFormData };

      _formData = {
        id: getFormDataPS?.Id,
        firstName: getFormDataPS?.FirstName,
        middleName: getFormDataPS?.MiddleName,
        lastName: getFormDataPS?.LastName,
        email: getFormDataPS?.Email.trim(),
        payrollId: getFormDataPS?.PayrollId,
        isLocked: getFormDataPS?.IsLocked,
        isPresaleDiscountAllowed: getFormDataPS?.IsPresaleDiscountAllowed,
        isWriteOffAllowed: getFormDataPS?.IsWriteOffAllowed,
        userTypeId: getFormDataPS?.UserTypeId,
        userRoleMappings: getFormDataPS?.UserRoleMappings,
        userStoreAvailabilities: getFormDataPS?.UserStoreAvailabilities?.map(
          (obj: SelectOption) => obj?.Id
        ),
        userCompanyCategoryAvailabilities:
          getFormDataPS?.UserCompanyCategoryAvailabilities,
        userStoreDistrictAvailabilities:
          getFormDataPS?.UserStoreDistrictAvailabilities,
        doctor: {
          doctorTypeId: getFormDataPS?.Doctor?.DoctorTypeId,
          npinumber: getFormDataPS?.Doctor?.Npinumber,
          doctorLicenses: getFormDataPS?.Doctor?.DoctorLicenses,
          doctorStorePayInfos: getFormDataPS?.Doctor?.DoctorStorePayInfos,
          doctorId: getFormDataPS?.Doctor?.DoctorId,
        },
      };
      
      setFormValuesError({
        firstName: {
          value: getFormDataPS?.FirstName,
          error: false,
          errorMessage: FormConstants.ERROR.FIRST_NAME,
        },
        lastName: {
          value: getFormDataPS?.LastName,
          error: false,
          errorMessage: FormConstants.ERROR.LAST_NAME,
        },
        email: {
          value: getFormDataPS?.Email.trim(),
          error: false,
          errorMessage: FormConstants.ERROR.EMAIL,
        },
        payrollId: {
          value: getFormDataPS?.PayrollId,
          error: false,
          errorMessage: FormConstants.ERROR.PAYROLL_ID,
        },
        userTypeId: {
          value: (getFormDataPS?.UserTypeId as number) || "",
          error: false,
          errorMessage: FormConstants.ERROR.USER_TYPE_ID,
        },
        doctorTypeId: {
          value: getFormDataPS?.Doctor?.DoctorTypeId || "0",
          error: false,
          errorMessage: FormConstants.ERROR.DOCTOR_TYPE_ID,
        },
        npinumber: {
          value: getFormDataPS?.Doctor?.Npinumber || "",
          error: false,
          errorMessage: FormConstants.ERROR.NPI_NUMBER,
        },
        DefaultStore: {
          value: getFormDataPS?.DefaultStore|| "",
          error: false,
          errorMessage: "",
        },
      });

      let _rolesSelectData = rolesSelectOptions?.filter((obj: SelectOption) => {
        for (let i = 0; i < getFormDataPS?.UserRoleMappings?.length; i++) {
          if (getFormDataPS?.UserRoleMappings[i] === obj.Id) {
            return obj.Id;
          }
        }
      });
      setRolesSelectData(_rolesSelectData);

      let _companySelectData = companySelectOptions?.filter(
        (obj: SelectOption) => {
          for (
            let i = 0;
            i < getFormDataPS?.UserCompanyCategoryAvailabilities?.length;
            i++
          ) {
            if (
              getFormDataPS?.UserCompanyCategoryAvailabilities[i] === obj.Id
            ) {
              return obj.Id;
            }
          }
        }
      );
      setCompanySelectData(_companySelectData);

      let _districtSelectData = districtSelectOptions?.filter(
        (obj: SelectOption) => {
          for (
            let i = 0;
            i < getFormDataPS?.UserStoreDistrictAvailabilities?.length;
            i++
          ) {
            if (getFormDataPS?.UserStoreDistrictAvailabilities[i] === obj.Id) {
              return obj.Id;
            }
          }
        }
      );
      setDistrictSelectData(_districtSelectData);

      let _doctoreFormData: FormDataDoctorDTO = { ...doctoreFormData };
      _doctoreFormData = {
        doctorTypeId: getFormDataPS?.Doctor?.DoctorTypeId,
        npinumber: getFormDataPS?.Doctor?.Npinumber,
        doctorLicenses:
          getFormDataPS.Doctor?.DoctorLicenses !== undefined
            ? getFormDataPS.Doctor.DoctorLicenses.map((obj) => {
                return {
                  id: obj.Id,
                  doctorId: obj.DoctorId,
                  licenseNumber: obj.LicenseNumber,
                  licenseTypeId: obj.LicenseTypeId,
                  expirationDate: obj.ExpirationDate,
                  licenseCodeId: obj.LicenseCodeId,
                  isOnlineVerified: obj.IsOnlineVerified,
                };
              })
            : [],
        doctorStorePayInfos:
          getFormDataPS?.Doctor?.DoctorStorePayInfos !== undefined
            ? getFormDataPS?.Doctor?.DoctorStorePayInfos.map((obj) => {
                return {
                  storeId: obj.StoreId,
                  doctorDeptId: obj.DoctorDeptId,
                  payRateTypeId: obj.PayRateTypeId,
                  payRate: obj.PayRate,
                  bonusRatePerExam: obj.BonusRatePerExam,
                  bonusExamLimit: obj.BonusExamLimit,
                  mrsexamPayRate: obj.MrsexamPayRate,
                  mrsexamAuditRate: obj.MrsexamAuditRate,
                  mrsexamrateWhenAudited: obj.MrsexamrateWhenAudited,
                  startDate: obj.StartDate,
                  dayOfWeek: obj.DayOfWeek,
                  clexamPayrate: obj.ClexamPayrate,
                  doctorId: obj.DoctorId,
                  id: obj.Id,
                };
              })
            : [],
        doctorId: getFormDataPS?.Doctor?.DoctorId,
      };
      setDoctoreFormData(_doctoreFormData);
      setFormData(_formData);
    }
  }, [getFormDataPS, rolesSelectOptions]);

  const getBasicInformationFormData = (
    value: string | null | boolean | number | [] | unknown,
    key: string = ""
  ) => {
    let _formData: any = { ...getFormData };
    if (
      (key !== "" && value !== "") ||
      value !== null ||
      value !== false ||
      value !== 0
    ) {
      _formData[key] = value;
      switch (key) {
        case "firstName":
        case "lastName":
        case "email":
        case "payrollId":
          handleChangeFormError(key, value);
          break;
        case "userTypeId":
          setFormValuesError({
            ...formValuesError,
            userTypeId: {
              value: value as number,
              error: false,
              errorMessage: FormConstants.ERROR.USER_TYPE_ID,
            },
          });
          _formData["doctor"] = {
            doctorTypeId: "0",
            npinumber: "",
            doctorLicenses: [],
            doctorStorePayInfos: [],
            doctorId: "",
          };
          setFormDataPS({
            ...getFormDataPS,
            UserTypeId: value as number,
            Doctor: {
              DoctorTypeId: "0",
              Npinumber: "",
              DoctorLicenses: [],
              DoctorStorePayInfos: [],
              DoctorId: 0,
            },
          });
          setDoctoreFormData(DefaultDoctorFormData);
          handleChangeFormError(key, value);

          if (
            props.getAddUpdateStatus ===
              SetupUserConstants.ADD_UPDATE_STATUS.UPDATE &&
            _isDoctorInformation
          ) {
            setUpdateCO(true);
          }
          break;
      }
    }
    setFormData(_formData);
  };
   

  useEffect(() => {
    const defaultStoreExist = storeSelectData.find((store) => {
      return store.Id === defaultStore?.Id;
    });

    if (!defaultStoreExist && defaultStore) {
      setStoreSelectData([...storeSelectData, defaultStore]);
      getBasicInformationFormData(
        [...storeSelectData, defaultStore]?.map((obj) => obj.Id),
        "userStoreAvailabilities"
      );
    }
  }, [defaultStore]); 


  useEffect(() => {
    if (getUpdateConfirmationModalOpenStatus) {
      handleSubmit(2);
      setUpdateConfirmationModalOpen(false);
      setUpdateConfirmationModalOpenStatus(false);
    }
  }, [getUpdateConfirmationModalOpenStatus]);

  useEffect(() => {
    if (!_isDoctorInformation) {
      setDoctoreFormData(DefaultDoctorFormData);
      setFormValuesError({
        ...formValuesError,
        doctorTypeId: {
          value: "",
          error: false,
          errorMessage: FormConstants.ERROR.DOCTOR_TYPE_ID,
        },
        npinumber: {
          value: "",
          error: false,
          errorMessage: FormConstants.ERROR.NPI_NUMBER,
        },
      });
    }
  }, [formValuesError?.userTypeId]);

  const getDoctorInformationFormData = (
    value: string | null | boolean | number | [] | unknown,
    key: string = ""
  ) => {
    let _formData: any = { ...doctoreFormData };
    if (
      (key !== "" && value !== "") ||
      value !== null ||
      value !== false ||
      value !== 0
    ) {
      _formData[key] = value;
      switch (key) {
        case "doctorTypeId":
        case "npinumber":
          handleChangeFormError(key, value);
          break;
      }
    }
    setDoctoreFormData(_formData);
  };
  useEffect(() => {
    getDoctorInformationFormData(
      getDoctorInformation.map((obj) => {
        return {
          id: obj.Id,
          doctorId: obj.DoctorId,
          licenseNumber: obj.LicenseNumber,
          licenseTypeId: obj.LicenseTypeId,
          expirationDate: obj.ExpirationDate,
          licenseCodeId: obj.LicenseCodeId,
          isOnlineVerified: obj.IsOnlineVerified,
        };
      }),
      "doctorLicenses"
    );
  }, [getDoctorInformation]);

  const handleChangeFormError = (name: string, value: string | unknown) => {
    if (name === "email") {
      let _value: string = value as string;
      if (value) {
        setFormValuesError({
          ...formValuesError,
          [name]: {
            ...formValuesError[name as keyof typeof formValuesError],
            value,
            error: !VALID_EMAIL.test(_value),
            errorMessage: ERROR_MESSAGE.INVALID_EMAIL,
          },
        });
      } else {
        setFormValuesError({
          ...formValuesError,
          [name]: {
            ...formValuesError[name as keyof typeof formValuesError],
            value,
            error: !VALID_EMAIL.test(_value),
            errorMessage: ERROR_MESSAGE.EMAIL_ID,
          },
        });
      }
    } else if (name === "firstName") {
      if (!isNameValidRegex.test(value as string)) {
        setFormValuesError({
          ...formValuesError,
          [name]: {
            ...formValuesError[name as keyof typeof formValuesError],
            value,
            error: true,
            errorMessage: ERROR_MESSAGE.INVALID_FIRSTNAME,
          },
        });
      } else {
        setFormValuesError({
          ...formValuesError,
          [name]: {
            ...formValuesError[name as keyof typeof formValuesError],
            value,
            error: false,
            errorMessage: ERROR_MESSAGE.INVALID_FIRSTNAME,
          },
        });
      }
    } else if (name === "lastName") {
      if (!isNameValidRegex.test(value as string)) {
        setFormValuesError({
          ...formValuesError,
          [name]: {
            ...formValuesError[name as keyof typeof formValuesError],
            value,
            error: true,
            errorMessage: ERROR_MESSAGE.INVALID_LASTNAME,
          },
        });
      } else {
        setFormValuesError({
          ...formValuesError,
          [name]: {
            ...formValuesError[name as keyof typeof formValuesError],
            value,
            error: false,
            errorMessage: ERROR_MESSAGE.INVALID_LASTNAME,
          },
        });
      }
    } else if (name === "payrollId") {
      if (!isAlphaNumeric.test(value as string) && value !== "") {
        setFormValuesError({
          ...formValuesError,
          [name]: {
            ...formValuesError[name as keyof typeof formValuesError],
            value,
            error: true,
            errorMessage: FormConstants.ERROR.INVALID_PAYROLL_ID,
          },
        });
      } else {
        setFormValuesError({
          ...formValuesError,
          [name]: {
            ...formValuesError[name as keyof typeof formValuesError],
            value,
            error: false,
            errorMessage: FormConstants.ERROR.INVALID_PAYROLL_ID,
          },
        });
      }
    } else if (name === "npinumber") {
      if (!npiNumberRegex.test(value as string)) {
        setFormValuesError({
          ...formValuesError,
          [name]: {
            ...formValuesError[name as keyof typeof formValuesError],
            value,
            error: _isVirtualOpticianUserType() ? false : true,
            errorMessage: FormConstants.ERROR.NPI_NUMBER_LENGTH,
          },
        });
      } else {
        setFormValuesError({
          ...formValuesError,
          [name]: {
            ...formValuesError[name as keyof typeof formValuesError],
            value,
            error: false,
            errorMessage: FormConstants.ERROR.NPI_NUMBER_LENGTH,
          },
        });
      }
    } else {
      setFormValuesError({
        ...formValuesError,
        [name]: {
          ...formValuesError[name as keyof typeof formValuesError],
          value,
          error: false,
        },
      });
    }
  };

  const handleSubmit = async (saveOption: number) => {
    const formFields = Object.keys(formValuesError);
    let newFormValues = { ...formValuesError };

    for (let index = 0; index < formFields.length; index++) {
      const currentField = formFields[index];
      const currentValue =
        formValuesError[currentField as keyof typeof formValuesError].value;
      if (!currentValue && currentField !== "payrollId") {
        newFormValues = {
          ...newFormValues,
          [currentField]: {
            ...newFormValues[currentField as keyof typeof formValuesError],
            error:
              (currentField === "doctorTypeId" ||
                currentField === "npinumber") &&
              !_isDoctorInformation
                ? false
                : true,
          },
        };
      } else {
        newFormValues = {
          ...newFormValues,
          [currentField]: {
            ...newFormValues[currentField as keyof typeof formValuesError],
            error: false,
          },
        };
      }
    }

    if (_isVirtualOpticianUserType() && !newFormValues.npinumber.value) {
      newFormValues.npinumber.error = false;
    }

    let _error = false;
    for (let index = 0; index < formFields.length; index++) {
      const currentField = formFields[index];

      const currentError =
        newFormValues[currentField as keyof typeof newFormValues].error && currentField !== 'DefaultStore';
      let valueError = false;
      let doctorValError = false;
      if (
        (currentField === "doctorTypeId" || currentField === "npinumber") &&
        _isDoctorInformation
      ) {
        doctorValError =
          newFormValues[currentField as keyof typeof newFormValues].value ===
          "";
        if (currentField === "npinumber" && _isVirtualOpticianUserType()) {
          doctorValError = false;
        }
      } else if (
        currentField !== "doctorTypeId" &&
        currentField !== "npinumber" &&
        currentField !== "payrollId" &&
        currentField !== "DefaultStore"
      ) {
        valueError =
          newFormValues[currentField as keyof typeof newFormValues].value ===
          "";
      }
      if (currentField === "payrollId" && formValuesError.payrollId.error) {
        valueError = formValuesError.payrollId.error;
        newFormValues[currentField as keyof typeof newFormValues].error =
          formValuesError.payrollId.error;
      }
      if (currentField === "npinumber" && formValuesError.npinumber.error) {
        valueError = formValuesError.npinumber.error;
        newFormValues[currentField as keyof typeof newFormValues].error =
          formValuesError.npinumber.error;
      }
      if (currentError || valueError || doctorValError) {
        _error = true;
        break;
      }
    }
    if (!_error && saveOption === 1) {
      const formData: any = getFormData;
      if(defaultStore) {
        formData['defaultStoreId'] = defaultStore.Id;
        delete formData.DefaultStore;
      }
      if (!_isDoctorInformation) {
        formData.doctor = null;
      }
      AddUserSetupApi(formData)
        .then((res: any) => {
          showSnackBar(
            res?.data?.SuccessMessage,
            SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
          );
          props.setModalOpen(false);
          props.setIsReload(!props.isReload);
        })
        .catch((err) => {
          showSnackBar(
            err.response
              ? err?.response?.data?.Error?.Message
              : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
            SNACKBAR_COLOR_TYPE.ERROR as AlertColor
          );
        });
    } else if (!_error && saveOption === 2) {
      const _formDataUserSetupUpdate: FormDataUserSetupUpdateDTO = {
        id: getFormData.id,
        firstName: getFormData.firstName,
        middleName: getFormData.middleName,
        lastName: getFormData.lastName,
        email: getFormData.email.trim(),
        payrollId: getFormData.payrollId,
        isLocked: getFormData.isLocked,
        lockedSince: getFormData?.lockedSince || null,
        lockedBy: getFormData?.lockedBy || 0,
        isPresaleDiscountAllowed:
          getFormData?.isPresaleDiscountAllowed || false,
        isAfterSaleDiscountAllowed:
          getFormData?.isAfterSaleDiscountAllowed || false,
        isWriteOffAllowed: getFormData?.isWriteOffAllowed || false,
        userRoleMappings: getFormData.userRoleMappings,
        userTypeId: getFormData.userTypeId,
        doctorUpdateModel: _isDoctorInformation
          ? {
              doctorTypeId:
                getFormData?.doctor?.doctorTypeId !== ""
                  ? getFormData?.doctor?.doctorTypeId
                  : "0",
              npinumber: getFormData?.doctor?.npinumber,
            }
          : null,
      };
      PutUserSetupBasicInfoApi(_formDataUserSetupUpdate)
        .then((res: any) => {
          showSnackBar(
            res?.data?.SuccessMessage,
            SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
          );
          props.setModalOpen(false);
          props.setIsReload(!props.isReload);
        })
        .catch((err) => {
          showSnackBar(
            err.response
              ? err?.response?.data?.Error?.Message
              : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
            SNACKBAR_COLOR_TYPE.ERROR as AlertColor
          );
        });
    } else if (!_error && saveOption === 3) {
      const FormDataUserSetupUpdateAvailablity: FormDataUserSetupUpdateAvailablityDTO =
        {
          userId: getFormData.id,
          userStoreAvailabilities: getFormData?.userStoreAvailabilities,
          userCompanyCategoryAvailabilities:
            getFormData.userCompanyCategoryAvailabilities,
          userStoreDistrictAvailabilities:
            getFormData.userStoreDistrictAvailabilities,
          defaultStoreId: getFormData.DefaultStore || ''
        };
      PutUserSetupAvailablityInfoApi(FormDataUserSetupUpdateAvailablity)
        .then((res: any) => {
          showSnackBar(
            res?.data?.SuccessMessage,
            SNACKBAR_COLOR_TYPE.SUCCESS as AlertColor
          );
          props.setModalOpen(false);
          props.setIsReload(!props.isReload);
        })
        .catch((err) => {
          showSnackBar(
            err.response
              ? err?.response?.data?.Error?.Message
              : ERROR_MESSAGE.API_DEFAULT_ERROR_MESSAGE,
            SNACKBAR_COLOR_TYPE.ERROR as AlertColor
          );
        });
    }
    setFormValuesError(newFormValues);
  };

  useEffect(() => {
    
    setFormData({
      ...getFormData,
      doctor: doctoreFormData,
    });
  }, [doctoreFormData]);
  useEffect(() => {
    setDoctoreFormData({
      ...doctoreFormData,
      doctorStorePayInfos: getPayInformationPayload(payinformationArray),
    });
  }, [payinformationArray]);
  return (
    <Box className={style.modalWrapper} data-testid="add-user-modal">
      <Box className={style.modalHeader}>
        <Typography className={style.modalHeading} variant="h6" component="h4">
          {props.getUserId === 0
            ? SetupUserConstants.ADD_USER
            : SetupUserConstants.EDIT_USER}
        </Typography>
        <Button
          className={style.crossBtn}
          data-testid="add-new-modal-close-button"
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
      <Box className={style.addNewWrapper}>
        <Box className={style.addNewContainer}>
          {((props.shouldEditBasicInfo && props.getUserId !== 0) ||
            props.getUserId === 0) && (
            <Card className={style.claimPaymentsAddCheckOrPaymentInfoCard}>
              <CardHeader
                className={style.claimPaymentsAddCheckOrPaymentInfoCardHeader}
                onClick={handleAddCheckOrPaymentInfoToggle}
                title={
                  <Typography
                    className={style.claimPaymentsAddCheckOrPaymentInfoText}
                    variant="h6"
                    component="h6"
                  >
                    Basic Information
                  </Typography>
                }
                action={
                  <Button
                    className={
                      style.claimPaymentsAddCheckOrPaymentInfoToggleBtn
                    }
                    onClick={handleAddCheckOrPaymentInfoToggle}
                    data-testid="basic-info-toggle-button"
                  >
                    <Image
                      style={{
                        transform: addCheckOrPaymentInfoOpen
                          ? "rotate(180deg)"
                          : "rotate(0deg)",
                      }}
                      src={arrowDown}
                      width={19}
                      height={20}
                      alt={addCheckOrPaymentInfoOpen ? "close" : "open"}
                    />
                  </Button>
                }
                classes={{
                  action: style.claimPaymentsAddCheckOrPaymentInfoAction,
                }}
              ></CardHeader>
              <Collapse
                in={addCheckOrPaymentInfoOpen}
                timeout="auto"
                unmountOnExit
              >
                {getUpdateConfirmationModalOpen ? (
                  <PrimaryModal
                    cstmStyle={"managedCareDeleteCardModal"}
                    modalOpen={getUpdateConfirmationModalOpen}
                    setModalOpen={setUpdateConfirmationModalOpen}
                    modalInner={
                      <UpdateConfirmationCard
                        setUpdateConfirmationModalOpenStatus={
                          setUpdateConfirmationModalOpenStatus
                        }
                        setModalOpen={setUpdateConfirmationModalOpen}
                      />
                    }
                  />
                ) : null}
                <CardContent
                  className={
                    style.claimPaymentsAddCheckOrPaymentInfoCardContent
                  }
                  data-testid="basic-info-card-content"
                >
                  <Grid container className={style.claimPaymentGridContainer}>
                    <Grid item xs={12} md={12}>
                      <Box
                        className={
                          style.claimPaymentsAddCheckOrPaymentInfoContainer
                        }
                      >
                        <Box
                          className={style.formContainer}
                          component="form"
                          noValidate
                          data-testid="claim-payments-add-check-or-payment-info-form"
                        >
                          <Box className={style.formGroup}>
                            <Grid container spacing={"20px"}>
                              <Grid item xs={12} md={6}>
                                <Box>
                                  <InputLabel
                                    className={style.inputLabel}
                                    htmlFor="bIFirstNameLabel"
                                  >
                                    First Name*
                                  </InputLabel>
                                  <TextField
                                    id="bIFirstName"
                                    name="FirstName"
                                    onChange={(e) =>
                                      getBasicInformationFormData(
                                        e.target.value,
                                        "firstName"
                                      )
                                    }
                                    value={getFormData.firstName}
                                    className={style.textInput}
                                    data-testid="first-name"
                                    size="small"
                                    error={formValuesError.firstName.error}
                                    helperText={
                                      formValuesError.firstName.error &&
                                      formValuesError.firstName.errorMessage
                                    }
                                    inputProps={{
                                      maxLength: 100,
                                    }}
                                    placeholder={
                                      SetupUserConstants.PLACEHOLDER.FIRST_NAME
                                    }
                                  />
                                </Box>
                              </Grid>
                              <Grid item xs={12} md={6}>
                                <Box>
                                  <InputLabel
                                    className={style.inputLabel}
                                    htmlFor="bIMiddleNameLabel"
                                  >
                                    Middle Name
                                  </InputLabel>
                                  <TextField
                                    id="bIMiddleName"
                                    name="MiddleName"
                                    onChange={(e) =>
                                      getBasicInformationFormData(
                                        e.target.value.replace(
                                          new RegExp(middleNameRegex),
                                          ""
                                        ),
                                        "middleName"
                                      )
                                    }
                                    value={getFormData.middleName}
                                    className={style.textInput}
                                    data-testid="middle-name"
                                    size="small"
                                    inputProps={{
                                      maxLength: 100,
                                    }}
                                    placeholder={
                                      SetupUserConstants.PLACEHOLDER.MIDDLE_NAME
                                    }
                                  />
                                </Box>
                              </Grid>
                              <Grid item xs={12} md={6}>
                                <Box>
                                  <InputLabel
                                    className={style.inputLabel}
                                    htmlFor="biLastNameLabel"
                                  >
                                    Last Name*
                                  </InputLabel>
                                  <TextField
                                    className={style.textInput}
                                    id="bILastName"
                                    name="LastName"
                                    type="text"
                                    data-testid="last-name"
                                    size="small"
                                    onChange={(e) =>
                                      getBasicInformationFormData(
                                        e.target.value,
                                        "lastName"
                                      )
                                    }
                                    value={getFormData.lastName}
                                    error={formValuesError.lastName.error}
                                    helperText={
                                      formValuesError.lastName.error &&
                                      formValuesError.lastName.errorMessage
                                    }
                                    inputProps={{
                                      maxLength: 100,
                                    }}
                                    placeholder={
                                      SetupUserConstants.PLACEHOLDER.LAST_NAME
                                    }
                                  />
                                </Box>
                              </Grid>
                              <Grid item xs={12} md={6}>
                                <Box>
                                  <InputLabel
                                    className={style.inputLabel}
                                    htmlFor="bIEmailLabel"
                                  >
                                    Email*
                                  </InputLabel>
                                  <TextField
                                    className={style.textInput}
                                    id="biEmail"
                                    name="email"
                                    type="email"
                                    data-testid="email-id"
                                    size="small"
                                    onChange={(e) =>
                                      getBasicInformationFormData(
                                        e.target.value,
                                        "email"
                                      )
                                    }
                                    value={getFormData.email}
                                    error={formValuesError.email.error}
                                    helperText={
                                      formValuesError.email.error &&
                                      formValuesError.email.errorMessage
                                    }
                                    onBlur={(e) =>
                                      getBasicInformationFormData(
                                        e.target.value,
                                        "email"
                                      )
                                    }
                                    placeholder={
                                      SetupUserConstants.PLACEHOLDER.EMAIL
                                    }
                                  />
                                </Box>
                              </Grid>
                              <Grid item xs={12} md={6}>
                                <Box>
                                  <InputLabel
                                    className={style.inputLabel}
                                    htmlFor="bIPayrollLabel"
                                  >
                                    Payroll ID
                                  </InputLabel>
                                  <TextField
                                    className={style.textInput}
                                    id="bIPayroll"
                                    name="payroll"
                                    type="text"
                                    data-testid="payroll"
                                    size="small"
                                    onChange={(e) =>
                                      getBasicInformationFormData(
                                        e.target.value,
                                        "payrollId"
                                      )
                                    }
                                    value={getFormData.payrollId}
                                    error={formValuesError.payrollId.error}
                                    helperText={
                                      formValuesError.payrollId.error &&
                                      formValuesError.payrollId.errorMessage
                                    }
                                    placeholder={
                                      SetupUserConstants.PLACEHOLDER.PAYROLL_ID
                                    }
                                  />
                                </Box>
                              </Grid>

                              <Grid item xs={12} md={6}>
                                <Box className={style.checkBoxContainer}>
                                  <FormControlLabel
                                    className={style.checkBoxLabel}
                                    control={
                                      <Checkbox
                                        name="islocked"
                                        className={style.checkBox}
                                        data-testid="islocked-checkbox"
                                        size="small"
                                        onChange={(e) =>
                                          getBasicInformationFormData(
                                            e.target.checked,
                                            "isLocked"
                                          )
                                        }
                                        checked={getFormData.isLocked}
                                      />
                                    }
                                    label={
                                      <span className={style.checkBoxLabelText}>
                                        Is Locked
                                      </span>
                                    }
                                  />
                                  <FormControlLabel
                                    className={style.checkBoxLabel}
                                    control={
                                      <Checkbox
                                        name="ispresales"
                                        className={style.checkBox}
                                        data-testid="ispresales-checkbox"
                                        size="small"
                                        onChange={(e) =>
                                          getBasicInformationFormData(
                                            e.target.checked,
                                            "isPresaleDiscountAllowed"
                                          )
                                        }
                                        checked={
                                          getFormData.isPresaleDiscountAllowed
                                        }
                                      />
                                    }
                                    label={
                                      <span className={style.checkBoxLabelText}>
                                        Is Presales Discount Allowed
                                      </span>
                                    }
                                  />
                                  <FormControlLabel
                                    className={style.checkBoxLabel}
                                    control={
                                      <Checkbox
                                        name="iswrite"
                                        className={style.checkBox}
                                        data-testid="iswrite-checkbox"
                                        size="small"
                                        onChange={(e) =>
                                          getBasicInformationFormData(
                                            e.target.checked,
                                            "isWriteOffAllowed"
                                          )
                                        }
                                        checked={getFormData.isWriteOffAllowed}
                                      />
                                    }
                                    label={
                                      <span className={style.checkBoxLabelText}>
                                        Is Write Off Allowed
                                      </span>
                                    }
                                  />
                                </Box>
                              </Grid>
                              <Grid item xs={12} md={6}>
                                <Box>
                                  <InputLabel
                                    className={style.inputLabel}
                                    htmlFor="bIUserType"
                                  >
                                    User Type*
                                  </InputLabel>
                                  <Select
                                    labelId="bIUserType"
                                    id="bIUserType"
                                    name="UserType"
                                    className={style.selectInput}
                                    data-testid="user-type-id"
                                    displayEmpty
                                    size="small"
                                    onChange={(e) =>
                                      getBasicInformationFormData(
                                        userTypeOptions?.length !== 0
                                          ? e?.target?.value
                                          : 0,
                                        "userTypeId"
                                      )
                                    }
                                    value={getFormData.userTypeId}
                                    error={formValuesError.userTypeId.error}
                                  >
                                    <MenuItem
                                      value="0"
                                      key="0"
                                      className={style.menuItem}
                                      disabled
                                    >
                                      {" "}
                                      Select User Type{" "}
                                    </MenuItem>
                                    {userTypeOptions?.map(
                                      (option: SelectOption) => {
                                        return (
                                          <MenuItem
                                            value={option.Id}
                                            key={option.Id}
                                            className={style.menuItem}
                                          >
                                            {option.Description}
                                          </MenuItem>
                                        );
                                      }
                                    )}
                                  </Select>
                                  {formValuesError.userTypeId.error && (
                                    <FormHelperText
                                      className={style.errorHelperText}
                                    >
                                      {formValuesError.userTypeId.errorMessage}
                                    </FormHelperText>
                                  )}
                                </Box>
                              </Grid>

                              <Grid
                                item
                                xs={12}
                                md={6}
                                className={style.multiselectContainer}
                              >
                                <Box>
                                  <MultiSelect
                                    label={
                                      <InputLabel
                                        className={style.inputLabel}
                                        htmlFor="bIRolesLabel"
                                      >
                                        Roles
                                      </InputLabel>
                                    }
                                    changeHandler={
                                      handleChangeMultiselectDropDown
                                    }
                                    list={rolesSelectOptions}
                                    keyName={"role"}
                                    value={rolesSelectData}
                                    placeHolderText={
                                      SetupUserConstants.PLACEHOLDER.ROLES
                                    }
                                  />
                                </Box>
                              </Grid>
                              {_isDoctorInformation ? (
                                <>
                                  <Grid item xs={12} md={12}>
                                    <Typography
                                      className={`${style.claimPaymentsClaimHeadingText} ${style.doctorInfoHeading}`}
                                      variant="h6"
                                      component="h6"
                                    >
                                      Doctor Information
                                    </Typography>
                                    <hr />
                                  </Grid>

                                  <Grid item xs={12} md={6}>
                                    <Box>
                                      <InputLabel
                                        className={style.inputLabel}
                                        htmlFor="bIDoctorType"
                                      >
                                        Doctor Type*
                                      </InputLabel>
                                      <Select
                                        labelId="bIDoctorType"
                                        id="bIDoctorType"
                                        name="DoctorType"
                                        onChange={(e) =>
                                          getDoctorInformationFormData(
                                            doctorTypeOptions?.length !== 0
                                              ? e?.target?.value
                                              : 0,
                                            "doctorTypeId"
                                          )
                                        }
                                        className={style.selectInput}
                                        data-testid="doctor-type-id"
                                        displayEmpty
                                        size="small"
                                        value={
                                          doctoreFormData.doctorTypeId as string
                                        }
                                        error={
                                          formValuesError.doctorTypeId.error
                                        }
                                      >
                                        <MenuItem
                                          value="0"
                                          key="0"
                                          className={style.menuItem}
                                          disabled
                                        >
                                          {" "}
                                          Select Doctor Type{" "}
                                        </MenuItem>
                                        {doctorTypeOptions.map(
                                          (option: SelectOption) => {
                                            return (
                                              <MenuItem
                                                value={option.Id}
                                                key={option.Id}
                                              >
                                                {option.Description}
                                              </MenuItem>
                                            );
                                          }
                                        )}
                                      </Select>
                                      {formValuesError.doctorTypeId.error && (
                                        <FormHelperText
                                          className={style.errorHelperText}
                                        >
                                          {
                                            formValuesError.doctorTypeId
                                              .errorMessage
                                          }
                                        </FormHelperText>
                                      )}
                                    </Box>
                                  </Grid>

                                  <Grid item xs={12} md={6}>
                                    <Box>
                                      <InputLabel
                                        className={style.inputLabel}
                                        htmlFor="bINpiLabel"
                                      >
                                        {_isVirtualOpticianUserType()
                                          ? "NPI Number"
                                          : "NPI Number*"}
                                      </InputLabel>
                                      <TextField
                                        className={style.textInput}
                                        id="bINpi"
                                        name="Npi"
                                        type="number"
                                        data-testid="Npi-id"
                                        size="small"
                                        value={doctoreFormData.npinumber}
                                        onChange={(e) =>
                                          getDoctorInformationFormData(
                                            e.target.value,
                                            "npinumber"
                                          )
                                        }
                                        error={formValuesError.npinumber.error}
                                        helperText={
                                          formValuesError.npinumber.error &&
                                          formValuesError.npinumber.errorMessage
                                        }
                                        placeholder={
                                          SetupUserConstants.PLACEHOLDER
                                            .NPI_NUMBER
                                        }
                                      />
                                    </Box>
                                  </Grid>
                                </>
                              ) : null}
                              <Grid
                                item
                                xs={12}
                                md={12}
                                className={
                                  style.claimPaymentsAddCheckOrPaymentInfoContainer
                                }
                              >
                                <Box className={style.formBtnContainer}>
                                  {props.getUserId !== 0 ? (
                                    <Button
                                      fullWidth
                                      variant="contained"
                                      data-testid="save-basic-info-btn-id"
                                      className={style.addBtn}
                                      onClick={() =>
                                        getUpdateCO
                                          ? setUpdateConfirmationModalOpen(true)
                                          : handleSubmit(2)
                                      }
                                    >
                                      Save
                                    </Button>
                                  ) : null}
                                </Box>
                              </Grid>
                              {_isDoctorInformation ? (
                                <>
                                  {(doctoreFormData?.doctorId !== 0 &&
                                    doctoreFormData?.doctorId !== undefined) ||
                                  props.getAddUpdateStatus ===
                                    SetupUserConstants.ADD_UPDATE_STATUS.ADD ? (
                                    <Grid item xs={12} md={12}>
                                      <AddUserTabPanel
                                        payinformationArray={
                                          payinformationArray
                                        }
                                        setPayinformationArray={
                                          setPayinformationArray
                                        }
                                        setTabStatus={setTabStatus}
                                        getAddUpdateStatus={
                                          props.getAddUpdateStatus
                                        }
                                        doctorId={
                                          Number(doctoreFormData?.doctorId) || 0
                                        }
                                      />
                                    </Grid>
                                  ) : null}

                                  {!getTabStatus &&
                                  ((doctoreFormData?.doctorId !== 0 &&
                                    doctoreFormData?.doctorId !== undefined) ||
                                    props.getAddUpdateStatus ===
                                      SetupUserConstants.ADD_UPDATE_STATUS
                                        .ADD) ? (
                                    <Grid item xs={12} md={12}>
                                      <Box className={style.formBtnContainer}>
                                        <Button
                                          type="button"
                                          fullWidth
                                          variant="contained"
                                          className={`${style.addBtn} ${style.btnMargin}`}
                                          onClick={() => setALModalOpen(true)}
                                          data-testid="claim-payments-add-check-or-payment-info-add-button"
                                        >
                                          ADD
                                        </Button>
                                        <PrimaryModal
                                          modalOpen={getALModalOpen}
                                          setModalOpen={setALModalOpen}
                                          modalInner={
                                            <AddLicenseModal
                                              getAddUpdateStatus={
                                                props.getAddUpdateStatus
                                              }
                                              setDoctorInformation={
                                                setDoctorInformation
                                              }
                                              getDoctorInformation={
                                                getDoctorInformation
                                              }
                                              setModalOpen={setALModalOpen}
                                              setDoctorLicenseType={
                                                setDoctorLicenseType
                                              }
                                              setDoctorLicenseCode={
                                                setDoctorLicenseCode
                                              }
                                              getDoctorLicenseNumber={
                                                getDoctorLicenseNumber
                                              }
                                              getDoctorLicenseId={
                                                getDoctorLicenseId
                                              }
                                              doctorId={
                                                Number(
                                                  doctoreFormData?.doctorId
                                                ) || 0
                                              }
                                            />
                                          }
                                          cstmStyle={"addLicenseModal"}
                                        />
                                      </Box>
                                    </Grid>
                                  ) : null}

                                  {!getTabStatus &&
                                  ((doctoreFormData?.doctorId !== 0 &&
                                    doctoreFormData?.doctorId !== undefined) ||
                                    props.getAddUpdateStatus ===
                                      SetupUserConstants.ADD_UPDATE_STATUS
                                        .ADD) ? (
                                    <div
                                      className={`${style.claimPaymentsAddCheckOrPaymentInfoTable} `}
                                    >
                                      <DoctorInformationTable
                                        getAddUpdateStatus={
                                          props.getAddUpdateStatus
                                        }
                                        getDoctorInformation={
                                          getDoctorInformation
                                        }
                                        getDoctorLicenseType={
                                          getDoctorLicenseType
                                        }
                                        getDoctorLicenseCode={
                                          getDoctorLicenseCode
                                        }
                                        setDoctorInformation={
                                          setDoctorInformation
                                        }
                                        setDoctorLicenseNumber={
                                          setDoctorLicenseNumber
                                        }
                                        doctorId={
                                          Number(doctoreFormData?.doctorId) || 0
                                        }
                                        setDoctorLicenseType={
                                          setDoctorLicenseType
                                        }
                                        setDoctorLicenseCode={
                                          setDoctorLicenseCode
                                        }
                                        setDoctorLicenseId={setDoctorLicenseId}
                                        getALModalOpen={getALModalOpen}
                                      />
                                    </div>
                                  ) : (
                                    ""
                                  )}
                                </>
                              ) : null}
                            </Grid>
                          </Box>
                        </Box>
                      </Box>
                    </Grid>
                  </Grid>
                </CardContent>
              </Collapse>
            </Card>
          )}
          {((props.shouldEditBasicAvailability && props.getUserId !== 0) ||
            props.getUserId === 0) && (
            <Card className={style.addNewHeadingCard}>
              <CardHeader
                className={style.addNewHeadingCardHeader}
                onClick={handleAddCheckOrPaymentInfoToggle}
                title={
                  <Typography
                    className={style.claimPaymentsClaimHeadingText}
                    variant="h6"
                    component="h6"
                  >
                    Availability
                  </Typography>
                }
                action={
                  <Button
                    className={style.claimPaymentsclaimHeaderToggleBtn}
                    onClick={handleAddCheckOrPaymentInfoToggle}
                    data-testid="availability-header-toggle-button"
                  >
                    <Image
                      style={{
                        transform: !addCheckOrPaymentInfoOpen
                          ? "rotate(180deg)"
                          : "rotate(0deg)",
                      }}
                      src={arrowDown}
                      width={19}
                      height={20}
                      alt={!addCheckOrPaymentInfoOpen ? "close" : "open"}
                    />
                  </Button>
                }
                classes={{
                  action: style.addNewHeaderAction,
                }}
              ></CardHeader>
              <Collapse
                in={!addCheckOrPaymentInfoOpen}
                timeout="auto"
                unmountOnExit
              >
                <CardContent
                  className={style.addNewHeaderCardContent}
                  data-testid="availability-header-card-content"
                >
                  <Grid container className={style.claimPaymentGridContainer}>
                    <Grid item xs={12} md={12}>
                      <Box
                        className={
                          style.claimPaymentsAddCheckOrPaymentInfoContainer
                        }
                      >
                        <Box
                          className={style.formContainer}
                          component="form"
                          noValidate
                          data-testid="availibity-info-form"
                        >
                          <Box className={style.formGroup}>
                            <Grid container spacing={"20px"}>
                              <Grid
                                item
                                xs={12}
                                md={6}
                                className={style.multiselectContainer}
                              >
                                <Box>
                                  <InputLabel
                                    className={style.inputLabel}
                                    htmlFor="bIStoreLabel"
                                  >
                                    Default Store 
                                  </InputLabel>
                                  <Autocomplete
                                    value={defaultStore?.Code}
                                    inputValue={defaultStoreText || ''}
                                    id="free-solo-2-demo"
                                    disableClearable
                                    options={defaultStoreOptions.map(
                                      (option) => option.Code
                                    )}
                                    
                                    onChange={(event: any, value) => {
                                      const selectedOption = defaultStoreOptions.find(option => option.Code === value);
                                      if(selectedOption) {
                                        setDefaultStore(selectedOption);
                                        getBasicInformationFormData(
                                          selectedOption.Id,
                                          "DefaultStore"
                                        )
                                      } 

                                    }}
                                    onInputChange={(event: any) => {
                                      setDefaultStoreText(event?.target?.value)
                                    }}
                                    sx={{ marginTop: "10px" }}
                                    onReset={() => {
                                      
                                      setDefaultStore(undefined);
                                      getBasicInformationFormData(
                                        undefined,
                                        "DefaultStore"
                                      )
                                    }}
                                    renderInput={(params) => (
                                      <TextField
                                        name="default-store"
                                        className={style.autoCompleteInput}
                                        placeholder="Search default store"
                                        {...params}
                                        size="small"
                                        InputProps={{
                                          ...params.InputProps,
                                          type: "search",
                                        }}
                                      />
                                    )}
                                  />
                                </Box>
                              </Grid>
                              <Grid
                                item
                                xs={12}
                                md={6}
                                className={style.multiselectContainer}
                              >
                                <Box>
                                  <MultiSelect
                                    data-testid="store-test-id"
                                    label={
                                      <InputLabel
                                        className={style.inputLabel}
                                        htmlFor="bIStoreLabel"
                                      >
                                        Store
                                      </InputLabel>
                                    }
                                    changeHandler={
                                      handleChangeMultiselectDropDown
                                    }
                                    list={storeOptions}
                                    keyName={"store"}
                                    value={storeSelectData}
                                    onChange={setRolesText}
                                    loading={loading}
                                    placeHolderText={
                                      SetupUserConstants.PLACEHOLDER.STORE
                                    }
                                  />
                                </Box>
                              </Grid>
                              <Grid
                                item
                                xs={12}
                                md={6}
                                className={style.multiselectContainer}
                              >
                                <Box>
                                  <MultiSelect
                                    data-testid="district-test-id"
                                    label={
                                      <InputLabel
                                        className={style.inputLabel}
                                        htmlFor="bIDistrictLabel"
                                      >
                                        District
                                      </InputLabel>
                                    }
                                    changeHandler={
                                      handleChangeMultiselectDropDown
                                    }
                                    list={districtSelectOptions}
                                    keyName={"district"}
                                    value={districtSelectData}
                                    placeHolderText={
                                      SetupUserConstants.PLACEHOLDER.DISTRICT
                                    }
                                  />
                                </Box>
                              </Grid>
                              <Grid
                                item
                                xs={12}
                                md={6}
                                className={style.multiselectContainer}
                              >
                                <Box>
                                  <MultiSelect
                                    data-testid="company-type-test-id"
                                    label={
                                      <InputLabel
                                        className={style.inputLabel}
                                        htmlFor="bICompanyTypeLabel"
                                      >
                                        Company Type
                                      </InputLabel>
                                    }
                                    changeHandler={
                                      handleChangeMultiselectDropDown
                                    }
                                    list={companySelectOptions}
                                    keyName={"company_type"}
                                    value={companySelectData}
                                    placeHolderText={
                                      SetupUserConstants.PLACEHOLDER
                                        .COMPANY_TYPE
                                    }
                                  />
                                </Box>
                              </Grid>
                              <Grid
                                item
                                xs={12}
                                md={12}
                                className={
                                  style.claimPaymentsAddCheckOrPaymentInfoContainer
                                }
                              >
                                <Box className={style.formBtnContainer}>
                                  {props.getUserId !== 0 ? (
                                    <Button
                                      fullWidth
                                      variant="contained"
                                      data-testid="save-availablity-btn-id"
                                      className={style.addBtn}
                                      onClick={() => handleSubmit(3)}
                                    >
                                      Save
                                    </Button>
                                  ) : null}
                                </Box>
                              </Grid>
                            </Grid>
                          </Box>
                        </Box>
                      </Box>
                    </Grid>
                  </Grid>
                </CardContent>
              </Collapse>
            </Card>
          )}
        </Box>
      </Box>
      <Grid
        item
        xs={12}
        md={12}
        className={style.claimPaymentsAddCheckOrPaymentInfoContainer}
      >
        <Box className={style.formBtnContainer}>
          {props.getUserId === 0 ? (
            <Button
              fullWidth
              variant="contained"
              data-testid="save-btn-id"
              className={style.addBtn}
              onClick={() => handleSubmit(1)}
            >
              Save
            </Button>
          ) : null}
        </Box>
      </Grid>
    </Box>
  );
}

export default AddNew;
