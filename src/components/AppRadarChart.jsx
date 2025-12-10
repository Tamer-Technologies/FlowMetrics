import { PolarAngleAxis, PolarGrid, Radar, RadarChart } from "recharts";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import { getChartConfigHoriz } from "@/utils/restructureData";
import { cn } from "@/lib/utils";

export const description = "A radar chart with lines only";

export default function AppRadarChart({ data, nameKey, className }) {
  if (!data) return <p>No Data Provided</p>;

  const chartData = data.data;

  const chartConfig = getChartConfigHoriz(chartData, nameKey);

  return (
    <Card className={cn("max-h-120 min-h-90 flex", className)}>
      <CardHeader>
        <CardTitle>{data.title}</CardTitle>
        <CardDescription>{data.description}</CardDescription>
      </CardHeader>
      <CardContent className="flex-1 min-h-0">
        <ChartContainer
          config={chartConfig}
          className="flex items-center justify-center w-full h-full"
        >
          <RadarChart data={chartData}>
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent indicator="line" />}
            />
            <PolarAngleAxis dataKey={nameKey} />
            <PolarGrid radialLines={false} />

            {Object.keys(chartConfig).map((key) => (
              <Radar
                key={key}
                dataKey={key}
                fill={chartConfig[key].color}
                fillOpacity={0}
                stroke={chartConfig[key].color}
                strokeWidth={2}
              />
            ))}
            <ChartLegend
              content={<ChartLegendContent className="flex flex-wrap" />}
            />
          </RadarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
