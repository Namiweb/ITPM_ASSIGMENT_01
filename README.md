# 🌐 Singlish to Sinhala Translator - Automated Testing Suite

**IT3040 ITPM Assignment 1**  
**BSc (Hons) Information Technology - Year 3**  
**Student Name:**  Namisha Wimalaweera  
**Student ID:** IT23818248

---

## 📋 Project Overview

This comprehensive automated testing suite validates the functionality and robustness of the **Singlish to Sinhala Translation System** available at https://www.swifttranslator.com/

The project implements end-to-end testing using industry-standard automation frameworks to ensure accurate translation of informal Sinhalese (Singlish) text into formal Sinhala script across various linguistic scenarios.

### 🎯 Project Goals

- ✅ Validate positive translation workflows across 24 diverse scenarios
- ✅ Test system robustness against edge cases and invalid inputs (10 negative scenarios)
- ✅ Verify real-time UI responsiveness and output updates
- ✅ Document translation quality across different linguistic patterns
- ✅ Provide comprehensive test coverage for production readiness

---

## 🛠 Technologies & Tools

### Core Testing Framework
| Technology | Version | Purpose |
|-----------|---------|---------|
| **Playwright** | Latest | End-to-end browser automation & testing |
| **Node.js** | v14+ | Runtime environment |
| **JavaScript/ES6** | ES2020+ | Test script language |
| **npm** | v6+ | Package manager |

### Testing Capabilities
- 🌐 **Multi-browser support** (Chromium, Firefox, WebKit)
- 📸 **Auto-screenshot capture** on every test execution
- 🎥 **Video recording** of full test execution
- 🔍 **Trace debugging** for failed test analysis
- 📊 **HTML Reports** with detailed metrics
- ⚡ **Parallel execution** support
- 🔄 **Real-time assertions** with soft/hard fail options

### Development Environment
- **IDE:** Visual Studio Code
- **Version Control:** Git/GitHub
- **CI/CD Ready:** Yes (compatible with GitHub Actions, Jenkins)
- **OS Support:** Windows, macOS, Linux

---

## 📁 Folder Structure

```
singlish-translator-testing-IT23818248/
│
├── 📄 tests/                              # Test specifications directory
│   ├── positive-functional.spec.js        # ✅ 24 positive functional tests
│   ├── negative-functional.spec.js        # ⚠️ 10 negative functional tests
│   └── ui-test.spec.js                    # 🎨 1 UI responsiveness test
│
├── ⚙️ Configuration Files
│   ├── playwright.config.js               # Playwright configuration
│   ├── package.json                       # Project dependencies & scripts
│   └── .gitignore                         # Git exclusion rules
│
├── 📚 Documentation
│   └── README.md                          # This file
│
└── 📊 test-results/                       # Auto-generated (after test run)
    ├── screenshots/                       # Test execution screenshots
    ├── videos/                            # Test execution videos
    ├── traces/                            # Execution traces for debugging
    └── report.html                        # HTML test report
```

---

## 🧪 Test Suite Overview

### Test Summary
| Test Category | Count | Status | Purpose |
|--------------|-------|--------|---------|
| **Positive Functional Tests** | 24 | ✅ | Validate correct translations |
| **Negative Functional Tests** | 10 | ⚠️ | Test edge cases & robustness |
| **UI Tests** | 1 | 🎨 | Verify real-time UI updates |
| **TOTAL** | **35** | | **Comprehensive Coverage** |

---

## ✅ Positive Functional Tests (24 Test Cases)

Tests validating correct translation behavior across various linguistic scenarios.

### Category 1: Sentence Structure & Grammar
| TC# | Test Case | Input | Expected Output | Purpose |
|-----|-----------|-------|-----------------|---------|
| **Pos_Fun_0001** | Simple Present Tense | `mama sangeethaya ahanawa` | `මම සංගීතය අහනවා` | Basic translation validation |
| **Pos_Fun_0002** | Compound Sentence | `kema iwara unaama mama wada karanna patan gannavaa` | `කෑම ඉවර උනාම මම වැඩ කරන්න පටන් ගන්නවා` | Multi-clause translation |
| **Pos_Fun_0003** | Conditional Clause | `oya enakal mama balan innavaa` | `ඔය එනකල් මම බලන් ඉන්නවා` | Conditional statement handling |

