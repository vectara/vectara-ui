import { ReactElement, ReactNode } from "react";
import classNames from "classnames";

export const EMPTY_STATE_SIZE = ["default", "compact"] as const;

type Props = {
  icon?: ReactElement;
  title: ReactNode;
  // A single line explaining why it's empty or what to do next.
  description?: ReactNode;
  action?: ReactNode;
  size?: (typeof EMPTY_STATE_SIZE)[number];
  className?: string;
  "data-testid"?: string;
};

export const VuiEmptyState = ({ icon, title, description, action, size = "default", className, ...rest }: Props) => (
  <div className={classNames("vuiEmptyState", `vuiEmptyState--${size}`, className)} {...rest}>
    {icon && <div className="vuiEmptyState__icon">{icon}</div>}
    <div className="vuiEmptyState__title">{title}</div>
    {description && <div className="vuiEmptyState__description">{description}</div>}
    {action && <div className="vuiEmptyState__action">{action}</div>}
  </div>
);
