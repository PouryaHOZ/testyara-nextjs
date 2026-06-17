'use client';
import { ChangeEvent, useState } from 'react';
import * as persianTools from '@persian-tools/persian-tools';
import { tarazList, konkourTarazList, lessons, konkourSubjects, averageTarazList } from '@/app/lib/data-placeholders';
import { ScoreBox, RankBox } from './score-calc-box';
// import HosseiniAdBanner from '../hosseini-ad-banner';

export default function TakhminClient() {
    const [finalsTaraz, setFinalsTaraz] = useState(Array(21).fill(null).map(() => ({ taraz: 0, score: 0 })));
    const [konkourScores, setKonkourScores] = useState(Array(5).fill(null).map(() => ({ score: 0 })));
    const [konkourAverage, setKonkourAverage] = useState(0);
    const [konkourTaraz, setKonkourTaraz] = useState(0);
    const [finalsAverage, setFinalsAverage] = useState({
        eleventh: { taraz: 0, score: 0 },
        average: { taraz: 0, score: 0 },
        twelfth: { taraz: 0, score: 0 },
        tathirMosbat: false,
    });
    const [finalsScoreInputType, setFinalsScoreInputType] = useState(0);
    const [field, setField] = useState(0);
    const finalsLessonsAmount = [
        [21, 23, 25],
        [10, 11, 12],
    ];
    const changeExamGroup = (e: ChangeEvent<HTMLSelectElement>) => {
        const value = Number(e.target.value);
        setField(value);
        setFinalsTaraz(Array(finalsLessonsAmount[0][value]).fill(null).map(() => ({ taraz: 0, score: 0 })));
        setKonkourScores(Array(konkourSubjects[value].length).fill(null).map(() => ({ score: 0 })));
    };

    const indexToScore = (n: number, index: number) => {
        return tarazList[field][index][n * 4 >= 0 ? n * 4 : 0] + 400;
    };

    const indexToAverageScore = (n: number, grade: number) => {
        const un_neg_idx = n * 4 >= 0 ? n * 4 : 0;
        const idx_floor = Math.floor(un_neg_idx);
        const idx_ceil = Math.ceil(un_neg_idx);
        const score_delta = averageTarazList[field][grade][idx_ceil] - averageTarazList[field][grade][idx_floor];
        const idx_delta = un_neg_idx - idx_floor;
        const score = score_delta * idx_delta + averageTarazList[field][grade][idx_floor] + 400;
        return Math.round(score);
    };

    const finalsScoreInput = (e: ChangeEvent<HTMLInputElement>, i: number) => {
        const index = field === 0 ? i > 19 ? i - 11 : i > 9 ? i - 10 : i : field === 1 ? i > 20 ? i - 12 : i > 10 ? i - 10 : i : i;
        const updatedFinalsTaraz = Object.values(finalsTaraz);
        const input = Number(persianTools.digitsFaToEn((e.target as HTMLInputElement).value));
        // console.log(updatedFinalsTaraz)

        if (finalsScoreInputType == 0) {
            // console.log(input)
            const getTaraz = indexToScore(input, index);
            updatedFinalsTaraz[i] = { taraz: getTaraz, score: input };

            // console.log(input, getTaraz, index, i)
            // console.log(updatedFinalsTaraz)

            setFinalsTaraz(updatedFinalsTaraz);
            const twelfthTaraz = Math.floor(updatedFinalsTaraz.map((e, i) => {
                return ((field === 1 && i < 11) || (field === 0 && i < 10)) ?
                    e.taraz * lessons[field][i].coefficient / 100 : 0;
            })
                .reduce((prev, curr) => {
                    return prev + curr;
                }) / (43 * 10 / 6)) * 100;

            const eleventhTaraz = Math.floor(updatedFinalsTaraz.map((e, i) => {
                return ((field === 1 && i > 10) || (field === 0 && i > 9)) ?
                    e.taraz * lessons[field][i].coefficient / 100 : 0;
            })
                .reduce((prev, curr) => {
                    return prev + curr;
                }) / (17 * 10 / 6)) * 100;

            //console.log(twelfthTaraz,eleventhTaraz,averageTaraz)
            //console.log(finalsLessonsAmount[1][field])
            const eleventhScore = Math.round(updatedFinalsTaraz.map((e, i) => { return (i > finalsLessonsAmount[1][field] - 1) ? e.score * lessons[field][i].coefficient : 0; }).reduce((prev, curr) => { return prev + curr; }) / (17 * 10 / 6) * 100) / 100;
            const twelfthScore = Math.round(updatedFinalsTaraz.map((e, i) => { return (i < finalsLessonsAmount[1][field]) ? e.score * lessons[field][i].coefficient : 0; }).reduce((prev, curr) => { return prev + curr; }) / (43 * 10 / 6) * 100) / 100;
            const tathirMosbat = eleventhScore >= twelfthScore;
            const averageTaraz = tathirMosbat ? Math.round(twelfthTaraz * 43 / 60 + eleventhTaraz * 17 / 60) : twelfthTaraz;
            const averageScore = tathirMosbat ? Math.round(updatedFinalsTaraz.map((e, i) => { return e.score * lessons[field][i].coefficient; }).reduce((prev, curr) => { return prev + curr; })) / 100 : twelfthScore;
            setFinalsAverage({
                eleventh: {
                    score: eleventhScore,
                    taraz: eleventhTaraz,
                },
                average: {
                    score: averageScore,
                    taraz: averageTaraz,
                },
                twelfth: {
                    score: twelfthScore,
                    taraz: twelfthTaraz,
                },
                tathirMosbat: tathirMosbat,
            });
        }
        else {
            const tathirMosbat = true;
            if (i == 0) {
                const twelfthTaraz = indexToAverageScore(input, 0);
                const twelfthScore = input;
                const eleventhTaraz = finalsAverage.eleventh.taraz;
                const eleventhScore = finalsAverage.eleventh.score;
                const averageTaraz = tathirMosbat ? Math.round(twelfthTaraz * 43 / 60 + eleventhTaraz * 17 / 60) : twelfthTaraz;
                const averageScore = tathirMosbat ? Math.round(twelfthScore * 43 / 60 + eleventhScore * 17 / 60) : twelfthScore;

                setFinalsAverage((prevStats) => ({
                    ...prevStats, twelfth: {
                        score: twelfthScore,
                        taraz: twelfthTaraz
                    },
                    average: {
                        score: averageScore,
                        taraz: averageTaraz
                    }
                }));
            }
            else {
                const eleventhTaraz = indexToAverageScore(input, 1);
                const eleventhScore = input;
                const twelfthTaraz = finalsAverage.twelfth.taraz;
                const twelfthScore = finalsAverage.twelfth.score;
                const averageTaraz = tathirMosbat ? Math.round(twelfthTaraz * 43 / 60 + eleventhTaraz * 17 / 60) : twelfthTaraz;
                const averageScore = tathirMosbat ? Math.round(twelfthScore * 43 / 60 + eleventhScore * 17 / 60) : twelfthScore;

                setFinalsAverage((prevStats) => ({
                    ...prevStats, eleventh: {
                        score: eleventhScore,
                        taraz: eleventhTaraz
                    },
                    average: {
                        score: averageScore,
                        taraz: averageTaraz
                    }
                }));
            }

        }
    };

    return (<div className="py-20 flex bg-slate-50 flex-col items-center gap-5">
        <h1 className="border-b-4 font-bold text-2xl text-center border-emerald-400 w-fit mx-auto pb-2 shadow-xs">تخمین رتبه و تراز کنکور و نهایی 1405 و 1404 | تاثیر مثبت یازدهم!</h1>
        <label>گروه آزمایشی: <select
            className="green-select"
            onChange={(e) => {
                changeExamGroup(e);
            }}>
            <option value={0}>تجربی</option>
            <option value={1}>ریاضی</option>
            {/*<option value={2}>انسانی</option>*/}
        </select></label>

        <div className="flex flex-col gap-5 mx-4 lg:mx-32">

            {/*                             Final Exams Score Calculation Section                               */}

            <Section>
                <h2 className="border-b-4 text-2xl w-fit mx-auto my-5 font-bold border-indigo-400">نمرات امتحانات نهایی</h2>
                <label className="font-bold text-center">میخوای معدل وارد کنی یا نمره درس به درس؟ <select
                    onChange={(e) => {
                        setFinalsScoreInputType(Number(e.target.value));
                    }}
                    className="green-select mt-2">
                    <option value={0}>درس به درس</option>
                    <option value={1}>معدل سال به سال</option>
                </select></label>
                <div className="flex justify-evenly lg:justify-center gap-2 md:gap-8 flex-wrap">
                    {finalsScoreInputType == 0 ?
                        (lessons[field].map((e, i) => {
                            if (i < finalsLessonsAmount[0][field] && e.coefficient != 0) {
                                return (<div className="flex flex-col items-center font-bold gap-2 border-2 shadow-md rounded-2xl p-2 py-2" key={'table-endivy-' + i}>
                                    <h1 className="font-bold text-2xl border-b-4 pb-2">{e.title}</h1>
                                    <p className="font-bold text-gray-500 text-xl">تراز: {Math.round(finalsTaraz[i].taraz / 100) * 100}</p>
                                    <input
                                        className="focus:ring-3 duration-300  focus:ring-emerald-200  focus:border-emerald-500 focus:outline-hidden w-28 text-center accent-emerald-500 border-2 border-solid rounded-md shadow-xs"
                                        placeholder="نمره درس"
                                        onChange={(e) => {
                                            finalsScoreInput(e, i);
                                        }} />
                                    <p className="text-red-600 text-sm">تاثیر در تراز کل: {Math.floor(finalsTaraz[i].taraz * lessons[field][i].coefficient / 100)}</p>
                                </div>);
                            }
                        }))
                        :
                        (
                            <><div className="flex flex-col items-center font-bold gap-2 border-2 shadow-md rounded-2xl p-2 py-2" key={'table-endivy-0'}>
                                <h1 className="font-bold text-2xl border-b-4 pb-2">معدل دوازدهم</h1>
                                <p className="font-bold text-gray-500 text-xl">تراز: {finalsAverage.twelfth.taraz}</p>
                                <input
                                    className="focus:ring-3 duration-300  focus:ring-emerald-200  focus:border-emerald-500 focus:outline-hidden w-28 text-center accent-emerald-500 border-2 border-solid rounded-md shadow-xs"
                                    placeholder="نمره درس"
                                    onChange={(e) => {
                                        finalsScoreInput(e, 0);
                                    }} />
                            </div>
                                <div className="flex flex-col items-center font-bold gap-2 border-2 shadow-md rounded-2xl p-2 py-2" key={'table-endivy-0'}>
                                    <h1 className="font-bold text-2xl border-b-4 pb-2">معدل یازدهم</h1>
                                    <p className="font-bold text-gray-500 text-xl">تراز: {finalsAverage.eleventh.taraz}</p>
                                    <input
                                        className="focus:ring-3 duration-300  focus:ring-emerald-200  focus:border-emerald-500 focus:outline-hidden w-28 text-center accent-emerald-500 border-2 border-solid rounded-md shadow-xs"
                                        placeholder="نمره درس"
                                        onChange={(e) => {
                                            finalsScoreInput(e, 1);
                                        }} />
                                </div></>
                        )
                    }
                </div>
                <div className="flex gap-2 mx-4 justify-evenly flex-wrap">
                    <div className="flex flex-wrap w-full gap-2">
                        <ScoreBox title="تراز دوازدهم" scoreType="تراز" score={finalsAverage.twelfth.taraz} footerText={`معدل کتبی: ${finalsAverage.twelfth.score}`} />
                        <ScoreBox title="تراز یازدهم" scoreType="تراز" score={finalsAverage.eleventh.taraz} footerText={`معدل کتبی: ${finalsAverage.eleventh.score}`} />
                    </div>
                    <ScoreBox title="تراز نهایی" scoreType="تراز" score={finalsAverage.average.taraz} footerText={`معدل کتبی: ${finalsAverage.average.score}`} />
                </div>
            </Section>

            {/* <HosseiniAdBanner variant="national" /> */}

            {/*                                     National Exam Score Calculation Center                              */}
            <div id="pos-article-display-card-110535" />

            <Section>
                <h2 className="border-b-4 font-bold text-3xl text-center border-emerald-400 w-fit mx-auto pb-2 shadow-xs">تخمین تراز کنکور</h2>
                <div className="flex gap-6 sm:gap-2 justify-evenly flex-wrap">
                    {
                        konkourSubjects[field].map((e, i) => {
                            return (<div className="flex flex-col items-center font-bold gap-2 border-2 shadow-md rounded-2xl p-2 py-2" key={'table-endivy-' + i}>
                                <h1 className="font-bold text-2xl border-b-4 pb-2">{e.title}</h1>
                                <input
                                    className="focus:ring-3 duration-300  focus:ring-emerald-200  focus:border-emerald-500 focus:outline-hidden w-28 text-center accent-emerald-500 border-2 border-solid rounded-md shadow-xs"
                                    placeholder="درصد"
                                    onChange={(e) => {
                                        const newKonkourTarazList = konkourTarazList[field];
                                        const updatedKonkourScores = [...konkourScores];
                                        const input = Number(persianTools.digitsFaToEn((e.target as HTMLInputElement).value));
                                        updatedKonkourScores[i] = { score: input };
                                        setKonkourScores(updatedKonkourScores);
                                        //console.log(input,i,updatedKonkourScores)
                                        const newKonkourAverage = Math.round(updatedKonkourScores.map((e, i) => { return e.score * konkourSubjects[field][i].coefficient * 100 / (field === 0 ? 36 : 28); }).reduce((prev, curr) => { return prev + curr; })) / 100;
                                        const index = newKonkourAverage / 10;
                                        const indexFloor = Math.floor(index);
                                        const newKonkourTaraz = Math.floor(((newKonkourTarazList[indexFloor + 1] - newKonkourTarazList[indexFloor]) * (index - indexFloor) + newKonkourTarazList[indexFloor]) / 100) * 100;
                                        setKonkourAverage(newKonkourAverage);
                                        setKonkourTaraz(newKonkourTaraz);
                                    }} />
                            </div>);
                        })
                    }
                </div>
                <div className="flex gap-2 mx-4 justify-evenly flex-wrap">
                    <ScoreBox title="تراز کنکور" scoreType="تراز" score={konkourTaraz} footerText={`میانگین درصد: ${konkourAverage}`} />
                </div>
            </Section>

            {/* <HosseiniAdBanner variant="online" /> */}

            {/*                                                 RESULTS                                                                            */}

            <Section>
                <h2 className="border-b-4 font-bold text-3xl text-center border-emerald-400 w-fit mx-auto pb-2 shadow-xs">نتیجه نهایی!</h2>
                <div className="flex gap-2 mx-4 justify-evenly flex-wrap">
                    <ScoreBox title="تراز دوازدهم" scoreType="تراز" score={finalsAverage.twelfth.taraz} footerText={`معدل کتبی: ${finalsAverage.twelfth.score}`} />
                    <ScoreBox title="تراز یازدهم" scoreType="تراز" score={finalsAverage.eleventh.taraz} footerText={`معدل کتبی: ${finalsAverage.eleventh.score}`} />
                </div>
                <div className="flex gap-2 mx-4 justify-evenly flex-wrap">
                    <ScoreBox title="تراز نهایی" scoreType="تراز" score={finalsAverage.average.taraz} footerText={`معدل کتبی: ${finalsAverage.average.score}`} />
                    <ScoreBox title="تراز کنکور" scoreType="تراز" score={konkourTaraz} footerText={`میانگین درصد: ${konkourAverage}`} />
                </div>
                <div className="flex gap-2 mx-4 justify-evenly flex-wrap">
                    <ScoreBox title="تراز کل" scoreType="تراز" score={konkourTaraz * 0.4 + finalsAverage.average.taraz * 0.6} />
                </div>

                <div className="flex gap-2 mx-4 justify-evenly flex-wrap">
                    <RankBox title="رتبه در کشور" score={konkourTaraz} field={field} type={0} />
                </div>
                <div className="flex gap-2 mx-4 justify-evenly flex-wrap">
                    <RankBox title="رتبه در منطقه 1" score={konkourTaraz} field={field} type={1} />
                    <RankBox title="رتبه در منطقه 2" score={konkourTaraz} field={field} type={2} />
                    <RankBox title="رتبه در منطقه 3" score={konkourTaraz} field={field} type={3} />
                </div>
                <div className="flex gap-2 mx-4 justify-evenly flex-wrap">
                    <RankBox title="رتبه در سهمیه 5%" score={konkourTaraz} field={field} type={4} />
                    <RankBox title="رتبه در سهمیه 25%" score={konkourTaraz} field={field} type={5} />
                </div>
            </Section>

            {/* <HosseiniAdBanner variant="qom" /> */}
        </div>
        <div id="pos-article-display-110501" />
    </div>);
}

function Section({ children }: { children: React.ReactNode }) {
    return (<div className="rounded-2xl mx-2 px-2 sm:px-4 gap-5 flex flex-col py-5 border-2 bg-white shadow-lg">{children}</div>);
}
