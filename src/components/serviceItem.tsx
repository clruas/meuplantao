import { Activity, CheckCheck, ChevronRight, Clock, Hospital, LetterC, LetterN, Moon, Palmtree, Play, Replace, ShieldPlus, SquareLetterC, SquareLetterN, SquareLetterT, Sun, UserX } from "lucide-react"
import { cn } from "../utils/cn"
import { ServicePeriod, ServiceStatus, ServiceType } from "../utils/types"
import { Button } from "./button"

const statusConfig = {
    [ServiceStatus.Absence]: { color: 'text-red-400', icon: UserX, size: 16, label: 'falta' },
    [ServiceStatus.Completed]: { color: 'text-emerald-400', icon: CheckCheck, size: 16, label: 'realizado' },
    [ServiceStatus.Hospital]: { color: 'text-rose-300', icon: Hospital, size: 16, label: 'hospital' },
    [ServiceStatus.Pause]: { color: 'text-purple-300', icon: Palmtree, size: 16, label: 'férias' },
    [ServiceStatus.Scheduled]: { color: 'text-blue-300', icon: Clock, size: 16, label: 'previsto' },
}

const typeConfig = {
    [ServiceType.Coverage]: { label: 'cobertura', bgColor: 'bg-lime-100', textColor: 'text-lime-500' },
    [ServiceType.Normal]: { label: 'normal', bgColor: 'bg-slate-100', textColor: 'text-slate-400' },
    [ServiceType.Swap]: { label: 'troca', bgColor: 'bg-yellow-100', textColor: 'text-yellow-500' },
}

const periodConfig = {
    [ServicePeriod.Day]: { bgColor: 'bg-slate-100', iconColor: 'text-amber-400', size: 16, icon: Sun, label: 'dia' },
    [ServicePeriod.Night]: { bgColor: 'bg-slate-100', iconColor: 'text-indigo-300', size: 16, icon: Moon, label: 'noite' }
}

export function MonthDisplay({ item }){
    const { period, type, status } = item
    const { icon: IconPeriod, iconColor: periodIconColor } = periodConfig[period]
    const { icon: IconStatus, color: statusIconColor } = statusConfig[status]
    const { bgColor, textColor, label: typeLabel } = typeConfig[type]

    return <div className={cn('flex-1 flex flex-col rounded-md p-0.5', bgColor)} onClick={e => console.log('clicando no item', item)}>
        <div className="flex justify-between">
            <IconPeriod size={16} className={cn(periodIconColor)} />
            <IconStatus size={16} className={cn(statusIconColor)}  />
        </div>
        <div className="flex-1"></div>
        <div className={cn("flex items-center justify-center text-[7px] tracking-tighter uppercase font-semibold", textColor)}>{typeLabel}</div>
    </div>
}

export function WeekDisplay({ item }){
    const { period, type, status, serviceName } = item
    const { icon: IconPeriod, iconColor: periodIconColor } = periodConfig[period]
    const { icon: IconStatus, color: statusIconColor, label: statusLabel } = statusConfig[status]
    const { bgColor, textColor, label: typeLabel } = typeConfig[type]

    return <div className={cn('flex-1 flex flex-col rounded-md py-1.5 px-2', bgColor)}>
        <div className="flex justify-between">
            <IconPeriod size={16} className={cn(periodIconColor)} />
            <div className="flex items-center gap-1">
                <IconStatus size={16} className={cn(statusIconColor)}  />
                <div className={cn('text-[9px] uppercase font-semibold', statusIconColor)}>{statusLabel}</div>
            </div>
        </div>
        <div className="flex-1 text-mist-700/70 py-1 text-xs">{ serviceName }</div>
        <div className={cn("flex text-[9px] uppercase font-semibold", textColor)}>{typeLabel}</div>
    </div>
}

export function DetailDisplay({ item, onEdit }){
    const { period, type, status, serviceName } = item
    const { icon: IconPeriod, iconColor: periodIconColor } = periodConfig[period]
    const { icon: IconStatus, color: statusIconColor, label: statusLabel } = statusConfig[status]
    const { bgColor, textColor, label: typeLabel } = typeConfig[type]

    return <div className={cn('flex-1 flex flex-col rounded-md py-1.5 px-2', bgColor)} onClick={e => onEdit(item)}>
        <div className="flex justify-between">
            <IconPeriod size={16} className={cn(periodIconColor)} />
            <div className="flex items-center gap-1">
                <IconStatus size={16} className={cn(statusIconColor)}  />
                <div className={cn('text-[9px] uppercase font-semibold', statusIconColor)}>{statusLabel}</div>
            </div>
        </div>
        <div className="flex-1 text-mist-700/70 py-2 text-xs">{ serviceName }</div>
        <div className={cn("flex items-center text-[9px] uppercase font-semibold leading-1 p-0.5", textColor)}>{typeLabel}</div>
    </div>
}
