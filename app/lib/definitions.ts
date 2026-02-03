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
    customList:{name:string, time:number}[]|[],
    currentName:string
}

export type standardExamTimeItem = {
    name:string,
    time:number
}

export type darsadgirStateType = {
    mode: number,
    inputs: (number|undefined)[],
    resultA: string,
    resultB: string,
    resultC: string,
}

export type mosahehStateType = {
    beforeAnswer: boolean,
    answerString: string,
    keys: string,
    firstQ: number,
    counter: [number, number, number, string, string, string],
    QNow: number,
};
