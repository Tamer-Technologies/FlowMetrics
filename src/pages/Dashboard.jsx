import AppBarChart from "@/components/AppBarChart";
import Section from "@/components/Section";
import { Separator } from "@/components/ui/separator";
import { Progress } from "@/components/ui/progress";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  customerSegments,
  PAGE_HEADERS,
  productPerformance,
  recentActivity,
  revenueData,
  STAT_CARDS,
} from "@/constants";
import { cn } from "@/lib/utils";
import EmojiSad from "@/assets/images/emoji-sad.png";
import EmojiMoney from "@/assets/images/emoji-money.png";
import { ScrollArea } from "@/components/ui/scroll-area";
import AppPieChart from "@/components/AppPieChart";

const Dashboard = () => {
  return (
    <Section className="grid gap-10 grid-cols-1 lg:grid-cols-2 xl:grid-cols-3">
      <div className="col-span-full">
        <h1>{PAGE_HEADERS.dashboard.title}</h1>
        <p className="text-muted-foreground">
          {PAGE_HEADERS.dashboard.subtitle}
        </p>
      </div>
      {STAT_CARDS.map((item) => (
        <Card key={item.id} className="relative isolate group xl:">
          <CardHeader>
            <CardTitle className="flex items-center gap-3">
              <item.icon /> {item.title}
            </CardTitle>
            <CardAction
              className={cn(
                item.trend.state === "up"
                  ? "text-greenish-md"
                  : "text-destructive"
              )}
            >
              <item.trend.icon />
            </CardAction>
            <CardDescription>{item.description}</CardDescription>
          </CardHeader>
          <CardContent
            className={cn(
              "text-3xl font-semibold flex items-center justify-between",
              item.trend.state === "up"
                ? "text-greenish-md"
                : "text-destructive"
            )}
          >
            {item.value}
            <item.icon className="absolute text-muted-foreground h-15 w-15 opacity-15 right-3 bottom-3 -z-10 " />
            <div
              aria-hidden="true"
              className="absolute group-hover:opacity-10 transition duration-300 top-1/2 left-1/2 -translate-1/2 opacity-0 -z-20"
            >
              <img
                src={item.trend.state === "up" ? EmojiMoney : EmojiSad}
                alt="emoji"
              />
            </div>
          </CardContent>
          <CardFooter className="text-muted-foreground">
            change: {item.change}
          </CardFooter>
        </Card>
      ))}
      <Card className="lg:col-span-2 xl:row-span-3">
        <CardHeader className="flex items-center justify-between">
          <CardTitle>{revenueData.title}</CardTitle>
          <CardDescription>{revenueData.description}</CardDescription>
        </CardHeader>
        <CardContent>
          <AppBarChart
            chartConfig={revenueData.chartConfig}
            chartData={revenueData.chartData}
          />
        </CardContent>
      </Card>

      <Card className="max-h-130 xl:row-span-3 flex flex-col lg:h-0 min-h-full ">
        <CardHeader>
          <CardTitle>{recentActivity.title}</CardTitle>
        </CardHeader>
        <Separator />
        <CardContent className="flex-1 min-h-0">
          <ScrollArea className="h-full">
            <ul className="flex flex-col gap-3">
              {recentActivity.activites.map((item) => (
                <li key={item.id} className="flex items-center gap-3">
                  <div className="bg-muted-foreground p-1 rounded-md">
                    <item.icon className="text-accent" />
                  </div>
                  <div>
                    <p className="font-bold">{item.message}</p>
                    <p className="text-muted-foreground text-sm">
                      {item.user} &bull; {item.time}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </ScrollArea>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>{productPerformance.label}</CardTitle>
          <CardDescription>{productPerformance.description}</CardDescription>
        </CardHeader>
        <CardContent className="flex-1 ">
          <AppPieChart
            chartData={productPerformance.data.data}
            label={productPerformance.data.dataLabels.name}
            value={productPerformance.data.dataLabels.value}
          />
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>Quick Stats</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-2">
          {customerSegments.map((item) => (
            <>
              <div className="flex justify-between font-semibold">
                <p>
                  {item.segment}{" "}
                  <span className="text-muted-foreground font-normal">
                    ({item.count})
                  </span>
                </p>
                <p>
                  {item.value}{" "}
                  <span className="text-muted-foreground text-sm font-normal block">
                    Avg: {item.avgSpend}
                  </span>
                </p>
              </div>
              <Progress value={item.percentage} />
            </>
          ))}
        </CardContent>
      </Card>
    </Section>
  );
};

export default Dashboard;
