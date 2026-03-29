import { createSelector } from "@reduxjs/toolkit";

export const selectFilteredData = createSelector(
  [(state) => state.map.data, (state) => state.map.filters],
  (data, filters) => {

    return data.filter((item) => {
      const matchesSearch = item.label
        ?.toLowerCase()
        .includes(filters.search.toLowerCase());

      const matchesSubLabel =
        filters.subLabels.length === 0 ||
        filters.subLabels.includes(item.subLabel);

      return matchesSearch && matchesSubLabel;
    });
  }
)
