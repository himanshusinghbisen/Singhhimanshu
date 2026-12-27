import type { BlogPost } from "@/lib/posts";

export const lifecycleSeriesPartNine: BlogPost[] = [
  {
    slug: "model-deployment-and-scoring",
    title: "Deployment: putting a validated model into use",
    summary:
      "Part 9 of 10. Package the trained pipeline, score new data in batch or through a service, connect the score to a decision, and keep a rollback path.",
    seoTitle:
      "Machine Learning Model Deployment: Packaging, Scoring, and Rollback",
    seoDescription:
      "Learn how to deploy a validated machine learning model with versioned pipelines, batch or online scoring, decision integration, monitoring hooks, and rollback.",
    date: "2026-12-26",
    readingMinutes: 13,
    tags: [
      "Data Science",
      "Machine Learning",
      "Deployment",
      "MLOps",
      "Lifecycle",
    ],
    body: [
      {
        type: "figure",
        src: "/images/blog/data-science-deployment-cover.svg",
        alt: "Model deployment workflow from packaging through scoring, action, observation, and rollback.",
        caption:
          "Deployment is complete only when the score can change a real decision and be reversed.",
      },
      "Part 7 required a model to beat a baseline on data it did not train on. Part 8 required the result to be shown as a decision. This article takes the next step: putting that validated model into an operating path where new rows can be scored and someone can act.",
      "A notebook score is not a deployment. Deployment means the same feature logic, the same fitted pipeline, and a known decision rule can run on new data, under operational constraints, with a way to observe and reverse the result.",
      {
        type: "heading",
        text: "1. Deploy the decision path, not only the model file",
      },
      "Part 1 defined who acts on the result. Deployment has to implement that action path. A weekly retention list, a claim-review queue, or a demand forecast used in planning each need a different serving pattern. The model is one component. The decision rule, the capacity constraint, and the downstream system are the rest.",
      "Write the deployment contract before choosing infrastructure. What is the input grain? How fresh must the score be? Who receives it? What happens if scoring fails? What is the fallback if the model is unavailable?",
      {
        type: "heading",
        text: "2. Package the full pipeline, including preprocessing",
      },
      "Part 4 warned that encodings and imputations must be fitted on training data and reused later. Deployment is where that warning becomes an operational requirement. Persist the fitted preprocessing steps with the model. Scoring code that rebuilds features differently from training code will silently change the meaning of the input.",
      {
        type: "code",
        language: "python",
        code: 'from joblib import dump, load\n\n# Persist the fitted pipeline, not only the final estimator.\ndump(pipeline, "models/retention_pipeline_v3.joblib")\n\n# Load only artifacts produced by a trusted training job.\npipeline = load("models/retention_pipeline_v3.joblib")\nscores = pipeline.predict_proba(scoring_frame)[:, 1]',
        caption:
          "Save and load the fitted pipeline from a trusted artifact store. Do not load untrusted serialized files.",
      },
      "Record the training data snapshot, feature-code version, library versions, metric on the holdout set, and approval. A model file without that metadata cannot be supported in production.",
      {
        type: "heading",
        text: "3. Choose batch scoring or online scoring from the decision latency",
      },
      "Batch scoring fits decisions that can wait for a scheduled run: overnight risk lists, weekly forecasts, or monthly eligibility outreach. Online scoring fits decisions that must return while a user or system waits. Online serving adds availability, latency, and authentication requirements that a batch job does not have.",
      "Do not choose online serving because it sounds more modern. Choose it when the decision cannot wait. Many operational models are more reliable as monitored batch jobs.",
      {
        type: "heading",
        text: "4. Rebuild features at scoring time with the same availability rules",
      },
      "Scoring data must pass through the same grain, window, and leakage rules used in training. A feature that depended on a field available only after the outcome cannot be computed in production either. If a source is late, decide whether to score with a documented fallback, delay the run, or skip the affected rows.",
      "Log the scoring timestamp, input row counts, missing-feature rates, and unseen-category rates. Those operational metrics often detect a broken deployment before the business metric moves.",
      {
        type: "heading",
        text: "5. Connect scores to an action with a threshold or ranking rule",
      },
      "A probability is not an action. Part 1 already required a capacity rule or threshold. Deployment should implement that rule explicitly. If the review team can handle 500 cases, the job should emit 500 ranked cases, not an unfiltered list of every score above 0.5.",
      "Keep the threshold or ranking rule versioned with the model. Changing the cutoff changes the decision even if the model file stays the same.",
      {
        type: "heading",
        text: "6. Release with a comparison, not a blind cutover",
      },
      "A new model should earn production traffic. Shadow scoring runs the candidate beside the current process without changing the action. A limited release sends a subset of decisions through the new path. Either approach needs a comparison metric from Part 1 and a stop rule.",
      "Keep the previous approved model available. Rollback is part of deployment design. If the new pipeline fails, produces implausible scores, or cannot read a required source, operations need a known way back.",
      {
        type: "heading",
        text: "7. Secure the scoring path",
      },
      "Scoring jobs often touch sensitive data. Limit access to training artifacts, feature tables, and score outputs. Authenticate online endpoints. Do not load serialized model files from untrusted locations. Separate the permission to train a model from the permission to promote it.",
      "Healthcare and other regulated data need the same privacy and security controls in scoring that they needed in preparation. A deployment that copies identifiable records into an unmanaged notebook is not production.",
      {
        type: "heading",
        text: "8. Make the first production run observable",
      },
      "The first live run should prove more than a successful exit code. Confirm input volume, score distribution, action volume, latency, and downstream receipt. Compare the live score distribution with the holdout distribution. A large shift may mean the scoring population, feature logic, or source extract is not what the model was validated on.",
      "Part 10 will treat monitoring as an ongoing practice. Deployment should already emit the logs and metrics that monitoring will need.",
      {
        type: "heading",
        text: "9. Practical implementation principles",
      },
      "Deploy the decision path, not only a model file. Package preprocessing with the estimator. Match serving latency to the decision. Rebuild features with the training availability rules. Version the threshold with the model. Release with shadow or limited comparison. Keep a rollback artifact. Secure data and model files. Observe the first production run before calling the deployment done.",
      { type: "heading", text: "Conclusion" },
      "Deployment turns a validated model into an operating decision. The work is packaging, scoring, action, observation, and rollback. A model that cannot be scored reproducibly, connected to the action from Part 1, or reversed when it fails is not finished.",
      "Part 10 closes the series: monitoring inputs, scores, and outcomes, detecting drift, and deciding when to retrain or reframe the original question.",
      { type: "heading", text: "References and further reading" },
      {
        type: "links",
        items: [
          {
            label: "Scikit-learn — Model persistence",
            href: "https://scikit-learn.org/stable/model_persistence.html",
          },
          {
            label: "Scikit-learn — Pipelines and composite estimators",
            href: "https://scikit-learn.org/stable/modules/compose.html",
          },
          {
            label: "Scikit-learn — Common pitfalls and recommended practices",
            href: "https://scikit-learn.org/stable/common_pitfalls.html",
          },
        ],
      },
      "Healthcare and other sensitive datasets may contain protected information and must be handled under applicable privacy, security, contractual, and regulatory requirements.",
    ],
  },
];
