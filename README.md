# Gemini Chat

A simple, direct chat application for interacting with the Gemini AI. This project was created by Rishu Raj.

## Description

This is a web-based chat application built with Next.js that allows users to have a conversation with Google's Gemini AI. It features a clean, modern interface and provides a seamless chat experience.

## Features

-   **Direct Chat with Gemini:** Engage in a conversation with the powerful Gemini AI model.
-   **Clean & Modern UI:** A simple and intuitive user interface for a great chat experience.
-   **Message History:** View the history of your conversation with the AI.
-   **Clear Conversation:** Start a new conversation with a single click.
-   **Responsive Design:** Works well on both desktop and mobile devices.

## Tech Stack

-   **Frontend:** [Next.js](https://nextjs.org/), [React](https://reactjs.org/), [Tailwind CSS](https://tailwindcss.com/), [shadcn/ui](https://ui.shadcn.com/)
-   **Generative AI:** [Google AI (Gemini)](https://ai.google.dev/) via [Genkit](https://firebase.google.com/docs/genkit)
-   **Deployment:** Firebase App Hosting (or any Node.js compatible environment)

## Getting Started

Follow these instructions to get a copy of the project up and running on your local machine for development and testing purposes.

### Prerequisites

You'll need to have Node.js and npm installed on your machine.

-   [Node.js](https://nodejs.org/) (v18 or later recommended)
-   [npm](https://www.npmjs.com/)

You will also need a Google AI API key. You can get one from the [Google AI Studio](https://aistudio.google.com/app/apikey).

### Installation

1.  **Clone the repository:**
    ```bash
    git clone <your-repository-url>
    cd <repository-directory>
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Set up environment variables:**
    Create a `.env` file in the root of your project and add your Google AI API key:
    ```
    GEMINI_API_KEY=your_api_key_here
    ```

4.  **Run the development server:**
    ```bash
    npm run dev
    ```

The application should now be running at [http://localhost:9002](http://localhost:9002).

## Usage

Simply open the application in your browser and start typing your message to the Gemini AI. The AI will respond to your prompts in real-time.

## Author

-   **Rishu Raj**
