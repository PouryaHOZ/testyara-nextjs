export default function Circle({ s, playState, d }:{s:string, playState:boolean, d:string}) {
	const animationPlayState = playState ? 'running' : 'paused';
	return <div className="animate-[circleAnimate_10s_ease_infinite] rounded-[100%] absolute aspect-square translate-x-1/2 right-1/2 -translate-y-1/2 top-1/2" style={{ width: s, animationDelay: d, animationFillMode: 'both', animationPlayState: animationPlayState }}/>;
}
