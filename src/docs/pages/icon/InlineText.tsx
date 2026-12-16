import { StarIcon } from "lucide-react";
import { VuiIcon, VuiText } from "../../../lib";

export const InlineText = () => {
  return (
    <VuiText>
      <p>
        Here's some text inline with an icon{" "}
        <VuiIcon size="s">
          <StarIcon />
        </VuiIcon>
      </p>
    </VuiText>
  );
};
