import type { BlogPost } from "@/lib/posts";

export const featureEngineeringSeries: BlogPost[] = [
  {
    slug: "feature-engineering-for-analysis-and-models",
    title:
      "Feature engineering: creating useful representations from prepared data",
    summary:
      "Part 4 of 10. Create model-ready features from prepared data with time windows, aggregations, encoding, and leakage-safe pipelines.",
    seoTitle:
      "Feature Engineering in Data Science: Windows, Encoding, and Leakage-Safe Pipelines",
    seoDescription:
      "Learn practical feature engineering for analysis and machine learning, including observation windows, aggregations, categorical encoding, and leakage prevention with Python.",
    date: "2026-12-26",
    readingMinutes: 14,
    tags: [
      "Data Science",
      "Feature Engineering",
      "Python",
      "Machine Learning",
      "Lifecycle",
    ],
    body: [
      {
        type: "figure",
        src: "/images/blog/feature-engineering-cover.svg",
        alt: "Feature engineering workflow from prepared data through time windows, derived signals, encoding, and leakage checks.",
        caption:
          "A feature is useful only if it would have been available at the decision time.",
      },
      "Prepared data is not yet a modeling table. Cleaning makes values trustworthy. Feature engineering decides how those values should be represented for the analytical question. A raw service date, a sequence of prior claims, or a high-cardinality category may contain useful signal, but only after it is turned into a representation the analysis or model can use.",
      "In Part 1, we framed the decision and the prediction timestamp. In Part 2, we collected and ingested the source data. In Part 3, we profiled, cleaned, and prepared that data. Part 4 focuses on creating features from the prepared dataset while preserving grain, time, and the connection to the original decision. The methods apply across industries. Healthcare claims remain one illustrative dataset, not the subject of the technical discussion.",
      {
        type: "heading",
        text: "1. Start from the decision, grain, and prediction timestamp",
      },
      "Feature engineering begins with the same contract as problem framing. What is one row? What decision will use the result? What information is allowed at that moment? If the unit is a customer-week, features should describe that customer as of the weekly scoring date. If the unit is a claim line, features should not silently mix header-level and line-level amounts.",
      "Write the feature definition next to the analytical question. A useful feature has a name, grain, source fields, calculation, time window, null treatment, and availability rule. Without that definition, two notebooks can create different columns with the same name and neither result can be reproduced.",
      {
        type: "heading",
        text: "2. Separate observation windows from prediction windows",
      },
      "Most useful features are summaries of history. Recency, frequency, totals, trends, and prior outcomes all depend on a window. The observation window is the history available at scoring time. The prediction window is the future period whose outcome is being estimated. Features may use the observation window. They must not use the prediction window.",
      {
        type: "figure",
        src: "/images/blog/feature-engineering-windows.svg",
        alt: "Observation window on the left of a prediction timestamp and prediction window on the right, with a note that encodings must be fit on training data only.",
        caption:
          "Build features only from history available at the prediction timestamp.",
      },
      "For a score generated on 30 June, a 90-day observation window might cover April through June. The label might be an event in July. A July payment, a later status update, or a support ticket opened after 30 June cannot become a June feature. The same rule applies outside forecasting: any field that would not exist at decision time is leakage, even if it improves offline metrics.",
      {
        type: "heading",
        text: "3. Derive domain features that match the question",
      },
      "The first features are often simple transformations of prepared fields: age from a birth date, days since last activity, ratio of paid amount to billed amount, weekend indicator, or a flag for a missing but meaningful status. These features are useful when they express a business distinction the raw column hides.",
      {
        type: "code",
        language: "python",
        code: 'import pandas as pd\n\ndf["service_date"] = pd.to_datetime(df["service_date"])\ndf["received_date"] = pd.to_datetime(df["received_date"])\n\ndf["days_to_receive"] = (\n    df["received_date"] - df["service_date"]\n).dt.days\n\ndf["paid_to_billed_ratio"] = (\n    df["paid_amount"] / df["billed_amount"].replace(0, pd.NA)\n)\n\ndf["service_weekday"] = df["service_date"].dt.day_name()',
        caption:
          "Simple derived fields should stay aligned to the row grain and use only information available for that row.",
      },
      "Keep the transformation interpretable. A ratio with a zero denominator, a negative duration, or a date after the scoring cutoff is a data-quality signal, not just a modeling inconvenience. Record those cases instead of quietly filling them with a convenient default.",
      {
        type: "heading",
        text: "4. Aggregate event history to the modeling grain",
      },
      "Source systems often store events at a lower grain than the model. Claims lines, page views, support tickets, and sensor readings usually need to be rolled up to a customer, account, device, or claim. Aggregations can include counts, sums, averages, minima, maxima, distinct counts, and recency. The aggregation key and window must match the modeling grain.",
      {
        type: "code",
        language: "python",
        code: 'history = events.loc[events["event_date"] < scoring_date]\n\nfeatures = (\n    history.groupby("member_id")\n    .agg(\n        prior_event_count=("event_id", "nunique"),\n        prior_amount_sum=("amount", "sum"),\n        last_event_date=("event_date", "max"),\n    )\n    .reset_index()\n)\n\nfeatures["days_since_last_event"] = (\n    scoring_date - features["last_event_date"]\n).dt.days',
        caption:
          "Filter to events before the scoring date, then aggregate to the modeling grain.",
      },
      "Be careful with joins after aggregation. If a member-level total is joined back to claim lines, every line inherits the same total. That may be intended. It is a problem if a later sum treats the repeated total as independent line amounts. Document whether a feature is grain-preserving or a repeated parent attribute.",
      {
        type: "heading",
        text: "5. Encode categories according to their meaning",
      },
      "Categorical fields are not all the same. Nominal categories such as region or product type have no inherent order. Ordinal categories such as risk tier or satisfaction level do. High-cardinality identifiers such as provider, merchant, or ZIP code may need grouping, hashing, or a carefully validated target-independent frequency encoding. One-hot encoding is a reasonable default for low-cardinality nominal fields. It is a poor default for every identifier in a warehouse.",
      {
        type: "code",
        language: "python",
        code: 'from sklearn.preprocessing import OneHotEncoder\n\nencoder = OneHotEncoder(handle_unknown="ignore", sparse_output=False)\nencoded = encoder.fit_transform(train[["region", "service_category"]])\n\n# Apply the fitted encoder to later data; do not refit on the test set.\ntest_encoded = encoder.transform(test[["region", "service_category"]])',
        caption:
          "Fit the encoder on training data, then apply it to validation, test, and scoring data.",
      },
      "Unknown categories will appear in production. Decide in advance whether they map to an explicit other bucket, a zero vector, or a rejected record. Do not let a new category crash the scoring job or silently become a missing value.",
      {
        type: "heading",
        text: "6. Transform numeric fields only when the method needs it",
      },
      "Numeric features may need scaling, log transforms, winsorizing, or binning. Distance-based methods and many linear models are sensitive to scale. Tree-based methods usually are not. A log transform can help a heavy-tailed amount. It can also hide a legitimate extreme value that the analysis needed to see. Choose the transform for the question and the algorithm, not because a tutorial used it.",
      "If a transform learns from data, fit it on the training set only. Means, standard deviations, imputation values, bin edges, and rare-category maps are all learned parameters. Fitting them on the full dataset leaks information from validation or test rows into training.",
      {
        type: "heading",
        text: "7. Use interactions and nonlinear terms with restraint",
      },
      "Some signals appear only in combination. A high amount may matter more for a particular category. A long delay may matter more near a filing deadline. Interaction features and polynomial terms can represent those combinations. They also multiply quickly and can overfit a small dataset.",
      "Add an interaction when there is a reason to believe the combination changes the decision. Check whether a tree-based model already captures the interaction without a hand-built column. Keep the original fields as well when interpretation matters. A model that uses only an opaque interaction is harder to explain to the person who must act on the result.",
      {
        type: "heading",
        text: "8. Prevent leakage in every feature, not only in the split",
      },
      "Part 3 treated leakage as a preparation and evaluation problem. Feature engineering is where leakage often enters in practice. A final claim status, a payment date, a post-decision review outcome, a future utilization count, or a target-encoded category fitted on the full dataset can all reveal the answer. Group leakage is similar: if the same member appears in training and test with overlapping history, the model may recognize the person rather than the pattern.",
      "Define the information cutoff for every feature. For time-dependent problems, compute rolling features with a closed history window that ends at the scoring timestamp. For repeated entities, keep related rows together when the deployment setting requires it. Fit supervised encodings only inside the training fold. If a feature cannot be computed at scoring time, it does not belong in the training table.",
      {
        type: "heading",
        text: "9. Put feature logic in a reproducible pipeline",
      },
      "Notebook experiments are useful. Production scoring needs the same feature definitions, in the same order, with the same fitted parameters. A pipeline keeps imputation, encoding, scaling, and the model together. It also makes it harder to accidentally transform training data one way and scoring data another way.",
      {
        type: "code",
        language: "python",
        code: 'from sklearn.compose import ColumnTransformer\nfrom sklearn.impute import SimpleImputer\nfrom sklearn.pipeline import Pipeline\nfrom sklearn.preprocessing import OneHotEncoder, StandardScaler\n\nnumeric_features = ["days_since_last_event", "prior_amount_sum"]\ncategorical_features = ["region", "service_category"]\n\npreprocessor = ColumnTransformer([\n    ("numeric", Pipeline([\n        ("imputer", SimpleImputer(strategy="median")),\n        ("scaler", StandardScaler()),\n    ]), numeric_features),\n    ("categorical", Pipeline([\n        ("imputer", SimpleImputer(strategy="most_frequent")),\n        ("encoder", OneHotEncoder(handle_unknown="ignore")),\n    ]), categorical_features),\n])',
        caption:
          "Keep learned preprocessing steps inside the training pipeline so scoring uses the same fitted rules.",
      },
      "Version the feature code with the training data snapshot. Record row counts, null rates, unseen-category rates, and the scoring timestamp. If a feature distribution shifts after a source-system change, that is an operational event, not only a modeling inconvenience.",
      {
        type: "heading",
        text: "10. Evaluate features before treating them as permanent",
      },
      "A new feature should earn its place. Compare the model with and without it on the same time-based evaluation design and the same baseline from Part 1. Check stability across segments and time. Inspect whether the feature is mostly a proxy for a protected or unavailable attribute. Look at missingness: a feature that is present only after the outcome is known will look powerful and still be unusable.",
      "Feature selection is not a substitute for feature definition. Removing a weak column can help. It cannot repair a leaked target, a mismatched grain, or a window that includes the future. Keep a short feature register: definition, owner, source, window, leakage review, and the date it was last validated.",
      {
        type: "heading",
        text: "11. When is a feature table ready for modeling?",
      },
      "A feature table is ready when each row matches the modeling grain, every feature has a definition and availability rule, aggregations use only allowed history, encodings are fitted without leakage, and the table can be rebuilt from versioned inputs. The target is present for training rows and absent from scoring rows. Limitations are documented, including sparse history, delayed sources, and categories that appear only in production.",
      "The output is not merely a wide spreadsheet. It is a governed analytical asset: the prepared inputs, the feature logic, the fitted preprocessing objects, and the evidence that the table matches the decision defined in Part 1.",
      { type: "heading", text: "Conclusion" },
      "Feature engineering turns prepared data into representations a model or analysis can use. The work is less about inventing clever columns and more about matching grain, time, and decision context. Windows, aggregations, encodings, and transforms are useful when they preserve availability and can be reproduced. They are harmful when they leak the future or change meaning between training and scoring.",
      "The next step is modeling: choosing a baseline and a candidate method, training with the prepared feature table, and keeping the experiment aligned to the original decision. That will be the focus of Part 5.",
      { type: "heading", text: "References and further reading" },
      {
        type: "links",
        items: [
          {
            label: "Scikit-learn — Preprocessing data",
            href: "https://scikit-learn.org/stable/modules/preprocessing.html",
          },
          {
            label: "Scikit-learn — Pipelines and composite estimators",
            href: "https://scikit-learn.org/stable/modules/compose.html",
          },
          {
            label: "Scikit-learn — Common pitfalls and recommended practices",
            href: "https://scikit-learn.org/stable/common_pitfalls.html",
          },
          {
            label: "Pandas — Group by: split-apply-combine",
            href: "https://pandas.pydata.org/docs/user_guide/groupby.html",
          },
          {
            label: "Pandas — Time series / date functionality",
            href: "https://pandas.pydata.org/docs/user_guide/timeseries.html",
          },
          {
            label: "Pandas — Categorical data",
            href: "https://pandas.pydata.org/docs/user_guide/categorical.html",
          },
        ],
      },
      "Healthcare claims and member examples are illustrative. Real healthcare datasets may contain protected health information and must be handled under applicable privacy, security, contractual, and regulatory requirements. Use synthetic or appropriately de-identified data for demonstrations and development.",
    ],
  },
];
