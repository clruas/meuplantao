import { ArrowRightLeft, BedDouble, Check, CheckCheck, Clock, Handshake, Hospital, Moon, Palmtree, Replace, ShieldPlus, Sun, Umbrella, User, UserPlus, UserX } from "lucide-react";
import { cn } from "../utils/cn";
import { format, getWeekLabels, isToday } from "../utils/dateHelpers";
import { ServicePeriod, ServiceStatus, ServiceType } from "../utils/types";
import { MonthDisplay } from "./serviceItem";
import { isEqual } from "date-fns";

export function CalendarMonthGrid({ days, selectedDate, onSelectDate }){
    const labels = getWeekLabels()
    return <div className="flex-1 flex flex-col">
        <div className="grid grid-cols-7 text-xs border-neutral-100 border-b">
            {labels.map((label, i) => 
                <span key={i} className="uppercase text-[10px] text-mist-500 flex justify-center">{label}</span>
            )}
        </div>
        <div className="flex-1 grid grid-cols-7 gap-0.5 p-0.5">
            {days.map((day, idx) => {
                const today = isToday(day.date)
                const monthDay = day.date.getDate()
                const hasBg = !(idx % 2)
                return (
                    <div key={idx} className={cn("flex flex-col", hasBg && "bg-neutral-50/50")} onClick={e => onSelectDate(day.date)}>
                        <div className={cn('text-neutral-400 text-[9px] p-0.5 leading-1.5', today && 'font-black text-orange-500')}>{monthDay}</div>
                        <div className="flex-1 flex flex-col gap-0.5">        
                            {day.items.map((item, idx) => <MonthDisplay key={idx} item={item} /> )}
                        </div>
                    </div>
                )
            })}
        </div>
    </div>
}


/*

export function CalendarMonthGrid({ days, selectedDate, onSelectDate }){
    const labels = getWeekLabels()
    return <div className="flex-1 flex flex-col">
        <div className="grid grid-cols-7 text-xs border-neutral-100 border-b">
            {labels.map((label, i) => 
                <span key={i} className="uppercase text-[10px] text-mist-500 flex justify-center">{label}</span>
            )}
        </div>
        <div className="flex-1 grid grid-cols-7 gap-0.5 p-0.5">
            {days.map((day, idx) => {
                //console.log(day)
                const today = isToday(day.date)
                const monthDay = day.date.getDate()
                //const isSelected = isEqual(day.date, selectedDate)
                //console.log(idx % 2 )
                const hasBg = !(idx % 2)
                console.clear
                console.log(hasBg)
                return (
                    //<div key={idx} className={cn('flex flex-col', isSelected && 'bg-mist-100')} onClick={e => onSelectDate(day.date)}>
                    // <div key={idx} className="flex flex-col" onClick={e => onSelectDate(day.date)}>
                    <div key={idx} className={cn("flex flex-col", hasBg && "bg-neutral-50/50")} onClick={e => onSelectDate(day.date)}>
                        <div className={cn('text-neutral-400 text-[9px] p-0.5 leading-1.5', today && 'font-black text-orange-500')}>{monthDay}</div>
                        <div className="flex-1 flex flex-col gap-0.5">        
                            {day.items.map((item, idx) => <MonthDisplay key={idx} item={item} /> )}
                            {/ * {day.items.length == 0 && <div className="flex-1 flex items-center justify-center font-black uppercase text-mist-100">folga</div>} * /}
                        </div>
                    </div>
                )
            })}
        </div>
    </div>
}


<div className="flex-1 grid grid-cols-7 border-neutral-100 border-l border-t">
    {days.map((day, idx) => {
        const today = isToday(day.date)
        const monthDay = day.date.getDate()
        const isSelected = day.date === selectedDate;
        return (
            <div key={idx} className={cn('flex flex-col border-neutral-100 border-b border-r', isSelected && 'bg-mist-100')} onClick={e => onSelectDate(day.date)}>
                <div className={cn('text-neutral-400 text-[9px] pl-0.5 pt-0.5 leading-1.5', today && 'font-black text-orange-500')}>{monthDay}</div>
                <div className="flex-1 flex flex-col gap-0.5 p-0.5">        
                    {day.items.map((item, idx) => <MonthDisplay key={idx} item={item} /> )}
                </div>
            </div>
        )
    })}
</div>

*/