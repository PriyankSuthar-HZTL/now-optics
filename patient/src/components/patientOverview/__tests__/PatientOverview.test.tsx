import React from "react";
import {render} from "@testing-library/react";
import PatientOverview from "../PatientOverview";


describe('testing ',()=>{

    it('renders the component correctly', ()=>{
        render(<PatientOverview />)
    })
})