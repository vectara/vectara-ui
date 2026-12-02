import { VuiText } from "../typography/Text";
import { VuiTextColor } from "../typography/TextColor";

// Disabled buttons use aria-disabled instead of the disabled attribute so they
// stay focusable and hoverable, which lets them explain why they're disabled.
// This blocks their activation, including form submission.
export const preventDisabledActivation = (event: React.MouseEvent) => {
  event.preventDefault();
};

// Combine a button's label with the reason it's disabled, so the tooltip
// doesn't lose the button's name when the reason is shown.
export const createButtonTip = (label?: string, disabledReason?: string) => {
  if (!label || !disabledReason) return label ?? disabledReason;

  return (
    <VuiText size="xs">
      <p>
        <VuiTextColor color="empty">{label}</VuiTextColor>
      </p>
      <p>
        <VuiTextColor color="empty">{disabledReason}</VuiTextColor>
      </p>
    </VuiText>
  );
};

type DisabledReasonProps = {
  id: string;
  disabledReason?: string;
};

// Referenced by the button's aria-describedby. Assistive tech reads the
// description of hidden elements, so it never needs to be visible.
export const DisabledReason = ({ id, disabledReason }: DisabledReasonProps) => (
  <span id={id} hidden>
    {disabledReason}
  </span>
);
