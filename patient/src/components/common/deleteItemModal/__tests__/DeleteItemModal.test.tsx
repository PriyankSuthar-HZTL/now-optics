import React from "react";
import {render} from "@testing-library/react";
import DeleteItemModal from "../DeleteItemModal";

describe('testing ',()=>{
    it('renders the component correctly', ()=>{
        render(<DeleteItemModal modalOpen={true} setModalOpen={jest.fn()} />)
    })
})