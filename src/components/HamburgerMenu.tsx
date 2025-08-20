/** @format */

"use client";

import { useState } from "react";
import { QuestionData } from "@/app/page";
import QuestionTracker from "./QuestionTracker";
import Stats from "./Stats";

interface HamburgerMenuProps {
	questions: QuestionData[];
	currentQuestion: QuestionData | null;
	totalTime: number;
}

export default function HamburgerMenu({
	questions,
	currentQuestion,
	totalTime,
}: HamburgerMenuProps) {
	const [isOpen, setIsOpen] = useState(false);
	const [activeTab, setActiveTab] = useState<"history" | "stats">("history");

	const toggleMenu = () => {
		setIsOpen(!isOpen);
	};

	const closeMenu = () => {
		setIsOpen(false);
	};

	return (
		<>
			{/* Hamburger Button */}
			<button
				onClick={toggleMenu}
				className='fixed z-50 p-3 bg-white rounded-full shadow-lg hover:shadow-xl transition-shadow border border-gray-200'
				style={{
					position: "fixed",
					top: "1rem",
					right: "1rem",
					zIndex: 50,
				}}
				aria-label='Open menu'>
				{questions.length > 0 && (
					<div className='absolute -top-1 -right-1 w-5 h-5 bg-blue-500 text-white text-xs rounded-full flex items-center justify-center font-bold'>
						{questions.length}
					</div>
				)}
				<div className='w-6 h-6 flex flex-col justify-center items-center'>
					<div
						className={`w-6 h-0.5 bg-gray-600 transition-all duration-300 ${
							isOpen ? "rotate-45 translate-y-1.5" : ""
						}`}></div>
					<div
						className={`w-6 h-0.5 bg-gray-600 transition-all duration-300 my-1 ${
							isOpen ? "opacity-0" : ""
						}`}></div>
					<div
						className={`w-6 h-0.5 bg-gray-600 transition-all duration-300 ${
							isOpen ? "-rotate-45 -translate-y-1.5" : ""
						}`}></div>
				</div>
			</button>

			{/* Backdrop */}
			{isOpen && (
				<div
					className='fixed inset-0 bg-black bg-opacity-50 z-40'
					onClick={closeMenu}></div>
			)}

			{/* Side Menu */}
			<div
				className={`fixed top-0 right-0 h-full w-full max-w-md bg-white shadow-xl transform transition-transform duration-300 ease-in-out z-40 ${
					isOpen ? "translate-x-0" : "translate-x-full"
				}`}>
				<div className='flex flex-col h-full'>
					{/* Header */}
					<div className='flex items-center justify-between p-6 border-b'>
						<h2 className='text-xl font-semibold text-gray-800'>Menu</h2>
						<button
							onClick={closeMenu}
							className='p-2 hover:bg-gray-100 rounded-lg transition-colors'
							aria-label='Close menu'>
							<svg
								className='w-6 h-6 text-gray-600'
								fill='none'
								stroke='currentColor'
								viewBox='0 0 24 24'>
								<path
									strokeLinecap='round'
									strokeLinejoin='round'
									strokeWidth={2}
									d='M6 18L18 6M6 6l12 12'
								/>
							</svg>
						</button>
					</div>

					{/* Tab Navigation */}
					<div className='flex border-b'>
						<button
							onClick={() => setActiveTab("history")}
							className={`flex-1 py-3 px-4 text-sm font-medium transition-colors ${
								activeTab === "history"
									? "text-blue-600 border-b-2 border-blue-600 bg-blue-50"
									: "text-gray-600 hover:text-gray-800 hover:bg-gray-50"
							}`}>
							Question History
						</button>
						<button
							onClick={() => setActiveTab("stats")}
							className={`flex-1 py-3 px-4 text-sm font-medium transition-colors ${
								activeTab === "stats"
									? "text-blue-600 border-b-2 border-blue-600 bg-blue-50"
									: "text-gray-600 hover:text-gray-800 hover:bg-gray-50"
							}`}>
							Statistics
						</button>
					</div>

					{/* Content */}
					<div className='flex-1 overflow-y-auto p-6'>
						{activeTab === "history" ? (
							<QuestionTracker
								questions={questions}
								currentQuestion={currentQuestion}
							/>
						) : (
							<Stats questions={questions} totalTime={totalTime} />
						)}
					</div>
				</div>
			</div>
		</>
	);
}
