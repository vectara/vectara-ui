import { CircleHelpIcon } from "lucide-react";
import { PATCH_COLOR, VuiIcon, VuiPatch, VuiFlexContainer } from "../../../lib";

export const Icons = () => {
  return (
    <VuiFlexContainer spacing="m" wrap>
      {PATCH_COLOR.map((color) => (
        <VuiPatch color={color}>
          <VuiIcon size="m">
            <CircleHelpIcon />
          </VuiIcon>
        </VuiPatch>
      ))}
    </VuiFlexContainer>
  );
};
