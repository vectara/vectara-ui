import { StarIcon } from "lucide-react";
import { VuiButtonPrimary, VuiIcon } from "../../../lib";
import { Subsection } from "../../components/Subsection";

export const Icons = () => {
  const icon = (
    <VuiIcon>
      <StarIcon />
    </VuiIcon>
  );

  return (
    <>
      <Subsection title="Icon on right">
        <VuiButtonPrimary icon={icon} color="primary" size="m" iconSide="right">
          Icon on right
        </VuiButtonPrimary>
      </Subsection>

      <Subsection title="Icon only">
        <VuiButtonPrimary icon={icon} color="primary" size="m" aria-label="Add to favorites" />
      </Subsection>
    </>
  );
};
