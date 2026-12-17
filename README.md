# Referly

**Good connections. Better opportunities.**

Referly is a multi-step business referral platform that allows users to submit business referrals through a structured, validated form.

The application guides users through entering their details, providing business information, reviewing their submission, and receiving a confirmation with a unique referral reference number.

## Features

- **Multi-step referral form:** Separate steps for referrer details, business details, and submission review.
- **Form validation:** Required fields, email validation, Nigerian phone number validation, and 11-digit BVN format validation.
- **Field-level feedback:** Clear validation messages to help users correct input errors.
- **Draft persistence:** Automatically saves referral details in browser local storage and restores them after a page refresh.
- **Privacy-conscious draft storage:** BVN is excluded from locally saved drafts.
- **Review and edit:** Users can review their information and return to previous steps to make changes.
- **Submission feedback:** Loading indicators, error messages, and retry functionality.
- **Confirmation screen:** Displays a successful submission message and generated referral reference number.
- **Responsive interface:** Designed to work across desktop, tablet, and mobile screen sizes.

## Technology Stack

| Technology | Purpose |
|---|---|
| Angular 22 | Frontend application framework |
| TypeScript | Application logic and type safety |
| Tailwind CSS 4 | Styling and responsive layouts |
| Angular Reactive Forms | Form management and validation |
| RxJS | Asynchronous submission handling |
| Vitest | Unit testing |

## Getting Started

### Prerequisites

- Node.js
- npm
- Angular CLI

### Installation

Clone the repository:

```bash
git clone https://github.com/EstherOluyemi/sidd-referral-form.git
```

Navigate into the project directory:

```bash
cd sidd-referral-form
```

Install dependencies:

```bash
npm install
```

### Development Server

Start the local development server:

```bash
ng serve
```

Open your browser and navigate to:

```text
http://localhost:4200/
```

The application automatically reloads when source files are modified.

## Running Tests

Run the unit test suite:

```bash
ng test
```

Run the complete test suite once without watch mode:

```bash
ng test --watch=false
```

Run a specific test file:

```bash
ng test --watch=false --include="src/app/core/validators/referral-validators.spec.ts"
```

The project includes tests for:

- Custom Nigerian phone number and BVN validators.
- Referral draft storage and restoration.
- Exclusion of BVN from saved drafts.
- Referral submission responses and reference number generation.
- Form validation, loading, error handling, and retry behaviour.

## Production Build

Generate an optimized production build:

```bash
ng build
```

Build artifacts are generated in:

```text
dist/sidd-referral-form
```

## Project Structure

```text
src/
└── app/
    ├── core/
    │   ├── models/
    │   │   └── referral-form.ts
    │   ├── services/
    │   │   ├── referral.ts
    │   │   └── referral-draft.ts
    │   └── validators/
    │       └── referral-validators.ts
    │
    ├── features/
    │   └── referral/
    │       └── components/
    │           ├── referral-form/
    │           ├── referrer-details/
    │           ├── business-details/
    │           ├── review-details/
    │           └── referral-success/
    │
    └── styles.css
```

## Backend Integration

Referly currently implements the frontend experience with a mock submission service.

The submission service simulates an asynchronous request and generates a referral reference number. It does not currently send referral information to a backend or persist submitted referrals on a server.

The service is structured so that a real backend API can be integrated later.

Before handling real customer information, appropriate backend validation, secure data transmission, access controls, and data protection measures must be implemented.

## Current Project Status

The frontend referral workflow, validation, draft persistence, submission feedback, and confirmation experience have been implemented.

The project has passed its current unit test suite and production build.

## Author

**Esther Oluyemi**

GitHub: [EstherOluyemi](https://github.com/EstherOluyemi)