### Category 2: Sentence Types
| TC# | Test Case | Input | Expected Output | Purpose |
|-----|-----------|-------|-----------------|---------|
| **Pos_Fun_0004** | Interrogative (Question) | `oyaata kohomadha?` | `ඔයාට කොහොමද?` | Question format handling |
| **Pos_Fun_0005** | Imperative (Command) | `vahaama enna` | `වහාම එන්න` | Command/instruction translation |
| **Pos_Fun_0006** | Negative Form | `mama ehema karannee naehae` | `මම එහෙම කරන්නේ නැහැ` | Negation handling |

### Category 3: Common Expressions & Phrases
| TC# | Test Case | Input | Expected Output | Purpose |
|-----|-----------|-------|-----------------|---------|
| **Pos_Fun_0007** | Greeting | `aayuboovan!` | `ආයුබෝවන්!` | Cultural greeting translation |
| **Pos_Fun_0008** | Polite Request | `karuNaakaralaa eka poddak balanna puLuvannadha?` | `කරුණාකරලා එක පොඩ්ඩක් බලන්න පුළුවන්නද?` | Politeness markers |
| **Pos_Fun_0009** | Informal Phrase | `oya enne` | `ඔය එන්නේ` | Casual speech patterns |
| **Pos_Fun_0010** | Daily Expression | `mata nidhimathayi` | `මට නිදිමතයි` | Common daily phrases |

### Category 4: Multi-word & Emphasis Patterns
| TC# | Test Case | Input | Expected Output | Purpose |
|-----|-----------|-------|-----------------|---------|
| **Pos_Fun_0011** | Multi-word Phrase | `hm,gihin enna` | `හ්ම්,ගිහින් එන්න` | Complex phrase handling |
| **Pos_Fun_0012** | Repeated Words | `hari hari` | `හරි හරි` | Emphasis through repetition |

### Category 5: Tense Variations
| TC# | Test Case | Input | Expected Output | Purpose |
|-----|-----------|-------|-----------------|---------|
| **Pos_Fun_0013** | Past Tense | `mama iiyee gedhara giyaa` | `මම ඊයේ ගෙදර ගියා` | Past tense conjugation |
| **Pos_Fun_0014** | Future Tense | `mama heta enavaa` | `මම හෙට එනවා` | Future tense conjugation |
| **Pos_Fun_0015** | Plural Pronouns | `api yamuda` | `අපි යමු` | Plural form handling |

### Category 6: Mixed English & Technical Terms
| TC# | Test Case | Input | Expected Output | Purpose |
|-----|-----------|-------|-----------------|---------|
| **Pos_Fun_0016** | Technical Term (Zoom) | `Zoom meeting ekak thiyennee` | `Zoom meeting එකක් තියෙන්නේ` | Brand name preservation |
| **Pos_Fun_0017** | Place Name (Colombo) | `siiyaa Colombo yanna hadhannee` | `සීයා Colombo යන්න හදන්නේ` | Geographic name handling |
| **Pos_Fun_0018** | Abbreviation (ASAP) | `ASAP eka karannako?` | `ASAP එක කරන්නකො?` | Acronym preservation |

### Category 7: Punctuation & Special Formatting
| TC# | Test Case | Input | Expected Output | Purpose |
|-----|-----------|-------|-----------------|---------|
| **Pos_Fun_0019** | Question Mark | `oyaa enavadha  needha?` | `ඔයා එනවද  නේද?` | Punctuation preservation |
| **Pos_Fun_0020** | Exclamation Mark | `suba udhaeesanak!` | `සුබ උදෑසනක්!` | Emphatic punctuation |

### Category 8: Numbers & Formats
| TC# | Test Case | Input | Expected Output | Purpose |
|-----|-----------|-------|-----------------|---------|
| **Pos_Fun_0021** | Currency | `Rs. 5000 dhenna` | `Rs. 5000 දෙන්න` | Currency format handling |
| **Pos_Fun_0022** | Date Format | `dhesaembar 25 yamu` | `දෙසැම්බර් 25 යමු` | Date translation |

