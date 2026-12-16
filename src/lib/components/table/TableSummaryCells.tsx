import classNames from "classnames";
import { VuiTableCell } from "./TableCell";
import { Column, Row, SummaryCells } from "./types";

type Props<T> = {
  columns: Column<T>[];
  cells: SummaryCells;
  hasActionsColumn: boolean;
};

// The cells after the first one in a row that summarizes other rows, such as a group's heading or a footer row.
export const VuiTableSummaryCells = <T extends Row>({ columns, cells, hasActionsColumn }: Props<T>) => {
  const [, ...columnsAfterFirst] = columns;

  return (
    <>
      {columnsAfterFirst.map((column) => {
        const cell = cells[column.name];
        const classes = classNames({
          "vuiTableCell--alignRight": column.align === "right",
          "vuiTableSummaryCell--empty": cell === undefined || cell === null
        });

        return (
          <td key={column.name} className={classes}>
            <VuiTableCell column={column}>{cell}</VuiTableCell>
          </td>
        );
      })}

      {hasActionsColumn && <td className="vuiTableSummaryCell--empty" />}
    </>
  );
};
