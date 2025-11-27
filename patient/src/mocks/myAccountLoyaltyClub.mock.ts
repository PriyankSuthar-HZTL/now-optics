import { FrameClubCardTableProps, ContactClubCardTableProps, EyeWearProtectionTableProps, ReferAFriendTableProps } from "@/types/MyAccount.types";

export const MyAccountFrameClubData: Array<FrameClubCardTableProps> = [
    {
        activityDate: "1/23/2023",
        totalAvailable: "3",
        totalRedeemed: "1",
        transferTo: "1",
        transferFrom: "1"
    }
]

export const MyAccountContactsClubData: Array<ContactClubCardTableProps> = [
    {
        activityDate: "01/31/2023",
        totalAvailable: "2",
        totalRedeemed: "1",
    }
]

export const MyAccountReferFriendData: Array<ReferAFriendTableProps> = [
    {
        activityDate: "10/31/2023",
        available: "1",
        referred: "#123456",
    },
    {
        activityDate: "11/30/2023",
        available: "1",
        referred: "#56789",
    }
]

export const MyAccountEyeWearData : Array<EyeWearProtectionTableProps> = [
    {
        activityDate: "10/31/2023",
        available: "Order #6011556",
    },
    {
        activityDate: "11/30/2023",
        available: "Order #60115558",
    }
]