### Category 9: Complex & Colloquial
| TC# | Test Case | Input | Expected Output | Purpose |
|-----|-----------|-------|-----------------|---------|
| **Pos_Fun_0023** | Medium-length Compound | `mama gedhara yanavaa, haebaeyi vahina nisaa dhaenma yannee naee` | `මම ගෙදර යනවා, හැබැයි වහින නිසා දැන්ම යන්නේ නෑ` | Complex sentence translation |
| **Pos_Fun_0024** | Slang Expression | `ela machan! supiri!!` | `එල මචන්! සුපිරි!!` | Colloquial language handling |

---

## ⚠️ Negative Functional Tests (10 Test Cases)

Tests validating system robustness against invalid inputs and edge cases.

| TC# | Test Case | Input Pattern | Expected Behavior | Purpose |
|-----|-----------|----------------|-------------------|---------|
| **Neg_Fun_0001** | Joined Words (No Spacing) | `mama pansalata yanavaa` | Empty or minimal output | Word segmentation robustness |
| **Neg_Fun_0002** | Multiple Joined Words | `mata biskat kannaoonee` | Empty or minimal output | Complex word boundary handling |
| **Neg_Fun_0003** | Long Paragraph (>300 chars) | Extended text input | Limited/no translation | Input length limit testing |
| **Neg_Fun_0004** | Multiple Spaces | `mama     gamata     yanavaa` | Graceful handling | Whitespace normalization |
| **Neg_Fun_0005** | Multi-line Input | Text with line breaks | Preserve structure | Line break preservation |
| **Neg_Fun_0005a** | Multiple Empty Lines | Text with blank lines | Maintain formatting | Complex whitespace handling |
| **Neg_Fun_0006** | Complex Slang | `adoo vaedak baaragaththaanam...` | Partial/no translation | Slang recognition limits |
| **Neg_Fun_0007** | Parentheses | `mama (iiyee) gedhara giyaa` | Special char handling | Punctuation robustness |
| **Neg_Fun_0008** | Quotation Marks | `eyaa kiyaavaa "mama yanna..."` | Quote handling | String delimiter handling |
| **Neg_Fun_0009** | Special Patterns | `mama sunaQQgu vunee maarga...` | Character combination handling | Pattern recognition limits |
| **Neg_Fun_0010** | Mixed English Terms | Multiple English + Singlish | Context confusion handling | Mixed language robustness |

---

## 🎨 UI Tests (1 Test Case)

| TC# | Test Case | Validation | Purpose |
|-----|-----------|-----------|---------|
| **Pos_UI_0001** | Real-time Output Update | Character-by-character typing triggers live translation | Responsive UI verification |

---

## 🚀 Quick Start Guide

### 1️⃣ Prerequisites Installation

```bash
# Install Node.js from https://nodejs.org/
# Verify installation
node --version  # v14+
npm --version   # v6+
```

### 2️⃣ Project Setup

```bash
# Clone/download project
cd https://github.com/Namiweb/ITPM_ASSIGMENT_01.git

# Install dependencies
npm install

# Install Playwright browsers
npx playwright install chromium
```

### 3️⃣ Run Tests

```bash
# Run all tests (35 test cases)
npm test

# Run with visible browser
npm run test:headed

# Run specific suite
npm run test:positive    # 24 positive tests
npm run test:negative    # 10 negative tests
npm run test:ui          # 1 UI test
```

### 4️⃣ View Results

```bash
# Generate & view HTML report
npm run report

# View execution trace (for failed tests)
npx playwright show-trace test-results/[test-name]/trace.zip
```

---

## 📊 Test Execution Flow

```
START
  ↓
[Initialize Playwright]
  ↓
[Navigate to https://www.swifttranslator.com/]
  ↓
[Wait for Network Idle]
  ↓
┌─────────────────────────────────────────┐
│  FOR EACH TEST CASE                     │
├─────────────────────────────────────────┤
│  1. Locate Input Field                  │
│  2. Fill Singlish Text                  │
│  3. Wait 1 second (Translation Time)    │
│  4. Capture Sinhala Output              │
│  5. Compare with Expected Output        │
│  6. Log Results (Input/Expected/Actual) │
│  7. Capture Screenshot                  │
│  8. Record Video                        │
│  9. Soft Assert (Continue on Fail)      │
└─────────────────────────────────────────┘
  ↓
[Generate Test Report]
  ↓
[Create HTML Report with Metrics]
  ↓
[Store Screenshots & Videos]
  ↓
END
```

---

