# Architecture Decisions

This document records all major technical decisions taken during the development of HealthSync AI.

---

## D001 - Backend Framework

Decision:
FastAPI

Reason:
FastAPI provides excellent performance, automatic API documentation, asynchronous request handling, and seamless integration with Python machine learning libraries.

Status:
Accepted

---

## D002 - Frontend

Decision:
React + Vite

Reason:
Lightweight, fast development experience with strong ecosystem support.

Status:
Accepted

---

## D003 - Database

Decision:
PostgreSQL

Reason:
Relational medical data is highly structured. PostgreSQL provides excellent querying capabilities and supports future analytical workloads.

Status:
Accepted

---

## D004 - OCR Engine

Decision:
PaddleOCR

Reason:
Supports multiple report layouts with high accuracy and is open source.

Status:
Accepted

---

## D005 - Machine Learning Model

Decision:
Gradient Boosting (Baseline)

Reason:
Excellent performance on structured tabular datasets while requiring significantly less training data than deep learning approaches.

Status:
Accepted

---

## D006 - Explainability

Decision:
SHAP

Reason:
Provides local feature importance for every prediction and is widely accepted for explainable AI.

Status:
Accepted

---

## D007 - Training Strategy

Decision:
Offline retraining only.

Reason:
Avoids learning from incorrect predictions and maintains dataset quality.

Status:
Accepted

---

## D008 - Diseases

Decision:
Version 1 supports:

- Diabetes
- Heart Disease

Reason:
Limits project scope while demonstrating longitudinal prediction.

Status:
Accepted

---

## D009 - Authentication

Decision:
Excluded from Version 1.

Reason:
Time is better invested in OCR, machine learning, explainability, and dashboards.

Status:
Accepted

---

## D010 - Deployment

Decision:
Frontend → Vercel

Backend → Render

Database → PostgreSQL

Reason:
Simple deployment suitable for a semester project.

Status:
Accepted