import { Activity, CheckCheck, ChevronRight, Clock, Hospital, LetterC, LetterN, Moon, Palmtree, Play, Replace, ShieldPlus, SquareLetterC, SquareLetterN, SquareLetterT, Sun, UserX } from "lucide-react"
import { cn } from "../utils/cn"
import { ServicePeriod, ServiceStatus, ServiceType } from "../utils/types"
import { Button } from "./button"

const itemConfig1 = {
    [ServicePeriod.Day]: { color:  'bg-slate-100' },
    [ServicePeriod.Night]: { color: 'bg-slate-300' }
}

const periodConfig1 = {
    [ServicePeriod.Day]: { color: 'text-amber-400', size: 16, icon: Sun, label: 'dia' },
    [ServicePeriod.Night]: { color: 'text-white', size: 16, icon: Moon, label: 'noite' }
}

const statusConfig = {
    [ServiceStatus.Absence]: { color: 'text-red-400', icon: UserX, size: 16, label: 'falta' },
    [ServiceStatus.Completed]: { color: 'text-emerald-400', icon: CheckCheck, size: 16, label: 'realizado' },
    [ServiceStatus.Hospital]: { color: 'text-rose-300', icon: Hospital, size: 16, label: 'hospital' },
    [ServiceStatus.Pause]: { color: 'text-purple-300', icon: Palmtree, size: 16, label: 'férias' },
    [ServiceStatus.Scheduled]: { color: 'text-blue-300', icon: Clock, size: 16, label: 'previsto' },
}

const typeColor = 'text-mist-400'
const typeConfig1 = {
    [ServiceType.Coverage]: { color: typeColor, icon: LetterC, size: 16, label: 'cobertura' },
    [ServiceType.Normal]: { color: typeColor, icon: LetterN, size: 16, label: 'normal' },
    [ServiceType.Swap]: { color: typeColor, icon: SquareLetterT, size: 16, label: 'troca' },
}

const typeConfig = {
    [ServiceType.Coverage]: { label: 'cobertura', bgColor: 'bg-lime-100', textColor: 'text-lime-500' },
    [ServiceType.Normal]: { label: 'normal', bgColor: 'bg-slate-100', textColor: 'text-slate-400' },
    [ServiceType.Swap]: { label: 'troca', bgColor: 'bg-yellow-100', textColor: 'text-yellow-500' },
}

const periodConfig = {
    //[ServicePeriod.Day]: { textColor: 'text-mist-400', bgColor: 'bg-slate-100', iconColor: 'text-amber-400', size: 16, icon: Sun, label: 'dia' },
    ////[ServicePeriod.Night]: { textColor: 'text-white', bgColor: 'bg-slate-300', iconColor: 'text-white', size: 16, icon: Moon, label: 'noite' }
    //[ServicePeriod.Night]: { textColor: 'text-mist-400', bgColor: 'bg-slate-100', iconColor: 'text-indigo-300', size: 16, icon: Moon, label: 'noite' }
    [ServicePeriod.Day]: { bgColor: 'bg-slate-100', iconColor: 'text-amber-400', size: 16, icon: Sun, label: 'dia' },
    [ServicePeriod.Night]: { bgColor: 'bg-slate-100', iconColor: 'text-indigo-300', size: 16, icon: Moon, label: 'noite' }
}

function TypeLabel({ label, textColor }){
    return <div className={cn("flex items-center justify-center text-[8px] tracking-tighter uppercase font-semibold leading-1 p-0.5", textColor)}>{label}</div>
}

