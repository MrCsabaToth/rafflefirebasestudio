# Project Blueprint

## Overview

This is a simple raffle application built with React. It allows users to input a list of names and randomly draw a winner from the list.

## Features

*   **Name Input:** A text area to paste or type a list of names, one per line.
*   **Random Winner Selection:** A button to randomly pick a winner from the current list of names. The winner is removed from the list.
*   **Reset:** A button to restore the list of names to its original state.
*   **Display:** The application displays the current winner and the remaining list of names.

## Design and Styling

*   **Theme:** A modern, dark theme.
*   **Layout:** A two-column layout to separate the input section from the results.
*   **Styling:** Styled with CSS, including a color scheme based on the React logo, and subtle animations.

## Current Task

**Request:** "Replace the counter page and feature with a web page which can conduct raffles from a bag of names. There's an input which takes a multi line of names from the clipboard. We need a button which randomly picks one of the names and then removes it from the list. A reset button would restore the list to its original full extent."

**Plan:**

1.  Replace the existing `App.tsx` with a new component for the raffle functionality.
2.  Update `App.css` with styles for the new raffle page.
3.  Implement state management for the list of names, the original list, and the winner.
4.  Create the UI with a textarea for input, a "Pick a Winner" button, and a "Reset" button.
5.  Implement the logic for picking a winner and resetting the list.
