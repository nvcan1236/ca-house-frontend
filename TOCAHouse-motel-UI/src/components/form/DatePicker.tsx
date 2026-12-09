import { cn } from "@/lib/utils";
import { Button } from "../ui/button";
import { FormControl } from "../ui/form";
import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover";
import { CalendarIcon } from "lucide-react";
import { Calendar } from "../ui/calendar";
import { format } from "date-fns"

type DateField = {
  value: Date | string | undefined;
  onChange: (value: Date | undefined) => void;
};

const DatePicker = ({ field }: { field: DateField }) => {
  const value = typeof field.value === "string" ? new Date(field.value) : field.value;
  const selected = value && !Number.isNaN(value.getTime()) ? value : undefined;
  return (
    <Popover>
      <PopoverTrigger asChild>
        <FormControl>
          <Button
            variant={"outline"}
            className={cn(
              "w-[240px] pl-3 text-left font-normal",
              !selected && "text-muted-foreground"
            )}
          >
            {selected ? (
              format(selected, "PPP")
            ) : (
              <span>Pick a date</span>
            )}
            <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
          </Button>
        </FormControl>
      </PopoverTrigger>
      <PopoverContent className="w-auto p-0" align="start">
        <Calendar
          mode="single"
          selected={selected}
          onSelect={field.onChange}
          initialFocus
        />
      </PopoverContent>
    </Popover>
  );
};

export default DatePicker;
