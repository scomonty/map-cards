import { render, screen, fireEvent } from "@testing-library/react";
import { vi } from "vitest";
import Filter from "../../src/features/filters/Filter";
import { useDispatch, useSelector } from "react-redux";

vi.mock("react-redux", () => ({
  useDispatch: vi.fn(),
  useSelector: vi.fn(),
}));

test("clicking checkbox adds filter", () => {
  const dispatch = vi.fn();

  useDispatch.mockReturnValue(dispatch);
  useSelector.mockReturnValue({ subLabels: [] });

  const data = [{ id: 1, subLabel: "A" }];

  render(<Filter data={data} />);

  const checkbox = screen.getByRole("checkbox");

  fireEvent.click(checkbox);

  expect(dispatch).toHaveBeenCalledWith(
    expect.objectContaining({
      payload: expect.objectContaining({
        subLabels: ["A"],
      }),
    }),
  );
});

test("clicking checked checkbox removes filter", () => {
  const dispatch = vi.fn();

  useDispatch.mockReturnValue(dispatch);
  useSelector.mockReturnValue({ subLabels: ["A"] });

  const data = [{ id: 1, subLabel: "A" }];

  render(<Filter data={data} />);

  const checkbox = screen.getByRole("checkbox");

  fireEvent.click(checkbox);

  expect(dispatch).toHaveBeenCalledWith(
    expect.objectContaining({
      payload: expect.objectContaining({
        subLabels: [],
      }),
    }),
  );
});

test("handles multiple checkbox selections", () => {
  const dispatch = vi.fn();

  useDispatch.mockReturnValue(dispatch);
  useSelector.mockReturnValue({ subLabels: ["A"] });

  const data = [
    { id: 1, subLabel: "A" },
    { id: 2, subLabel: "B" },
  ];

  render(<Filter data={data} />);

  const checkboxes = screen.getAllByRole("checkbox");

  fireEvent.click(checkboxes[1]); // click "B"

  expect(dispatch).toHaveBeenCalledWith(
    expect.objectContaining({
      payload: expect.objectContaining({
        subLabels: ["A", "B"],
      }),
    }),
  );
});
