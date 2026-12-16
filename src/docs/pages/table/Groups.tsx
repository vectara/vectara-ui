import { useState } from "react";
import { VuiFlexContainer, VuiFlexItem, VuiLink, VuiSpacer, VuiTable, VuiText, VuiToggle } from "../../../lib";

type Expense = {
  id: string;
  name: string;
  quantity: number;
  cost: number;
};

const categories: { name: string; expenses: Expense[] }[] = [
  {
    name: "Travel",
    expenses: [
      { id: "flights", name: "Flights", quantity: 4, cost: 1840 },
      { id: "hotel", name: "Hotel nights", quantity: 6, cost: 1260 }
    ]
  },
  {
    name: "Equipment",
    expenses: [
      { id: "laptops", name: "Laptops", quantity: 2, cost: 3980 },
      { id: "monitors", name: "Monitors", quantity: 3, cost: 897 },
      { id: "cables", name: "Cables", quantity: 12, cost: 144 }
    ]
  },
  { name: "Training", expenses: [] }
];

const summarize = (expenses: Expense[]) => ({
  quantity: expenses.reduce((total, { quantity }) => total + quantity, 0),
  cost: formatCost(expenses.reduce((total, { cost }) => total + cost, 0))
});

const formatCost = (cost: number) => `$${cost.toLocaleString()}`;

export const Groups = () => {
  const [hasGroupCells, setHasGroupCells] = useState(true);
  const [hasFooter, setHasFooter] = useState(true);
  const [isHeaderVisible, setIsHeaderVisible] = useState(true);
  const [canSelectRows, setCanSelectRows] = useState(false);
  const [selectedRows, setSelectedRows] = useState<Expense[]>([]);
  const [openedExpense, setOpenedExpense] = useState<Expense>();

  const columns = [
    {
      name: "name",
      header: { render: () => "Expense" },
      // Keyboards can't click the row, so the link does the same thing.
      render: (expense: Expense) => <VuiLink onClick={() => setOpenedExpense(expense)}>{expense.name}</VuiLink>
    },
    {
      name: "quantity",
      header: { render: () => "Quantity" },
      align: "right" as const
    },
    {
      name: "cost",
      header: { render: () => "Cost" },
      align: "right" as const,
      render: ({ cost }: Expense) => formatCost(cost)
    }
  ];

  const groups = categories.map(({ name, expenses }) => ({
    id: name,
    heading: name,
    cells: hasGroupCells ? summarize(expenses) : undefined,
    rows: expenses
  }));

  const footerRows = [
    { id: "total", cells: { name: "Total", ...summarize(categories.flatMap(({ expenses }) => expenses)) } }
  ];

  return (
    <>
      <VuiFlexContainer wrap spacing="l">
        <VuiFlexItem shrink={false}>
          <VuiToggle
            label="Has group cells"
            checked={hasGroupCells}
            onChange={(e) => setHasGroupCells(e.target.checked)}
          />
        </VuiFlexItem>

        <VuiFlexItem shrink={false}>
          <VuiToggle label="Has footer" checked={hasFooter} onChange={(e) => setHasFooter(e.target.checked)} />
        </VuiFlexItem>

        <VuiFlexItem shrink={false}>
          <VuiToggle
            label="Is header visible"
            checked={isHeaderVisible}
            onChange={(e) => setIsHeaderVisible(e.target.checked)}
          />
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

      <VuiTable
        data-testid="expensesTable"
        idField="id"
        columns={columns}
        groups={groups}
        footerRows={hasFooter ? footerRows : undefined}
        isHeaderVisible={isHeaderVisible}
        onRowClick={setOpenedExpense}
        activeRowId={openedExpense?.id}
        selection={canSelectRows ? { selectedRows, onSelectRow: setSelectedRows } : undefined}
      />

      <VuiSpacer size="m" />

      <VuiText size="s">
        <p>{openedExpense ? `Opened ${openedExpense.name}.` : "Click a row to open it."}</p>
      </VuiText>
    </>
  );
};
