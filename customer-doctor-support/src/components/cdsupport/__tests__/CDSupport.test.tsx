import React from "react";
import { render } from "@testing-library/react";
import CDSupport from "../CDSupport";
import { five9DTO } from '@/types/five9.type';
import "@testing-library/jest-dom";

describe('CDSupport ', () => {

    it('renders the component correctly', () => {
        const props: five9DTO = {
            storeId: '0001',
            custph: '1234567890',
        };
        render(<CDSupport {...props} />)
    })
})