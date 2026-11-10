import { cn } from "../utils/cn";
import { format } from "../utils/dateHelpers";
import { DetailDisplay } from "./serviceItem";

export function DayDetailSheet({ day, onClose }){
    console.log(day)
    return <>
        <div className={cn('fixed inset-0 z-30 bg-black/40')} onClick={onClose} />
        <div className="fixed inset-x-0 bottom-0 z-40 max-h-[80vh] overflow-y-auto rounded-t-sm bg-white shadow-lg">
            <div className="flex items-center justify-center p-2 bg-mist-100 font-bold text-mist-700">
                {/* <div>{format(day.date, 'PPPP')}</div> */}
                <div>{format(day.date, 'eeee - dd/MM/y')} </div>
            </div>
            <div className="bg-white">
                {day.items.map((item, idx) => <DetailDisplay item={item} />)}
            </div>
        </div>
    </>
}