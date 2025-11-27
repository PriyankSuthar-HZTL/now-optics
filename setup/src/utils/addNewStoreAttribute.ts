import {
  AttributesSectionInitialFormValues,
  storeAttribute,
} from "@/types/attributes.types";
import {
  AddNewStorePhoneNumberFormDTO,
  SelectOption,
  StoreIpAddress,
} from "@/types/Store.types";
import {
  COMMON_DATE_FORMAT,
  DATE_FORMAT,
} from "@root/host/src/constants/common.constants";
import dayjs from "dayjs";

export const getAttributeSectionPayloadData = (
  attributesSectionFormValues: AttributesSectionInitialFormValues
) => {
  return {
    TierId: attributesSectionFormValues.storeTier.value,
    RegionId: attributesSectionFormValues.region.value,
    CompanyId: attributesSectionFormValues.companyId.value,
    CompanyNameId: attributesSectionFormValues.companyName.value,
    VintageId: attributesSectionFormValues.vintage.value,
    SquareFtId: attributesSectionFormValues.squareFt.value,
    RealEstateProfileId: attributesSectionFormValues.realEstateProfile.value,
    PopulationId: attributesSectionFormValues.population.value,
    BrandTransitionTypeId:
      attributesSectionFormValues.brandTransitionType.value,
    OriginalBrandId: attributesSectionFormValues.originalBrand.value,
    ODStatusId: attributesSectionFormValues.odStatus.value,
    OwnedOrLeasedId: attributesSectionFormValues.ownedLease.value,
    LeaseExecutionDate: attributesSectionFormValues.leaseExecutionDate.value
      ? dayjs(attributesSectionFormValues.leaseExecutionDate.value).format(
          DATE_FORMAT
        )
      : null,
    LeaseExpirationDate: attributesSectionFormValues.leaseExpirationDate.value
      ? dayjs(attributesSectionFormValues.leaseExpirationDate.value).format(
          DATE_FORMAT
        )
      : null,
    LandlordTypeId: attributesSectionFormValues.landlordType.value,
    ConstructionTypeId: attributesSectionFormValues.constructionType.value,
    BrandTransitionDate: attributesSectionFormValues.brandTransitionDate.value
      ? dayjs(attributesSectionFormValues.brandTransitionDate.value).format(
          DATE_FORMAT
        )
      : null,
    LabConversionDate: attributesSectionFormValues.labConversionDate.value
      ? dayjs(attributesSectionFormValues.labConversionDate.value).format(
          DATE_FORMAT
        )
      : null,
    SignageFinalDate: attributesSectionFormValues.signageFinalDate.value
      ? dayjs(attributesSectionFormValues.signageFinalDate.value).format(
          DATE_FORMAT
        )
      : null,
    DateOwnershipTransferred: attributesSectionFormValues
      .dateOwnershipTransferred.value
      ? dayjs(
          attributesSectionFormValues.dateOwnershipTransferred.value
        ).format(DATE_FORMAT)
      : null,
    LabTypeId: attributesSectionFormValues.labType.value,
    VolumeId: attributesSectionFormValues.volume.value,
  };
};

