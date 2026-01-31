# Swift Translator - Playwright Automation Testing

This project contains automated test cases for the [Swift Translator](https://www.swifttranslator.com/) web application using Playwright framework. The test suite validates Singlish to Sinhala translation functionality with comprehensive positive, negative, and UI test scenarios.

## 📋 Project Overview

- **Total Test Cases**: 35
  - **Positive Functional Tests**: 24 (Pos_Fun_01 to Pos_Fun_24)
  - **Negative Functional Tests**: 10 (Neg_Fun_01 to Neg_Fun_10)
  - **UI Tests**: 1 (Pos_UI_01)

## 🎯 Test Objectives

The test suite validates:
- Singlish to Sinhala translation accuracy
- Various sentence structures (simple, complex, interrogative, commands)
- Edge cases and invalid inputs
- UI language switching functionality
- Translation reliability and consistency

## 🛠️ Prerequisites

Before running the tests, ensure you have:
- **Node.js** (version 14 or higher)
- **npm** (Node Package Manager)
- **Git** (for version control)

## 📦 Installation

1. Clone the repository:
```bash
git clone https://github.com/Pamodhaya/IT23821118-playwright-automation-testing.git
cd playwright-project
```

2. Install dependencies:
```bash
npm install
```

3. Install Playwright browsers:
```bash
npx playwright install
```

## 🚀 Running Tests

### Run all tests:
```bash
npx playwright test
```

### Run tests with UI mode:
```bash
npx playwright test --ui
```

### Run specific test file:
```bash
npx playwright test tests/example.spec.js
```

### Run tests in headed mode (see browser):
```bash
npx playwright test --headed
```

### Run specific test by name:
```bash
npx playwright test -g "Pos_Fun_01"
```

## 📊 Viewing Test Reports

### Generate and open HTML report:
```bash
npx playwright show-report
```

The HTML report includes:
- Test execution results
- Screenshots on failure
- Detailed error traces
- Test execution timeline

## 📁 Project Structure

```
playwright-project/
├── tests/
│   └── example.spec.js         # Main test file with all 35 test cases
├── playwright-report/          # HTML test reports
├── test-results/               # Test execution artifacts
├── node_modules/               # Project dependencies
├── package.json                # Project configuration
├── package-lock.json           # Dependency lock file
└── README.md                   # Project documentation
```

## 🧪 Test Cases Overview

### Positive Functional Tests (24 tests)
These tests validate successful translation scenarios:
- **Pos_Fun_01**: Simple food action sentence
- **Pos_Fun_02**: Conditional statement
- **Pos_Fun_03**: Quick response phrase
- **Pos_Fun_04**: Interrogative negative sentence
- **Pos_Fun_05**: Project work command
- **Pos_Fun_06**: Proper execution statement
- **Pos_Fun_07**: Negation phrase
- **Pos_Fun_08**: Meeting and joy sentence
- **Pos_Fun_09**: Polite request
- **Pos_Fun_10**: Commitment statement
- **Pos_Fun_11**: Polite query
- **Pos_Fun_12**: Quick message viewing
- **Pos_Fun_13**: Careful arrival instruction
- **Pos_Fun_14**: Preference statement
- **Pos_Fun_15**: Swimming desire
- **Pos_Fun_16**: Food desire (Kottu)
- **Pos_Fun_17**: Exclamation repetition
- **Pos_Fun_18**: Past tense dancing
- **Pos_Fun_19**: Cake making statement
- **Pos_Fun_20**: Travel announcement
- **Pos_Fun_21**: No issues statement
- **Pos_Fun_22**: Book request
- **Pos_Fun_23**: Compliment statement
- **Pos_Fun_24**: Long paragraph (flowers essay)

### Negative Functional Tests (10 tests - Expected to FAIL)
These tests validate error handling and edge cases:
- **Neg_Fun_01**: Blank input validation
- **Neg_Fun_02**: Numeric input with commas
- **Neg_Fun_03**: Special characters
- **Neg_Fun_04**: HTML tags in input
- **Neg_Fun_05**: English text input
- **Neg_Fun_06**: Character limit validation
- **Neg_Fun_07**: SQL injection attempt
- **Neg_Fun_08**: XSS script injection
- **Neg_Fun_09**: Emoji input
- **Neg_Fun_10**: Excessive punctuation

### UI Test (1 test)
- **Pos_UI_01**: Language switcher functionality - validates UI labels change to Sinhala

## ✅ Expected Test Results

- **Passing Tests**: 25 (Pos_Fun_01 to Pos_Fun_24 + Pos_UI_01)
- **Failing Tests**: 10 (Neg_Fun_01 to Neg_Fun_10) - *These are intentionally designed to fail*

## 🔧 Key Features

### Helper Function
The test suite includes a robust helper function `ensureSinhalaTranslation(page)` that:
- Clicks the Translate button automatically
- Toggles to Sinhala output if needed
- Waits for Sinhala script to appear using Unicode range detection
- Implements retry logic for stability
- Provides detailed error messages on failure

### Assertion Strategy
- Uses Sinhala Unicode range `/[අ-෴]/` for flexible validation
- Relaxed assertions to handle translation variations
- Timeout configurations optimized for real-time translation
- Negative tests use fail-fast approach with short timeouts

## 🌐 Target Application

**Website**: [https://www.swifttranslator.com/](https://www.swifttranslator.com/)

Swift Translator is a web-based translation tool that converts Singlish (Sinhala written in English characters) into proper Sinhala script.

## 📝 Configuration

The project uses Playwright's default configuration with:
- Chromium browser
- Headless mode by default
- Screenshots on failure
- Video recording for failed tests
- HTML reporter enabled

## 🐛 Troubleshooting

### Tests failing unexpectedly?
1. Ensure stable internet connection (tests require access to swifttranslator.com)
2. Clear browser cache: `npx playwright cache clear`
3. Reinstall browsers: `npx playwright install --force`

### Translation not appearing?
- The website performs real-time translation
- Network latency may affect test timing
- Helper function includes retry logic to handle delays

### Port conflicts when viewing reports?
- Change port: `npx playwright show-report --port 9999`

## 👤 Author

**Student ID**: IT23821118
**Repository**: [GitHub - IT23821118-playwright-automation-testing](https://github.com/Pamodhaya/IT23821118-playwright-automation-testing.git)

## 📄 License

This project is created for educational purposes as part of software testing coursework.

## 🤝 Contributing

This is an academic project. For any questions or suggestions, please open an issue in the GitHub repository.

## 📞 Support

For issues or questions:
1. Check the troubleshooting section above
2. Review the HTML test report for detailed error information
3. Open an issue on GitHub with screenshots and error logs

---

**Last Updated**: January 2026
