
This guide will walk you through setting up and running your React Native Calculator project in Visual Studio Code.

## Prerequisites

Before you begin, ensure you have the following installed:

1.  **Node.js and npm (or Yarn):** React Native requires Node.js. You can download it from [nodejs.org](https://nodejs.org/). npm (Node Package Manager) is included with Node.js. Yarn is an alternative package manager that can be installed via npm (`npm install -g yarn`).
2.  **Expo CLI:** We used Expo to create this project. Install it globally using npm:
    ```bash
    npm install -g expo-cli
    ```
3.  **Visual Studio Code:** Download and install VS Code from [code.visualstudio.com](https://code.visualstudio.com/).
4.  **Expo Go App:** Install the Expo Go app on your physical iOS or Android device, or set up an iOS Simulator (Xcode) or Android Emulator (Android Studio).

## Project Setup

1.  **Open the Project in VS Code:**
    *   Open Visual Studio Code.
    *   Go to `File > Open Folder...` (or `Code > Open Folder...` on macOS).
    *   Navigate to the `/home/ubuntu/CalculatorApp` directory and click `Open`.

2.  **Install Dependencies:**
    *   Open the integrated terminal in VS Code ( `View > Terminal` or `Ctrl+`` ).
    *   Ensure you are in the `CalculatorApp` directory.
    *   Install the project dependencies by running:
        ```bash
        npm install
        # or if you prefer yarn
        # yarn install
        ```

## Running the Calculator App

1.  **Start the Expo Development Server:**
    *   In the VS Code integrated terminal, run:
        ```bash
        npm start
        # or
        # expo start
        ```
    *   This will start the Expo development server and open a new tab in your web browser with the Expo Dev Tools.

2.  **Run on a Device/Emulator:**
    *   **Using Expo Go App (Physical Device):**
        *   Open the Expo Go app on your phone.
        *   Scan the QR code displayed in the VS Code terminal or in the Expo Dev Tools web page.
        *   The app should load on your device.
    *   **Using iOS Simulator (macOS only):**
        *   Make sure you have Xcode installed and an iOS Simulator set up.
        *   In the Expo Dev Tools web page, click `Run on iOS simulator`.
    *   **Using Android Emulator:**
        *   Make sure you have Android Studio installed and an Android Emulator set up.
        *   In the Expo Dev Tools web page, click `Run on Android device/emulator`.

## Troubleshooting

*   **


If you encounter issues, try the following:
    *   **Clear npm cache:** `npm cache clean --force`
    *   **Reset Metro cache:** `npm start -- --reset-cache` or `expo start --clear`
    *   **Reinstall node_modules:** Delete the `node_modules` folder and `package-lock.json` (or `yarn.lock`), then run `npm install` (or `yarn install`) again.
    *   **Check Node.js version:** Ensure your Node.js version is compatible with the Expo SDK version used in the project.
    *   **Firewall:** Make sure your firewall is not blocking the connection to the Expo development server.

If you have any further questions or issues, feel free to ask!

