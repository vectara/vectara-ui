import { MouseEvent } from "react";

// Elements that respond to their own clicks, and expanded content, which can contain anything.
const NON_ROW_CLICK_SELECTOR =
  "a, button, input, label, select, textarea, summary, [role='button'], .vuiTableRowTileExpandedContent";

// Whether a click is meant for the row itself, instead of something inside of it, such as a link or a checkbox.
export const isRowClick = ({ target, currentTarget }: MouseEvent<HTMLTableRowElement>) => {
  if (!(target instanceof Element)) return false;
  // React also bubbles clicks from portals, such as an open actions menu, which aren't within the row's DOM.
  if (!currentTarget.contains(target)) return false;
  const nonRowTarget = target.closest(NON_ROW_CLICK_SELECTOR);
  return !nonRowTarget || !currentTarget.contains(nonRowTarget);
};
