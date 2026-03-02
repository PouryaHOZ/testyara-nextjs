'use client';
import InputBox from '@/app/ui/mosaheh/input-box';
import clsx from 'clsx';
import { useCallback, useEffect, useState } from 'react';
import { mosahehStateType } from '@/app/lib/definitions';
import DetailsBox from '@/app/ui/mosaheh/details-box';
import OutputHeading from '@/app/ui/mosaheh/output-heading';
import QuestionNumberShowcase from '@/app/ui/mosaheh/question-number-showcase';

export default function MosahehClient() {
    const [state, changeState] = useState<mosahehStateType>({ beforeAnswer: true, answerString: '', keys: '', firstQ: 1, counter: [0, 0, 0, '', '', ''], QNow: 1, });
    const calc = useCallback(():mosahehStateType['counter']=>{
		if (state.answerString == undefined || state.keys == undefined) return state.counter;
		const length = Math.min(state.answerString.length, state.keys.length);
		const   a = state.answerString,
                k = state.keys;
        const calc:mosahehStateType['counter'] = [0, 0, 0, '', '', ''];
		const wrong = (i: string | number, a: string)=>{calc[1]++; calc[4] += i + ':' + a + ';';};
		const correct = (i: string | number, a: string)=>{calc[0]++; calc[3] += i + ':' + a + ';';};
		const unset = (i: string | number, a: string)=>{calc[2]++; calc[5] += i + ':' + a + ';';};
		try {
			for (let i = 0;i < length;i++) {
				if (a[i] === '0') unset(i, k[i]);
				else if (a[i] === k[i]) correct(i, a[i]);
				else wrong(i, a[i] + ':' + k[i]);
			}
		} catch (error) {
			console.error('calc function error', error);
		}
		return calc;
	}, [state.answerString, state.keys]);

    useEffect(()=>{
        const result = calc();
        return stateChanger('counter', result);
    }, [state.answerString, state.keys, calc]);

    const stateChanger =  (name: string, value: string|boolean|number|(string|number)[])=> changeState(values =>{ return { ...values, [name]: value };});

    return (<>
    <div className="app-top"/>
    <div className='my-14 mx-4 pt-4'>
        <div className="flex flex-col gap-5 absolute w-fit right-1/2 translate-x-1/2 justify-center duration-300" style={{ opacity: state.beforeAnswer ? '100%' : '0%', pointerEvents: state.beforeAnswer ? 'all' : 'none' }}>
            <InputBox
                oc={(e) => {
                    stateChanger('firstQ', Number(e.target.value || 1));
                    stateChanger('QNow', Number(e.target.value || 1));
                    //console.log(Number(e.target.value || 1));
                    }}
                cn='mx-auto'
                ph='شماره اولین سوال'/>
            <InputBox
                oc={(e) => stateChanger('keys', e.target.value)}
                cn='mx-auto'
                ph='کلید'/>
		    <button
                onClick={()=>stateChanger('beforeAnswer', false)}
                className={'mx-auto block duration-300 green-button text-xl'}>تایید</button>
        </div>
        <div style={{ opacity: !state.beforeAnswer ? '100%' : '0%', pointerEvents: !state.beforeAnswer ? 'all' : 'none' }} className="flex flex-col gap-10">
            <div className="lg:px-16 w-full duration-300 flex gap-10 flex-col-reverse lg:flex-row justify-between">
		        <div className='flex flex-col-reverse lg:flex-row gap-10 h-fit'>
		            <button
                       onClick={()=>stateChanger('beforeAnswer', true)}
                        className={' green-button text-xl'}>اصلاح</button>
		            <div className="flex gap-2 mx-auto">
                        {[{ title: '1', value: '1' },
                            { title: '2', value: '2' },
                            { title: '3', value: '3' },
                            { title: '4', value: '4' },
                            { title: 'نزدن', value: '0' }].map((e, i)=>{
                                return (<button
                                            key={'button-' + i}
                                            className={clsx('text-2xl text-gray-700 border-4 duration-300 border-slate-300 hover:bg-slate-100 focus:ring-slate-200 focus:ring-3  rounded-xl hover:cursor-pointer px-2 shadow-xs',
                                                {
                                                    ' bg-slate-50 ring-3 ring-slate-200 ': state.answerString[state.QNow - 1] === e.value
                                                }
                                            )}
                                            onClick={()=>{const a = state.answerString.split('');
                                            a[state.QNow - 1] = e.value;
                                            console.log(a, state.QNow, a[state.QNow - 1], state.answerString);
                                            stateChanger('answerString', a.join(''));
                                            if (state.QNow != state.firstQ + state.keys.length - 1) stateChanger('QNow', state.QNow * 1 + 1);
                                                else stateChanger('QNow', state.QNow);
                                            }}>{e.title}</button>);
                            })}
                    </div>
		        </div>
                <QuestionNumberShowcase stateChanger={stateChanger} firstQ={state.firstQ} keys={state.keys} QNow={state.QNow}/>
                <OutputHeading counter={state.counter}/>
            </div>
		    <DetailsBox counter={state.counter} firstQ={state.firstQ}/>
        </div>
    </div>
    </>);
}
