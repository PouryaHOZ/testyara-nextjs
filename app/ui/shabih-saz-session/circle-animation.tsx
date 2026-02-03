import Circle from './circle';

export default function CircleAnim({ t, playState }:{t:number, playState:boolean}) {
	const transTime = (tex: string | number)=>{return (tex.toString().length > 1 ? tex : '0' + tex);};
	const min = transTime(Math.floor(t / 60));
	const sec = transTime(t - Number(min) * 60);
	return (<>
		<div className="relative size-40 sm:size-48 inline-block">
			<Circle s='100%' playState={playState} d="0.6s"/>
			<Circle s='80%' playState={playState} d="0.3s"/>
			<Circle s='60%' playState={playState} d="0s"/>
			<p className="translate-x-1/2 right-1/2 -translate-y-1/2 top-1/2 absolute text-lg sm:text-xl">{min + ':' + sec}</p>
		</div>
	</>);
}
