import React from "react";
import {render} from "@testing-library/react";
import { CircularProgressBar } from "../CircularProgressBar";
describe('testing ',()=>{

    it('renders the component correctly', ()=>{
        render(<CircularProgressBar label="75%" title="Credit"/>)
    })
})