## 📈 Test Results & Artifacts

After test execution, the following artifacts are automatically generated:

### Captured Data
```
test-results/
├── Pos_Fun_0001/
│   ├── test-finished-1.png          # Screenshot after test
│   ├── video.webm                   # Full video recording
│   └── trace.zip                    # Execution trace
├── Neg_Fun_0001/
│   ├── test-finished-1.png
│   ├── video.webm
│   └── trace.zip
├── ...more test results...
└── index.html                       # Master report
```

### Report Contents
- ✅ Pass/Fail status for each test
- ⏱️ Execution time per test
- 🖼️ Screenshots for visual verification
- 🎥 Video playback of test execution
- 📊 Statistics and coverage metrics
- 🔍 Detailed error messages (if any)

---

## 🔍 Test Locator Strategy

The automation uses Playwright locators to interact with the translator:

```javascript
// Input Field
const inputField = page.locator('textarea').first();

// Output Field (Sinhala Translation)
const outputField = page.locator('div:has-text("Sinhala")')
                        .locator('..').locator('div').nth(1);
```

---

## 📋 Test Tags & Classification

### By Functionality
- `@positive` - Expected to pass (24 tests)
- `@negative` - Expected to demonstrate limits (10 tests)
- `@ui` - UI responsiveness tests (1 test)

### By Language Pattern
- `@simple` - Basic sentences
- `@compound` - Multiple clauses
- `@complex` - Conditional statements
- `@interrogative` - Questions
- `@imperative` - Commands
- `@tense` - Verb conjugations
- `@mixed` - English + Singlish

### By Input Type
- `@punctuation` - Special characters
- `@numbers` - Digits and formats
- `@slang` - Colloquial language
- `@long-form` - Extended input

---

## 🛡️ Assertion Strategy

### Soft Assertions (Non-blocking)
- Used for functional validation
- Test continues even on failure
- Generates comprehensive report
- Ideal for documenting behavior

### Hard Assertions (Blocking)
- Used for critical validations
- Test stops on failure
- Used for UI element visibility checks

---

## 📝 Console Logging Format

Each test outputs standardized logs:

```
Input: mama sangeethaya ahanawa
Expected: මම සංගීතය අහනවා
Actual: මම සංගීතය අහනවා

✅ Test Passed
```

---

## 🔧 Configuration Details

### Playwright Config (playwright.config.js)
- **Timeout:** 30 seconds per test
- **Retries:** 0 (no retry on failure)
- **Workers:** 1 (sequential execution)
- **Screenshots:** Every test
- **Videos:** Every test
- **Traces:** On failure

### Wait Strategies
- **Network Idle:** Before test execution
- **Element Visibility:** Before capturing output
- **Custom Delays:** 1000ms for translation processing

---

## 🐛 Troubleshooting Guide

| Issue | Solution |
|-------|----------|
| **Tests won't run** | Verify `npx playwright install chromium` completed |
| **"Page not found" error** | Check internet connection; ensure site is accessible |
| **Timeout errors** | Increase wait time; check browser performance |
| **Report won't open** | Use `npx playwright show-report` command |
| **Screenshots missing** | Verify disk space; check permissions |

---

## 📚 Documentation

- **Test Specifications:** See individual `.spec.js` files
- **Execution Details:** Check console output during test run
- **Detailed Report:** View `test-results/index.html`
- **Video Evidence:** Located in `test-results/[test-name]/`

---

## ✍️ Project Information

| Detail | Value |
|--------|-------|
| **Student Name** | Namisha Wimalaweera |
| **Student ID** | IT23818248 |
| **Course Code** | IT3040 |
| **Course Name** | ITPM (IT Project Management) |
| **Assignment** | Assignment 1 |
| **Degree Program** | BSc (Hons) Information Technology |
| **Academic Year** | Year 3 |
| **Submission Date** | 2026 |

---

## 📞 Support & Contact

For issues or questions regarding this testing suite:
- Review test logs in console output
- Check video recordings in `test-results/`
- Examine screenshots for visual evidence
- Review trace files for detailed debugging

---

## 📄 License & Usage

This testing suite is provided as part of the IT3040 ITPM Assignment 1 and is intended for educational purposes.

---

**Project Status:** ✅ **ACTIVE & MAINTAINED**

Last Updated: 2026
