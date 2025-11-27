import React from "react";
import {fireEvent, render} from "@testing-library/react";
import MyAccountProfilePictureModal from "../MyAccountProfilePictureModal";


jest.mock("@/service/myAccountProfile.service", () => ({
  updateMyAccountProfilePicture: jest.fn().mockResolvedValue({
    data: {
      error : null
    },
  }),
}));
describe('testing ',()=>{

    it('renders the component correctly', ()=>{
        const props = {
          image  : "",
          setProfilePictureModal : jest.fn(),
          selectedFile : null,
          setProfilePicture : jest.fn(),
          patientId : "2"
        
        }
        render(<MyAccountProfilePictureModal {...props}/>)
    })
    it("checks whether onclicking the save button showcropped function is called", async ()=>{
      const props = {
        image  : "",
        setProfilePictureModal : jest.fn(),
        selectedFile : null,
        setProfilePicture : jest.fn(),
        patientId : "2"

      
      }
    
      const {getByTestId} = render(<MyAccountProfilePictureModal {...props}/>)
      const btn = getByTestId("save-btn")
      fireEvent.click(btn);
  
})
})