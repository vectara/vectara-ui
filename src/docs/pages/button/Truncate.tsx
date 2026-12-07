import { Trash2Icon } from "lucide-react";
import { VuiButtonSecondary, VuiIcon } from "../../../lib";

export const Truncate = () => {
  return (
    <div style={{ display: "flex", width: "150px" }}>
      <VuiButtonSecondary
        color="neutral"
        truncate
        icon={
          <VuiIcon>
            <Trash2Icon />
          </VuiIcon>
        }
      >
        A very long label that will get truncated eventually if the text is long enough
      </VuiButtonSecondary>
    </div>
  );
};
