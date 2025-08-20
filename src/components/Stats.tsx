/** @format */

"use client";

import { QuestionData } from "@/app/page";

interface StatsProps {
	questions: QuestionData[];
	totalTime: number;
}

export default function Stats({ questions, totalTime }: StatsProps) {
	const formatTime = (ms: number) => {
		const totalSeconds = Math.floor(ms / 1000);
		const minutes = Math.floor(totalSeconds / 60);
		const seconds = totalSeconds % 60;

		if (minutes > 0) {
			return `${minutes}m ${seconds}s`;
		}
		return `${seconds}s`;
	};

	const formatAverageTime = () => {
		if (questions.length === 0) return "0s";
		const avgMs = totalTime / questions.length;
		return formatTime(avgMs);
	};

	const getFastestQuestion = () => {
		if (questions.length === 0) return null;
		return questions.reduce((fastest, current) =>
			(current.duration || 0) < (fastest.duration || 0) ? current : fastest
		);
	};

	const getSlowestQuestion = () => {
		if (questions.length === 0) return null;
		return questions.reduce((slowest, current) =>
			(current.duration || 0) > (slowest.duration || 0) ? current : slowest
		);
	};

	const getPerformanceBreakdown = () => {
		const fast = questions.filter((q) => (q.duration || 0) < 60000).length;
		const good = questions.filter(
			(q) => (q.duration || 0) >= 60000 && (q.duration || 0) < 180000
		).length;
		const slow = questions.filter((q) => (q.duration || 0) >= 180000).length;

		return { fast, good, slow };
	};

	const performance = getPerformanceBreakdown();
	const fastest = getFastestQuestion();
	const slowest = getSlowestQuestion();

	return (
		<div>
			<h3 className='text-xl font-semibold text-gray-800 mb-4'>
				Session Statistics
			</h3>

			{questions.length === 0 ? (
				<div className='text-center py-8 text-gray-500'>
					<div className='text-4xl mb-2'>📊</div>
					<p>Complete some questions to see statistics</p>
				</div>
			) : (
				<>
					<div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4'>
						{/* Total Questions */}
						<div className='bg-blue-50 rounded-lg p-4 text-center'>
							<div className='text-2xl font-bold text-blue-600 mb-1'>
								{questions.length}
							</div>
							<div className='text-sm text-blue-800'>Questions Completed</div>
						</div>

						{/* Total Time */}
						<div className='bg-green-50 rounded-lg p-4 text-center'>
							<div className='text-2xl font-bold text-green-600 mb-1'>
								{formatTime(totalTime)}
							</div>
							<div className='text-sm text-green-800'>Total Time</div>
						</div>

						{/* Average Time */}
						<div className='bg-purple-50 rounded-lg p-4 text-center'>
							<div className='text-2xl font-bold text-purple-600 mb-1'>
								{formatAverageTime()}
							</div>
							<div className='text-sm text-purple-800'>
								Average per Question
							</div>
						</div>

						{/* Questions per Hour */}
						<div className='bg-orange-50 rounded-lg p-4 text-center'>
							<div className='text-2xl font-bold text-orange-600 mb-1'>
								{totalTime > 0
									? Math.round(
											(questions.length / (totalTime / 3600000)) * 10
									  ) / 10
									: 0}
							</div>
							<div className='text-sm text-orange-800'>Questions / Hour</div>
						</div>
					</div>

					{/* Performance Breakdown */}
					<div className='mt-6'>
						<h4 className='text-lg font-semibold text-gray-700 mb-3'>
							Performance Breakdown
						</h4>
						<div className='grid grid-cols-1 md:grid-cols-3 gap-4'>
							<div className='bg-green-50 border border-green-200 rounded-lg p-4'>
								<div className='flex items-center justify-between'>
									<div>
										<div className='text-lg font-semibold text-green-700'>
											{performance.fast}
										</div>
										<div className='text-sm text-green-600'>
											Fast (less than 1 min)
										</div>
									</div>
									<div className='text-2xl'>⚡</div>
								</div>
							</div>
							<div className='bg-yellow-50 border border-yellow-200 rounded-lg p-4'>
								<div className='flex items-center justify-between'>
									<div>
										<div className='text-lg font-semibold text-yellow-700'>
											{performance.good}
										</div>
										<div className='text-sm text-yellow-600'>
											Good (1-3 min)
										</div>
									</div>
									<div className='text-2xl'>⏱️</div>
								</div>
							</div>
							<div className='bg-red-50 border border-red-200 rounded-lg p-4'>
								<div className='flex items-center justify-between'>
									<div>
										<div className='text-lg font-semibold text-red-700'>
											{performance.slow}
										</div>
										<div className='text-sm text-red-600'>
											Slow (more than 3 min)
										</div>
									</div>
									<div className='text-2xl'>🐌</div>
								</div>
							</div>
						</div>
					</div>

					{/* Best and Worst */}
					{(fastest || slowest) && (
						<div className='mt-6 grid grid-cols-1 md:grid-cols-2 gap-4'>
							{fastest && (
								<div className='bg-green-50 border border-green-200 rounded-lg p-4'>
									<h5 className='font-semibold text-green-800 mb-2'>
										🏆 Fastest Question
									</h5>
									<div className='text-lg font-bold text-green-600'>
										Question {fastest.id}: {formatTime(fastest.duration || 0)}
									</div>
								</div>
							)}
							{slowest && (
								<div className='bg-red-50 border border-red-200 rounded-lg p-4'>
									<h5 className='font-semibold text-red-800 mb-2'>
										🐌 Slowest Question
									</h5>
									<div className='text-lg font-bold text-red-600'>
										Question {slowest.id}: {formatTime(slowest.duration || 0)}
									</div>
								</div>
							)}
						</div>
					)}
				</>
			)}
		</div>
	);
}
