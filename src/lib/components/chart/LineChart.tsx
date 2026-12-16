import {
  Area,
  AreaChart as RechartsAreaChart,
  CartesianGrid,
  Line,
  LineChart as RechartsLineChart,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from "recharts";
import { PatchColor } from "../patch/VuiPatch";
import { ChartEmptyState } from "./ChartEmptyState";
import { getChartColor, getChartColorByIndex } from "./palette";
import {
  chartAxisLineStyle,
  chartLegendProps,
  chartTickStyle,
  chartTooltipProps,
  chartValueAxisMargin,
  chartGridProps
} from "./chartTheme";
import { ValueAxis, maxIntervalsForHeight, valueAxisProps, valueExtent } from "./valueAxis";

export type LineChartSeries = {
  // Key into each datum that holds this series' value.
  dataKey: string;
  // Human-readable label shown in the legend and tooltip. Defaults to dataKey.
  name?: string;
  // Override the auto-assigned palette color with a categorical hue.
  color?: PatchColor;
};

// "line" draws bare lines; "area" fills beneath each line with a translucent
// wash; "stacked-area" stacks those areas so they sum rather than overlap.
export type LineChartVariant = "line" | "area" | "stacked-area";

type Props = {
  // The rows to plot. Each row holds the category value plus one value per series.
  data: Array<Record<string, string | number>>;
  // Key into each datum that holds the category label for the x-axis.
  categoryKey: string;
  series: LineChartSeries[];
  variant?: LineChartVariant;
  // Smooth the lines between points rather than drawing straight segments.
  curved?: boolean;
  // Draw a dot at each data point.
  showPoints?: boolean;
  height?: number;
  showLegend?: boolean;
  showGrid?: boolean;
  showTooltip?: boolean;
  // Charts sharing a syncId highlight the same x position when the user hovers
  // any one of them. Omit to leave a chart unsynced.
  syncId?: string;
  // Align the shared cursor by x-axis "value" rather than by data "index". Use
  // "value" when synced charts have differing point counts. Defaults to "index".
  syncMethod?: "index" | "value";
  // Formats tooltip values and, unless valueAxis labels them, value-axis ticks,
  // e.g. milliseconds to "1.2s".
  formatValue?: (value: number) => string;
  // Chooses the value-axis ticks from the extent of the plotted values, for
  // callers that want ticks round in the unit they label (whole minutes for
  // millisecond data, say) with space above the peak. Tooltips keep formatValue.
  valueAxis?: ValueAxis;
  "data-testid"?: string;
};

export const VuiLineChart = ({
  data,
  categoryKey,
  series,
  variant = "line",
  curved = false,
  showPoints = true,
  height = 320,
  showLegend = series.length > 1,
  showGrid = true,
  showTooltip = true,
  syncId,
  syncMethod,
  formatValue,
  valueAxis,
  ...rest
}: Props) => {
  const isArea = variant === "area" || variant === "stacked-area";
  const isStacked = variant === "stacked-area";
  const scale = valueAxis?.(
    valueExtent(
      data,
      series.map((s) => s.dataKey),
      isStacked
    ),
    { maxIntervals: maxIntervalsForHeight(height, showLegend) }
  );
  const yAxisProps = scale
    ? { ...valueAxisProps(scale, formatValue), width: "auto" as const }
    : { tickFormatter: formatValue };

  const axes = (
    <>
      {showGrid && <CartesianGrid {...chartGridProps} vertical={false} />}
      <XAxis dataKey={categoryKey} tick={chartTickStyle} axisLine={chartAxisLineStyle} tickLine={false} />
      <YAxis tick={chartTickStyle} axisLine={chartAxisLineStyle} tickLine={false} {...yAxisProps} />
      {showTooltip && (
        <Tooltip
          cursor={{ stroke: "var(--vui-color-border-medium)" }}
          formatter={formatValue && ((value) => (typeof value === "number" ? formatValue(value) : value))}
          {...chartTooltipProps}
        />
      )}
      {showLegend && <Legend {...chartLegendProps} />}
    </>
  );

  // Shared marker props keep lines and areas visually identical apart from the fill.
  const markProps = (s: LineChartSeries, index: number) => {
    const color = s.color ? getChartColor(s.color) : getChartColorByIndex(index);
    return {
      key: s.dataKey,
      type: curved ? ("monotone" as const) : ("linear" as const),
      dataKey: s.dataKey,
      name: s.name ?? s.dataKey,
      stroke: color,
      strokeWidth: 2,
      dot: showPoints ? { r: 3, strokeWidth: 0, fill: color } : false,
      activeDot: { r: 5 }
    };
  };

  if (data.length === 0) {
    return (
      <div className="vuiLineChart" {...rest}>
        <ChartEmptyState height={height} />
      </div>
    );
  }

  return (
    <div className="vuiLineChart" {...rest}>
      <ResponsiveContainer width="100%" height={height}>
        {isArea ? (
          <RechartsAreaChart
            data={data}
            syncId={syncId}
            syncMethod={syncMethod}
            {...(scale && { margin: chartValueAxisMargin })}
          >
            {axes}
            {series.map((s, index) => {
              const props = markProps(s, index);
              // Stacked areas tile rather than overlap, so they take a more solid
              // fill; overlapping areas stay translucent to remain readable.
              return (
                <Area
                  {...props}
                  fill={props.stroke}
                  fillOpacity={isStacked ? 0.85 : 0.2}
                  stackId={isStacked ? "stack" : undefined}
                />
              );
            })}
          </RechartsAreaChart>
        ) : (
          <RechartsLineChart
            data={data}
            syncId={syncId}
            syncMethod={syncMethod}
            {...(scale && { margin: chartValueAxisMargin })}
          >
            {axes}
            {series.map((s, index) => (
              <Line {...markProps(s, index)} />
            ))}
          </RechartsLineChart>
        )}
      </ResponsiveContainer>
    </div>
  );
};
