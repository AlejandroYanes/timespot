import { format, intervalToDuration } from "date-fns";
import { cn } from "@/utils/ui";
import useHourStyle from "@/hooks/use-hour-style";
import { useLocalSunriseSunset } from "@/hooks/use-sunrise-sunset";

export default function CurrentSunrise({ className }: { className?: string }) {
  const { data, loading } = useLocalSunriseSunset();
  const { hourStyle } = useHourStyle();

  if (loading) return <span className={cn('h-18 content-end', className)}>Loading location...</span>;
  if (!data) return <span className={cn('h-18 content-end', className)}>Location unavailable</span>;

  const sunrise = new Date(data.sunrise);
  const sunset = new Date(data.sunset);
  const now = new Date();
  const timeFormat = hourStyle === '12h' ? 'hh:mm a' : 'HH:mm';
  const sunlightDuration = formatSeconds(Number(data.day_length));

  return (
    <div className={cn('flex flex-col items-center md:items-start w-full md:w-auto', className)}>
      <div className="flex items-center gap-1 text-xs md:text-sm">
        <span>Sun:</span>
        <span>{format(sunrise, timeFormat)} - {format(sunset, timeFormat)} ({sunlightDuration})</span>
      </div>
      <span className="font-semibold text-xs md:text-sm  text-stone-400">{format(now, 'cccc, dd MMM yyyy')}</span>
    </div>
  );
}

function formatSeconds(seconds: number) {
  const duration = intervalToDuration({
    start: 0,
    end: seconds * 1000
  });

  const { hours = 0, minutes = 0 } = duration;

  if (hours > 0) {
    return `${hours}h ${minutes.toString().padStart(2, '0')}m`;
  } else {
    return `${minutes}m`;
  }
}
