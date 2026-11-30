# NestJS Session -- Setup Instructions

Before attending the session, please follow these steps to prepare your environment and make sure you can create and run a NestJS application.

## Video Tutorial

If you prefer a step-by-step visual guide, you can follow the video tutorial below while setting up your environment:

**[Watch the Setup Tutorial](https://drive.google.com/file/d/1lFBkJuaLwHNYu7NnR2uCaVAQRN1GWqvg/view?usp=sharing)**

The written instructions below are also available to help you follow each step.
## 1. Verify Your Installation Of Node.js

Open VS Code → **Terminal → New Terminal**.

Run these commands one by one:

```bash
node -v
```

```bash
npm -v
```

If both commands return version numbers, your installation is successful.

## 2. Install NestJS CLI

In the VS Code terminal, run:

```bash
npm install -g @nestjs/cli
```

This installs the NestJS CLI globally, allowing you to create NestJS projects using the `nest` command.

## 3. Verify NestJS CLI Installation

Run the following command:

```bash
nest --version
```

If the command returns a version number, NestJS CLI is successfully installed.

## 4. Create Your First NestJS Project

1. Open the VS Code terminal.
2. Navigate to the directory where you want to create your project.
3. Run the following command:

```bash
nest new nestjs-session
```

4. When prompted to choose a package manager, select **npm**.
5. Wait for the installation to finish.

## 5. Open Your Project

After the project is created, run:

```bash
cd nestjs-session
```

Open the project in VS Code if it isn't already open.

## 6. Run Your NestJS Application

In the terminal, run:

```bash
npm run start:dev
```

Your NestJS application should start successfully.

You should see a message indicating that the application is running.

## 7. Test Your Application

Open your browser and visit:

http://localhost:3000

You should see:

```text
Hello World!
```

If you see the message, your NestJS application is running successfully, and you're ready for the session!

**Please complete these steps before attending the session so we can focus on the content and hands-on exercises instead of installation problems.**