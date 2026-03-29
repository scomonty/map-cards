import { render, screen, fireEvent } from "@testing-library/react";
import CardList from "../../src/features/cards/CardList";
import { useSelector } from "react-redux";
import { vi } from "vitest";

vi.mock("react-redux", () => ({
  useSelector: vi.fn(),
}));

test("shows error message", () => {
  useSelector.mockReturnValue([]);

  render(<CardList loading={false} error={true} filters={{}} />);

  expect(screen.getByText(/something went wrong/i)).toBeInTheDocument();
});

test("shows error message", () => {
  useSelector.mockReturnValue([]);

  render(<CardList loading={false} error={true} filters={{}} />);

  expect(screen.getByText(/something went wrong/i)).toBeInTheDocument();
});

test("shows loading spinner", () => {
  useSelector.mockReturnValue([]);

  render(<CardList loading={true} error={false} filters={{}} />);

  expect(screen.getByRole("progressbar")).toBeInTheDocument();
});

test("shows no results message", () => {
  useSelector.mockReturnValue([]);

  render(<CardList loading={false} error={false} filters={{}} />);

  expect(screen.getByText(/no results found/i)).toBeInTheDocument();
});

test("renders cards from data", () => {
  const mockData = [
    {
      id: 1,
      label: "Test Place",
      subLabel: "Test Source",
      description: "Test Description",
      imageUrl: "test.jpg",
    },
  ];

  useSelector.mockReturnValue(mockData);

  render(<CardList loading={false} error={false} filters={{}} />);
  expect(screen.getByText("Test Place")).toBeInTheDocument();
  expect(screen.getByText("Test Source")).toBeInTheDocument();
});

test("opens modal when card is clicked", () => {
  const mockData = [
    {
      id: 1,
      label: "Test Place",
      subLabel: "Test Source",
      description: "Test Description",
      imageUrl: "test.jpg",
    },
  ];

  useSelector.mockReturnValue(mockData);

  render(<CardList loading={false} error={false} filters={{}} />);

  const card = screen.getByText("Test Place");

  fireEvent.click(card);

  expect(screen.getByRole("dialog")).toBeInTheDocument();
});
