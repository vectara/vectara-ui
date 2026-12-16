type Props = {
  height: number;
  message?: string;
};

// Stands in for a chart with no data: faint gridlines behind a short message.
export const ChartEmptyState = ({ height, message = "No data in this range" }: Props) => (
  <div className="vuiChartEmptyState" style={{ height }}>
    <span className="vuiChartEmptyState__message">{message}</span>
  </div>
);
