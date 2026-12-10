import React from "react";
import { useRestaurantStore } from "@/store/useRestaurant";
import { MENU_CATEGORIES } from "@/constant/foodOptions";
import CollapsibleFilter from "./CollapsibleFilter";

const CategoriesPage = () => {
  const {
    appliedCategory,
    setAppliedCategory,
    resetAppliedCategory,
  } = useRestaurantStore();

  return (
    <CollapsibleFilter
      title="Categories"
      options={MENU_CATEGORIES}
      selected={appliedCategory}
      onChange={setAppliedCategory}
      onReset={resetAppliedCategory}
      initialVisible={5}
    />
  );
};

export default CategoriesPage;