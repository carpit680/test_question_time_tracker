/** @format */

import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
	title: "Exam Prep Timer - Track Your Question Time",
	description:
		"A modern web application for tracking time spent on exam questions during test preparation. Features voice recognition and comprehensive analytics.",
	keywords:
		"exam prep, timer, question tracking, study tool, voice recognition",
	authors: [{ name: "Exam Prep Timer" }],
	viewport: "width=device-width, initial-scale=1",
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html lang='en'>
			<body className='antialiased'>{children}</body>
		</html>
	);
}
