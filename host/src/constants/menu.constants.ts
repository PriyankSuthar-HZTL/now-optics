import { NavItem } from "@/types/Header.types";
import { StoreAddressType } from "@/types/SideBar.types";
import { ITenantMenu } from "@/types/tenant.types";

export const CommonNavData = (menuItems: ITenantMenu): NavItem[] => {
  const desktopMenuItems = menuItems.desktopMenuOrder.map((id: number) =>
    menuItems.commonMenu.find((item: NavItem) => item.id == id)
  );
  return [...(desktopMenuItems as NavItem[])];
};
export const NavDataPatient = (menuItems: ITenantMenu): NavItem[] => {
  if (!menuItems) return [];
  return [
    ...CommonNavData(menuItems as ITenantMenu),
    /* Changing this url will imply also changing it on the
     * getPatienNavData function defined on Nav.txs */
    {
      id: 7,
      name_en: "My Account",
      name_de: "Mi Cuenta",
      type: "componentDropdown",
      url: "/my-account",
      isVisible: true,
      subMenu: menuItems?.patientMenu || []
    },
  ];
};

export const NavDataAssociate = (menuItems: ITenantMenu): NavItem[] => {
  if (!menuItems) return [];

  return [
    {
      id: 1,
      name_en: "Eye Health",
      name_de: "Salud Visual",
      url: "",
      subMenu: [
        ...(
          CommonNavData(menuItems).find((item: NavItem) => item.name_en === "Eye Health")?.subMenu ||
          []
        ).filter((item: NavItem) => item.name_en !== "Book Eye Exam"),
        {
          id: 1,
          name_en: "Eye Exam",
          name_de: "Examen de la vista",
          url: "",
          subMenu: [],
          isVisible: true,
          cdcViewHide: true,
          agentViewHide: true,
        },
      ],
    },
    ...CommonNavData(menuItems).filter((item: NavItem) => item.name_en !== "Eye Health" && item.name_en !== "Insurance"),
    {
      id: 5,
      name: "Self Check-In",
      url: "/self-checkin",
      subMenu: [],
      permissionKey: "tabletCheckInPermission",
      cdcViewHide: true,
      agentViewHide: true,
    },
    {
      id: 6,
      name: "Operations",
      url: "",
      permissionKey: "operationPermission",
      subMenu: [
        {
          id: 2,
          name: "Operation Command Center",
          url: "/operations/operation-command-center",
          subMenu: [],
          permissionKey: "operationCommandPermission",
        },
        {
          id: 11,
          name: "Contact Lens Calculator",
          url: "/contact-lens-calculator",
          subMenu: [],
          permissionKey: "contactLensCalculatorPermission",
          cdcViewHide: true,
        },
        {
          id: 12,
          name: "Available Rebates",
          url: "/available-rebates",
          subMenu: [],
          permissionKey: "availableRebatesPermission",
        },
        {
          id: 1,
          name: "Clinical Scheduler",
          url: "/operations/clinical-scheduler",
          subMenu: [],
          permissionKey: "clinicalSchedulerPermission",
          cdcViewHide: false,
        },
        {
          id: 9,
          name: "Virtual Optician",
          url: "/operations/virtual-optician",
          subMenu: [],
          permissionKey: "virtualOpticianPermission",
        },
        {
          id: 3,
          name: "Closing",
          url: "/operations/closing",
          subMenu: [],
          permissionKey: "closingPermission",
          cdcViewHide: true,
        },
        {
          id: 4,
          name: "Closing History",
          url: "/operations/closing-history",
          subMenu: [],
          permissionKey: "closingHistoryPermission",
          cdcViewHide: true,
        },
        {
          id: 5,
          name: "Inventory Count",
          url: "/operations/inventory-count",
          subMenu: [],
          permissionKey: "inventoryCountPermission",
        },
        // TODO: Uncomment if this page is required
        // {
        //   id: 6,
        //   name: "Inventory Count Schedule",

        //   url: "/operations/inventory-count-schedule",
        //   subMenu: [],
        // },
        {
          id: 7,
          name: "Inventory Adjustment",
          url: "/operations/inventory-adjustment",
          subMenu: [],
          permissionKey: "inventoryAdjustmentPermission",
        },
        {
          id: 8,
          name: "Inventory Replenishment",
          url: "/operations/inventory-replenishment",
          subMenu: [],
          permissionKey: "inventoryReplacementPermission",
        },
        {
          id: 9,
          name: "Return To Credit",
          url: "/operations/return-to-credit",
          subMenu: [],
          permissionKey: "returnToCreditPermission",
        },
        {
          id: 10,
          name: "CC Report",
          url: "/operations/cc-report",
          subMenu: [],
          cdcViewHide: true,
          permissionKey: "ccReportPermission",
        },
        {
          id: 5,
          name: "Pending Web Orders",
          url: "/orders/pending-web-orders",
          subMenu: [],
          permissionKey: "pendingWebOrder",
          agentViewHide: true,
        },
        {
          id: 5,
          name: "Managed Care Claims",
          url: "/managed-care/claims",
          permissionKey: "claimsPermission",
          agentViewHide: true,
          subMenu: []
        },
      ],
      agentViewHide: true,
    },
    {
      id: 7,
      name: "Job Tracking",
      url: "",
      permissionKey: "jobTrackingPermission",
      cdcViewShow: true,
      subMenu: [
        {
          id: 1,
          name: "Job Status",
          url: "/job-tracking/job-status",
          subMenu: [],
          permissionKey: "jobStatusPermission",
        },
        {
          id: 2,
          name: "Job Status history",
          url: "/job-tracking/job-status-history",
          subMenu: [],
          permissionKey: "jobStatusHistoryPermission",
        },
        {
          id: 6,
          name: "Job Transfer",
          url: "/job-tracking/job-transfer",
          subMenu: [],
          permissionKey: "jobTransferPermission",
        },
        {
          id: 3,
          name: "Staging Bin View",
          url: "/job-tracking/staging-bin-view",
          subMenu: [],
          permissionKey: "stagingBinViewPermission",
        },
        // TODO: Uncomment when APIs is ready
        // {
        //   id: 4,
        //   name: "Pending Shipped",

        //   url: "/job-tracking/pending-ship",
        //   subMenu: [],
        //   permissionKey: "pendingShipPermission",
        // },
        // {
        //   id: 5,
        //   name: "Pending Trace",

        //   url: "/job-tracking/pending-trace",
        //   subMenu: [],
        //   permissionKey: "pendingTracePermission",
        // },
      ],
      agentViewHide: true,
    },
    {
      id: 5,
      name: "My Account",
      type: "componentDropdown",
      isVisible: true,
      url: "",
      subMenu: [],
    },
  ]
};

