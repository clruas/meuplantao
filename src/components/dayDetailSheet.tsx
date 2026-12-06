import { Moon, Sun, X } from "lucide-react";
import { cn } from "../utils/cn";
import { format } from "../utils/dateHelpers";
import { DetailDisplay } from "./serviceItem";
import { Button } from "./button";

function ServiceAdd(){
    return <div>Adicionar servico</div>
}

function Input({ label, type = "text" }){
    return <div className="flex flex-col bg-mist-100 rounded-sm p-2">
        <span className="text-mist-400 text-xs">{label}</span>
        <input type={type} className="text-mist-700 focus:outline-none" />
    </div>
}

function ServiceForm(){
    return <div className="">
        <div className="flex">
            <div className="flex-1 uppercase font-black text-lg text-mist-600">Novo plantao</div>
            <X className="text-mist-500" />
        </div>
        <div className="flex flex-col gap-1">
            <Input label="Descrição" />
            <Input type="date" label="Data de início" />
            <div className="flex-1 flex gap-1">
                <div className="flex-1 flex items-center gap-2 bg-mist-200 p-3 uppercase rounded-sm text-mauve-400 border border-mist-300">
                    <Sun />
                    <span>Dia</span>
                </div>
                <div className="flex-1 flex items-center gap-2 bg-mist-200 p-3 uppercase rounded-sm text-mauve-400 border border-mist-300">
                    <Moon />
                    <span>noite</span>
                </div>
                
            </div>
            <Input type="number" label="Valor" />
        </div>                
        <div className="flex justify-center gap-2">
            <Button className="flex-1">Salvar</Button>
            <Button>Cancelar</Button>
        </div>
    </div>
}

function ServiceList({ day, onClickItem }){
    return <>
        <div className="flex flex-col items-center text-mist-700">
            <div className="text-sm">{format(day.date, 'eeee')}</div>
            <div className="text-3xl font-bold">{format(day.date, 'dd/MM/y')}</div>
        </div>
        <div className="flex flex-col gap-1 my-3">
            {day.items.map((item, idx) => <DetailDisplay item={item} onEdit={onClickItem} />)}
            {day.items.length == 0 && <div className="text-mist-300 flex items-center justify-center">Sem eventos</div>}
        </div>
        <div className="flex flex-col justify-center gap-1.5">
            <Button primary>Criar novo plantão</Button>
            <Button>Criar nova cobertura</Button>
        </div>        
    </>
}

export function DayDetailSheet({ day, onClose }){
    const count = day.items.length
    //flex flex-col gap-4 py-2 px-3
    function handleEdit(item){
        console.log('MEU ITEM', item)
    }
    return <>
        <div className={cn('fixed inset-0 z-30 bg-black/40')} onClick={onClose} />
        <div className="fixed inset-x-0 bottom-0 z-40 max-h-[80vh] overflow-y-auto rounded-t-3xl bg-white shadow-lg flex flex-col p-3 gap-3">
            <div className="h-1.5 w-12 rounded-full bg-neutral-200 mx-auto" />

            <ServiceList day={day} onClickItem={handleEdit} />
            
        </div>
    </>
}

/*
<div className="">
    <div className="flex">
        <div className="flex-1 uppercase font-black text-lg text-mist-600">Novo plantao</div>
        <X className="text-mist-500" />
    </div>
    <div className="flex flex-col gap-1">
        <Input label="Descrição" />
        <Input type="date" label="Data de início" />
        <div className="flex-1 flex gap-1">
            <div className="flex-1 flex items-center gap-2 bg-mist-200 p-3 uppercase rounded-sm text-mauve-400 border border-mist-300">
                <Sun />
                <span>Dia</span>
            </div>
            <div className="flex-1 flex items-center gap-2 bg-mist-200 p-3 uppercase rounded-sm text-mauve-400 border border-mist-300">
                <Moon />
                <span>noite</span>
            </div>
        </div>
        <Input type="number" label="Valor" />
    </div>                
    <div className="flex justify-center gap-2">
        <Button className="flex-1">Salvar</Button>
        <Button primary className="">Cancelar</Button>
    </div>
</div>
*/