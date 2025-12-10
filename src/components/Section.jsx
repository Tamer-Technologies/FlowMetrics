import { cn } from "@/lib/utils";

const Section = ({ children, className, title, subtitle }) => {
  return (
    <section
      className={cn(
        "p-15 max-w-420 mx-auto",
        "grid gap-10 grid-cols-1 lg:grid-cols-2 xl:grid-cols-3",
        className
      )}
    >
      <div className="col-span-full">
        <h1>{title}</h1>
        <p className="text-muted-foreground">{subtitle}</p>
      </div>
      {children}
    </section>
  );
};

export default Section;
