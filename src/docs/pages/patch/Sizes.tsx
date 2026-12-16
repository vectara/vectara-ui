import { CompassIcon } from "lucide-react";
import { VuiPatch, VuiFlexContainer, VuiIcon } from "../../../lib";

const sizes = ["xs", "s", "m"] as const;

export const Sizes = () => {
  return (
    <VuiFlexContainer spacing="m" wrap>
      {sizes.map((size) => (
        <div>
          <VuiPatch color="primary" size={size}>
            <VuiIcon>
              <CompassIcon />
            </VuiIcon>
          </VuiPatch>
        </div>
      ))}
    </VuiFlexContainer>
  );
};
