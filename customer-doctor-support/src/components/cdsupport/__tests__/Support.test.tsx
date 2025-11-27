import React from "react";
import { render } from "@testing-library/react";
import Support from "../index";   // Path: customer-doctor-support\src\components\cdsupport\__tests__\Support.test.tsx
import { five9DTO } from '@/types/five9.type';
import "@testing-library/jest-dom";
import { SnackBarProvider } from "@/contexts/Snackbar/SnackbarContext";

describe('Support ', () => {

    it('renders the component correctly', () => {
        const props: five9DTO = {
            storeId: '0001',
            custph: '1234567890',
        };
        render(<SnackBarProvider><Support {...props} /></SnackBarProvider>)
    })
})