import "@testing-library/jest-dom";
import { vi } from "vitest";

// Mock UUID generation
vi.mock("crypto", () => ({
  randomUUID: () => "test-uuid",
}));

// Mock axios
vi.mock("axios", () => ({
  default: {
    get: vi.fn(),
    post: vi.fn(),
  },
}));
