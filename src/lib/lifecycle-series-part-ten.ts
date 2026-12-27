import type { BlogPost } from "@/lib/posts";

export const lifecycleSeriesPartTen: BlogPost[] = [
  {
    slug: "model-monitoring-drift-and-feedback",
    title: "Monitoring: drift, outcomes, and the next question",
    summary:
      "Part 10 of 10. Watch inputs, scores, and outcomes after deployment, detect drift, and decide when to retrain, roll back, or reframe the original problem.",
    seoTitle:
      "Machine Learning Monitoring: Data Drift, Outcome Tracking, and Retraining",
    seoDescription:
      "Learn how to monitor a deployed model for data drift, score changes, delayed outcomes, and business impact, and when to retrain or reframe the decision.",
    date: "2026-12-22",
    readingMinutes: 13,
    tags: [
      "Data Science",
      "Machine Learning",
      "Monitoring",
      "MLOps",
      "Lifecycle",
    ],
    body: [
      {
        type: "figure",
        src: "/images/blog/data-science-monitoring-cover.svg",
        alt: "Monitoring loop from inputs and scores to outcomes and a reframed next question.",
        caption:
          "Monitoring is how the lifecycle stays honest after the first successful score.",
      },
      "Part 9 put a validated model into an operating path. This final part keeps that path honest. A model can pass a holdout test and still degrade when the population, source systems, or decision process changes. Monitoring is how the team notices that change and decides what to do.",
      "The lifecycle does not end at deployment. It ends, for a time, when the organization can see whether the score is still available, still plausible, and still useful for the decision named in Part 1.",
      {
        type: "heading",
        text: "1. Monitor the decision, not only the model endpoint",
      },
      "Technical uptime is necessary and insufficient. A scoring job can succeed and still send the wrong population to the wrong team. Monitor whether inputs arrived, whether scores were produced, whether the action path received them, and whether the intended action happened.",
      "Start from the framing brief. If the decision was weekly outreach to 500 customers, monitor list delivery, contact completion, and later retention, not only API latency.",
      {
        type: "heading",
        text: "2. Watch input data and features",
      },
      "Input monitoring looks for changes in volume, missingness, ranges, categories, and freshness. A new source code, a delayed extract, or a sudden spike in nulls can break scoring even when the model file is unchanged. Compare live feature distributions with the training or validation reference.",
      {
        type: "code",
        language: "python",
        code: 'live = scoring_frame[feature_columns]\nreference = validation_frame[feature_columns]\n\nsummary = live.agg(["mean", "std", "min", "max"]).T\nsummary["missing_pct"] = live.isna().mean() * 100\nsummary["reference_mean"] = reference.mean()\nprint(summary)',
        caption:
          "A simple live-versus-reference summary can reveal missingness or range shifts before outcomes arrive.",
      },
      "Set thresholds that operations can act on. An alert with no owner becomes noise. An unnoticed source change becomes a silent model failure.",
      {
        type: "heading",
        text: "3. Watch score distributions and action volume",
      },
      "Score monitoring asks whether the model is still producing a familiar mix of outputs. A sudden jump in high-risk scores, a collapse to one class, or a change in the number of cases above the action threshold all deserve investigation. The cause may be drift, a feature bug, or a real change in the population.",
      "Keep the threshold and ranking rule in the monitoring view. A stable score distribution can still change the business action if someone edits the cutoff.",
      {
        type: "heading",
        text: "4. Measure outcomes when labels arrive",
      },
      "Many decisions have delayed labels. A cancellation, a recovered overpayment, or a readmission may not be known until weeks later. Store the score, the action, and the later outcome so performance can be recomputed when labels arrive. Without that join, the team can monitor inputs forever and never know whether the decision improved.",
      "Use the same metric and baseline from Part 1. A live model that no longer beats the simple rule is not earning its operational cost, even if it once did.",
      {
        type: "heading",
        text: "5. Distinguish data drift, concept drift, and process change",
      },
      "Data drift means the input distribution changed. Concept drift means the relationship between inputs and the outcome changed. Process change means the business action, eligibility rules, or source system changed. Those are different problems. Retraining may help the first two. It will not repair a broken extract or a decision process that no longer matches the original brief.",
      "Investigate before retraining. A drifted feature caused by a renamed category is a data-contract problem. A drifted outcome rate after a policy change may require a new framing conversation.",
      {
        type: "heading",
        text: "6. Define retrain, rollback, and stop rules in advance",
      },
      "Monitoring needs decisions, not only charts. Define when to roll back to the previous model, when to retrain on newer data, and when to stop automated action and return to a manual rule. Retraining should reuse the same leakage controls, holdout design, and approval path as the original model.",
      "Do not retrain automatically on every small metric wobble. Sampling variability from earlier in this site’s statistics notes still applies. A short window can look worse without meaning the process has changed.",
      {
        type: "heading",
        text: "7. Watch fairness, exceptions, and operational harm",
      },
      "A model can keep its average metric and still harm a segment. Monitor outcomes and action rates across the groups the decision affects, within the limits of available and permitted data. Also monitor operational harm: delayed scores, failed jobs, and overrides that staff no longer trust.",
      "If reviewers routinely ignore the score, the deployment has already failed, even if the offline metric remains high.",
      {
        type: "heading",
        text: "8. Feed the next framing brief",
      },
      "Part 8 said a chart that changes a mind is the start of the next question. Monitoring is the operational version of that idea. When the score no longer supports the decision, return to Part 1. Restate the action, the population, the metric, and the constraints. Then decide whether the existing model, a retrained model, or a different question is the right next step.",
      "The ten parts of this series are one loop: frame the question, collect the data, prepare it, engineer features, explore, mine, model, explain, deploy, and monitor. Each later step is only as sound as the earlier contract it depends on.",
      {
        type: "heading",
        text: "9. Practical implementation principles",
      },
      "Monitor the decision path, not only uptime. Compare live inputs and features with a reference. Watch score mix and action volume. Store scores, actions, and delayed outcomes together. Investigate drift before retraining. Define rollback and stop rules in advance. Review segment and operational impact. Use monitoring evidence to reframe the next question.",
      { type: "heading", text: "Conclusion" },
      "Monitoring closes the data science lifecycle. It checks that the deployed score is still available, still plausible, and still useful. When it is not, the response may be a data fix, a rollback, a retrain, or a new framing brief. The point of the series was never a model for its own sake. It was a decision that remains defensible after the first successful run.",
      { type: "heading", text: "References and further reading" },
      {
        type: "links",
        items: [
          {
            label: "Scikit-learn — Common pitfalls and recommended practices",
            href: "https://scikit-learn.org/stable/common_pitfalls.html",
          },
          {
            label: "Scikit-learn — Model evaluation",
            href: "https://scikit-learn.org/stable/modules/model_evaluation.html",
          },
          {
            label: "Pandas — User Guide",
            href: "https://pandas.pydata.org/docs/user_guide/",
          },
          {
            label: "Data Science & Engineering notes",
            href: "/writing/data-science",
          },
        ],
      },
      "Healthcare and other sensitive datasets may contain protected information and must be handled under applicable privacy, security, contractual, and regulatory requirements.",
    ],
  },
];
