import { render, fireEvent, screen, waitFor } from "@testing-library/react";
import CheckOrderStatus from "../CheckOrderStatus";
import { SnackBarProvider } from "@/contexts/Snackbar/SnackbarContext";
import { act } from "react";
import "@testing-library/jest-dom";
import { getLatesOrderStatus } from "@/service/checkOrderStatus.service";

jest.mock("@/service/checkOrderStatus.service");

describe("<CheckOrderStatus />", () => {
  beforeEach(() => {
    act(() => {
      render(
        <SnackBarProvider>
          <CheckOrderStatus />
        </SnackBarProvider>,
      );
    });
  });

  const ORDER_NUMBER = "0000000000000";

  const fillOrderInput = (): HTMLInputElement | null => {
    const orderNumberInput = screen
      .getByTestId("orderNumberInput")
      .querySelector("input");

    if (!orderNumberInput) return null;

    fireEvent.change(orderNumberInput, {
      target: {
        value: ORDER_NUMBER,
      },
    });

    return orderNumberInput;
  };

  type FillDOBPickerReturn = {
    input: HTMLInputElement | null;
    todayDate: string;
  };

  const fillDOBPicker = async (): Promise<FillDOBPickerReturn | null> => {
    const today = new Date();
    const DOBPicker: HTMLInputElement =
      screen.getByPlaceholderText("MM/DD/YYYY");

    const DOBExpandPickerButton = screen
      .getByTestId("DOBWrapper")
      .querySelector("button");

    if (!DOBExpandPickerButton) return null;

    fireEvent.click(DOBExpandPickerButton);
    const dateToSelect = await screen.findByText(today.getDate());
    fireEvent.click(dateToSelect); // Selects a date

    return {
      input: DOBPicker,
      todayDate: `${today.getMonth() + 1}/${today.getDate()}/${today.getFullYear()}`,
    };
  };

  // ========= TESTS ========= //

  describe("Independant from user session", () => {
    it("Should render page correctly", () => {
      expect(screen.getByText(/check order status/i)).toBeInTheDocument();
    });

    it("Should fill order number input", () => {
      const orderNumberInput = fillOrderInput();
      if (!orderNumberInput) return;

      expect(orderNumberInput.value).toBe(ORDER_NUMBER);
    });

    it("Should fill DOB input", async () => {
      const data = await fillDOBPicker();
      if (!data) return;

      await waitFor(() => {
        if (!data.input) return;
        expect(data.input.value).toBe(data.todayDate);
      });
    });
  });

  describe("When logged out", () => {
    it("Should display an error snackbar when order has not been found", async () => {
      (getLatesOrderStatus as jest.Mock).mockRejectedValue({
        response: {
          status: 404,
        }
      });

      fillOrderInput();
      await fillDOBPicker();

      const checkStatusButton = screen.getByText(/check status/i);
      fireEvent.click(checkStatusButton);

      await waitFor(() => {
        expect(getLatesOrderStatus).toHaveBeenCalled();
        expect(screen.getByText(/to see your full order history/i)).toBeInTheDocument(); // Part of the message within the error snackbar
      });
    });
  });
});
