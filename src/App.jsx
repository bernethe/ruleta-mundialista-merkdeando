import React, {useRef} from 'react';
import confetti from "@hiseb/confetti";

const App = () => {

	const ruleta_ref = useRef(null);

	const people = ['Sofi', 'Fabi', 'Nacho', 'Raisa', 'Alexia', 'Pao', 'Pili', 'Sha'];

	const win = [1, 2, 3, 6, 0, 5, 7, 4];

	const rotRad = 360/people.length;

	let currentPos = 0;

	const handleWheel = () => {

		const toTime = ((Math.random()*3000)+2000);
		const toDeg = -1 * ((1080*(currentPos+1)) + (win[currentPos] * rotRad) );

		ruleta_ref.current.style.transitionDuration = toTime+'ms';
		ruleta_ref.current.style.transform = `rotate(${toDeg}deg)`;

		setTimeout( () => {
			confetti({
				position: { x: window.innerWidth / 2, y: window.innerHeight / 2 }, // Spark location
				count: 550,      // Number of particles
				size: 1.5,       // Particle scaling multiplier
				velocity: 250,   // Initial burst speed
				fade: true       // Fade out instead of just falling off the screen
			});
			currentPos++;
		}, (toTime + 300))
		
	}

	return <div className='w-full h-dvh flex flex-col'>
		<header className='bg-black h-lh'></header>
		<main className='grow flex flex-col justify-around items-center p-4 text-shadow-[0_0_2px_#000]'>
			<div className='aspect-square max-w-xl w-full relative'>
				<div ref={ruleta_ref} className='aspect-square w-full rounded-full border-4 border-black bg-ruleta  rotate-90 flex justify-center items-center font-bold text-2xl text-white transition-all ease-in-out'>
					{ people.map( (item, index) => <div key={index} className='w-full absolute ps-10' style={ { transform: `rotate(${(rotRad*index)}deg)` } }>{item}</div> ) }
				</div>
				<div className='w-12 h-12 bg-black rounded-full absolute left-1/2 top-1/2 -translate-x-6 -translate-y-6'></div>
				<div className='w-10 h-20 bg-black [clip-path:polygon(0%_0%,100%_0%,50%_100%)] absolute -top-12 left-1/2 -translate-x-5'></div>
			</div>
			<button className='font-bold py-2 px-8 border-2 rounded bg-amber-400 hover:bg-amber-500 cursor-pointer' onClick={ handleWheel }>Girar</button>
		</main>
		<footer className='bg-black h-lh'></footer>
	</div>
}

export default App