# Agentic Banking CRM Assistant

A conversation-based Agentic AI POC that helps Relationship Managers (RMs) identify high-potential banking customers and generate personalized WhatsApp outreach messages.

## Objective

This application assists Relationship Managers — not end customers — in:

- Querying customer data using natural language
- Identifying high-value customers likely to convert
- Understanding why each customer was recommended (explainable scoring)
- Selecting specific leads for outreach
- Generating personalized WhatsApp messages only after RM approval

## Architecture Diagram

```txt
RM Query
   ↓
Next.js UI
   ↓
Agent Orchestrator
   ↓
Text-to-SQL Tool
   ↓
SQL Validator
   ↓
Supabase Customer 360 View
   ↓
Scoring Engine
   ↓
Product Recommender
   ↓
RM Lead Dashboard
   ↓
Message Generator
```

## Product Flow

1. **Ask** — RM enters a natural language query (e.g., "Find high-value customers likely to convert for a personal loan this month")
2. **Get ranked leads** — System parses intent, generates SQL, fetches data, scores and ranks customers
3. **Review reasons** — RM sees conversion scores, score reasons, product recommendations, and memory insights
4. **Select customers** — RM manually selects which leads need outreach
5. **Generate WhatsApp messages** — AI generates personalized messages only for selected customers

## Tool Design

| Tool | Purpose |
|------|---------|
| **Intent Parser** | Extracts product, goal, timeframe, and filters from RM query |
| **Text-to-SQL Tool** | Generates PostgreSQL SELECT queries against `customer_360_view` |
| **SQL Validator** | Rejects unsafe SQL (INSERT, UPDATE, DELETE, etc.) |
| **SQL Executor** | Executes validated SQL via Supabase RPC (`execute_safe_sql`) |
| **Customer Scoring Tool** | Deterministic heuristic scoring (0–100) with explainable reasons |
| **Product Recommendation Tool** | Recommends Personal Loan, Pre-approved Personal Loan, Credit Card, or Home Loan Top-up |
| **Memory Tool** | Fetches interaction history and preferences from SQL tables |
| **Message Generator** | Generates personalized WhatsApp messages using OpenAI |

## Table Aggregation

The system aggregates customer profile, transactions, interactions, and preferences into a **Customer 360 view** (`customer_360_view`). This gives the AI a consolidated business-level table for retrieval and scoring, avoiding complex joins in every query.

Aggregated fields include:
- 30-day credit/debit totals
- Large transaction counts
- Salary credit frequency
- Last interaction details
- Communication preferences

## Key Design Decisions

- **Text-to-SQL** for flexible RM queries instead of hardcoded filters
- **Customer 360 aggregation view** to simplify data retrieval
- **Heuristic scoring** for explainability over black-box ML
- **OpenAI** for SQL generation and message generation
- **Messages generated only after RM selects customers** — no auto-outreach
- **SQL-based memory** instead of vector database for POC simplicity
- **Dual SQL validation** in TypeScript and Postgres for safety

## Trade-offs and Limitations

- Mock/seed data only — not production banking data
- Heuristic scoring, not trained ML models
- No real WhatsApp API integration
- No production-grade banking compliance (KYC, consent management, audit trails)
- SQL execution is restricted but not a substitute for full query sandboxing
- Customer 360 view is simplified for demo purposes
- Single RM user — no authentication or role-based access

## Tech Stack

- **Next.js 15** (App Router)
- **TypeScript**
- **Supabase Postgres**
- **OpenAI API** (gpt-4o-mini)
- **Tailwind CSS 4**
- **Vercel** deployment-ready

## Setup Instructions

### 1. Clone and install

```bash
git clone <repo-url>
cd Agentic-CRM
npm install
```

### 2. Create Supabase project

1. Go to [supabase.com](https://supabase.com) and create a new project
2. Note your project URL and API keys

### 3. Run database migrations

In the Supabase SQL Editor, run in order:

1. `db/schema.sql` — creates tables, view, and RPC function
2. `db/seed.sql` — inserts sample data (20 customers, 100+ transactions, etc.)

### 4. Configure environment variables

Copy `.env.example` to `.env.local`:

```bash
cp .env.example .env.local
```

Fill in:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
OPENAI_API_KEY=sk-your-openai-key
OPENAI_MODEL=gpt-4o-mini
APP_PASSWORD=your-rm-login-password
SESSION_SECRET=random-long-string-for-cookie-signing
```

`APP_PASSWORD` protects the app — users must sign in at `/login` before accessing the assistant or database explorer.

### 5. Start development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) and sign in with your `APP_PASSWORD`.

### 6. Explore the database (optional)

Use **Database Explorer** in the nav bar to browse all Supabase tables with descriptions and live sample data.

### 7. Deploy to Vercel

```bash
npx vercel
```

Add the same environment variables in the Vercel dashboard.

## Demo Use Cases

### 1. Find high-value customers for personal loan

**Query:** "Find high-value customers likely to convert for a personal loan this month"

**Expected:** Ranked list of customers with high income, good credit scores, no existing personal loans, and positive interaction history.

### 2. Find salaried customers with good credit and low loan exposure

**Query:** "Find salaried customers with good credit score and no existing personal loan"

**Expected:** Customers with salary credits, credit score ≥ 680, and `existing_personal_loan = false`.

### 3. Generate WhatsApp messages for selected customers

1. Run a lead search query
2. Select 2–3 customers from the results
3. Click "Generate WhatsApp Messages for Selected"
4. Review personalized messages respecting language preferences

## Project Structure

```txt
app/
  page.tsx                    # Main RM dashboard
  layout.tsx
  globals.css
  api/
    search-leads/route.ts     # Lead search endpoint
    generate-messages/route.ts # Message generation endpoint

components/
  QueryInput.tsx              # Natural language query input
  LeadTable.tsx               # Desktop table + mobile cards
  LeadCard.tsx                # Mobile lead card
  MessagePanel.tsx            # WhatsApp message display
  LoadingState.tsx            # Agent pipeline loading

lib/
  supabase/
    client.ts                 # Browser Supabase client
    server.ts                 # Server Supabase client (service role)
  openai.ts                   # OpenAI client singleton
  agent/
    orchestrator.ts           # Agent orchestration
    types.ts                  # Shared TypeScript types
    prompts.ts                # LLM system prompts
  tools/
    intentParser.ts           # Query intent extraction
    textToSql.ts              # Natural language → SQL
    sqlValidator.ts           # SQL safety validation
    sqlExecutor.ts            # Supabase RPC execution
    customerScoring.ts        # Heuristic scoring engine
    productRecommender.ts     # Product recommendation logic
    memoryTool.ts             # Interaction/preferences fetch
    messageGenerator.ts       # WhatsApp message generation

db/
  schema.sql                  # Database schema + view + RPC
  seed.sql                    # Sample data
```

## License

MIT — POC for evaluation purposes only.
