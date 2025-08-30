# Login App - React Native Expo

A beautiful login page built with React Native and Expo that matches the design from the provided image.

## Features

- Dark theme with reddish-brown tint
- **Company logo with heart icon** at the top
- "Find your spark" title and subtitle
- Create account button with navigation to signup
- **Enhanced social login buttons** with proper brand colors:
  - Phone number (with call icon)
  - Google (with proper Google colors)
  - Facebook (with Facebook blue)
- **Beautiful signup form** with:
  - Input field icons (person, phone, lock icons)
  - Password visibility toggles
  - Form validation
  - Company logo header
- Terms of Service and Privacy Policy links
- Responsive design for mobile devices
- Keyboard-aware form scrolling

## Getting Started

### Prerequisites

- Node.js (version 14 or higher)
- npm or yarn
- Expo CLI (optional, but recommended)

### Installation

1. Clone or download this project
2. Navigate to the project directory:
   ```bash
   cd LoginApp
   ```

3. Install dependencies:
   ```bash
   npm install
   ```

### Running the App

1. Start the Expo development server:
   ```bash
   npm start
   ```

2. You can run the app on:
   - **iOS Simulator**: Press `i` in the terminal or scan the QR code with Expo Go app
   - **Android Emulator**: Press `a` in the terminal or scan the QR code with Expo Go app
   - **Web**: Press `w` in the terminal
   - **Physical Device**: Scan the QR code with the Expo Go app

### Using Expo Go App

1. Download the Expo Go app from:
   - iOS: App Store
   - Android: Google Play Store

2. Scan the QR code that appears in your terminal or browser

## Project Structure

```
LoginApp/
├── App.js              # Main login screen component
├── package.json        # Dependencies and scripts
├── app.json           # Expo configuration
└── README.md          # This file
```

## Dummy Data

The app uses dummy data and console.log statements for all button interactions. In a real application, you would replace these with actual authentication logic.

## Customization

You can easily customize the colors, fonts, and styling by modifying the `styles` object in `App.js`. The current design uses:

- Background: Dark (#1a1a1a)
- Primary button: Pink/Red (#ff4757)
- Social buttons: Dark gray (#2a2a2a)
- Text: White and gray variations

## Dependencies

- React Native
- Expo
- @expo/vector-icons (for icons)

## License

This project is for demonstration purposes only.
