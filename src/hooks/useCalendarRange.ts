import { useMemo } from "react";
import { useAppStore } from "../store/useAppStore";
import { addDays, differenceInCalendarDays } from "date-fns";
import { toISODate } from "../utils/dateHelpers";

function createDays(services, items, period){
    const serviceNameById = new Map(services.map(s => [s.id, s.name]))

    const totalDays = differenceInCalendarDays(period.end, period.start)
    const days = []
    for(let i = 0; i <= totalDays; i++){
        const date = addDays(period.start, i)
        days.push({ 
            date, 
            items: items.filter(item => {
                const key = item.swapDate ?? item.date
                return key == toISODate(date)
            }).map(item => ({ ...item, serviceName: item.serviceId ? serviceNameById.get(item.serviceId) ?? 'Plantão removido' : item.info })) 
        })
    }
    return days
}

export function useCalendarRange(period){
    const { services, items } = useAppStore()
    return useMemo(
        () => createDays(services, items, period),
        [services, items, period]
    )
}