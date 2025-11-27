export const USER_TYPE_ASSOCIATE = "Associate";
export const USER_TYPE_PATIENT = "Patient";

export type UserType = typeof USER_TYPE_ASSOCIATE | typeof USER_TYPE_PATIENT;

export interface User {
    FirstName: string;
    LastName: string;
    MobileNumber: string;
    PatientId: string;
    StoreId: string;
    email: string;
    userType: UserType;
}

export type PartialUser = Partial<User>;
