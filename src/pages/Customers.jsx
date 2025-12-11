import Section from "@/components/Section";
import { Button } from "@/components/ui/button";
import { DataTable } from "@/components/ui/data-table";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { StarRating } from "@/components/ui/star-rating";
import { customerPage } from "@/constants/customersData";
import { cn } from "@/lib/utils";
import { Clock, Mail, MapPin, MoreHorizontal, Phone } from "lucide-react";

const columns = [
  {
    accessorKey: "customer",
    header: "Customer",
    filterFn: (row, columnId, filterValue) => {
      const customerData = row.original[columnId];

      const customerName = customerData?.name;

      if (customerName) {
        return customerName.toLowerCase().includes(filterValue.toLowerCase());
      }

      return false;
    },
    cell: ({ row }) => {
      const rowValue = row.getValue("customer");

      return (
        <div>
          <p className="font-semibold">{rowValue.name}</p>
          <p className="text-muted-foreground">Joined {rowValue.joined}</p>
        </div>
      );
    },
  },
  {
    accessorKey: "contact",
    header: "Contact",
    cell: ({ row }) => {
      const rowValue = row.getValue("contact");

      return (
        <div className="text-xs">
          <p className="font-semibold flex items-center">
            <Mail className="h-3" /> {rowValue.email}
          </p>
          <p className="text-muted-foreground flex items-center">
            <Phone className="h-3" />
            {rowValue.phone}
          </p>
          <p className="text-muted-foreground flex items-center">
            <MapPin className="h-3" />
            {rowValue.location}
          </p>
        </div>
      );
    },
  },

  {
    accessorKey: "plan",
    header: "Plan",
    cell: ({ row }) => {
      const rowValue = row.getValue("plan");

      return (
        <div className="flex">
          <div
            className={`font-semibold text-xs text-center rounded-full px-2 py-0.5  bg-accent dark:bg-secondary`}
          >
            {rowValue}
          </div>
        </div>
      );
    },
  },
  {
    accessorKey: "value",
    header: "Value",
    cell: ({ row }) => {
      const rowValue = row.getValue("value");
      const formatter = new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD",
      }).format(rowValue);

      return <div className="font-semibold">{formatter}</div>;
    },
  },
  {
    accessorKey: "orders",
    header: "Orders",
  },
  {
    accessorKey: "rating",
    header: "Rating",
    cell: ({ row }) => {
      return (
        <div>
          <StarRating
            rating={row.getValue("rating")}
            size={16}
            color={"text-primary"}
            showValue="true"
          />
        </div>
      );
    },
  },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ row }) => {
      const rowValue = row.getValue("status");
      const stateStyles = {
        default:
          "font-semibold text-xs text-center rounded-full px-2 py-0.5 bg-green-300 text-green-950",
        "at risk": "bg-red-300 text-red-950",
        trial: "bg-blue-300 text-blue-950",
      };

      return (
        <div className="flex flex-col items-start gap-1">
          <div
            className={cn(
              stateStyles.default,
              stateStyles[rowValue.label.toLowerCase()]
            )}
          >
            {rowValue.label}
          </div>
          <span className="text-muted-foreground flex items-center">
            <Clock className="h-3" /> {rowValue.time}
          </span>
        </div>
      );
    },
  },
  {
    id: "actions",
    cell: ({ row }) => {
      const payment = row.original;

      return (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="h-8 w-8 p-0">
              <span className="sr-only">Open menu</span>
              <MoreHorizontal className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuLabel>Actions</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem
              onClick={() =>
                navigator.clipboard.writeText(payment.customer.name)
              }
            >
              Copy name
            </DropdownMenuItem>
            <DropdownMenuItem>View customer</DropdownMenuItem>
            <DropdownMenuItem>View payment details</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      );
    },
  },
];

const Customers = () => {
  return (
    <Section title={customerPage.title} subtitle={customerPage.description}>
      <DataTable
        columns={columns}
        data={customerPage.customerData}
        className={"col-span-full"}
        filterBy={"customer"}
      />
    </Section>
  );
};

export default Customers;
