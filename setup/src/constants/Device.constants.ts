import { SelectOptions } from "@/types/BaseInput.types";
import { DeviceHeaderDTO, EditDeviceHeaderDTO } from "@/types/Store.types";


export const DeviceHeader: DeviceHeaderDTO[] = [
    {
        id: 'storeNumber',
        name: 'Store Number',
        isSort: true,
        isFilter: true
    },
    {
        id: 'serialNumbers',
        name: 'Serial Numbers',
        isSort: false,
        isFilter: false
    },
    {
        id: 'action',
        name: 'Action',
        isSort: false,
        isFilter: false
    }
]

export const EditDeviceConstants = {
    ERROR: {
        FORM_VALIDATION_ERROR_MESSAGE:
        "Please fill all the required fields with valid data",
        TERMINAL_ID: {
            req: "Please enter terminal id",
            maxLen: "Terminal id should not be more than 250 characters",
        },
        NOTHING_TO_UPDATE: "Nothing to update",
    },
    PLACEHOLDER: {
        TERMINAL_ID: "010",
    },
};

export const EditDeviceHeader: EditDeviceHeaderDTO[] = [
    {
        id: 'serialNumber',
        name: 'Serial Number',
        defaultAction: false,
        defaultForRefund: false,
    },
    {
        id: 'terminalId',
        name: 'Terminal Id',
        defaultAction: false,
        defaultForRefund: false,
    },
    {
        id: 'default',
        name: 'Default',
        defaultAction: false,
        defaultForRefund: false,
    },
    {
        id: 'defaultForRefund',
        name: 'Default For Refund',
        defaultAction: false,
        defaultForRefund: false,
    },
    {
        id: 'action',
        name: '',
        defaultAction: false,
        defaultForRefund: false,
    }
]

export const StringFilterOperatorOptions: SelectOptions[] = [
    {
        label: "Contains",
        value: "contain",
    },
    {
        label: "Starts with",
        value: "startswith",
    },
    {
        label: "Ends with",
        value: "endswith",
    },
];

export const NumberFilterOperatorOptions: SelectOptions[] = [
    {
        label: "Is equal to",
        value: "Is equal to",
    },
    {
        label: "Is not equal to",
        value: "Is not equal to",
    },
];

export const AddDeviceConstants = {
    ERROR: {
        FORM_VALIDATION_ERROR_MESSAGE:
        "Please fill all the required fields with valid data",
        SERIAL_NUMBER: {
            req: "Please enter serial number",
            maxLen: "Serial number should not be more than 250 characters",
        },
        TERMINAL_ID: {
            req: "Please enter terminal id",
            maxLen: "Terminal id should not be more than 250 characters",
        },
    },
    PLACEHOLDER: {
        SERIAL_NUMBER: "Serial Number",
        TERMINAL_ID: "Terminal Id",
    },
};
