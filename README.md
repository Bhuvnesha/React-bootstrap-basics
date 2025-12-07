# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

# Basics of react

This project is a React application built with Vite. In this project we have installed react bootstrap modules and called some of the components like navbar, forms, containers, rows and columns for designing the web pages. Used axios service to fetch the userlist from an api https://jsonplaceholder.typicode.com/users. Displayed the userlist in table format. Created a registeration form, implemented two way binding and displaying the userdata on submit in the console log.

## Project Structure

The project structure is as follows:

- [src/components/Counter.jsx]   - component that implements count with increment and decrement functionality
- [src/components/Register.jsx] - Register form to handle form validation, on submit form data is displayed in the console log
- [src/components/UserList.jsx] - Table list that consumes the api data and displays the users list.
- [src/services/UserService.js] - Api service using axios to fetch the api data.
- [src/App.jsx]                 - Main page where the navbar and components can be displayed.

## Getting Started

To get started with the project, follow these steps:

1. Install dependencies: Run `npm install` or `yarn install` to install all the project dependencies.

2. Start the development server: Run `npm run dev` or `yarn dev` to start the development server.

3. Open the application: Open your browser and navigate to `http://localhost:3000` to see the application.

## Dependencies

The project uses the following dependencies:

- React
- React DOM
- Axios
- React Router DOM
- Bootstrap
- React Bootstrap

## Contributing

Contributions are welcome! Please follow the guidelines in the [CONTRIBUTING.md](CONTRIBUTING.md) file.

## License

This project is licensed under the [MIT License](LICENSE).
