import { useState } from "react";
import { VuiFlexContainer, VuiFlexItem, VuiSpacer, VuiTable, VuiToggle } from "../../../lib";

type Region = {
  id: string;
  name: string;
  sales: number[];
};

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

const createRegion = (name: string, firstSale: number): Region => ({
  id: name,
  name,
  sales: MONTHS.map((_, month) => firstSale + ((month * 37) % 90))
});

const americas = [createRegion("North America", 420), createRegion("South America", 180)];
const restOfWorld = [createRegion("Europe", 365), createRegion("Asia Pacific", 290), createRegion("Africa", 95)];
const regions = [...americas, ...restOfWorld];

const columns = [
  {
    name: "name",
    header: { render: () => "Region" },
    width: "160px"
  },
  ...MONTHS.map((month, index) => ({
    name: month,
    header: { render: () => month },
    width: "110px",
    align: "right" as const,
    render: ({ sales }: Region) => sales[index]
  }))
];

const totalsByMonth = Object.fromEntries(
  MONTHS.map((month, index) => [month, regions.reduce((total, { sales }) => total + sales[index], 0)])
);

export const StickyFirstColumn = () => {
  const [isFirstColumnSticky, setIsFirstColumnSticky] = useState(true);
  const [hasGroups, setHasGroups] = useState(false);
  const [canSelectRows, setCanSelectRows] = useState(false);
  const [selectedRows, setSelectedRows] = useState<Region[]>([]);

  const rowsProps = hasGroups
    ? {
        groups: [
          { id: "americas", heading: "Americas", rows: americas },
          { id: "restOfWorld", heading: "Rest of the world", rows: restOfWorld }
        ]
      }
    : { rows: regions };

  return (
    <>
      <VuiFlexContainer wrap spacing="l">
        <VuiFlexItem shrink={false}>
          <VuiToggle
            label="Is first column sticky"
            checked={isFirstColumnSticky}
            onChange={(e) => setIsFirstColumnSticky(e.target.checked)}
          />
        </VuiFlexItem>

        <VuiFlexItem shrink={false}>
          <VuiToggle label="Has groups" checked={hasGroups} onChange={(e) => setHasGroups(e.target.checked)} />
        </VuiFlexItem>

        <VuiFlexItem shrink={false}>
          <VuiToggle
            label="Can select rows"
            checked={canSelectRows}
            onChange={(e) => setCanSelectRows(e.target.checked)}
          />
        </VuiFlexItem>
      </VuiFlexContainer>

      <VuiSpacer size="l" />

      {/* A responsive table replaces its columns with cards in a narrow container, instead of scrolling. */}
      <VuiTable
        {...rowsProps}
        data-testid="salesTable"
        idField="id"
        columns={columns}
        footerRows={[{ id: "total", cells: { name: "Total", ...totalsByMonth } }]}
        isFirstColumnSticky={isFirstColumnSticky}
        isResponsive={false}
        selection={canSelectRows ? { selectedRows, onSelectRow: setSelectedRows } : undefined}
      />
    </>
  );
};
