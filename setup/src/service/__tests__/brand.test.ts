import axios from "axios";
import {
  GetAllBrandsInGrid,
  AddBrand,
  UpdateBrand,
} from "../brand.service";

jest.mock("axios");
describe("Brand Information", () => {
  afterEach(() => {
    jest.resetAllMocks();
  });

  describe("GetAllBrandsInGrid", () => {
    test("should make a GET request to the GetAllBrandsInGrid endpoint", async () => {
      const params = {
        pageNumber: 1,
        pageSize: 10,
      };
      await GetAllBrandsInGrid(params, false);
      expect(axios.get).toHaveBeenCalledTimes(1);
    });
  });

  describe("AddBrand", () => {
    test("should make a put request to AddBrand endpoint", async () => {
      const payload = {
        Code: "TE",
        Description: "hello",
        LogoPath: "http://jsjkks.com",
        SmallLogoPath: "http://jsjkks.com",
        EmailId: "abhisekmishra@gmail.com",
        EmailUsername: "abhisekmishra",
        receiptHeader: "http://jsjkks.com",
        receiptFooter: "http://jsjkks.com",
        webSiteUrl: "http://jsjksks.com",
        facebookUrl: "http://jsjkks.com",
        instagramUrl: "http://jsjkks.com",
        youtubeUrl: "http://jsjkks.com",
      };
      await AddBrand(payload);
      expect(axios.post).toHaveBeenCalledTimes(1);
    });
  });

  describe("UpdateBrand", () => {
    test("should make a PUT request to UpdateBrand endpoint", async () => {
      const payload = {
        Code: "TE",
        Description: "hello",
        LogoPath: "http://jsjkks.com",
        SmallLogoPath: "http://jsjkks.com",
        EmailId: "abhisekmishra@gmail.com",
        EmailUsername: "abhisekmishra",
        receiptHeader: "http://jsjkks.com",
        receiptFooter: "http://jsjkks.com",
        webSiteUrl: "http://jsjksks.com",
        facebookUrl: "http://jsjkks.com",
        instagramUrl: "http://jsjkks.com",
        youtubeUrl: "http://jsjkks.com",
      };
      await UpdateBrand(payload, 7);
      expect(axios.put).toHaveBeenCalledTimes(1);
    });
  });
});
