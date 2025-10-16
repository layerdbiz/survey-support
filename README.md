# Survey Support Website

This is the official website for Survey Support, built with SvelteKit and deployed on Deno Deploy.

## Prerequisites

Before you begin, ensure you have the following installed globally.

*   **Node.js:** (LTS version recommended)
    ```bash
    # Using a node version manager like nvm is recommended
    nvm install --lts
    nvm use --lts
    ```

*   **pnpm:**
    ```bash
    npm install -g pnpm
    ```

*   **Deno:**
    ```bash
    npm install -g deno
    ```

## Setup

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/layerdd/survey-support.git
    cd survey-support
    ```

2.  **Install or update dependencies:**

    To install dependencies:
    ```bash
    pnpm install
    ```
    To update dependencies:
    ```bash
    pnpm update
    ```

## Development

To start the development server, run:
```bash
pnpm dev
```
This will start the development server on `http://localhost:5173`. The site will automatically reload when you make changes to the source code.

### Svelte Inspector

This project is configured with the Svelte Inspector, which allows you to easily inspect your Svelte components in the browser. To use it, press `Ctrl+Alt+X` (or your configured key combination) while viewing the site in your browser during development.

## Building

To create a production version of the app, run:
```bash
pnpm build
```
You can preview the production build with `pnpm preview`.

## Deployment

This project is configured for deployment on [Deno Deploy](https://deno.com/deploy). Committing and pushing changes to the `main` branch on GitHub will automatically trigger a new build and deployment.
