# Yogyata Resume Intelligence Service (Planned Architecture)

This directory reserves the independent module boundary for Yogyata's future
AI-assisted resume intelligence workstream. **No AI models, embeddings, or
heavyweight ML dependencies are installed or implemented in Stage 1.**

## Intended Processing Pipeline

```text
Resume Upload
     |
     v
Text Extraction
     |
     v
Resume Parsing
     |
     v
Skill Extraction
     |
     v
Skill Normalization
     |
     v
Job Matching
     |
     v
Evidence-Based Scoring
     |
     v
Evaluation Report
```

## Design Principles

- **Service independence:** Future AI logic must communicate with `backend/`
  through explicit, versioned interfaces (typed request/response schemas or
  internal API endpoints).
- **Evidence over assertion:** Surface supporting excerpts and confidence
  signals rather than opaque single-number scores.
- **Human-in-the-loop:** Outputs assist recruiters and technical reviewers; the
  module must never automatically reject or hire candidates.
- **Reproducibility:** Persist parser, rubric, prompt, and model versions with
  each generated evaluation report.
- **Fault isolation:** Core backend health checks (`/api/v1/health`) remain
  independent of optional AI services.

## Planned Stage Roadmap

- **Stage 1 (Current):** Module boundary and architecture documentation only.
- **Later Stages:** File validation, PDF/DOCX text extraction, structured
  parsing, skill taxonomy normalization, semantic matching, and evidence-backed
  evaluation reports.
