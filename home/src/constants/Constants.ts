import { SO_DEFAULT_STORE_SUPPORT_NUMBER } from "@root/host/src/constants/common.constants";

export const Constants = {
    "WINDOW_SIZE": {
        MOBILE: '(min-width:426px)',
        TABLET: '(min-width:1024px)'
    },
    "LANGUAGE": {
        BOOK_EYE_EXAM: "Book Eye Exam",
        APPOINTMENTS: "Appointments",
        SETTINGS: "Settings",
        CHECK_EXAM_TODAY: "Check Exam Today",
        SEE_OFFER_DETAILS: "*See offer details",
        "SHOP MEN": "SHOP MEN",
        "SHOP WOMEN": "SHOP WOMEN",
        "SHOP KIDS": "SHOP KIDS",
        "SHOP ALL": "SHOP ALL",
        "TAKE A LOOK": "TAKE A LOOK",
        "REFER A FRIEND": "REFER A FRIEND",
        SIGN_ME_UP: "Sign me up!",
        COPYRIGHT: "COPYRIGHT",
        VISIT: 'Visit any of our stores and get',
        STORE_SUPPORT: "Store Support",
    },
    MESSAGES: {
       APPOINTMENT_BOOKING_FAILED_DEFAULT: `We couldn’t find a time for you. Please contact our Support Center at ${SO_DEFAULT_STORE_SUPPORT_NUMBER} to schedule
       your appointment.`,
       APPOINTMENT_CANCELED: 'Appointment canceled successfully'
    }
}
