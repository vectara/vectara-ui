export type Row = Record<string, any>;

export type Header = {
  isSortable?: boolean;
  render?: () => React.ReactNode;
};

export type Column<T> = {
  name: string;
  width?: string;
  header: Header;
  render?: (row: T, rowIndex: number) => React.ReactNode;
  className?: string;
  testId?: string | ((row: T) => string);
  truncate?: boolean;
  // Aligns the column's header and cells, for example to line up numbers on the right.
  align?: "left" | "right";
  // Shown on hover, for example to reveal the full text of a truncated cell.
  title?: (row: T) => string | undefined;
};

// Content keyed by the name of the column it appears in.
export type SummaryCells = Partial<Record<string, React.ReactNode>>;

export type TableGroup<T> = {
  id: string;
  heading: React.ReactNode;
  // The group's own content for the columns after the first. Without it, the heading spans the table.
  cells?: SummaryCells;
  rows: T[];
  testId?: string;
};

export type TableFooterRow = {
  id: string;
  cells: SummaryCells;
  testId?: string;
};

export type OnSort = (column: string, direction: "asc" | "desc" | "none") => void;
