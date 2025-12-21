import useHourStyle from "@/hooks/use-hour-style";
import { Tabs, TabsList, TabsTrigger } from "@/ui/tabs";

export default function HourStyleSelector() {
  const { hourStyle, toggleHourStyle } = useHourStyle();

  return (
    <Tabs value={hourStyle} onValueChange={toggleHourStyle}>
      <TabsList>
        <TabsTrigger value="12h">12h</TabsTrigger>
        <TabsTrigger value="24h">24h</TabsTrigger>
      </TabsList>
    </Tabs>
  );
}
