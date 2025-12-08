import { cn } from "@/lib/utils";

const Section = ({ children, className }) => {
  return (
    <section className={cn("p-15 max-w-420 mx-auto", className)}>
      {children}
    </section>
  );
};

export default Section;
