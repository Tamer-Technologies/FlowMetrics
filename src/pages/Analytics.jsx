import AppAreaChart from "@/components/AppAreaChart";
import AppBarChart from "@/components/AppBarChart";
import AppRadarChart from "@/components/AppRadarChart";
import Section from "@/components/Section";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { PAGE_HEADERS } from "@/constants";
import { analyticsInsights } from "@/constants/analyticsData";
import { cn } from "@/lib/utils";

const AnalyticsInsightsCards = ({
  ItemIcon,
  title,
  value,
  percentage,
  period,
  state,
}) => (
  <Card>
    <CardHeader className={"flex items-center text-sm"}>
      {ItemIcon && <ItemIcon />} {title}
    </CardHeader>
    <CardContent className={"flex justify-between"}>
      <p className="text-3xl font-semibold ">
        {typeof value == "string"
          ? value
          : new Intl.NumberFormat("en-US").format(value)}
      </p>
      <div className="text-muted-foreground/50 h-full aspect-square">
        {ItemIcon && <ItemIcon className="h-full w-full" />}
      </div>
    </CardContent>
    <CardFooter>
      <p
        className={cn(
          "flex items-center text-sm",
          state.title === "up" ? "text-greenish-md" : "text-destructive"
        )}
      >
        <state.icon className="size-5" /> {percentage}% {period}
      </p>
    </CardFooter>
  </Card>
);

const CustomerSegmentCard = ({ data, className }) => (
  <Card className={className}>
    <CardHeader>
      <CardTitle>{data.title}</CardTitle>
      <CardDescription>{data.description}</CardDescription>
    </CardHeader>
    <CardContent className={"gap-0"}>
      {data.data.map((item) => (
        <Card className={"border-none shadow-none gap-2 py-3"} key={item.title}>
          <CardHeader>
            <CardTitle>{item.title}</CardTitle>
            <CardAction className={"text-muted-foreground"}>
              {item.value} &#40;{item.percentage}%&#41;
            </CardAction>
          </CardHeader>
          <CardContent>
            <Progress value={item.percentage} />
          </CardContent>
        </Card>
      ))}
    </CardContent>
  </Card>
);

const Analytics = () => {
  return (
    <Section
      title={PAGE_HEADERS.analytics.title}
      subtitle={PAGE_HEADERS.analytics.subtitle}
    >
      {analyticsInsights.cards.map((item) => (
        <AnalyticsInsightsCards
          key={item.title}
          ItemIcon={item.icon}
          title={item.title}
          value={item.value}
          percentage={item.percentage}
          period={item.period}
          state={item.state}
        />
      ))}
      <AppAreaChart
        data={analyticsInsights.weeklyTrafficAnalysis}
        dataKey={"day"}
        className={"lg:col-span-2 "}
      />

      <AppRadarChart
        data={analyticsInsights.performanceRadar}
        nameKey={"metric"}
        className={"lg:col-span-2 xl:col-span-1"}
      />

      <AppBarChart
        data={analyticsInsights.monthlyTrends}
        dataKey={"month"}
        className={"lg:col-span-2"}
      />

      <CustomerSegmentCard
        data={analyticsInsights.customerSegments}
        className="lg:col-span-2 xl:col-span-1"
      />
    </Section>
  );
};

export default Analytics;
