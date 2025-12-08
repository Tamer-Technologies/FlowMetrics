import { Pie, PieChart } from "recharts";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";

export const description = "A pie chart with a label";

export default function AppPieChart({ chartData, value, label }) {
  if (!chartData) return <p>No Data Provided</p>;

  const chartConfig = chartData.reduce((acc, current) => {
    const key = current.name;
    acc[key] = { label: key, color: current.fill };
    return acc;
  }, {});

  return (
    <ChartContainer
      config={chartConfig}
      className="flex items-center justify-center w-full h-full max-h-[250px]"
    >
      <PieChart>
        <ChartTooltip content={<ChartTooltipContent hideLabel />} />
        <Pie
          data={chartData}
          dataKey={value}
          nameKey={label}
          label
          labelLine={false}
        />
      </PieChart>
    </ChartContainer>
  );
}
