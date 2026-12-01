import { projectRepos, projects } from "./projects"
import type { CaseStudy, ProjectSlug } from "./types"

const { sentio, procurement, amazonHelp } = projectRepos

export const caseStudies: Readonly<Record<ProjectSlug, CaseStudy>> = {
  "sentio-bot": {
    problem: [
      "Sentio Bot is a prototype support assistant for people troubleshooting devices or looking up warranty and setup details. Technical manuals are hard to search conversationally, especially when a relevant table or procedure spans several paragraphs.",
    ],
    architecture: {
      description: "Offline ingestion splits manuals by Markdown headings, stores the full sections on disk, and indexes their generated summaries. At question time, the assistant searches the summaries and supplies the matching full sections to the answer model.",
      flows: [
        { label: "Offline indexing", steps: ["Manuals and policies", "Heading-based sections", "Generated summaries", "ChromaDB index"] },
        { label: "Question handling", steps: ["Question and chat history", "Rewrite and expand query", "BM25 + vector search", "Full section → answer model"] },
      ],
    },
    decisions: [
      { label: "Preserve source sections", text: "Fixed-length chunks split some procedures and tables. Splitting on document headings and fetching the full parent section preserved the context needed to answer." },
      { label: "Combine keyword and vector search", text: "Vector-only retrieval sometimes ranked general prose ahead of specific technical facts. BM25 adds an exact-term signal. Query expansion adds model calls at request time." },
      { label: "Make ingest repeatable", text: "Deterministic document IDs and persistent stores replaced random IDs and an in-memory store, keeping summaries linked to the source across runs." },
    ],
    evaluation: {
      dataset: { text: "The public retrieval notebook lists six smoke-test questions covering setup, troubleshooting, warranty, and product specifications.", todo: "Add the benchmark query count, sources, and relevance labels for the reported retrieval result." },
      metrics: { text: "Hit@k is the share of queries with at least one labeled relevant result in the first k returns. Answer correctness and faithfulness require separate checks." },
      method: { text: "The notebook retrieves and displays the top five Chroma results for manual inspection.", todo: "Confirm benchmark k, hit criteria, retriever configuration, and the labels or rubric for answer accuracy and hallucinations." },
      results: { todo: "Provide the run or labeled results behind the earlier 98% retrieval hit-rate claim and distinguish it from the smoke test. Verify the prior résumé’s accuracy and hallucination figures before reusing them." },
      evidence: [{ label: "Public retrieval notebook", href: `${sentio}/blob/main/notebooks/retrieval-testing.ipynb` }],
    },
    outcome: { text: "The prototype can retrieve technical documentation and answer follow-up questions with the retrieved sections as context." },
    limitations: { text: "The initial retrieval setup lost context where it split structured content and surfaced irrelevant passages for detailed queries. The documented pipeline is text-only, so diagrams in manuals remain a gap.", todo: "Add a failure example and how often it occurred with the final retriever." },
    next: [
      "Create a labeled question set and compare vector-only, hybrid, and hybrid-plus-query-expansion retrieval.",
      "Score answer faithfulness separately and highlight the source passage supporting each answer.",
    ],
    links: [],
    linksTodo: "Add a working public demo URL. The previous demo returned 404.",
  },
  "procurement-price-intelligence": {
    problem: [
      "The dashboard gives procurement users a unit-price estimate from order details and a separate view of current market context. It gives a buyer a starting point for exploring an estimate before seeking a supplier quote.",
    ],
    architecture: {
      description: "The Next.js dashboard calls a FastAPI backend. One endpoint runs the trained price model. Another retrieves weather, news, and finance context over MCP and sends it to Groq for suggestions. Supabase supports authentication and prediction history.",
      flows: [
        { label: "Unit-price estimate", steps: ["Order details", "FastAPI prediction route", "Random Forest pipeline", "Estimated unit price"] },
        { label: "Market suggestions", steps: ["Request for guidance", "MCP market context", "Groq generation", "Suggestions in dashboard"] },
      ],
    },
    decisions: [
      { label: "Compare Random Forest and XGBoost", text: "The training script tunes both regressors and selects by original-scale RMSE. The published prediction plot identifies Random Forest as the selected model." },
      { label: "Keep generation out of price inference", text: "The regression model returns the number. A separate request supplies market context to the language model, so a generated suggestion cannot alter the prediction." },
    ],
    evaluation: {
      dataset: { text: "The public Superstore Sales CSV contains 8,399 rows. The committed evaluation export contains 1,680 predictions.", todo: "Document the original dataset provenance and what usage or redistribution terms apply." },
      metrics: { text: "RMSE measures prediction error in the dataset’s original price units. R² compares squared error with a constant prediction equal to the evaluation set’s mean." },
      method: { text: "The script uses a random 80/20 train-test split, tunes on the training split with five-fold cross-validation, and evaluates back-transformed unit prices after target clipping. It also uses the held-out RMSE to select the regressor." },
      results: { text: "Recomputing from the committed prediction export gives R² 0.852 and RMSE 26.38 price units across 1,680 rows. These are results for that export." },
      evidence: [
        { label: "Training script", href: `${procurement}/blob/main/backend/ml/train_model.py` },
        { label: "Prediction export", href: `${procurement}/blob/main/data/test_predictions.csv` },
        { label: "Actual vs. predicted plot", href: `${procurement}/blob/main/notebooks/actual_vs_predicted.png` },
      ],
    },
    outcome: { text: "The public frontend exposes the prediction workflow and market guidance as separate actions." },
    limitations: { text: "The same held-out split informed model selection and the reported results. Some preprocessing statistics are computed before the split. The random split and capped target leave performance on future orders and unusually expensive items unmeasured.", todo: "Add an example of a prediction miss or a documented deployment failure and its resolution." },
    next: [
      "Fit all preprocessing on training folds and reserve a chronological holdout for the final score.",
      "Compare with category-level and recent-price baselines, then report errors by price band and product category.",
    ],
    links: [
      { label: "Architecture write-up", href: `${procurement}#architecture` },
    ],
  },
  "amazonhelp-llm-observability": {
    problem: [
      "A support reply alone gives operators little visibility into why an assistant answered, asked a follow-up question, or escalated. AmazonHelp is an independent prototype that puts the customer thread and the execution trace side by side so operators can inspect each decision.",
    ],
    architecture: {
      description: "A Next.js workspace sends the customer message to FastAPI. Groq classifies intent, Gemini embeds the request, local cosine search finds historical replies, and Cohere reranks candidates. Routing rules decide whether to draft a Gemini reply, ask for an order ID, or escalate. The same API response carries spans and evidence to the inspector.",
      flows: [
        { label: "Support request", steps: ["Customer message", "Intent and retrieval", "Rerank historical replies", "Answer, clarify, or escalate"] },
        { label: "Execution inspection", steps: ["Instrumented pipeline stages", "Spans and retrieved evidence", "Route, quality, and latency", "Execution inspector"] },
      ],
    },
    decisions: [
      { label: "Use explicit routing rules", text: "Order-ID requirements and high-risk cases can trigger clarification or escalation before any generative reply is drafted. This makes the routing policy inspectable." },
      { label: "Show the work that actually ran", text: "Each instrumented stage records an execution span. The inspector exposes the route, observed latency, and retrieved evidence for the request." },
    ],
    evaluation: {
      dataset: { text: "The published round-one export contains 250 labeled customer-support examples with expected intents and routes." },
      metrics: { text: "Intent and route accuracy are exact matches against the corresponding labels. Escalation recall is the fraction of examples labeled for escalation that the policy correctly escalated." },
      method: { text: "The offline script retrieves lexically and runs the routing rules with a fixed classifier input. This isolates a routing baseline from the live embeddings, classifier, reranker, and reply generator." },
      results: { text: "The published lexical run reports 43.2% route accuracy, 57.6% intent accuracy, and 99.1% escalation recall." },
      evidence: [
        { label: "Evaluation script", href: `${amazonHelp}/blob/main/scripts/eval_rag_routes.py` },
        { label: "Published evaluation summary", href: `${amazonHelp}/blob/main/data/eval/rag_round1_summary.csv` },
      ],
    },
    outcome: { text: "The public demo combines a customer thread with an inspector for the route, intent, trace, evidence, quality checks, and latency." },
    limitations: { text: "The round-one export includes examples labeled for an automated response that were escalated because retrieval found no close historical match.", todo: "Add comparable results for the live semantic retrieval pipeline and evaluate generated replies separately." },
    next: [
      "Compare lexical and semantic retrieval on the same labeled set and break down where the routing decisions differ.",
      "Track unnecessary escalations alongside missed escalations and evaluate grounding and latency for generated replies.",
    ],
    links: [{ label: "Architecture write-up", href: `${amazonHelp}#architecture` }],
  },
  mirage: {
    problem: [
      "Mirage was a team prototype for artists and other image owners concerned about unauthorized training on their work. It explores whether an image can be modified while preserving visual fidelity, and how ownership and storage could be recorded.",
    ],
    architecture: {
      description: "The documented pipeline processes the uploaded image, adds a watermark, and has a storage branch for the encrypted artifact and its ownership record.",
      flows: [
        { label: "Image processing", steps: ["Uploaded image", "Image perturbation", "Watermarking", "Modified image"] },
        { label: "Storage and records", steps: ["Modified image", "Encryption", "IPFS storage", "Testnet ownership record"] },
      ],
      todo: "Identify which modules you personally implemented and which flow was deployed in the public demo.",
    },
    decisions: [
      { label: "Measure image fidelity", text: "The paper uses PSNR to compare original and marked images. This gives a fidelity measure, while downstream model behavior needs its own evaluation." },
      { label: "Use storage and recordkeeping for different jobs", text: "The team used IPFS for files and a testnet contract for records.", todo: "Document the alternatives the team considered and why it chose these services." },
    ],
    evaluation: {
      dataset: { todo: "Provide the image count, sources, licensing, and evaluation split." },
      metrics: { text: "PSNR expresses pixel-level fidelity in decibels. Higher values indicate less pixel error for images compared under the same settings." },
      method: { text: "The paper compares original and marked images.", todo: "Identify which pipeline step each reported run measured and provide the configuration and any downstream model evaluation protocol." },
      results: { todo: "Reconcile the former demo’s 36.33 dB with the paper’s 38 dB average and its separate exceeding-40 dB statement. Supply the artifacts and conditions behind each result." },
    },
    outcome: { text: "The team produced a prototype and a paper documenting the image-processing and ownership-record workflows." },
    limitations: { text: "PSNR cannot establish whether protected images change model training outcomes. Unpinning a file cannot revoke copies someone already holds.", todo: "Add an observed failure case and verify what the prototype demonstrated about model behavior and access control." },
    next: [
      "Define a reproducible dataset and independently measure fidelity and downstream effects.",
      "Evaluate the prototype’s access controls against a documented threat model.",
    ],
    links: [
      { label: "Research write-up", href: "/research" },
    ],
  },
}

export function getProject(slug: string) {
  const summary = projects.find((project) => project.slug === slug)
  return summary ? { ...summary, study: caseStudies[summary.slug] } : undefined
}