export function MonthDisplay({ item }){
    //const bgColor = 'bg-slate-100'
    const { period, type, status } = item
    const { icon: IconPeriod, iconColor: periodIconColor } = periodConfig[period]
    const { icon: IconStatus, color: statusIconColor } = statusConfig[status]
    const { bgColor, textColor, label: typeLabel } = typeConfig[type]

    return <div className={cn('flex-1 flex flex-col rounded-md p-0.5', bgColor)}>
        <div className="flex justify-between">
            <IconPeriod size={16} className={cn(periodIconColor)} />
            <IconStatus size={16} className={cn(statusIconColor)}  />
        </div>
        <div className="flex-1"></div>
        
        {/* velho
        <div className={cn("flex items-center justify-center font-mono text-[8px] uppercase font-semibold", textColor)}>{typeConfig[type].label}</div> */}
        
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

/*
function CustomIcon1({ config, size }){
    const { icon: Icon, color } = config
    return <Icon size={size} className={cn(color)} />
}

function CustomBadge1({ config }){
    const { color, label, icon: Icon } = config
    return <div className={cn('flex items-center leading-2 border rounded-md font-mono text-[9px] uppercase py-0.5 px-1', color)}>
        {label}
    </div>
}

export function MonthDisplay1({ item }){
    const { type, period, status } = item
    const iconSize = 16
    return <div className={cn("flex-1 flex flex-col gap-1 rounded-xs p-0.5 text-black/40", itemConfig[period].color)}>
        <div className="flex-1 flex">
            <CustomIcon config={periodConfig[period]} size={iconSize} />
        </div>
        <div className="flex justify-end gap-1 items-center">
            <CustomIcon config={typeConfig[type]} size={iconSize} />
            <CustomIcon config={statusConfig[status]} size={iconSize} />
        </div>
    </div>
}

export function WeekDisplay1({ item }){
    const { type, period, status, serviceName } = item
    const iconSize = 20
    return <div className={cn("flex-1 flex flex-col gap-1 rounded-sm p-1 text-black/40", itemConfig[period].color)}>
        <div className="flex items-start gap-2">
            <CustomIcon config={periodConfig[period]} size={iconSize} />
            <div className="text-mist-600 text-xs font-light my-0.5">{serviceName}</div>
        </div>
        <div className="flex-1"></div>
        <div className="flex justify-end gap-1 items-center">
            <CustomBadge config={typeConfig[type]} size={iconSize} />
            <CustomBadge config={statusConfig[status]} size={iconSize} />
        </div>
    </div>
}

export function DetailDisplay1({ item, onEdit }){
    const { icon: Icon, color, label } = periodConfig[item.period]
    const { type, period, status, serviceName } = item
    const iconSize = 20
    function handleEdit(){
        onEdit(item)
    }
    function handleDelete(){

    }
    return <div className="bg-slate-100 rounded-lg p-3">
        <div className="flex gap-2">
            <div className="text-mist-600">{label}</div>
            <CustomBadge config={periodConfig[period]} />
            <div>{type}</div>
            <div>{status}</div>
        </div>
        <div className="text-mist-500 py-4">
            <div className="text-sm">{serviceName}</div>
        </div>
        <div className="flex justify-between">
            <div className="flex">
                <Button onClick={handleEdit}>Detalhes</Button>
                <Button link className="text-red-500 font-semibold" onClick={handleDelete}>EXCLUIR</Button>
            </div>
        </div>
    </div>
}

*/



{/* <CustomIcon config={periodConfig[period]} size={iconSize} /> */}
{/* 
<Icon size={22} />
<div className="">{serviceName}</div>
<div className="">{serviceName}</div>
<div className="">{type}</div>
<div className="">{period}</div>
<CustomBadge config={typeConfig[type]} size={iconSize} />
<CustomBadge config={statusConfig[status]} size={iconSize} />
<ChevronRight /> 
*/}

/*

// const { type, period, status, serviceName } = item
// const iconSize = 20
// return <div className={cn("flex-1 flex flex-col gap-1 rounded-sm p-1 text-black/40", itemConfig[period].color)}>
//     <div className="flex items-start gap-2">
//         <CustomIcon config={periodConfig[period]} size={iconSize} />
//         <div className="text-mist-600 text-xs font-light my-0.5">{serviceName}</div>
//     </div>
//     <div className="flex-1"></div>
//     <div className="flex justify-end gap-1 items-center">
//         <CustomBadge config={typeConfig[type]} size={iconSize} />
//         <CustomBadge config={statusConfig[status]} size={iconSize} />
//     </div>
// </div>

{/ * <div className="flex items-center gap-2">
    <CustomBadge config={typeConfig[type]} size={iconSize} />
    <Icon size={22} />
</div> * /}


//////////////////////////////////////////////////////////////////////////

function Icon({ size, name: Name, className = '' }){
    return <Name size={size} className={className} />
}

function TypeIcon({ type, period, size }) {
    const isDay = period == ServicePeriod.Day
    if(type == ServiceType.Normal)
        return <SquareLetterN size={size} />
    if(type == ServiceType.Swap)
        return <SquareLetterT size={size} />
    if(type == ServiceType.Coverage)
        return <SquareLetterC size={size} />
}

function PeriodIcon({ period, size = 16 }){
    return period == ServicePeriod.Day
        ? <Sun size={size} className="text-amber-400" />
        : <Moon size={size} className="text-white" />
}

function StatusIcon({ period, status }){
    if(status == ServiceStatus.Completed)
        return <CheckCheck size={16} className={cn(period == ServicePeriod.Day ? "text-emerald-400" : "text-emerald-400")} />
    if(status == ServiceStatus.Scheduled)
        return <Clock size={16} className={cn(period == ServicePeriod.Day ? "text-sky-300" : "text-sky-400")} />
    if(status == ServiceStatus.Absence)
        return <UserX size={16} className={cn(period == ServicePeriod.Day ? "text-red-400" : "text-red-400")} />
    if(status == ServiceStatus.Hospital)
        return <Hospital size={16} className={cn(period == ServicePeriod.Day ? "text-indigo-400" : "text-indigo-400")} />
    if(status == ServiceStatus.Pause)
        return <Palmtree size={16} className={cn(period == ServicePeriod.Day ? "text-lime-500" : "text-lime-500")} />
}

export function MonthDisplay({ item }){
    const { period, status, type } = item
    const isDay = period == ServicePeriod.Day
    const bgColor = isDay ? 'bg-slate-100' : 'bg-slate-300'
    return <div className={cn("flex-1 flex flex-col gap-1 rounded-sm p-0.5 text-black/40", bgColor)}>
        <div className="flex-1 flex justify-between">
            <PeriodIcon period={period} />
        </div>
        <div className="flex justify-end gap-1 items-center">
            <div className={cn("text-mist-400", isDay && "text-mist-400/50")}>
                <TypeIcon type={type} period={period} size={16} />
            </div>
            <StatusIcon period={period} status={status} />
        </div>
    </div>
}

export function WeekDisplay({ item }){
    const { period, status, type } = item
    const bgColor = period == ServicePeriod.Day ? 'bg-slate-100' : 'bg-slate-300'
    const typeNames = { coverage: 'cobertura', normal: 'normal', swap: 'troca' }
    const statusNames = { completed: 'realizado', scheduled: 'previsto', absence: 'falta' }
    return <div className={cn("flex-1 flex flex-col gap-1 rounded-sm p-1 text-black/40", bgColor)}>
        <div className="flex-1 flex gap-1">
            <PeriodIcon period={period} size={20} />
            <div>Plantao daniel</div>
        </div>
        <div className="flex justify-end gap-2 items-center">
            <div className="flex items-center leading-1 border rounded-sm text-[9px] uppercase font-mono px-1 py-1.5 font-bold text-mist-400">{typeNames[type]}</div>
            {/ * <StatusIcon period={period} status={status} /> * /}
            <div className="text-[9px] uppercase border rounded-sm leading-1 px-1 py-1.5 font-mono font-bold">{statusNames[status]}</div>
        </div>
    </div>
}
export function WeekDisplay1({ item }){
    const { period, status, type } = item
    const bgColor = period == ServicePeriod.Day ? 'bg-slate-100' : 'bg-slate-300'
    const typeNames = { coverage: 'cobertura', normal: 'normal', swap: 'troca' }
    return <div className={cn("flex-1 flex flex-col gap-1 rounded-sm p-1 text-black/40", bgColor)}>
        <div className="flex-1 flex justify-between">
            <PeriodIcon period={period} />
        </div>
        <div className="flex justify-end gap-2 items-center">
            <div className="flex items-center leading-1 border rounded-sm text-[9px] uppercase font-mono px-1 py-1.5 font-bold text-mist-400">{typeNames[type]}</div>
            <StatusIcon period={period} status={status} />
        </div>
    </div>
}

export function DetailDisplay({ item }){
    const { period, status, type } = item
    const bgColor = period == ServicePeriod.Day ? 'bg-slate-100' : 'bg-slate-300'
    const typeNames = { coverage: 'cobertura', normal: 'normal', swap: 'troca' }
    return <div className={cn("flex-1 flex flex-col gap-1 rounded-sm p-1 text-black/40", bgColor)}>
        <div className="flex-1 flex justify-between">
            <PeriodIcon period={period} />
        </div>
        <div className="flex justify-end gap-2 items-center">
            <div className="flex items-center leading-1 border rounded-sm text-[9px] uppercase font-mono px-1 py-1.5 font-bold text-mist-400">{typeNames[type]}</div>
            <StatusIcon period={period} status={status} />
        </div>
    </div>
}
*/