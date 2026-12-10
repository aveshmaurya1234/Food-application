import React from "react";
import { useRestaurantStore } from "@/store/useRestaurant";
import { CUISINES } from "@/constant/foodOptions";
import CollapsibleFilter from "./CollapsibleFilter";

const FilterPage = () => {
  const {appliedFilter, setAppliedFilter, resetAppliedFilter, } = useRestaurantStore();

  return (
    <CollapsibleFilter
      title="Cuisines"
      options={CUISINES}
      selected={appliedFilter}
      onChange={setAppliedFilter}
      onReset={resetAppliedFilter}
      initialVisible={5}
    />
  );
};

export default FilterPage;