# MedAi Consult: AI-Powered Medical Assessment

MedAi Consult is a web application designed to provide users with preliminary medical assessments using artificial intelligence. Users can input their symptoms, medical history, and vital signs to receive an AI-generated report that includes potential diagnoses, a risk assessment, and recommended next steps.

This tool is intended for informational purposes only and is not a substitute for professional medical advice.

## Features

- **AI-Powered Symptom Analysis:** Leverages a powerful AI model to analyze patient data and provide insights.
- **Comprehensive Patient Form:** A detailed form that captures essential information, including patient details, medical history, symptoms, and vital signs.
- **Interactive Symptom Selector:** A user-friendly, clickable body map for users to visually indicate where they are experiencing symptoms.
- **Detailed Diagnosis Results:** The AI generates a report with potential diagnoses, risk factors, and actionable advice.
- **Printable Results:** Users can easily print their assessment results to share with a healthcare provider.
- **Responsive Design:** A clean, modern, and fully responsive interface built with ShadCN UI and Tailwind CSS.
- **Secure and Private:** User data is handled securely.

## Tech Stack

- **Framework:** [Next.js](https://nextjs.org/) (with App Router)
- **Language:** [TypeScript](https://www.typescriptlang.org/)
- **AI/Generative:** [Firebase Genkit](https://firebase.google.com/docs/genkit)
- **UI:** [React](https://react.dev/)
- **Styling:** [Tailwind CSS](https://tailwindcss.com/)
- **Components:** [ShadCN UI](https://ui.shadcn.com/)

## Getting Started

Follow these instructions to get a copy of the project up and running on your local machine for development and testing purposes.

### Prerequisites

- [Node.js](https://nodejs.org/en) (version 18 or later recommended)
- [npm](https://www.npmjs.com/) or [yarn](https://yarnpkg.com/)

### Installation & Running Locally

1.  **Clone the repository:**
    ```bash
    git clone <repository-url>
    cd <repository-name>
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Run the development server:**
    ```bash
    npm run dev
    ```

The application will be available at `http://localhost:9002`.

### Genkit Development

To run the Genkit flows in development mode (which allows for live reloading and a local development UI):

```bash
npm run genkit:dev
```

This will start the Genkit development server, and you can access the developer UI at `http://localhost:4000`.

## How It Works

1.  **Home Page:** The user is greeted with an overview of the application, its features, and testimonials.
2.  **Assessment Form (`/diagnosis`):**
    - The user fills out a detailed form with their personal information, medical history, and current symptoms.
    - They can use the interactive body map to select the areas of concern.
3.  **AI Analysis:**
    - The form data is sent to a Genkit flow (`assessRiskAndGiveAdvice`).
    - The AI model processes the information and generates a structured response containing a diagnosis, risk assessment, and recommendations.
4.  **Display Results:**
    - The results are displayed back to the user in a clear, easy-to-read format.
    - The user has the option to print the results.
