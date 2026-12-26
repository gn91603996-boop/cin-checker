
# CIN Checker

A simple, responsive web application that checks the format of Indian Corporate Identification Numbers (CINs) and Limited Liability Partnership Identification Numbers (LLPINs).

## Live Website

https://gn91603996-boop.github.io/cin-checker/

## Features

- Accepts multiple CIN and LLPIN entries, one per line.
- Checks the basic structure of CIN identifiers.
- Checks state codes against a predefined mapping.
- Checks the incorporation year against an accepted range.
- Checks company-type codes against a predefined mapping.
- Recognizes the basic LLPIN pattern.
- Displays decoded CIN fields, including the state, year, company type, industry code, and registration number.
- Shows clear validation error messages.
- Includes a responsive interface for desktop and mobile screens.

## Technologies Used

- HTML5
- CSS3
- JavaScript

## How to Use

1. Open the live website.
2. Enter one or more CIN or LLPIN identifiers in the input area.
3. Click **Check numbers**.
4. Review the validation results and any error messages.

You can click **Load examples** to insert sample inputs for testing.

## Validation Limitations

This application performs format checks using predefined rules and mappings. It does not connect to the Ministry of Corporate Affairs (MCA) database and does not verify whether a company or LLP exists, is active, or is officially registered.

A format accepted by this tool should not be treated as proof of official registration or current listing status.

## Project Structure

- `index.html` — webpage structure and content.
- `style.css` — page styling and responsive layout.
- `script.js` — identifier validation logic.

## Future Improvements

- Integrate an authorized and reliable source for official company records.
- Expand and verify identifier validation rules against official documentation.
- Improve validation feedback and accessibility.
- Add automated tests for valid and invalid identifiers.

## Author

Developed as a CIN and LLPIN format-validation project.
