/** @format */

"use client";

import { useState, useEffect, useRef } from "react";
import Timer from "@/components/Timer";
import VoiceMode from "@/components/VoiceMode";
import HamburgerMenu from "@/components/HamburgerMenu";

export interface QuestionData {
	id: number;
	startTime: number;
	endTime?: number;
	duration?: number;
}

export default function Home() {
	const [isActive, setIsActive] = useState(false);
	const [currentQuestion, setCurrentQuestion] = useState<QuestionData | null>(
		null
	);
	const [questions, setQuestions] = useState<QuestionData[]>([]);
	const [voiceMode, setVoiceMode] = useState(false);
	const [shouldStopVoice, setShouldStopVoice] = useState(false);
	const [totalTime, setTotalTime] = useState(0);
	const intervalRef = useRef<NodeJS.Timeout | null>(null);

	// Start a new question
	const startQuestion = () => {
		const newQuestion: QuestionData = {
			id: questions.length + 1,
			startTime: Date.now(),
		};
		setCurrentQuestion(newQuestion);
		setIsActive(true);
	};

	// Finish current question
	const finishQuestion = () => {
		if (currentQuestion) {
			const endTime = Date.now();
			const duration = endTime - currentQuestion.startTime;

			const completedQuestion: QuestionData = {
				...currentQuestion,
				endTime,
				duration,
			};

			setQuestions((prev) => [...prev, completedQuestion]);
			setCurrentQuestion(null);
			setIsActive(false);
		}
	};

	// Finish current question and stop voice recognition (for Stop button)
	const finishQuestionAndStopVoice = () => {
		finishQuestion();
		setShouldStopVoice(true);
		// Reset the stop flag after a brief delay
		setTimeout(() => setShouldStopVoice(false), 100);
	};

	// Finish current question and start next one (for Next Question button and voice)
	const finishAndStartNext = () => {
		if (currentQuestion) {
			const endTime = Date.now();
			const duration = endTime - currentQuestion.startTime;

			const completedQuestion: QuestionData = {
				...currentQuestion,
				endTime,
				duration,
			};

			// Update questions first
			setQuestions((prev) => {
				const updatedQuestions = [...prev, completedQuestion];

				// Calculate the next question ID based on the updated questions count
				const nextQuestionId = updatedQuestions.length + 1;

				// Start the next question immediately
				const newQuestion: QuestionData = {
					id: nextQuestionId,
					startTime: Date.now(),
				};
				setCurrentQuestion(newQuestion);

				return updatedQuestions;
			});
			// Keep timer active for the new question
		}
	};

	// Handle voice command
	const handleVoiceCommand = (command: string) => {
		if (command.toLowerCase().includes("done")) {
			// Act like the "Next Question" button - finish the current question and move to next
			finishAndStartNext();
		}
	};

	// Handle keyboard events
	useEffect(() => {
		const handleKeyDown = (event: KeyboardEvent) => {
			// Only handle space bar
			if (event.code === "Space") {
				event.preventDefault(); // Prevent page scrolling

				if (!isActive) {
					// Timer is not active, start a new question
					startQuestion();
				} else {
					// Timer is active, move to next question
					finishAndStartNext();
				}
			}
		};

		// Add event listener
		window.addEventListener("keydown", handleKeyDown);

		// Cleanup
		return () => {
			window.removeEventListener("keydown", handleKeyDown);
		};
	}, [isActive]); // Depend on isActive to ensure the handler updates when state changes

	// Calculate total time
	useEffect(() => {
		const total = questions.reduce((sum, q) => sum + (q.duration || 0), 0);
		setTotalTime(total);
	}, [questions]);

	return (
		<div className='min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4'>
			<div className='max-w-4xl mx-auto'>
				{/* Header */}
				<div className='text-center mb-8'>
					<h1 className='text-4xl font-bold text-gray-800 mb-2'>
						Exam Prep Timer
					</h1>
					<p className='text-gray-600'>
						Track your time per question and optimize your exam strategy
					</p>
				</div>

				{/* Main Timer */}
				<div className='bg-white rounded-2xl shadow-lg p-8 mb-6'>
					<Timer
						isActive={isActive}
						currentQuestion={currentQuestion}
						onStart={startQuestion}
						onFinish={finishAndStartNext}
						onStop={finishQuestionAndStopVoice}
					/>
				</div>

				{/* Voice Mode Toggle */}
				<div className='bg-white rounded-2xl shadow-lg p-6 mb-6'>
					<div className='flex items-center justify-between'>
						<div>
							<h3 className='text-lg font-semibold text-gray-800 mb-1'>
								Voice Mode
							</h3>
							<p className='text-gray-600 text-sm'>
								Say "Done" to move to the next question
							</p>
						</div>
						<button
							onClick={() => {
								const newVoiceMode = !voiceMode;
								setVoiceMode(newVoiceMode);
							}}
							className={`px-4 py-2 rounded-lg font-medium transition-colors ${
								voiceMode
									? "bg-green-500 text-white hover:bg-green-600"
									: "bg-gray-200 text-gray-700 hover:bg-gray-300"
							}`}>
							{voiceMode ? "Voice Active" : "Enable Voice"}
						</button>
					</div>
					{voiceMode && (
						<VoiceMode
							onCommand={handleVoiceCommand}
							shouldStop={shouldStopVoice}
						/>
					)}
				</div>

				{/* Quick Stats Summary */}
				{questions.length > 0 && (
					<div className='bg-white rounded-2xl shadow-lg p-6 mb-6'>
						<div className='text-center'>
							<h3 className='text-lg font-semibold text-gray-800 mb-3'>
								Session Summary
							</h3>
							<div className='grid grid-cols-2 gap-4'>
								<div className='bg-blue-50 rounded-lg p-3'>
									<div className='text-2xl font-bold text-blue-600'>
										{questions.length}
									</div>
									<div className='text-sm text-blue-800'>Questions</div>
								</div>
								<div className='bg-green-50 rounded-lg p-3'>
									<div className='text-2xl font-bold text-green-600'>
										{Math.floor(totalTime / 60000)}:
										{((totalTime % 60000) / 1000).toFixed(0).padStart(2, "0")}
									</div>
									<div className='text-sm text-green-800'>Total Time</div>
								</div>
							</div>
							<div className='mt-3 text-sm text-gray-600'>
								📊 View detailed history and stats in the menu →
							</div>
						</div>
					</div>
				)}

				{/* Hamburger Menu */}
				<HamburgerMenu
					questions={questions}
					currentQuestion={currentQuestion}
					totalTime={totalTime}
				/>
			</div>
		</div>
	);
}
