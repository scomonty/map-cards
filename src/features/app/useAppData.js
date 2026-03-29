import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchLocations, setFilters } from "../cards/cardSlice";

export function useAppData() {
  const dispatch = useDispatch();
  const state = useSelector((state) => state.map);

  useEffect(() => {
    const saved = localStorage.getItem("filters");
    if (saved) {
      dispatch(setFilters(JSON.parse(saved)));
    }
  }, [dispatch]);

  useEffect(() => {
    localStorage.setItem("filters", JSON.stringify(state.filters));
  }, [state.filters]);

  useEffect(() => {
    dispatch(fetchLocations(state.filters));
  }, [state.filters, dispatch]);

  return state;
}