
/** @type {import('tailwindcss').Config} */
module.exports = {
    darkMode: 'class',

    content: [
        "app/index.js",
        "app/_layout.tsx",
        "app/+not-found.tsx",
        "app/(tabs)/*.tsx",
        "./App.tsx",
        "./components/**/*.{js,jsx,ts,tsx}",
        "./app/**/*.{js,jsx,ts,tsx}",
        "./src/**/*.{js,jsx,ts,tsx}",
    ],

    presets: [require("nativewind/preset")],

    theme: {
        extend: {
            fontFamily: {
                spaceRegular: ["SpaceGrotesk-Regular"],
                spaceBold: ["SpaceGrotesk-Bold"],
                spaceMedium: ["SpaceGrotesk-Medium"],
                spaceLight: ["SpaceGrotesk-Light"],
                spaceSemiBold: ["SpaceGrotesk-SemiBold"],
            },
        },
    },

    plugins: [],
};