export const viewButtonData: StoreAddressType = {
  AddressLine1: "",
  BrandName: "View All Stores",
  City: "",
  CloseAt: null,
  HasSameDayDelivery: false,
  Id: 0,
  Latitude: 0,
  Longitude: 0,
  OpenAt: null,
  PhoneNumber: [],
  StateCode: "",
  StoreNumber: "",
  WebDescription: "",
  ZipCode: "",
  IsOnSiteDoctorAvailable: false,
  IsSpeakSpanish: false,
};

export const SettingsData = [
  {
    id: 1,
    name: "DC Setup",
    type: "text",
    url: "/setup/dc",
    subMenu: [],
    permissionKey: "dcSetupPermission",
  },
  {
    id: 2,
    name: "Import",
    type: "text",
    url: "/setup/import",
    subMenu: [],
    permissionKey: "importSetupPermission",
  },
  {
    id: 3,
    name: "Medical Form Setup",
    type: "text",
    url: "/intake",
    subMenu: [],
    permissionKey: "intakeSetupPermission",
  },
  {
    id: 4,
    name: "Managed Care Setup",
    type: "dropdown",
    url: "",
    permissionKey: "manageCareSetupPermission",
    subMenu: [
      {
        id: 1,
        name: "Billing Claim Status",
        type: "text",
        url: "/managed-care/billing-claim-status",
        subMenu: [],
        permissionKey: "claimStatusPermission",
      },
      {
        id: 2,
        name: "Insurance Carrier",
        type: "text",
        url: "/managed-care/",
        subMenu: [],
        permissionKey: "insuranceCareerPermission",
      },
      {
        id: 3,
        name: "Store Credentials",
        type: "text",
        url: "/managed-care/insurance-carrier-credentials",
        subMenu: [],
        permissionKey: "insuranceCareerCredentialPermission",
      },
      {
        id: 4,
        name: "Rules and Rules Type",
        type: "text",
        url: "/managed-care/rule",
        subMenu: [],
        permissionKey: "ruleGridPermission",
      },
      {
        id: 5,
        name: "Benefit Summary",
        type: "text",
        url: "/managed-care/benefit-summary",
        subMenu: [],
        permissionKey: "benefitSummaryPermission",
      },
    ],
  },
  {
    id: 5,
    name: "Master Setup",
    type: "text",
    url: "/setup/master",
    subMenu: [],
    permissionKey: "masterSetupPermission",
  },
  {
    id: 6,
    name: "Order Setup",
    type: "text",
    url: "/setup/order",
    subMenu: [],
    permissionKey: "orderSetupPermission",
  },
  {
    id: 7,
    name: "Contact Lens Rebates",
    type: "text",
    url: "/setup/contact-lens-rebates",
    subMenu: [],
    permissionKey: "contactLensRebatePermission",
  },
  {
    id: 8,
    name: "Patient Communication Setup",
    type: "text",
    url: "/patient-communication",
    subMenu: [],
    permissionKey: "patientCommPermission",
  },
  {
    id: 9,
    name: "Promotion & Loyalty Club Setup",
    type: "text",
    url: "/setup/promotion",
    subMenu: [],
    permissionKey: "promotionSetupPermission",
  },
  {
    id: 10,
    name: "Scheduler Setup",
    type: "text",
    url: "/setup/scheduler",
    subMenu: [],
    permissionKey: "schedulerPermission",
  },
  {
    id: 11,
    name: "Store Setup",
    type: "text",
    url: "/setup/store",
    subMenu: [],
    permissionKey: "storeSetupPermission",
  },
  {
    id: 12,
    name: "User and Role Setup",
    type: "text",
    url: "/setup/user",
    subMenu: [],
    permissionKey: "userSetupPermission",
  },
];
