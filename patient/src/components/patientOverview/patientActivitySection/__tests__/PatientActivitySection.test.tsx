import React from "react";
import {render} from "@testing-library/react";
import PatientActivitySection from "../PatientActivitySection";


describe('testing ',()=>{

    it('renders the component correctly', ()=>{
        render(<PatientActivitySection />)
    })
})