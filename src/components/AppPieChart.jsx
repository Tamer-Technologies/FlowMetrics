import { Pie, PieChart } from "recharts";
import {
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import { getChartConfigVertic } from "@/utils/restructureData";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "./ui/card";

export default function AppPieChart({ data, dataKey, nameKey, className }) {
  if (!data) return <p>No Data Provided</p>;

  const chartData = data.data;

  const chartConfig = getChartConfigVertic(chartData, nameKey);

  return (
    <Card className={className}>
      <CardHeader>
        <CardTitle>{data.title}</CardTitle>
        <CardDescription>{data.description}</CardDescription>
      </CardHeader>
      <CardContent className="flex-1">
        <ChartContainer
          config={chartConfig}
          className="flex items-center justify-center w-full h-full max-h-[250px]"
        >
          <PieChart>
            <ChartTooltip content={<ChartTooltipContent hideLabel />} />
            <Pie
              data={chartData}
              dataKey={dataKey}
              nameKey={nameKey}
              label
              labelLine={false}
            />
            <ChartLegend
              content={<ChartLegendContent className="flex flex-wrap" />}
            />
          </PieChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
