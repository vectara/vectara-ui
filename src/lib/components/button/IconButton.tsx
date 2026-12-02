import classNames from "classnames";
import { ReactElement, forwardRef, useId } from "react";
import { getTrackingProps } from "../../utils/getTrackingProps";
import { ButtonColor, BUTTON_SIZE } from "./types";
import { createButtonIcon } from "./createButtonIcon";
import { LinkProps } from "../link/types";
import { useVuiContext } from "../context/Context";
import { Props as TooltipProps, VuiTooltip } from "../tooltip/Tooltip";
import { DisabledReason, createButtonTip, preventDisabledActivation } from "./disabledReason";

type Props = {
  className?: string;
  icon: ReactElement;
  "aria-label": string;
  color?: ButtonColor;
  size?: (typeof BUTTON_SIZE)[number];
  onClick?: React.MouseEventHandler<HTMLAnchorElement | HTMLButtonElement>;
  onMouseOver?: React.MouseEventHandler<HTMLAnchorElement | HTMLButtonElement>;
  onMouseOut?: React.MouseEventHandler<HTMLAnchorElement | HTMLButtonElement>;
  onMouseMove?: React.MouseEventHandler<HTMLAnchorElement | HTMLButtonElement>;
  href?: LinkProps["href"];
  target?: LinkProps["target"];
  track?: LinkProps["track"];
  tabIndex?: number;
  isSelected?: boolean;
  isDisabled?: boolean;
  // Explains why the button is disabled, via a tooltip and aria-describedby.
  disabledReason?: string;
  tooltip?: {
    darkTheme?: TooltipProps["darkTheme"];
    position?: TooltipProps["position"];
    usePortal?: TooltipProps["usePortal"];
  };
};

export const VuiIconButton = forwardRef<HTMLButtonElement | null, Props>(
  (
    {
      className,
      icon,
      color = "primary",
      size = "m",
      onClick,
      onMouseOver,
      onMouseOut,
      onMouseMove,
      href,
      target,
      track,
      tabIndex,
      tooltip = {},
      isSelected = false,
      isDisabled = false,
      disabledReason,
      ...rest
    }: Props,
    ref
  ) => {
    const { createLink } = useVuiContext();
    const disabledReasonId = useId();
    const activeDisabledReason = isDisabled ? disabledReason : undefined;

    const props = {
      className: classNames("vuiIconButton", className, `vuiIconButton--${color}`, `vuiIconButton--${size}`, {
        [`vuiIconButton--${color}-isSelected`]: isSelected,
        "vuiIconButton-isDisabled": isDisabled
      }),
      onClick: isDisabled ? preventDisabledActivation : onClick,
      onMouseOver,
      onMouseOut,
      onMouseMove,
      tabIndex,
      "aria-disabled": isDisabled || undefined,
      "aria-describedby": activeDisabledReason ? disabledReasonId : undefined,
      ...rest
    };

    const buttonIcon = createButtonIcon(icon, size, color);

    let iconButton;

    // Anchor tags can't be disabled, so render a button instead.
    if (href && !isDisabled) {
      iconButton = createLink({
        href,
        target,
        ...props,
        ...getTrackingProps(track),
        children: <button ref={ref}>{buttonIcon}</button>
      });
    } else {
      iconButton = (
        <button type="button" {...props} ref={ref}>
          {buttonIcon}
        </button>
      );
    }

    return (
      <>
        <VuiTooltip {...tooltip} tip={createButtonTip(rest["aria-label"], activeDisabledReason)}>
          {iconButton}
        </VuiTooltip>
        {activeDisabledReason && <DisabledReason id={disabledReasonId} disabledReason={activeDisabledReason} />}
      </>
    );
  }
);
