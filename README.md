## Saafir – Municipal Waste Compliance & Prevention System (Prototype)

This is a hackathon-friendly prototype of **Saafir**, a municipal dashboard that
demonstrates how cities can combine:

- **Prevention layer**: Mandatory waste service contracts & tiering
- **Verification layer**: AI-assisted waste prediction & compliance auditing

No authentication or database is used – everything runs on **in-memory
Python structures** so you can spin it up quickly.

---

### Structure

- **`backend/`** – FastAPI app
  - In-memory storage only (`storage.py`)
  - AI integration via Gemini Flash API (with safe fallback)
  - Endpoints for registration, classification, receipts, prediction & compliance
- **`frontend/`** – Next.js (App Router) + TypeScript + Tailwind
  - Municipal-style dashboard UI
  - Pages for:
    - Home overview
    - Register Business
    - Waste Obligation
    - Upload Receipts
    - Compliance Dashboard

---

### 1. Backend – FastAPI

#### Install & run

```bash
cd backend
python -m venv .venv
.venv\Scripts\activate  # Windows PowerShell
pip install -r requirements.txt

uvicorn main:app --reload --port 8000
```

The API will be available at `http://127.0.0.1:8000` and the OpenAPI docs at
`http://127.0.0.1:8000/docs`.

#### Gemini configuration (optional)

For richer AI behaviour, set:

```bash
setx GEMINI_API_KEY "your-api-key-here"
```

Restart the backend after changing environment variables.

If `GEMINI_API_KEY` is **not** set, the backend uses simple deterministic
fallback logic for:

- **Tier classification** (Tier 1/2/3)
- **Expected waste range** estimation

This keeps the prototype fully functional even without external services.

---

### 2. Frontend – Next.js (App Router)

#### Install dependencies

```bash
cd ../frontend
npm install
```

#### Configure API base URL (optional)

By default, the frontend talks to `http://127.0.0.1:8000/api`.

To override this, you can create a `.env.local` in `frontend/`:

```bash
NEXT_PUBLIC_API_BASE_URL="http://127.0.0.1:8000/api"
```

#### Run the dev server

```bash
npm run dev
```

Open `http://localhost:3000` in your browser.

---

### 3. Prototype flows

- **Register Business**
  - Form: name, business type, size, activity description
  - Backend:
    - Registers business in memory
    - Uses Gemini (or fallback) to assign `Tier 1/2/3`
    - Estimates an expected **monthly waste range**
  - UI shows:
    - Tier badge & disposal obligation
    - AI rationale (or fallback note)
    - Predicted waste range

- **Waste Obligation**
  - Enter a **business ID** to look up its:
    - Tier
    - Required disposal option
    - Expected waste range

- **Upload Receipts**
  - Form: business ID, waste type, quantity (tons), facility ID, disposal date
  - Only **metadata** is stored (no files)
  - Shows a short list of recent receipts for this runtime

- **Compliance Dashboard**
  - Enter a business ID to:
    - Pull the latest prediction range
    - Sum reported tons from receipts
    - Apply simple anomaly rules:
      - `< 40%` of predicted min → **high risk**
      - `40–70%` of predicted min → **medium risk**
      - `> 70%` of predicted min → **compliant / low risk**
  - Returns a JSON-backed view with:
    - Predicted min/max
    - Reported total
    - **Risk level** & **compliance score (0–100)**
    - Recommendation text
  - A small bar chart compares **predicted min vs reported** tons.

---

### Notes

- All data is lost when the backend process restarts — this is by design for a
  hackathon demo (no migrations, no database).
- You can safely repurpose the API contracts later and swap the in-memory
  storage for a real database layer.

