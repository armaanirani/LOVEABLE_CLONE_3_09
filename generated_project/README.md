Calculator
=================

Minimal, accessible, responsive client-side calculator with keyboard support.

Project overview
----------------
- A small, dependency-free calculator implemented with HTML, CSS, and JavaScript.
- Focused on accessibility: keyboard navigation, ARIA attributes, high-contrast color choices, and clear focus styles.
- Pure client-side logic with a Calculator class in script.js and DOM wiring in initCalculator (index.html).

Goal
- Provide a fast, accessible calculator that works in modern browsers, with support for keyboard input and robust handling of edge cases (e.g., division by zero and repeated equals).

How to run/view
----------------
- Open index.html in your preferred browser to use the calculator.
- For local development, you can serve the folder with a static server (e.g., npx serve) or similar. It also works by double-clicking index.html.

File overview
-------------
- index.html: UI structure for the calculator (container, display, keypad).
- styles.css: Presentation, responsive layout, and accessibility-focused styling (high contrast, focus outlines).
- script.js: Core logic and input handling, including the Calculator class and DOM wiring (initCalculator).
- README.md: Documentation (this file).

How to test features
--------------------
- Digits: 0-9 input builds numbers in the display.
- Decimal point: multiple digits can include a single decimal point.
- Operators: +, -, *, / perform calculations between two operands.
- Clear: Reset the calculator to an initial state.
- Backspace: Remove the last digit from the current input.
- Evaluation: Press equals or Enter to compute the result.
- Keyboard input: Type digits, decimal point, operators, Enter/Equals, Backspace, and Escape for quick use.
- Repeated equals: Press equals repeatedly to repeat the last operation.
- Division-by-zero handling: Detects division by zero and shows an error state.

Accessibility notes
---------------------
- Keyboard navigation is supported for all controls.
- ARIA attributes are used on the display and keypad, including role/labels for clarity.
- Focus styles are visible on all buttons to support keyboard users.
- High-contrast color choices are used in styles.css to enhance readability.

Extensibility notes
-------------------
- Code structure:
  - Calculator class in script.js encapsulates all math and state management.
  - DOM wiring in initCalculator wires user interactions to Calculator methods.
- Adding more operators or features:
  - Extend compute(a, op, b) with new operators.
  - Expose new actions via the data-action attributes on HTML buttons and handle them in the event listener inside initCalculator.
  - Add keyboard mappings in handleKeyboardInput to trigger new actions.
- Example: to add a modulo operator, implement '%' in compute and a new operator button with data-value='%' and data-action='operator'.

Code structure overview (reference)
---------------------------------
- Calculator class (script.js):
  - Manages currentInput, operand, operator, and evaluation flow.
  - Methods: appendDigit, inputDecimal, setOperator, evaluate, clearAll, backspace, updateDisplay, handleKeyboardInput, compute, displayError.
- DOM wiring (initCalculator in script.js):
  - Creates a Calculator instance with the #display element.
  - Attaches click handlers to the keypad and keyboard handlers for key input.

Development and contribution
------------------------------
- Prerequisites: Modern browser with JavaScript support.
- Contributing: Open an issue or submit a pull request with a descriptive message.
- Testing: Ensure accessibility and keyboard inputs behave as expected across common browsers.

Notes
-----
- This README reflects the final state of index.html, styles.css, and script.js as implemented in the repository.
