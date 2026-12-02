# Employee Management App

An Angular-based Employee Management Application with employee login and management functionality, integrated with an external REST API.

## 🚀 Live Deployment

**[View Employee Management App](https://remyathisayaa17.github.io/employee-management-app/)**

## ✨ Features

- Employee login with API integration
- Employee management functionality
- CRUD operations
- Search, sorting and pagination
- Responsive user interface
- Form validation
- Automated unit testing

## 🛠️ Tech Stack

- **Frontend:** Angular 22.3.0
- **Language:** TypeScript
- **Styling:** CSS
- **API Integration:** REST API
- **Testing:** Vitest
- **CI/CD:** GitHub Actions
- **Deployment:** GitHub Pages

## 🧪 Testing

Unit tests are implemented using Angular's testing utilities and Vitest.

To execute the unit tests locally:

```bash
npm test
```

The project includes tests for:
- Application component
- Login component
- Employee service and HTTP requests
- Employee list component

## ⚙️ CI/CD Pipeline

This project uses **GitHub Actions** to automate Continuous Integration and Continuous Deployment.

Whenever code is pushed to the `main` branch:

1. Install project dependencies using `npm ci`.
2. Execute automated unit tests.
3. Build the Angular application.
4. Upload the production build artifact.
5. Deploy the application to GitHub Pages.

Pull requests also trigger the CI checks, ensuring tests and builds pass before merging.

## 🌐 GitHub Pages Deployment

The application is deployed using GitHub Pages through GitHub Actions.

**Deployment URL:**  
https://remyathisayaa17.github.io/employee-management-app/

## 💻 Getting Started

### Prerequisites

- Node.js
- npm
- Angular CLI

### Installation

Clone the repository:

```bash
git clone https://github.com/RemyAthisayaa17/employee-management-app.git
```

Navigate to the project directory:

```bash
cd employee-management-app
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

The application automatically reloads whenever you modify the source files.

### Building

To build the project:

```bash
npm run build
```

The production build artifacts are generated in the `dist/` directory.

### Running Unit Tests

```bash
npm test
```

To run tests once without watch mode:

```bash
npm test -- --watch=false
```

## 📚 Additional Resources

- [Angular Documentation](https://angular.dev/)
- [Vitest Documentation](https://vitest.dev/)
- [GitHub Actions Documentation](https://docs.github.com/en/actions)
- [GitHub Pages Documentation](https://docs.github.com/en/pages)

---

**Built with Angular | Tested with Vitest | Automated with GitHub Actions | Deployed on GitHub Pages**
