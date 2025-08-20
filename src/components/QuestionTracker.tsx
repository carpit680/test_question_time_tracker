/** @format */

"use client";

import { QuestionData } from "@/app/page";

interface QuestionTrackerProps {
	questions: QuestionData[];
	currentQuestion: QuestionData | null;
}

export default function QuestionTracker({
	questions,
	currentQuestion,
}: QuestionTrackerProps) {
	const formatTime = (ms: number) => {
		const totalSeconds = Math.floor(ms / 1000);
		const minutes = Math.floor(totalSeconds / 60);
		const seconds = totalSeconds % 60;

		if (minutes > 0) {
			return `${minutes}m ${seconds}s`;
		}
		return `${seconds}s`;
	};

	const formatDateTime = (timestamp: number) => {
		return new Date(timestamp).toLocaleTimeString();
	};

	return (
		<div>
			<h3 className='text-xl font-semibold text-gray-800 mb-4'>
				Question History
			</h3>

			{questions.length === 0 && !currentQuestion ? (
				<div className='text-center py-8 text-gray-500'>
					<div className='text-4xl mb-2'>📝</div>
					<p>No questions completed yet</p>
					<p className='text-sm'>
						Start your first question to see timing data
					</p>
				</div>
			) : (
				<div className='space-y-3'>
					{/* Current Question */}
					{currentQuestion && (
						<div className='bg-blue-50 border border-blue-200 rounded-lg p-4'>
							<div className='flex items-center justify-between'>
								<div className='flex items-center gap-3'>
									<div className='w-8 h-8 bg-blue-500 text-white rounded-full flex items-center justify-center font-semibold'>
										{currentQuestion.id}
									</div>
									<div>
										<div className='font-semibold text-blue-800'>
											Question {currentQuestion.id} (In Progress)
										</div>
										<div className='text-sm text-blue-600'>
											Started at {formatDateTime(currentQuestion.startTime)}
										</div>
									</div>
								</div>
								<div className='text-blue-600 font-mono'>
									<div className='text-lg font-semibold'>⏱️</div>
									<div className='text-sm'>Running...</div>
								</div>
							</div>
						</div>
					)}

					{/* Completed Questions */}
					{questions.map((question) => (
						<div
							key={question.id}
							className='bg-gray-50 border border-gray-200 rounded-lg p-4'>
							<div className='flex items-center justify-between'>
								<div className='flex items-center gap-3'>
									<div className='w-8 h-8 bg-green-500 text-white rounded-full flex items-center justify-center font-semibold'>
										{question.id}
									</div>
									<div>
										<div className='font-semibold text-gray-800'>
											Question {question.id}
										</div>
										<div className='text-sm text-gray-600'>
											{formatDateTime(question.startTime)} -{" "}
											{question.endTime && formatDateTime(question.endTime)}
										</div>
									</div>
								</div>
								<div className='text-right'>
									<div className='text-lg font-semibold text-green-600'>
										{question.duration && formatTime(question.duration)}
									</div>
									<div className='text-sm text-gray-500'>
										{question.duration && question.duration < 60000
											? "Fast"
											: question.duration && question.duration < 180000
											? "Good"
											: "Slow"}
									</div>
								</div>
							</div>
						</div>
					))}
				</div>
			)}
		</div>
	);
}
