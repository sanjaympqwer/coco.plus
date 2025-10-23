# CocoPlus - GPS Tracking & Coconut Counting Platform

This is a Next.js project built with Firebase Studio. It uses Next.js, React, Tailwind CSS, and Shadcn UI components.

## Getting Started (Local Setup)

To set up this project on your local system, follow these steps precisely.

### 1. Create a New Next.js App

First, run the following command to start creating a new Next.js application. **It is critical to use this exact version.**

```bash
npx create-next-app@15.3.3 my-cocoplus-app
```

The installer will ask you a series of questions. Answer them as follows:

- `Would you like to use TypeScript?` **Yes**
- `Would you like to use ESLint?` **Yes**
- `Would you like to use Tailwind CSS?` **Yes**
- `Would you like your code inside a 'src/' directory?` **Yes**
- `Would you like to use the App Router?` **Yes**
- `Would you like to customize the default import alias (@/*)?` **No**

After the installation is complete, navigate into your new project directory:
```bash
cd my-cocoplus-app
```

### 2. Copy Core Configuration Files

Now, you will replace the placeholder configuration files in your new project with the ones from this project. It is crucial to start with `package.json` to ensure all dependencies are correct.

Copy the following files from the root of this project into your new `my-cocoplus-app` directory, **overwriting the existing files**:

- `package.json`
- `tailwind.config.ts`
- `postcss.config.js`
- `next.config.ts`
- `components.json`
- `tsconfig.json`
- `apphosting.yaml`
- `.env`
- `README.md`

### 3. Install Dependencies

With the correct `package.json` in place, install all the required dependencies by running:

```bash
npm install
```
This command reads the `package.json` and installs the exact versions of all packages needed for CocoPlus.

### 4. Copy Project Source Code

Finally, replace the `src` directory in your new project with the `src` directory from this project. You should also copy the `docs` directory.

### 5. Run the Development Server

You're all set! Start the development server:

```bash
npm run dev
```

Your application should now be running locally at [http://localhost:9002](http://localhost:9002).
