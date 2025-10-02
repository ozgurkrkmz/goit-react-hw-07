import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { changeFilter, selectNameFilter } from "../../redux/filtersSlice";

function Filter() {
  const filter = useSelector(selectNameFilter);
  const dispatch = useDispatch();

  return (
    <input
      type="text"
      value={filter}
      placeholder="Search..."
      onChange={(e) => dispatch(changeFilter(e.target.value))}
    />
  );
}

export default Filter;