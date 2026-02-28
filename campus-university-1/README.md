# Campus University Web Page Project

## Overview
The Campus University project is a modern web application designed to showcase the various aspects of a university, including its programs, campus facilities, and student testimonials. The application is built using React and follows a component-based architecture for better maintainability and scalability.

## Project Structure
The project is organized into the following structure:

```
campus-university
├── public
│   └── index.html
├── src
│   ├── main.jsx
│   ├── App.jsx
│   ├── index.css
│   ├── assets
│   │   ├── illustrations
│   │   └── logos
│   ├── components
│   │   ├── Navbar
│   │   │   ├── Navbar.jsx
│   │   │   └── Navbar.css
│   │   ├── Hero
│   │   │   ├── Hero.jsx
│   │   │   └── Hero.css
│   │   ├── Programs
│   │   │   ├── Programs.jsx
│   │   │   └── Programs.css
│   │   ├── Campus
│   │   │   ├── Campus.jsx
│   │   │   └── Campus.css
│   │   ├── About
│   │   │   ├── About.jsx
│   │   │   └── About.css
│   │   ├── Testimonials
│   │   │   ├── Testimonials.jsx
│   │   │   └── Testimonials.css
│   │   ├── Title
│   │   │   ├── Title.jsx
│   │   │   └── Title.css
│   │   └── Footer
│   │       ├── Footer.jsx
│   │       └── Footer.css
│   └── utils
│       └── data.js
├── package.json
├── vite.config.js
├── .gitignore
└── README.md
```

## Getting Started

### Prerequisites
- Node.js (version 14 or higher)
- npm (Node Package Manager)

### Installation
1. Clone the repository:
   ```
   git clone <repository-url>
   ```
2. Navigate to the project directory:
   ```
   cd campus-university
   ```
3. Install the dependencies:
   ```
   npm install
   ```

### Running the Application
To start the development server, run:
```
npm run dev
```
The application will be available at `http://localhost:3000`.

### Building for Production
To create a production build, run:
```
npm run build
```
The build files will be generated in the `dist` directory.

## Components
- **Navbar**: Contains navigation links to different sections of the website.
- **Hero**: Displays a prominent message or call to action.
- **Programs**: Showcases the various programs offered by the university.
- **Campus**: Provides information about the university campus.
- **About**: Details the university's mission and values.
- **Testimonials**: Displays feedback from students or alumni.
- **Title**: Used for headings or section titles.
- **Footer**: Includes copyright information and links to social media.

## Assets
Images and illustrations used in the application are stored in the `src/assets` directory, organized into `illustrations` and `logos` folders.

## License
This project is licensed under the MIT License. See the LICENSE file for more details.

## Acknowledgments
- Thanks to the contributors and the open-source community for their support and resources.