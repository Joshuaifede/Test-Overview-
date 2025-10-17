import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import NewTransactionForm from "../NewTransactionForm";
import { it, describe, expect, jest } from '@jest/globals';

describe("NewTransactionForm", () => {
  it("submits form and renders new row", async () => {
    const onSubmit = jest.fn();
    render(<NewTransactionForm onSubmit={onSubmit} />);

    // Open the modal
    fireEvent.click(screen.getByText("New Transaction"));

    // Fill out the form
    fireEvent.change(screen.getByLabelText(/amount/i), {
      target: { value: "1000" },
    });
    fireEvent.change(screen.getByLabelText(/reference/i), {
      target: { value: "TEST123" },
    });

    // Submit the form
    fireEvent.click(screen.getByText("Create Transaction"));

    // Check if onSubmit was called with correct data
    await waitFor(() => {
      expect(onSubmit).toHaveBeenCalledWith(
        expect.objectContaining({
          amount: 1000,
          reference: "TEST123",
          type: "credit",
        })
      );
    });
  });
});
