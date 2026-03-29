import { renderHook } from "@testing-library/react";
import { vi } from "vitest";
import { useAppData } from "../../src/features/app/useAppData";
import { useDispatch, useSelector } from "react-redux";
import { setFilters, fetchLocations } from "../../src/features/cards/cardSlice";

vi.mock("react-redux", () => ({
  useDispatch: vi.fn(),
  useSelector: vi.fn(),
}));

test("dispatches fetchLocations when filters change", () => {
  const dispatch = vi.fn();

  const filters = { search: "abc" };

  useDispatch.mockReturnValue(dispatch);
  useSelector.mockReturnValue({ filters });

  renderHook(() => useAppData());

expect(dispatch).toHaveBeenCalled();
});

test("returns state from selector", () => {
  const dispatch = vi.fn();

  const mockState = {
    data: [],
    loading: true,
    error: null,
    filters: {},
  };

  useDispatch.mockReturnValue(dispatch);
  useSelector.mockReturnValue(mockState);

  const { result } = renderHook(() => useAppData());

  expect(result.current).toEqual(mockState);
});

test("loads filters from localStorage on mount", () => {
  const dispatch = vi.fn();

  useDispatch.mockReturnValue(dispatch);
  useSelector.mockReturnValue({ filters: {} });

  const mockFilters = { search: "test" };

  vi.spyOn(Storage.prototype, "getItem").mockReturnValue(
    JSON.stringify(mockFilters)
  );

  renderHook(() => useAppData());

  expect(dispatch).toHaveBeenCalledWith(setFilters(mockFilters));
});

test("saves filters to localStorage when filters change", () => {
  const dispatch = vi.fn();

  useDispatch.mockReturnValue(dispatch);
  useSelector.mockReturnValue({ filters: { search: "hello" } });

  const setItemSpy = vi.spyOn(Storage.prototype, "setItem");

  renderHook(() => useAppData());

  expect(setItemSpy).toHaveBeenCalledWith(
    "filters",
    JSON.stringify({ search: "hello" })
  );
});