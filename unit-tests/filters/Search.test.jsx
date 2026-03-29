import { render, screen, fireEvent } from "@testing-library/react";
import { vi } from "vitest";
import Search from "../../src/features/filters/Search";
import { useDispatch, useSelector } from "react-redux";

vi.mock("react-redux", () => ({
  useDispatch: vi.fn(),
  useSelector: vi.fn(),
}));

test("dispatches on input change", () => {
  const dispatch = vi.fn();

  useDispatch.mockReturnValue(dispatch);
  useSelector.mockReturnValue({ search: "" });

  render(<Search data={[]} />);

  const input = screen.getByRole("combobox");

  fireEvent.change(input, { target: { value: "Test" } });

  expect(dispatch).toHaveBeenCalledWith(
    expect.objectContaining({
      payload: expect.objectContaining({
        search: "Test",
      }),
    }),
  );
});

test("renders unique options", () => {
  useDispatch.mockReturnValue(vi.fn());
  useSelector.mockReturnValue({ search: "" });

  const data = [
    { id: 1, label: "A" },
    { id: 2, label: "A" }, // duplicate
    { id: 3, label: "B" },
  ];

  render(<Search data={data} />);

  const input = screen.getByRole("combobox");

  fireEvent.mouseDown(input);

  expect(screen.getByText("A")).toBeInTheDocument();
  expect(screen.getByText("B")).toBeInTheDocument();
});

test("selecting option dispatches filter update", async () => {
  const dispatch = vi.fn();

  useDispatch.mockReturnValue(dispatch);
  useSelector.mockReturnValue({ search: "" });

  const data = [{ id: 1, label: "Test Place" }];

  render(<Search data={data} />);

  const input = screen.getByRole("combobox");

  fireEvent.mouseDown(input);

  const option = await screen.findByText("Test Place");

  fireEvent.click(option);

  expect(dispatch).toHaveBeenCalledWith(
    expect.objectContaining({
      payload: expect.objectContaining({
        search: "Test Place",
      }),
    }),
  );
});
