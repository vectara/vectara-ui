import classNames from "classnames";
import { VuiIcon } from "../../icon/Icon";
import { ChevronDownIcon } from "lucide-react";
import { forwardRef } from "react";

const SIZE = ["s", "m", "l"] as const;

type Props = Omit<React.DetailedHTMLProps<React.SelectHTMLAttributes<HTMLSelectElement>, HTMLSelectElement>, "size"> & {
  isInvalid?: boolean;
  options: {
    text: string;
    value: string;
  }[];
  size?: (typeof SIZE)[number];
  fullWidth?: boolean;
};

const sizeToIconSizeMap = {
  s: "s",
  m: "m",
  l: "l"
} as const;

export const VuiSelect = forwardRef<HTMLSelectElement | null, Props>(
  ({ className, id, name, options, value, size = "m", onChange, isInvalid, fullWidth, ...rest }: Props, ref) => {
    const classes = classNames(
      "vuiSelect",
      `vuiSelect--${size}`,
      {
        "vuiSelect-isInvalid": isInvalid,
        "vuiSelect--fullWidth": fullWidth
      },
      className
    );

    const renderedOptions = options.map((option, index) => {
      const { text, ...rest } = option;
      return (
        <option {...rest} key={index}>
          {text}
        </option>
      );
    });

    return (
      <div className={classes}>
        <select ref={ref} id={id} name={name} value={value} onChange={onChange} {...rest}>
          {renderedOptions}
        </select>

        <div className="vuiSelect__caret">
          <VuiIcon color="subdued" size={sizeToIconSizeMap[size]}>
            <ChevronDownIcon />
          </VuiIcon>
        </div>
      </div>
    );
  }
);
