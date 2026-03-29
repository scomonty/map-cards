import { useDispatch, useSelector } from "react-redux";
import { setFilters } from "../cards/cardSlice";
import {
  Checkbox,
  Typography,
  FormGroup,
  FormControlLabel,
} from "@mui/material";
import uniqBy from "lodash/uniqBy";

export default function Filter({ data }) {
  const dispatch = useDispatch();
  const filters = useSelector((state) => state.map.filters);

  const subLabels = uniqBy(data, "subLabel").map((i) => i.subLabel);

  const handleToggle = (label) => {
    let updated;

    if (filters.subLabels.includes(label)) {
      updated = filters.subLabels.filter((l) => l !== label);
    } else {
      updated = [...filters.subLabels, label];
    }

    dispatch(setFilters({ ...filters, subLabels: updated }));
  };

  return (
    <div>
      <Typography variant="h6" sx={{ mb: 1 }}>
        Filter
      </Typography>

      <FormGroup>
        {subLabels.map((label) => (
          <FormControlLabel
            key={label}
            control={
              <Checkbox
                checked={filters.subLabels.includes(label)}
                onChange={() => handleToggle(label)}
              />
            }
            label={label}
          />
        ))}
      </FormGroup>
    </div>
  );
}
