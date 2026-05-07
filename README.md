# 🛍️ ShopQA Pro - Enterprise API Testing Suite

[![Version](https://img.shields.io/badge/version-2.0-blue.svg)](https://github.com/bhishma11/shopqa-postman)
[![Postman](https://img.shields.io/badge/Postman-Collection-orange.svg)](https://www.postman.com/)
[![Newman](https://img.shields.io/badge/Newman-CLI-blue.svg)](https://learning.postman.com/docs/running-collections/using-newman-cli/command-line-integration/)
[![DeepSeek](https://img.shields.io/badge/AI-DeepSeek-green.svg)](https://deepseek.com/)
[![Node.js](https://img.shields.io/badge/Node.js-18.x-green.svg)](https://nodejs.org/)
[![License](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

<div align="center">

**A professional-grade API testing suite with automated batch testing, AI-powered response analysis, and interactive web portal.**

[Quick Start](#quick-start) • [Features](#features) • [Architecture](#architecture) • [API Endpoints](#api-endpoints) • [Automation](#automation)

</div>

---

## 📋 Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Quick Start](#quick-start)
- [Architecture](#architecture)
- [API Endpoints Tested](#api-endpoints-tested)
- [Automation Suite](#automation-suite)
- [Web Portal](#web-portal)
- [Test Results](#test-results)
- [Project Structure](#project-structure)
- [CI/CD Integration](#cicd-integration)
- [Tech Stack](#tech-stack)
- [Skills Demonstrated](#skills-demonstrated)
- [Author](#author)

---

## 📖 Overview

**ShopQA Pro** is an enterprise-grade API testing framework that combines:
- **Manual testing** via interactive web portal
- **Automated testing** via Postman + Newman
- **AI-powered analysis** using DeepSeek LLM
- **Batch automation** for regression testing
- **Persistent history** with IndexedDB

### Why This Project Matters

| Challenge | Solution |
|-----------|----------|
| Manual API testing is slow | ✅ Batch automation runs all tests in seconds |
| Understanding JSON responses takes time | ✅ AI analyzes and explains data automatically |
| Tracking test history is messy | ✅ Persistent storage with IndexedDB |
| Sharing results is difficult | ✅ Export JSON with one click |

---

## ✨ Features

### 🤖 Automated Testing
| Feature | Description |
|---------|-------------|
| **Postman Collection** | 10+ pre-built API tests with 25+ assertions |
| **Newman CLI** | Run tests from command line |
| **Batch Suite** | Test all endpoints with one click |
| **CI/CD Ready** | GitHub Actions workflow included |

### 🧠 AI-Powered Analysis
| Feature | Description |
|---------|-------------|
| **Smart Analysis** | DeepSeek LLM analyzes JSON responses |
| **Data Insights** | Identifies patterns, anomalies, and issues |
| **Per-Endpoint Analysis** | AI analyzes each endpoint individually |
| **Natural Language** | Easy to understand explanations |

### 🎨 Web Portal
| Feature | Description |
|---------|-------------|
| **Interactive UI** | Test APIs without coding |
| **Request Builder** | Custom endpoints and methods |
| **Response Viewer** | Formatted JSON with syntax highlighting |
| **Request History** | Persistent storage (IndexedDB) |
| **Export Results** | Download JSON responses |
| **Copy to Clipboard** | One-click copy responses |

### 📊 Automation Suite
| Feature | Description |
|---------|-------------|
| **One-Click Batch** | Run all endpoint tests automatically |
| **Progress Tracking** | Real-time test execution status |
| **AI Analysis per Endpoint** | Each response analyzed individually |
| **Expandable Results** | View JSON + AI analysis on demand |
| **Export Suite Results** | Download complete test report |
| **Pass/Fail Summary** | Visual test results dashboard |

---

## 🚀 Quick Start

### Prerequisites

```bash
✓ Node.js 18+ installed
✓ Postman (optional, for collection editing)
✓ DeepSeek API key (free tier available)
```

### Installation (5 minutes)

```bash
# 1. Clone the repository
git clone https://github.com/bhishma11/shopqa-postman
cd shopqa-postman

# 2. Install dependencies
npm install

# 3. Create .env file with your DeepSeek API key
echo "DEEPSEEK_API_KEY=your_api_key_here" > .env

# 4. Start the portal server
npm start
```

### Run Tests

```bash
# Option 1: Run Postman collection with Newman
newman run ShopQA_Collection.json -e Environment.json

# Option 2: Open web portal
# Go to http://localhost:3000

# Option 3: Run batch automation
# Click "Run Full Automation Suite" in the portal
```

---

## 🏗️ Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                      ShopQA Pro Architecture                     │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│  ┌──────────────┐    ┌──────────────┐    ┌──────────────┐       │
│  │   Web Portal │    │   Postman    │    │   Newman     │       │
│  │   (Manual)   │    │  Collection  │    │    CLI       │       │
│  └──────┬───────┘    └──────┬───────┘    └──────┬───────┘       │
│         │                   │                   │                │
│         ▼                   ▼                   ▼                │
│  ┌──────────────────────────────────────────────────────┐       │
│  │                   FakeStoreAPI                       │       │
│  │              (Free E-commerce Mock API)              │       │
│  └──────────────────────────────────────────────────────┘       │
│         │                   │                   │                │
│         ▼                   ▼                   ▼                │
│  ┌──────────────┐    ┌──────────────┐    ┌──────────────┐       │
│  │  IndexedDB   │    │  DeepSeek    │    │   Export     │       │
│  │   History    │    │  AI Analysis │    │   JSON       │       │
│  └──────────────┘    └──────────────┘    └──────────────┘       │
│                                                                  │
└─────────────────────────────────────────────────────────────────┘
```

### Data Flow

1. **User** selects endpoint via portal OR runs Newman CLI
2. **Request** is sent to FakeStoreAPI
3. **Response** JSON is captured and displayed
4. **DeepSeek AI** analyzes response (if API key provided)
5. **Results** are saved to IndexedDB history
6. **User** can export results as JSON

---

## 🔌 API Endpoints Tested

| Method | Endpoint | Description | Status |
|--------|----------|-------------|--------|
| `GET` | `/products` | Get all products (20 items) | ✅ |
| `GET` | `/products/1` | Get single product | ✅ |
| `GET` | `/products/category/electronics` | Filter by category | ✅ |
| `GET` | `/carts` | Get all shopping carts | ✅ |
| `POST` | `/auth/login` | User authentication | ✅ |
| `POST` | `/carts` | Create new cart | ✅ |

### Response Validation

Each API test validates:
- ✅ Status code (200/201 for success)
- ✅ Response time (< 1000ms)
- ✅ JSON structure and data types
- ✅ Required fields presence
- ✅ Data integrity (prices, IDs, etc.)

---

## 🤖 Automation Suite

### One-Click Batch Testing

The batch automation runs all endpoints sequentially and provides:

```javascript
{
  "summary": {
    "total": 4,
    "passed": 4,
    "failed": 0,
    "totalTime": 2246
  },
  "results": [
    {
      "name": "All Products",
      "status": 200,
      "responseTimeMs": 847,
      "responseData": [...],
      "aiAnalysis": "Received 20 products across men's clothing, jewelery, electronics, and women's clothing..."
    }
  ]
}
```

### Newman CLI Output

```bash
$ newman run ShopQA_Collection.json -e Environment.json

┌─────────────────────────┬────────────────────┬────────────────────┐
│                         │           executed │             failed │
├─────────────────────────┼────────────────────┼────────────────────┤
│              iterations │                  1 │                  0 │
├─────────────────────────┼────────────────────┼────────────────────┤
│                requests │                  6 │                  0 │
├─────────────────────────┼────────────────────┼────────────────────┤
│              assertions │                 25 │                  0 │
└─────────────────────────┴────────────────────┴────────────────────┘
```

---

## 🎨 Web Portal

### Features

| Feature | Description |
|---------|-------------|
| **Endpoint Library** | Pre-configured API endpoints |
| **Custom Request Builder** | Any method, any URL |
| **JSON Editor** | Syntax-highlighted request body editor |
| **Response Viewer** | Formatted JSON responses |
| **AI Analysis Tab** | DeepSeek-powered insights |
| **Request History** | Persistent storage (survives page refresh) |
| **Export** | Download JSON responses |
| **Batch Automation** | One-click full suite execution |

---

## 📊 Test Results

### Sample AI Analysis Output

**Endpoint:** `GET /products`

> *"Received 20 products across 4 categories: men's clothing (4 items), jewelery (4 items), electronics (6 items), and women's clothing (6 items). Price range: $7.95 to $999.99. Average rating: 3.9/5. Notable trend: Electronics have higher average prices than clothing. No anomalies detected."*

**Endpoint:** `GET /products/1`

> *"Single product retrieved: 'Fjallraven - Foldsack No. 1 Backpack' priced at $109.95 in men's clothing category. Rating: 3.9/5 from 120 reviews. Data structure is consistent with expected schema."*

### Execution Summary

| Metric | Value |
|--------|-------|
| **Total Tests** | 6 |
| **Passed** | 6 ✅ |
| **Failed** | 0 |
| **Assertions** | 25 |
| **Automation Time** | ~3.5 seconds |

---

## 📁 Project Structure

```
shopqa-postman/
│
├── portal/
│   └── index.html              # Main web portal (HTML/CSS/JS)
│
├── ShopQA_Collection.json      # Postman collection (10+ tests)
├── Environment.json            # Environment variables
│
├── server.js                   # Node.js backend (API key security)
├── package.json                # Dependencies
├── .env                        # DeepSeek API key (gitignored)
├── .gitignore                  # Protected files
│
├── .github/workflows/
│   └── api-tests.yml           # GitHub Actions CI/CD
│
└── README.md                   # This file
```

---

## 🔄 CI/CD Integration

### GitHub Actions Workflow

```yaml
name: API Automation Tests

on:
  push:
    branches: [ main ]
  schedule:
    - cron: '0 8 * * *'  # Daily at 8 AM

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: '18'
      - run: npm install -g newman
      - run: newman run ShopQA_Collection.json -e Environment.json
```

### Manual Run

```bash
# Run all Postman tests
newman run ShopQA_Collection.json -e Environment.json

# Run with HTML report
newman run ShopQA_Collection.json -e Environment.json -r html
```

---

## 🛠️ Tech Stack

| Layer | Technology | Purpose |
|-------|------------|---------|
| **API Testing** | Postman, Newman | Automated API validation |
| **Frontend** | HTML5, CSS3, JavaScript | Interactive web portal |
| **Backend** | Node.js, Express | API key security |
| **AI** | DeepSeek API | Response analysis |
| **Storage** | IndexedDB | Persistent history |
| **CI/CD** | GitHub Actions | Automated test execution |
| **Target API** | FakeStoreAPI | Free e-commerce mock API |

---

## 💡 Skills Demonstrated

| Skill | Evidence in Project |
|-------|---------------------|
| **API Testing** | Postman collection with 25+ assertions |
| **Test Automation** | Newman CLI, batch automation suite |
| **CI/CD Integration** | GitHub Actions workflow |
| **AI Integration** | DeepSeek API for response analysis |
| **Full-Stack Development** | HTML/CSS/JS + Node.js backend |
| **Security Awareness** | Environment variables, .gitignore |
| **User Experience** | Interactive web portal |
| **Data Persistence** | IndexedDB for request history |
| **Professional Documentation** | This README |

---

## 📈 Performance Metrics

| Endpoint | Avg Response | Status |
|----------|--------------|--------|
| GET /products | ~300ms | ✅ |
| GET /products/1 | ~200ms | ✅ |
| GET /electronics | ~250ms | ✅ |
| GET /carts | ~350ms | ✅ |
| POST /login | ~350ms | ✅ |
| POST /carts | ~300ms | ✅ |

---

## 🔒 Environment Variables

Create `.env` file in root directory:

```env
DEEPSEEK_API_KEY=your_deepseek_api_key_here
```

**Get your free API key:** [platform.deepseek.com](https://platform.deepseek.com/)

---

## 📝 License

MIT License - Free for personal and commercial use.

---

## 👨‍💻 Author

**Bhishma Khettri**

- GitHub: [@bhishma11](https://github.com/bhishma11)
- LinkedIn: [bhishmakhettri](https://linkedin.com/in/bhishmakhettri)
- Portfolio: QA Automation Engineer specializing in Fintech & E-commerce testing

---

## 🙏 Acknowledgments

- [FakeStoreAPI](https://fakestoreapi.com/) for free e-commerce API
- [DeepSeek](https://deepseek.com/) for AI analysis
- [Postman](https://www.postman.com/) for API testing tools

---

<div align="center">

### ⭐ If you find this project useful, please give it a star!

**Built for QA Automation Portfolio | Enterprise-Grade API Testing**

</div>
```