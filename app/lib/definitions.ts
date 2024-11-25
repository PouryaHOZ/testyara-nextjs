export interface dropdownItem {
    title:string;
    href:string;
}

export type shabihSazSessionStateType ={
    isBeforeSettingUp:boolean,
    field:number,
    examDivision:number,
    isCustom:boolean,
    isStarted:boolean,
    currentTime:number,
    customList:{name:string,time:number}[]|[],
    currentName:string
}

export type standardExamTimeItem = {
    name:string,
    time:number
}

export type darsadgirStateType = {
    mode: number,
    inputs: number[],
    resultA: string,
    resultB: string,
    resultC: string,
}