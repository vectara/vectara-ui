import classNames from "classnames";
import { toast as sonnerToast } from "sonner";
import { CheckIcon, HandIcon, InfoIcon, TriangleAlertIcon, XIcon } from "lucide-react";
import { VuiText } from "../typography/Text";
import { VuiTextColor } from "../typography/TextColor";
import { VuiFlexContainer } from "../flex/FlexContainer";
import { VuiFlexItem } from "../flex/FlexItem";
import { VuiIconButton } from "../button/IconButton";
import { VuiIcon } from "../icon/Icon";
import { VuiSpacer } from "../spacer/Spacer";
import { VuiCopyButton } from "../copyButton/CopyButton";
import { VuiCode } from "../code/Code";
import { CodeLanguage } from "../code/types";
import { VuiLink } from "../link/Link";
import { LinkProps } from "../link/types";

export const addNotification = (props: Omit<Props, "onDismiss">) => {
  return sonnerToast.custom(
    (id) => (
      <VuiNotification
        onDismiss={() => {
          sonnerToast.dismiss(id);
        }}
        {...props}
      />
    ),
    { duration: 10000 }
  );
};

type Props = {
  color: "primary" | "success" | "warning" | "danger";
  message: string;
  onDismiss: () => void;
  children?: React.ReactNode;
  hasCopyButton?: boolean;
  code?: {
    content: string;
    language?: CodeLanguage;
  };
  link?: LinkProps;
};

export const VuiNotification = ({ color, message, onDismiss, children, hasCopyButton, code, link }: Props) => {
  const classes = classNames("vuiNotification", `vuiNotification--${color}`);

  let icon;

  switch (color) {
    case "primary":
      icon = (
        <VuiIcon color="primary">
          <InfoIcon />
        </VuiIcon>
      );
      break;

    case "success":
      icon = (
        <VuiIcon color="success">
          <CheckIcon />
        </VuiIcon>
      );
      break;

    case "warning":
      icon = (
        <VuiIcon color="warning">
          <TriangleAlertIcon />
        </VuiIcon>
      );
      break;

    case "danger":
      icon = (
        <VuiIcon color="danger">
          <HandIcon />
        </VuiIcon>
      );
      break;

    default:
      icon = null;
  }

  const copyValue = code ? `${message}\n\n${code.content}` : message;

  // data-awareness="notification" enables notifications to be closed when a drawer is open,
  // without triggering the drawer to close.
  return (
    <div className={classes} data-testid={`notification-${color}`} data-awareness="notification">
      <VuiFlexContainer alignItems="start" spacing="s">
        <VuiFlexItem grow={1}>
          <VuiFlexContainer alignItems="start" spacing="xs">
            {icon}

            <div>
              <VuiText preserveWhiteSpace>
                <VuiTextColor color={color}>{message}</VuiTextColor>
              </VuiText>

              {code && (
                <>
                  <VuiSpacer size="s" />
                  <VuiCode language={code.language}>{code.content}</VuiCode>
                </>
              )}

              {hasCopyButton && (
                <>
                  <VuiSpacer size="s" />
                  <VuiCopyButton value={copyValue} size="s" label="Copy notification" />
                </>
              )}

              {children && (
                <>
                  <VuiSpacer size="s" />
                  {children}
                </>
              )}

              {link && (
                <>
                  <VuiSpacer size="s" />
                  <VuiLink {...link} />
                </>
              )}
            </div>
          </VuiFlexContainer>
        </VuiFlexItem>

        <VuiFlexItem grow={false} shrink={false}>
          <VuiIconButton
            aria-label="Dismiss message"
            size="xs"
            color="neutral"
            icon={
              <VuiIcon>
                <XIcon />
              </VuiIcon>
            }
            onClick={() => onDismiss()}
            data-testid={`dismissNotificationButton-${color}`}
          />
        </VuiFlexItem>
      </VuiFlexContainer>
    </div>
  );
};
