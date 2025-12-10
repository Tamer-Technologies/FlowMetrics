import Section from "@/components/Section";
import { DataTable } from "@/components/ui/data-table";
import { StarRating } from "@/components/ui/star-rating";
import { customerPage } from "@/constants/customersData";
import { Mail, MapPin, Phone } from "lucide-react";

const columns = [
  {
    accessorKey: "customer",
    header: "Customer",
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
    accessorKey: "status.label",
    header: "Status",
  },
  {
    accessorKey: "status.time",
    header: "Active Time",
  },
];

const Customers = () => {
  return (
    <Section title={customerPage.title} subtitle={customerPage.description}>
      <DataTable
        columns={columns}
        data={customerPage.customerData}
        className={"col-span-full"}
      />
    </Section>
  );
};

export default Customers;
