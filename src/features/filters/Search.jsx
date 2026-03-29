import { useDispatch, useSelector } from "react-redux";
import { setFilters } from "../cards/cardSlice";
import { Autocomplete, TextField } from "@mui/material";
import uniqBy from "lodash/uniqBy";

export default function Search({ data }) {
  const dispatch = useDispatch();
  const filters = useSelector((state) => state.map.filters);
  const options = uniqBy(data, "label").map((item) => ({
    id: item.id,
    label: item.label,
  }));

  return (
    <Autocomplete
      options={options}
      getOptionLabel={(option) => option.label}
      inputValue={filters.search}
      value={options.find((opt) => opt.label === filters.search) || null}
      onChange={(event, value) => {
        dispatch(
          setFilters({
            ...filters,
            search: value ? value.label : "",
          }),
        );
      }}
      onInputChange={(event, value) => {
        dispatch(
          setFilters({
            ...filters,
            search: value,
          }),
        );
      }}
      renderInput={(params) => <TextField {...params} label="Search" />}
    />
  );
}
