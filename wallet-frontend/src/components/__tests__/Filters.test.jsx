// jest-environment
/* global jest */
import { render, screen, fireEvent } from "@testing-library/react";
import Filters from "../Filters";
import { describe, it, expect } from '@jest/globals';

describe("Filters", () => {
  it("filters list by type", () => {
    const onChange = jest.fn();
    render(
      <Filters
        filters={{ type: "", q: "", from: "", to: "" }}
        onChange={onChange}
      />
    );

    // Find and click the type dropdown
    const typeSelect = screen.getByRole("combobox");
    fireEvent.change(typeSelect, { target: { value: "credit" } });

    // Check if onChange was called with correct type
    expect(onChange).toHaveBeenCalledWith({ type: "credit" });
  });
});
