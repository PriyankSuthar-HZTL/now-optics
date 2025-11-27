import React from "react";
import {render} from "@testing-library/react";
import MyAccountVisitSummaryTable from "../MyAccountVisitSummary";
describe('testing My Account Visit Summary Component',()=>{

    it('renders the component correctly', ()=>{
        render(<MyAccountVisitSummaryTable/>)
    })
})