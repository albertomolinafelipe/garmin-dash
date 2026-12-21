import { useState } from "react";
import { addDays, format, parseISO } from "date-fns";
import { CalendarDays } from "@/theme/icons";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
	Popover,
	PopoverTrigger,
	PopoverContent,
} from "@/components/ui/popover";
import { monday } from "./model";

function weekLabel(first: Date) {
	return `${format(first, "'W'II · d MMM")} – ${format(addDays(first, 6), "d MMM yyyy")}`;
}

export function WeekPicker({
	label,
	value,
	onChange,
}: {
	label: string;
	value: string;
	onChange: (monday: string) => void;
}) {
	const [open, setOpen] = useState(false);
	const selected = parseISO(value);
	return (
		<div className="grid min-w-0 gap-1.5">
			<span>{label}</span>
			<Popover open={open} onOpenChange={setOpen}>
				<PopoverTrigger asChild>
					<Button
						type="button"
						variant="outline"
						aria-label={`${label}: ${weekLabel(selected)}`}
						className="w-full justify-start gap-2 px-2 font-normal"
					>
						<CalendarDays className="size-4" />
						<span className="truncate text-xs">{weekLabel(selected)}</span>
					</Button>
				</PopoverTrigger>
				<PopoverContent className="w-auto p-0" align="start">
					<Calendar
						ISOWeek
						showWeekNumber
						defaultMonth={selected}
						className="[--cell-size:2rem]"
						classNames={{ week_number_header: "w-10" }}
						components={{
							Week: ({ week, className }) => {
								const first = week.days[0].date;
								const key = monday(first);
								return (
									<tr className={className}>
										<td colSpan={8} className="w-full p-0">
											<Button
												type="button"
												variant={key === value ? "default" : "ghost"}
												className="grid w-full grid-cols-[2.5rem_repeat(7,2rem)] gap-0 px-0 font-normal tabular-nums"
												aria-label={weekLabel(first)}
												aria-pressed={key === value}
												onClick={() => {
													onChange(key);
													setOpen(false);
												}}
											>
												<span className="text-xs font-semibold">
													{format(first, "'W'II")}
												</span>
												{week.days.map((day) => (
													<span
														key={day.date.getTime()}
														className={day.outside ? "opacity-50" : undefined}
													>
														{day.date.getDate()}
													</span>
												))}
											</Button>
										</td>
									</tr>
								);
							},
						}}
					/>
				</PopoverContent>
			</Popover>
		</div>
	);
}
