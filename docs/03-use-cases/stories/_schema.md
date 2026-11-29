# Story spec schema (one JSON file per epic: docs/03-use-cases/stories/<EPIC>.json, e.g. E1.json)

{
  "epic": "E1",
  "epicName": "Access & Family",
  "module": "FAM",
  "metadata": { "targetRelease": "Pilot", "documentStatus": "DRAFT · Gate 3 review", "productOwner": "Rinad Almjishai", "productReviewer": "—", "productDesigner": "—" },
  "purpose": "1 short paragraph: what this spec defines and for whom",
  "rationale": "1 short paragraph: why, grounded in discovery findings (F-xx) and reviewer findings",
  "personas": ["Parent / guardian (Noura, Khalid)", "..."],
  "stories": [
    {
      "id": "FAM-ONBOARD-01",
      "title": "Sign in and see all my children",
      "priority": "Must",                      // highest priority among covered REQs (requirements.json)
      "covers": ["REQ-001", "REQ-041"],        // exactly as given in _plan.json
      "useCases": ["UC-01"],
      "userStory": "As a <role>, I can <capability> so that <benefit>.",
      "description": "1–2 paragraphs, concrete behaviour, references to decisions D-xx where used",
      "roles": ["Parent / guardian"],
      "preconditions": ["..."],
      "steps": ["User …", "System …"],          // numbered later; alternate actor/system; 4–9 steps
      "postConditions": ["..."],
      "acceptanceCriteria": [
        { "id": "AC-H1", "text": "happy-path, testable, one behaviour each" },
        { "id": "AC-U1", "text": "unhappy path / error / permission denial → exact user-facing message in quotes where relevant" }
      ],
      "dataElements": [ { "field": "Field Name", "type": "Type / Allowed Values", "mandatory": "Yes | No | Conditional (when …) | Read-only" } ],
      "openQuestions": ["Q1: ..."],             // genuine unknowns only; may be []
      "dataGaps": ["DG-1: ..."]                 // backend/data contracts not yet known (e.g. Noor payloads); may be []
    }
  ],
  "dependencies": ["Cross-service dependency bullets, referencing other story IDs"]
}

Rules
- AC numbering restarts per story: AC-H1.. then AC-U1..; 4–10 ACs per story; every covered REQ's acceptance check must be reflected in at least one AC (append "(REQ-xxx)" at the end of that AC's text).
- Use Gate 3 approved decisions (docs/03-use-cases/gate3-decisions.md): D-01 option A (shared threads by default; only the murshida may address a counseling message to one guardian; escalation re-notifies all unrestricted guardians + call task for wakeela), and defaults D-02..D-25 as written.
- Use the fictional cast from docs/03-use-cases/README.md only. No real people, no real organisations besides public system names (Noor, Madrasati, Tawakkalna) used as context.
- English text; Arabic UI labels may appear in quotes with English translation.
- Never mention any AI model or assistant.
- Output must be valid JSON (no comments). Validate with: python3 -c "import json;json.load(open('FILE'))"
