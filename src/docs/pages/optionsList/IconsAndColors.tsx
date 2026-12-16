import { useState } from "react";
import { OptionListItem, VuiIcon, VuiOptionsList } from "../../../lib";
import { CopyIcon, SquarePenIcon, Trash2Icon } from "lucide-react";

const options: OptionListItem<string>[] = [
  {
    value: "edit",
    label: "Edit",
    icon: (
      <VuiIcon>
        <SquarePenIcon />
      </VuiIcon>
    )
  },
  {
    value: "copy",
    label: "Copy",
    icon: (
      <VuiIcon>
        <CopyIcon />
      </VuiIcon>
    )
  },
  {
    value: "delete",
    label: "Delete",
    color: "danger",
    icon: (
      <VuiIcon>
        <Trash2Icon />
      </VuiIcon>
    )
  }
];

export const IconsAndColors = () => {
  const [selectedOption, setSelectedOption] = useState("a");

  return (
    <VuiOptionsList
      onSelectOption={(value: string) => {
        setSelectedOption(value);
        alert(`Selected ${value}`);
      }}
      selected={selectedOption}
      options={options}
    />
  );
};