export const getAttributeSectionFormValuesForEdit = (
  storeAttribute: storeAttribute
) => {
  return {
    storeTier: {
      value: storeAttribute.TierId.toString(),
      error: false,
      errorMessage: "Please select Store tier",
      required: true,
    },
    region: {
      value: storeAttribute.RegionId.toString(),
      error: false,
      errorMessage: "Please select Store region",
      required: true,
    },
    companyId: {
      value: storeAttribute.CompanyId.toString(),
      error: false,
      errorMessage: "Please select Company Id",
      required: true,
    },
    companyName: {
      value: storeAttribute.CompanyNameId.toString(),
      error: false,
      errorMessage: "Please select Company Name",
      required: true,
    },
    vintage: {
      value: storeAttribute.VintageId.toString(),
      error: false,
      errorMessage: "Please select Vintage",
      required: true,
    },
    volume: {
      value: storeAttribute.VolumeId.toString(),
      error: false,
      errorMessage: "Please select Volume",
      required: true,
    },
    squareFt: {
      value: storeAttribute.SquareFtId.toString(),
      error: false,
      errorMessage: "Please select Square Ft",
      required: true,
    },
    population: {
      value: storeAttribute.PopulationId.toString(),
      error: false,
      errorMessage: "Please select Population",
      required: true,
    },
    realEstateProfile: {
      value: storeAttribute.RealEstateProfileId.toString(),
      error: false,
      errorMessage: "Please select Real Estate Profile",
      required: true,
    },
    originalBrand: {
      value: storeAttribute.OriginalBrandId.toString(),
      error: false,
      errorMessage: "Please select Original Brand",
      required: true,
    },
    brandTransitionType: {
      value: storeAttribute.BrandTransitionTypeId.toString(),
      error: false,
      errorMessage: "Please select Brand Transition Type",
      required: true,
    },
    brandTransitionDate: {
      value: storeAttribute.BrandTransitionDate
        ? dayjs(storeAttribute.BrandTransitionDate)
        : null,
      error: false,
      errorMessage: "",
      required: false,
    },
    labConversionDate: {
      value: storeAttribute.LabConversionDate
        ? dayjs(storeAttribute.LabConversionDate)
        : null,
      error: false,
      errorMessage: "",
      required: false,
    },
    signageFinalDate: {
      value: storeAttribute.SignageFinalDate
        ? dayjs(storeAttribute.SignageFinalDate)
        : null,
      error: false,
      errorMessage: "",
      required: false,
    },
    dateOwnershipTransferred: {
      value: storeAttribute.DateOwnershipTransferred
        ? dayjs(storeAttribute.DateOwnershipTransferred)
        : null,
      error: false,
      errorMessage: "",
      required: false,
    },
    odStatus: {
      value: storeAttribute.ODStatusId.toString(),
      error: false,
      errorMessage: "Please select OD Status",
      required: true,
    },
    ownedLease: {
      value: storeAttribute.OwnedOrLeasedId.toString(),
      error: false,
      errorMessage: "Please select Owned/Leased",
      required: true,
    },
    leaseExecutionDate: {
      value: storeAttribute.LeaseExecutionDate
        ? dayjs(storeAttribute.LeaseExecutionDate)
        : null,
      error: false,
      errorMessage: "Please select Lease Execution Date",
    },
    leaseExpirationDate: {
      value: storeAttribute.LeaseExpirationDate
        ? dayjs(storeAttribute.LeaseExpirationDate)
        : null,
      error: false,
      errorMessage: "Please select Lease Expiration Date",
    },
    landlordType: {
      value: storeAttribute.LandlordTypeId.toString(),
      error: false,
      errorMessage: "Please select Landlord Type",
      required: true,
    },
    constructionType: {
      value: storeAttribute.ConstructionTypeId.toString(),
      error: false,
      errorMessage: "Please select Construction Type",
      required: true,
    },
    labType: {
      value: storeAttribute.LabTypeId?.toString(),
      error: false,
      errorMessage: "Please select Lab Type",
      required: true,
    },
  };
};

