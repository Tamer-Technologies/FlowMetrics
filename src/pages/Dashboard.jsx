import { Fragment } from "react";
import { cn } from "@/lib/utils";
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
import { Separator } from "@/components/ui/separator";
import { ScrollArea } from "@/components/ui/scroll-area";
import AppBarChart from "@/components/AppBarChart";
import AppPieChart from "@/components/AppPieChart";
import Section from "@/components/Section";
import EmojiSad from "@/assets/images/emoji-sad.png";
import EmojiMoney from "@/assets/images/emoji-money.png";
import {
  customerSegments,
  PAGE_HEADERS,
  productPerformance,
  recentActivity,
  revenueData,
  STAT_CARDS,
} from "@/constants";

const getTrendColor = (state) => {
  return state === "up" ? "text-greenish-md" : "text-destructive";
};

const getTrendEmoji = (state) => {
  return state === "up" ? EmojiMoney : EmojiSad;
};

const StatCard = ({ item }) => {
  const trendColor = getTrendColor(item.trend.state);

  return (
    <Card className="relative isolate group xl:">
      <CardHeader>
        <CardTitle className="flex items-center gap-3">
          <item.icon /> {item.title}
        </CardTitle>
        <CardAction className={cn(trendColor)}>
          <item.trend.icon />
        </CardAction>
        <CardDescription>{item.description}</CardDescription>
      </CardHeader>
      <CardContent
        className={cn(
          "text-3xl font-semibold flex items-center justify-between",
          trendColor
        )}
      >
        {item.value}
        <item.icon className="absolute text-muted-foreground h-15 w-15 opacity-15 right-3 bottom-3 -z-10" />
        <div
          aria-hidden="true"
          className="absolute group-hover:opacity-10 transition duration-300 top-1/2 left-1/2 -translate-1/2 opacity-0 -z-20"
        >
          <img src={getTrendEmoji(item.trend.state)} alt="emoji" />
        </div>
      </CardContent>
      <CardFooter className="text-muted-foreground">
        change: {item.change}
      </CardFooter>
    </Card>
  );
};

const ActivityFeed = ({ activities }) => {
  return (
    <Card className="max-h-130 xl:row-span-3 flex flex-col lg:h-0 min-h-full">
      <CardHeader>
        <CardTitle>{activities.title}</CardTitle>
      </CardHeader>
      <Separator />
      <CardContent className="flex-1 min-h-0">
        <ScrollArea className="h-full">
          <ul className="flex flex-col gap-3">
            {activities.activites.map((item) => (
              <ActivityItem key={item.id} item={item} />
            ))}
          </ul>
        </ScrollArea>
      </CardContent>
    </Card>
  );
};

const ActivityItem = ({ item }) => {
  return (
    <li className="flex items-center gap-3">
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
  );
};

const CustomerSegmentCard = ({ segments }) => {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Quick Stats</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col gap-2">
        {segments.map((item) => (
          <CustomerSegmentItem key={item.segment} item={item} />
        ))}
      </CardContent>
    </Card>
  );
};

const CustomerSegmentItem = ({ item }) => {
  return (
    <Fragment>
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
    </Fragment>
  );
};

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
        <StatCard key={item.id} item={item} />
      ))}

      <AppBarChart
        data={revenueData}
        dataKey={"month"}
        className={"lg:col-span-2 xl:row-span-3"}
      />
      <ActivityFeed activities={recentActivity} />
      <AppPieChart
        data={productPerformance}
        dataKey={"value"}
        nameKey={"name"}
      />
      <CustomerSegmentCard segments={customerSegments} />
    </Section>
  );
};

export default Dashboard;
