# Architecture Decisions

## AD-001

Use FastAPI instead of Flask.

Reason:
Automatic OpenAPI docs, async support, validation.

---

## AD-002

Use Random Forest instead of XGBoost.

Reason:
Better performance on current dataset and easier explainability with SHAP.

---

## AD-003

Recommendation generation is manual.

Reason:
Avoid excessive Gemini API usage.

---

## AD-004

Authentication before deployment.

Reason:
Each user should only access their own patients and reports.

---

## AD-005

Future OCR will combine EasyOCR with Gemini extraction.

Reason:
Support diverse real-world laboratory report formats.