export const setStoreSetupFormValues = (data: any, res: any) => {
  const formValues = {
    storeNumber: data?.StoreNumber,
    npiNumber: data?.Npinumber,
    posDescription: data?.PosDescription,
    webDescription: data?.WebDescription,
    tier: data?.Tier,
    storeOpeningDateTime: dayjs(data?.StoreOpeningDateTime).format(DATE_FORMAT),
    locationPageUrl: data?.LocationPageUrl,
    locationPageName: data?.LocationPageName,
    storeClosingDateTime: data?.StoreClosingDateTime
      ? dayjs(data?.StoreClosingDateTime).format(DATE_FORMAT)
      : null, //
    companyCategoryId: data?.CompanyCategoryId,
    brandId: data?.BrandId,
    marketingDmaId: data?.MarketingDmaId,
    taxEntityId: data?.TaxEntityId,
    examTaxEntityId: data?.ExamTaxEntityId,
    storeTypeId: data?.StoreTypeId,
    storeDistrictId: data?.StoreDistrictId,
    scannedFolder: data?.ScannedFolder,
    isPatientCommunicationDisabled: data?.IsPatientCommunicationDisabled,
    collectorUserId: data?.CollectorUserId
      ? data?.CollectorUserId.map((item: SelectOption) => {
          return item.Id;
        })
      : [],
    isVomeasurementCamEnabled: data?.IsVomeasurementCamEnabled,
    isVomeasurementApprovalEnabled: data?.IsVomeasurementApprovalEnabled,
    isVodispenseCamEnabled: data?.IsVodispenseCamEnabled,
    isVodispenseApprovalEnabled: data?.IsVodispenseApprovalEnabled,
    storeIpAddressMappings: data?.StoreIpAddressMappings?.map(
      (ip: StoreIpAddress) => {
        return {
          Id: ip.Id,
          IpAddress: ip.IpAddress,
        };
      }
    ),
    isBuyOnlinePickupOrderEnabled: data?.IsBuyOnlinePickupOrderEnabled,
    IsDryEyeExamEnabled: data?.IsDryEyeExamEnabled,
    CanUseD365companyCodeForExport: data?.CanUseD365companyCodeForExport,
    storeLanguageMappings: data?.StoreLanguageMappings
      ? data?.StoreLanguageMappings.map((item: number) => {
          return item;
        })
      : [],
    storeOrderTypeMappings: data?.StoreOrderTypeMappings
      ? data?.StoreOrderTypeMappings.map((item: SelectOption) => {
          return item;
        })
      : [],
    storeProximityStoreMappingStores: data?.StoreProximityStoreMappingStores
      ? data?.StoreProximityStoreMappingStores.map((item: SelectOption) => {
          return item.Id;
        })
      : [],
    associatedStoreId: data?.AssociatedStoreId
      ? data?.AssociatedStoreId.map((item: SelectOption) => {
          return item.Id;
        })
      : [],
    excludeStoreAndBrandPageMappings: data?.ExcludeStoreAndBrandPageMappings
      ? data?.ExcludeStoreAndBrandPageMappings.map((item: SelectOption) => {
          return item;
        })
      : [],
    primaryAddress: {
      latitude: data?.PrimaryAddress?.Latitude,
      longitude: data?.PrimaryAddress?.Longitude,
      addressLine1: data?.PrimaryAddress?.AddressLine1,
      addressLine2: data?.PrimaryAddress?.AddressLine2,
      landmark: data?.PrimaryAddress?.Landmark,
      zipCode: data?.PrimaryAddress?.ZipCode,
      city: data?.PrimaryAddress?.City,
      state: data?.PrimaryAddress?.State,
      country: data?.PrimaryAddress?.Country,
    },
    billingAddress: {
      Latitude: data?.BillingAddress?.Latitude,
      Longitude: data?.BillingAddress?.Longitude,
      AddressLine1: data?.BillingAddress?.AddressLine1,
      AddressLine2: data?.BillingAddress?.AddressLine2,
      landmark: data?.BillingAddress?.Landmark,
      ZipCode: data?.BillingAddress?.ZipCode,
      City: data?.BillingAddress?.City,
      State: data?.BillingAddress?.State,
      Country: data?.BillingAddress?.Country,
    },
    isProximityStoreSupport: data?.IsProximityStoreSupport,
    numberOfStoreExamRooms: data?.NumberOfStoreExamRooms,
    isTerminalIntegrated: data?.IsTerminalIntegrated,
    cloverMerchantId: data?.CloverMerchantId,
    careCreditMerchantId: data?.CareCreditMerchantId,
    teleCheckMerchantId: data?.TeleCheckMerchantId,
    isSurchargeApplicable: data?.IsSurchargeApplicable,
    lab: {
      labTypeId: data?.Lab?.LabTypeId,
      innovationUrl: data?.Lab?.InnovationUrl,
      rxifolder: data?.Lab?.Rxifolder,
      isServiceLab: data?.Lab?.IsServicingLab,
      isOperational: data?.Lab?.IsOperational,
      serviceLabMappingLabs: data?.lab?.ServiceLabMappingLabs,
      storeLabTypeId: data?.Lab?.StoreLabTypeId,
    },
    replenishmentCustomerNumber: data?.ReplenishmentCustomerNumber,
    storePhoneMappings: data?.StorePhoneMappings?.length
      ? data?.StorePhoneMappings.map(
          (item: AddNewStorePhoneNumberFormDTO, index: number) => {
            return {
              Id: item.Id,
              PhoneTypeId: item?.PhoneTypeId,
              IsdCode: item?.IsdCode,
              PhoneNumber: item?.PhoneNumber,
              StoreId: item.StoreId,
            };
          }
        )
      : [
          {
            Id: 0,
            PhoneTypeId: "",
            IsdCode: "",
            PhoneNumber: "",
          },
        ],
    storeStatusId: data?.StoreStatusId,
    storePaymentTypeMappings: [],
    StoreAttribute: {
      TierId: data?.StoreAttribute?.TierId.toString(),
      RegionId: data?.StoreAttribute?.RegionId.toString(),
      CompanyId: data?.StoreAttribute?.CompanyId.toString(),
      CompanyNameId: data?.StoreAttribute?.CompanyNameId.toString(),
      VintageId: data?.StoreAttribute?.VintageId.toString(),
      SquareFtId: data?.StoreAttribute?.SquareFtId.toString(),
      RealEstateProfileId: data?.StoreAttribute?.RealEstateProfileId.toString(),
      PopulationId: data?.StoreAttribute?.PopulationId.toString(),
      BrandTransitionTypeId:
        data?.StoreAttribute?.BrandTransitionTypeId.toString(),
      OriginalBrandId: data?.StoreAttribute?.OriginalBrandId.toString(),
      ODStatusId: data?.StoreAttribute?.ODStatusId.toString(),
      OwnedOrLeasedId: data?.StoreAttribute?.OwnedOrLeasedId.toString(),
      LeaseExecutionDate: data?.StoreAttribute?.LeaseExecutionDate
        ? dayjs(data?.StoreAttribute?.LeaseExecutionDate)
        : null,
      LeaseExpirationDate: data?.StoreAttribute?.LeaseExpirationDate
        ? dayjs(data?.StoreAttribute?.LeaseExpirationDate)
        : null,
      LandlordTypeId: data?.StoreAttribute?.LandlordTypeId.toString(),
      ConstructionTypeId: data?.StoreAttribute?.ConstructionTypeId.toString(),
      BrandTransitionDate: data?.StoreAttribute?.BrandTransitionDate
        ? dayjs(data?.StoreAttribute?.BrandTransitionDate)
        : null,
      LabConversionDate: data?.StoreAttribute?.LabConversionDate
        ? dayjs(data?.StoreAttribute?.LabConversionDate)
        : null,
      SignageFinalDate: data?.StoreAttribute?.SignageFinalDate
        ? dayjs(data?.StoreAttribute?.SignageFinalDate)
        : null,
      DateOwnershipTransferred: data?.StoreAttribute?.DateOwnershipTransferred
        ? dayjs(data?.StoreAttribute?.DateOwnershipTransferred)
        : null,
      LabTypeId: data?.StoreAttribute?.LabTypeId?.toString(),
      VolumeId: data?.StoreAttribute?.VolumeId?.toString(),
    },
  };
  const isValidStoreClosingDate = dayjs(
    formValues.storeClosingDateTime
  ).isValid();
  if (isValidStoreClosingDate) {
    const currentDate = dayjs(new Date()).format(COMMON_DATE_FORMAT);
    const storeClosingDate = dayjs(
      formValues.storeClosingDateTime || ""
    ).format(COMMON_DATE_FORMAT);
    if (currentDate === storeClosingDate) {
      formValues.storeStatusId = res?.Id?.toString()!;
    }
  }
  return formValues;
};
