/** @format */

"use client";

import { useState, useEffect, useRef } from "react";

interface VoiceModeProps {
	onCommand: (command: string) => void;
	autoStart?: boolean;
	shouldStop?: boolean;
}

export default function VoiceMode({
	onCommand,
	autoStart = true,
	shouldStop = false,
}: VoiceModeProps) {
	const [isListening, setIsListening] = useState(false);
	const [transcript, setTranscript] = useState("");
	const [error, setError] = useState("");
	const [currentLanguage, setCurrentLanguage] = useState("");
	const [showLanguageSelector, setShowLanguageSelector] = useState(false);
	const recognitionRef = useRef<any>(null);
	const processingCommandRef = useRef(false);
	const restartingRef = useRef(false);

	const startListening = () => {
		if (recognitionRef.current) {
			try {
				// Reset error state when starting
				setError("");
				recognitionRef.current.start();
			} catch (error) {
				console.error("Failed to start speech recognition:", error);
				setError(
					"Failed to start speech recognition. Please check your microphone permissions."
				);
			}
		}
	};

	const stopListening = () => {
		if (recognitionRef.current) {
			recognitionRef.current.stop();
		}
	};

	const handleLanguageChange = (selectedLanguage: string) => {
		if (recognitionRef.current) {
			recognitionRef.current.lang = selectedLanguage;
			setCurrentLanguage(selectedLanguage);
			setShowLanguageSelector(false);
			setError("");
		}
	};

	useEffect(() => {
		// Check if browser supports speech recognition
		if (
			!("webkitSpeechRecognition" in window) &&
			!("SpeechRecognition" in window)
		) {
			setError("Speech recognition is not supported in this browser");
			return;
		}

		// Initialize speech recognition
		const SpeechRecognition =
			window.SpeechRecognition || window.webkitSpeechRecognition;
		const recognition = new SpeechRecognition();

		// Edge-specific configuration
		recognition.continuous = true;
		recognition.interimResults = true;

		// Browser-specific configuration
		if (navigator.userAgent.includes("Edg")) {
			// Edge on macOS sometimes needs these additional settings
			recognition.maxAlternatives = 1;
			recognition.serviceURI = "";
		} else if (
			navigator.userAgent.includes("Safari") &&
			!navigator.userAgent.includes("Chrome")
		) {
			// Safari on macOS works well with default settings
			recognition.maxAlternatives = 3;
		}

		// Browser-optimized language fallbacks
		const isSafari =
			navigator.userAgent.includes("Safari") &&
			!navigator.userAgent.includes("Chrome");
		const languages = isSafari
			? ["en-US", "en", "en-GB"] // Safari works well with these
			: ["en-US", "en-GB", "en", "en-AU", "en-CA"]; // Edge needs more options
		let currentLangIndex = 0;

		const setLanguage = () => {
			if (currentLangIndex < languages.length) {
				recognition.lang = languages[currentLangIndex];
			} else {
				// If all languages fail, try just "en" as the most basic option
				recognition.lang = "en";
			}
			setCurrentLanguage(recognition.lang);
		};

		setLanguage();

		recognition.onstart = () => {
			setIsListening(true);
			setError("");
			setTranscript("");
		};

		recognition.onresult = (event: any) => {
			let finalTranscript = "";
			let interimTranscript = "";

			for (let i = event.resultIndex; i < event.results.length; i++) {
				const transcript = event.results[i][0].transcript;
				if (event.results[i].isFinal) {
					finalTranscript += transcript;
				} else {
					interimTranscript += transcript;
				}
			}

			setTranscript(finalTranscript + interimTranscript);

			// Check for "done" command only in final transcript to avoid duplicates
			if (
				finalTranscript.toLowerCase().includes("done") &&
				!processingCommandRef.current
			) {
				processingCommandRef.current = true;
				onCommand("done");
				setTranscript("");
				// Stop recognition briefly to prevent multiple triggers
				if (recognitionRef.current) {
					recognitionRef.current.stop();
				}
				// Set restarting flag to suppress errors during normal restart
				restartingRef.current = true;
				// Restart listening after a short delay to continue listening for the next command
				setTimeout(() => {
					if (recognitionRef.current) {
						try {
							recognitionRef.current.start();
							processingCommandRef.current = false; // Reset the flag after restarting
						} catch (error: any) {
							console.error("Failed to restart speech recognition:", error);
							// Only show error if we're not in a normal restart cycle
							if (!restartingRef.current) {
								setError(
									"Failed to restart voice recognition. Please try again."
								);
							}
							processingCommandRef.current = false; // Reset the flag on error too
						}
					}
					// Clear restarting flag after restart attempt
					restartingRef.current = false;
				}, 1000); // 1 second delay before restarting
			}
		};

		recognition.onerror = (event: any) => {
			console.error("Speech recognition error:", event.error);

			// Handle language-not-supported error by trying fallback languages
			if (
				event.error === "language-not-supported" &&
				currentLangIndex < languages.length - 1
			) {
				console.log(
					`Language ${recognition.lang} not supported, trying next fallback...`
				);
				currentLangIndex++;
				setLanguage();
				console.log(`Trying fallback language: ${recognition.lang}`);

				// Clear any previous errors and retry
				setError("");

				// Retry with new language after a short delay
				setTimeout(
					() => {
						if (recognitionRef.current) {
							try {
								recognitionRef.current.start();
							} catch (retryError) {
								console.error("Retry failed:", retryError);
								setError(
									"Failed to start voice recognition. Please try again."
								);
								setIsListening(false);
							}
						}
					},
					navigator.userAgent.includes("Edg") ? 500 : isSafari ? 100 : 200
				);
				return;
			}

			// Handle other errors or show final error if all languages failed
			setIsListening(false);

			if (event.error === "language-not-supported") {
				setError(
					"Voice recognition language not supported. Try selecting a different language or use Safari/Chrome for better compatibility."
				);
			} else if (event.error === "not-allowed") {
				setError(
					"Microphone access denied. Please allow microphone permissions and try again."
				);
			} else if (event.error === "network") {
				setError(
					"Network error. Voice recognition requires an internet connection."
				);
			} else if (event.error === "no-speech") {
				setError("No speech detected. Please try speaking more clearly.");
			} else {
				setError(`Speech recognition error: ${event.error}`);
			}
		};

		recognition.onend = () => {
			setIsListening(false);
		};

		recognitionRef.current = recognition;

		// Auto-start listening if enabled
		if (autoStart) {
			setTimeout(() => {
				startListening();
			}, 300); // Small delay to ensure everything is initialized
		}

		return () => {
			if (recognitionRef.current) {
				recognitionRef.current.stop();
			}
		};
	}, [onCommand, autoStart]);

	// Effect to handle external stop requests
	useEffect(() => {
		if (shouldStop && isListening && recognitionRef.current) {
			recognitionRef.current.stop();
			setIsListening(false);
		}
	}, [shouldStop, isListening]);

	return (
		<div className='rounded-lg'>
			{error && <div className='text-red-600 text-xs mb-2'>{error}</div>}
		</div>
	);
}

// Add TypeScript declarations for Web Speech API
declare global {
	interface Window {
		SpeechRecognition: any;
		webkitSpeechRecognition: any;
	}
}
