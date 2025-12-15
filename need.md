# 📄 NEED ANALYSIS – Audit Buddy (Phase 1)

## 1. Project Title

**Audit Buddy – Audit Checklist Discovery Platform (Phase 1 MVP)**

---

## 2. Objective

The objective of this phase is to design and develop a **basic landing page and audit checklist listing interface** for the Audit Buddy platform. This phase focuses only on **navigation and visibility of audit checklists**, without implementing audit questions, execution, or automation.

---

## 3. Problem Statement

Audit and compliance teams often need a quick way to **view and explore available audit frameworks** such as ISO 27001, SOC 2, GDPR, etc. Existing tools are complex and overloaded with features at early stages. There is a need for a **simple and clean interface** that serves as an entry point for audit preparation.

---

## 4. Scope of This Phase (Strictly Limited)

### ✅ In Scope

* Landing page for Audit Buddy
* Navigation option: **Audit Checklist**
* Audit Checklist listing page
* Display multiple audit checklist cards
* Fetch checklist data from backend API
* Responsive UI using Bootstrap 5

### ❌ Out of Scope (Not in this phase)

* Checklist questions or controls
* Audit execution
* Evidence upload
* AI or automation
* Authentication / authorization
* Reports and dashboards

---

## 5. User Flow

```
Landing Page
   ↓ (Click Audit Checklist)
Audit Checklist Page (Cards View)
```

---

## 6. Functional Requirements

### 6.1 Landing Page

* Display platform name: **Audit Buddy**
* Short description of the platform
* One primary button or menu item: **Audit Checklist**
* Clicking the button navigates to the Audit Checklist page

### 6.2 Audit Checklist Page

* Display a grid of audit checklist cards
* Each card should include:

  * Audit standard name (e.g., ISO 27001)
  * Organization / Authority name
  * Short description
  * "View More" button (non-functional placeholder)
* Layout similar to industry audit tools

---

## 7. Non-Functional Requirements

* Clean and minimal UI
* Responsive layout (desktop-first)
* Fast loading time
* Modular code structure
* Ready for future expansion

---

## 8. Technology Stack

### Frontend

* React.js
* Bootstrap 5 classes only (no custom UI library)

### Backend

* Django
* Function-Based APIs (JSON responses)

### Database

* SQLite (for MVP)

---

## 9. API Requirement (Basic)

### Endpoint

```
GET /api/audit-checklists/
```

### Response Format

```json
[
  {
    "title": "ISO IEC 27001/27002",
    "organization": "International Organization for Standardization",
    "description": "ISO 27001:2022 Audit Checklist"
  }
]
```

---

## 10. Future Scope (Not Now)

* Checklist details page
* Audit questions and controls
* Evidence management
* AI-based gap analysis
* Role-based access

---

## 11. Prompt for Cursor Code Editor

> **Prompt:**
>
> "Develop a React-based frontend using Bootstrap 5 that includes a landing page and an Audit Checklist page for an Audit Buddy platform. The landing page should display the platform name and a button labeled 'Audit Checklist'. On clicking this button, navigate to an Audit Checklist page that displays multiple audit checklist cards (ISO 27001, SOC 2, GDPR, etc.) in a responsive grid layout. Fetch checklist data dynamically from a Django function-based API endpoint (/api/audit-checklists/) returning JSON. Do not implement checklist questions, authentication, or automation. Focus only on clean UI, navigation, and checklist listing."
