/** @format */

"use client";

import { useState, useEffect } from "react";
import { QuestionData } from "@/app/page";

interface TimerProps {
	isActive: boolean;
	currentQuestion: QuestionData | null;
	onStart: () => void;
	onFinish: () => void;
	onStop: () => void;
}

export default function Timer({
	isActive,
	currentQuestion,
	onStart,
	onFinish,
	onStop,
}: TimerProps) {
	const [elapsed, setElapsed] = useState(0);
	const [isPaused, setIsPaused] = useState(false);
	const [pausedTime, setPausedTime] = useState(0);

	useEffect(() => {
		let interval: NodeJS.Timeout | null = null;

		if (isActive && currentQuestion && !isPaused) {
			interval = setInterval(() => {
				setElapsed(Date.now() - currentQuestion.startTime - pausedTime);
			}, 100);
		} else if (!isActive) {
			setElapsed(0);
			setPausedTime(0);
			setIsPaused(false);
		}

		return () => {
			if (interval) clearInterval(interval);
		};
	}, [isActive, currentQuestion, isPaused, pausedTime]);

	const handlePause = () => {
		if (isPaused) {
			// Resume
			setPausedTime(
				pausedTime + (Date.now() - (currentQuestion?.startTime || 0) - elapsed)
			);
			setIsPaused(false);
		} else {
			// Pause
			setIsPaused(true);
		}
	};

	const handleStop = () => {
		setIsPaused(false);
		setPausedTime(0);
		onStop();
	};

	const formatTime = (ms: number) => {
		const totalSeconds = Math.floor(ms / 1000);
		const minutes = Math.floor(totalSeconds / 60);
		const seconds = totalSeconds % 60;
		const milliseconds = Math.floor((ms % 1000) / 10);

		return `${minutes.toString().padStart(2, "0")}:${seconds
			.toString()
			.padStart(2, "0")}.${milliseconds.toString().padStart(2, "0")}`;
	};

	return (
		<div className='text-center'>
			<div className='mb-6'>
				<h2 className='text-2xl font-bold text-gray-800 mb-2'>
					{currentQuestion
						? `Question ${currentQuestion.id}`
						: "Ready to Start"}
				</h2>
				<div
					className={`text-6xl font-mono font-bold mb-4 ${
						isPaused ? "text-yellow-600" : "text-blue-600"
					}`}>
					{formatTime(elapsed)}
				</div>
				<div className='text-gray-600'>
					{!isActive
						? 'Click "Start Question" to begin'
						: isPaused
						? "Timer paused..."
						: "Time is running..."}
				</div>
			</div>

			<div className='flex gap-4 justify-center items-center'>
				{!isActive ? (
					<button
						onClick={onStart}
						className='px-8 py-4 bg-green-500 text-white rounded-lg font-semibold text-lg hover:bg-green-600 transition-colors shadow-lg'>
						Start Question (Space)
					</button>
				) : (
					<>
						{/* Side Controls */}
						<div className='flex flex-col gap-2'>
							<button
								onClick={handlePause}
								className={`p-3 rounded-lg font-medium transition-colors shadow-lg ${
									isPaused
										? "bg-green-500 text-white hover:bg-green-600"
										: "bg-yellow-500 text-white hover:bg-yellow-600"
								}`}
								title={isPaused ? "Resume" : "Pause"}>
								{isPaused ? "▶️" : "⏸️"}
							</button>
							<button
								onClick={handleStop}
								className='p-3 bg-red-500 text-white rounded-lg font-medium hover:bg-red-600 transition-colors shadow-lg'
								title='Stop'>
								⏹️
							</button>
						</div>

						{/* Main Next Button */}
						<button
							onClick={onFinish}
							className='px-12 py-6 bg-blue-500 text-white rounded-xl font-bold text-2xl hover:bg-blue-600 transition-colors shadow-xl'>
							Next Question (Space)
						</button>
					</>
				)}
			</div>

			{!isActive && (
				<div className='mt-4 text-sm text-gray-500'>
					⌨️ Press{" "}
					<kbd className='px-2 py-1 bg-gray-200 rounded text-xs font-mono'>
						Space
					</kbd>{" "}
					to start
				</div>
			)}

			{isActive && (
				<div className='mt-4 text-sm text-gray-500'>
					💡 Tip: Click "Next Question" to move to the next question, say "Done"
					in voice mode, or press{" "}
					<kbd className='px-2 py-1 bg-gray-200 rounded text-xs font-mono'>
						Space
					</kbd>
				</div>
			)}
		</div>
	);
}
