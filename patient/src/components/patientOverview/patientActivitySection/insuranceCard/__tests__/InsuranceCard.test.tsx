import React from "react";
import {render} from "@testing-library/react";
import InsuranceCard from "../InsuranceCard";


describe('testing ',()=>{

    it('renders the component correctly', ()=>{
        render(<InsuranceCard />)
    })
})