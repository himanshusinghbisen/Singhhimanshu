import { lifecycleSeries } from "./lifecycle-series";
import { coverageArchitecture } from "./coverage-architecture";
import { coverageArchitecturePartTwo } from "./coverage-architecture-part-two";
import { coverageArchitecturePartThree } from "./coverage-architecture-part-three";
import { coverageArchitecturePartFour } from "./coverage-architecture-part-four";
import { coverageArchitecturePartFive } from "./coverage-architecture-part-five";
import { coverageArchitecturePartSix } from "./coverage-architecture-part-six";
import { dataPreparationSeries } from "./data-preparation-series";
import { featureEngineeringSeries } from "./feature-engineering-series";
import { lifecycleSeriesPartNine } from "./lifecycle-series-part-nine";
import { lifecycleSeriesPartTen } from "./lifecycle-series-part-ten";

export type BlogFigure = {
  type: "figure";
  src: string;
  alt: string;
  caption?: string;
};

export type BlogHeading = {
  type: "heading";
  text: string;
};

export type BlogLink = {
  label: string;
  href: string;
};

export type BlogLinks = {
  type: "links";
  items: BlogLink[];
};

export type BlogCode = {
  type: "code";
  language: "python" | "sql" | "bash" | "yaml";
  code: string;
  caption?: string;
};

export type BlogBlock = string | BlogFigure | BlogHeading | BlogLinks | BlogCode;

export type BlogPost = {
  slug: string;
  title: string;
  summary: string;
  /** Document title when it should differ from the visible headline. */
  seoTitle?: string;
  /** Meta description when it should differ from the visible summary. */
  seoDescription?: string;
  date: string;
  /** Set only after a material update. Publication date stays in `date`. */
  dateModified?: string;
  readingMinutes: number;
  tags: string[];
  body: BlogBlock[];
};

export const posts: BlogPost[] = [
  ...coverageArchitecture,
  ...coverageArchitecturePartTwo,
  ...coverageArchitecturePartThree,
  ...coverageArchitecturePartFour,
  ...coverageArchitecturePartFive,
  ...coverageArchitecturePartSix,
  ...lifecycleSeries,
  ...dataPreparationSeries,
  ...featureEngineeringSeries,
  ...lifecycleSeriesPartNine,
  ...lifecycleSeriesPartTen,
  {
    slug: "sampling-variability-standard-error",
    title: "Sampling variability: why two samples from the same population disagree",
    summary:
      "Sampling variability is the natural gap between statistics from different random samples of the same population. The standard error measures how far a sample mean can wobble, and the law of large numbers is why that wobble shrinks as the sample grows.",
    date: "2026-10-11",
    readingMinutes: 7,
    tags: ["Statistics", "Data Science", "Sampling"],
    body: [
      "Sampling variability is the natural difference between statistics computed from different random samples of the same population. Draw two honest samples. Compute the same mean. The numbers will not match. The arithmetic can be perfect and the gap will still be there. That gap is sampling variability.",
      "Sleep in a city makes the idea concrete. Interviewing everyone is impractical, so you take a smaller group and ask about last night. Draw a second group at random from the same city and the average sleep time moves. The question did not change. The people did. Each sample is a subset, a snapshot, and two snapshots frame different faces. The mean, the median, and the standard deviation move with whoever was drawn. A sample result is an estimate with a built-in wobble, not a final statement about the whole group.",
      {
        type: "figure",
        src: "/images/blog/sampling-two-samples.jpg",
        alt: "One population of sleep hours with a mean of 7.1 hours, and two random samples with means of 6.4 and 7.8 hours.",
        caption:
          "Same population, two draws. The mean is allowed to move.",
      },
      "How wide that wobble is depends first on sample size. A larger sample usually lands closer to the population value because it covers more of the group. A handful of unusual people cannot swing it as easily. A small sample is at the mercy of whoever happened to be included. Ten night-shift workers can make a city look sleepless. A few hundred people, drawn the same way, are much harder to tip.",
      "The second driver is how mixed the population is. A diverse city—wide age ranges, day jobs, call centers, night work—puts very different people into each draw, so the sample means jump around more. A narrower group moves less from sample to sample. Same sample size, more heterogeneity, more sampling variability. Size and diversity are doing different jobs. A mixed population stays mixed no matter how carefully you randomize the next draw.",
      "The standard error of the mean is how you measure that wobble for averages. The standard deviation describes the people inside one sample: how far individual sleep times sit from one another. The standard error answers a different question. If you repeated the sample many times, how far would those sample averages sit from the true average of the city? A smaller standard error means the average in front of you is a sharper estimate of the population average.",
      "For a simple random sample, the standard error of the mean is the sample standard deviation divided by the square root of the sample size. Two levers sit in that formula. A more mixed population, a larger standard deviation, widens the error. A larger sample shrinks it, and the shrink follows the square root, not a straight line. Quadrupling the sample cuts the standard error roughly in half. Going from 30 people to 40 does less than a project plan usually hopes.",
      {
        type: "figure",
        src: "/images/blog/sampling-standard-error.jpg",
        alt: "The standard error formula, SE equals s divided by the square root of n, and a curve falling from 0.40 hours at 25 people to 0.05 hours at 1,600.",
        caption:
          "Quadrupling the sample size cuts the standard error roughly in half.",
      },
      "A small standard error is a reason to trust the sample average as a stand-in for the population average. A large one is a reason to slow down. The average can still be your best guess. The standard error is the wiggle room around that guess, the part that exists because you only saw a piece of the group. Publish the average alone and the snapshot is being asked to stand in for the city.",
      "The law of large numbers is why the wiggle room shrinks at all. Repeat a random experiment independently, many times, and the average of what you observe moves toward the expected value. A fair coin has a probability of heads of one half. Ten flips can land far from that. Thousands of flips usually do not. The proportion of heads settles toward one half because the odd runs get diluted. Any single flip stays just as random.",
      "That principle is the permission slip for using a sample statistic as an estimate of a population parameter. Take a large enough random sample and the sample mean is a reliable estimate of the population mean. Surveys, polls, and a lot of industrial measurement rest on that permission. Insurance uses it when one policy is unpredictable and a large book of policies is not. Finance uses it when one return is noise and a long average is a rate. Quality control uses it when one item can be off and a long run reveals the process. Science uses it when one trial misleads and a long series converges.",
      "The three ideas are one argument. Sampling variability is why two samples disagree. The standard error measures how much their averages should disagree. The law of large numbers says that disagreement shrinks as you take more independent draws. Together they describe an estimate, and they describe how sharp the estimate is. A single small sample does not become the population just because the mean was computed carefully.",
      "Two limits belong next to the formula. The law of large numbers is about averages of independent repetitions. It does not repair a sample that was never random. Survey the same night-shift crew a thousand times and you have a precise estimate of that crew, not of the city. And the standard error describes how the mean moves across samples. It does not describe how far a typical person sits from the average. A tight standard error can sit on top of a very wide population. The city can be full of short sleepers and long sleepers while the average of a large sample barely moves.",
      "The practical habit is simple. When you publish a mean from an extract—sleep hours, a poll, a recovery rate, a claims metric—pair it with the sample size and the standard error, or with an interval built from them. If two samples differ by less than that wobble, the population has not yet shown you a change. Sampling variability is doing what it always does. Name the figure as an estimate. The fluctuation is the price of not measuring everyone.",
      "Sources. Sample variability — an overview. ScienceDirect. https://www.sciencedirect.com/topics/mathematics/sample-variability. Law of large numbers. EBSCO Research Starters (2022). https://www.ebsco.com/research-starters/mathematics/law-large-numbers",
    ],
  },
  {
    slug: "ways-to-simulate-data",
    title: "Ways to simulate data when the real sample is hard to get",
    summary:
      "Simulation builds artificial data with the statistical shape of a world you cannot measure directly. Five methods cover different kinds of uncertainty: Monte Carlo, agents, discrete events, system dynamics, and the bootstrap.",
    date: "2026-10-09",
    readingMinutes: 8,
    tags: ["Data Science", "Statistics", "Simulation"],
    body: [
      "Data simulation is how you study a dataset you do not actually have. You build artificial rows that carry the statistical shape of a real process—similar center, spread, dependence, and timing—without copying anyone's private records. It is a dummy dataset with a job: stand in for the world long enough to test a model, train an algorithm, or walk through a scenario.",
      "That job shows up whenever real data is difficult, expensive, or ethically hard to collect. A rare failure might appear only a few times a year. A shock you want to rehearse may not have happened yet. An extract may be real and still off-limits for an experiment. Finance, healthcare, and engineering run into the same wall. The cases you most want to study are the ones that are scarce, sensitive, or still in the future. Simulation lets you keep the statistical properties that matter and vary everything else on purpose.",
      "Five methods cover most of this work. They are not five names for the same trick. Each one is a different bet about where the uncertainty lives.",
      {
        type: "figure",
        src: "/images/blog/simulation-five-methods.jpg",
        alt: "Five simulation methods and when to use each: Monte Carlo, agent-based models, discrete events, system dynamics, and the bootstrap.",
        caption:
          "Pick the method by the kind of uncertainty, not by which name sounds more advanced.",
      },
      "Monte Carlo simulation answers that bet with random sampling. The name comes from roulette at the Monte Carlo resorts: repeat a chance process enough times and the pattern of outcomes becomes visible. The classroom picture is rolling a die thousands of times and tallying the faces. In analysis you replace the die with a model of the quantity you care about—a return, a demand, a loss, a waiting time—draw it over and over, and summarize the cloud. You are not hunting a single average. You are asking how wide the range is, how often a bad outcome shows up, and which input drives the spread.",
      "It fits problems with a lot of uncertainty, as long as you can say how the randomness enters. Stock-market paths and customer behavior are the usual examples. A cost distribution or a project-delay distribution is the same idea. The method is only as honest as those distributions. Put a thin normal curve on a heavy-tailed loss and the simulation will hide the risk you built it to see. Keep the seed, state the assumptions, and treat one pretty histogram as a hypothesis until the real process agrees with it.",
      "Agent-based modeling moves the unit of the simulation from one equation to many actors. Each agent—a person, a company, a household—follows rules and reacts to other agents. The story you care about is what emerges: how a disease moves through a population, how a market absorbs a new product, how a default or a rumor cascades. You do not write the system-level curve directly. You write local behavior and let the curve appear.",
      "Reach for agents when heterogeneity and contact patterns are the point. An average infection rate cannot show a cluster. An average price cannot show a pocket of holdouts. The cost is that these models are easy to decorate and hard to validate. Every rule should earn its place against data or a mechanism you can defend, and the result you trust should be a repeated pattern—outbreak size, adoption, market share—not one theatrical run.",
      "Discrete event simulation is for systems that change at specific moments. Between events, nothing relevant happens, so the clock jumps: a customer reaches a teller, a server frees up, a package is scanned, a claim leaves a queue. Banks, delivery networks, and clinics are natural settings because the questions are operational. Where does work wait? Which resource saturates first? What happens to cycle time if you add a server or change who gets served next?",
      "That is why discrete-event models are good at finding bottlenecks before you spend money on them. You track entities through resources and queues and read utilization, wait time, and throughput. The method is a weak choice for long-run policy feedback, and it is the wrong tool if all you need is the uncertainty around a statistic. It earns its keep when the calendar and the queue are the system.",
      "System dynamics sits at the other scale. Instead of individual people or timestamped events, it tracks stocks and the flows that fill or drain them: population, inventory, cash, backlog. Feedback loops tie those stocks together. A reinforcing loop amplifies a change. A balancing loop pulls a quantity back toward a limit. Delays make the correction arrive late, which is how a sensible policy overshoots.",
      "The method is built for long-horizon questions: the path of a climate variable, the growth of a company, the way a capacity decision today changes demand and cost years out. You will not get a realistic Tuesday-afternoon queue from it. You will get a disciplined story about trend, including side effects a one-period spreadsheet drops. Name the loops out loud, and do not add a stock until the behavior you care about actually depends on it.",
      "Bootstrapping is the method to reach for once a sample already exists. It is resampling, not a story about a made-up world. Draw rows from the data you have, with replacement, compute the statistic, and repeat. The spread of those recomputed statistics is a simulated sampling distribution. You do not need a normal assumption. You need a sample that is a fair stand-in for the population that produced it.",
      "That is why the bootstrap is so useful for judging the accuracy of a model. A mean, a correlation, a regression coefficient, a median—each can be recomputed on hundreds or thousands of resamples so you see variability instead of one confident point. It will not invent observations the sample never contained. A tail event that never appeared stays invisible. Monte Carlo can explore scenarios outside the data if you are willing to state a generative model. The bootstrap stays inside the empirical distribution and tells you how noisy your summary is.",
      "Choosing among them is a question about the uncertainty, not a ranking. If you can specify the random inputs and you want a distribution of outcomes, use Monte Carlo. If the behavior comes from different actors following local rules, use agents. If the system is timed events competing for resources, use discrete events. If you need the long-run effect of feedback, use system dynamics. If you already hold a sample and you need the uncertainty around a statistic, bootstrap it. Serious studies stack these. An agent or queue model can take uncertain parameters from a Monte Carlo loop, and the statistic at the end can be checked with a bootstrap.",
      "Whatever you generate, write down what the artificial rows are allowed to claim. Simulated data can stress a pipeline, compare algorithms, and expose a bottleneck. It cannot replace a holdout set drawn from the process you will actually score later. Label the rows as simulated, keep the seed and the assumptions beside the result, and do not let a smooth distribution impersonate a population.",
      "Used that way, simulation is a practical tool in a data-driven workflow: a way to test ideas and train models when the real extract is expensive, private, or not here yet. The five methods are different instruments for that job. As this work spreads, the scarce skill is not producing more random numbers. It is knowing which generator matches the question.",
      "Sources. Cagle, K. (2023, March 13). 4 types of simulation models used in data analytics. TechTarget. https://www.techtarget.com/searchbusinessanalytics/tip/Types-of-simulation-models-used-in-data-analytics. MOSTLY AI. (2023, June 7). Data simulation: unlocking innovation and empowering organizations. https://mostly.ai/blog/data-simulation",
    ],
  },
  {
    slug: "descriptive-vs-inferential-statistics",
    title: "Descriptive vs inferential statistics—and when a QQ plot helps",
    summary:
      "Descriptive statistics summarize the data you have. Inferential statistics carefully extend a sample toward a population. Mixing them up is how dashboards overclaim.",
    date: "2026-09-22",
    readingMinutes: 7,
    tags: ["Statistics", "Data Science", "Analytics"],
    body: [
      "Every data review eventually makes a claim. Some claims only describe the rows on the screen. Others quietly imply something about a larger world. Descriptive and inferential statistics exist to keep that difference visible.",
      "Descriptive statistics summarize and present the dataset you actually measured. Common tools are measures of central tendency—mean, median, and mode—measures of dispersion such as range, variance, and standard deviation, plus frequency tables and charts. The goal is clarity: where is the center, how wide is the spread, and what shape shows up when you plot it.",
      "Inferential statistics go further. They use a sample to support careful statements about a larger population—through hypothesis tests, confidence intervals, and regression. The leap is powerful and easy to abuse. It requires sampling assumptions, an explicit population, and enough humility to separate estimate from certainty.",
      {
        type: "figure",
        src: "/images/blog/data-toolkit-descriptive-vs-inferential.jpg",
        alt: "Side-by-side comparison of descriptive statistics versus inferential statistics methods and purpose.",
        caption:
          "Descriptive summarizes what you measured. Inferential asks what that implies more broadly.",
      },
      "A concrete example helps. Suppose you summarize commute modes for employees at one office campus: mean commute time, the most common mode, the spread across teams. That is descriptive work. It does not automatically describe every employer in the city or region. Inferential methods—with a sampling design and stated assumptions—are what let you argue from a sample toward a wider population. In business meetings, that boundary gets blurred whenever a slide titled “what we see” is heard as “what is true everywhere.”",
      "Descriptive statistics still earn their keep as the foundation. The mean is sensitive to extremes; the median is often more honest for skewed operational data; the mode surfaces the most common category. Dispersion tells you whether a “typical” value is representative or a coincidence. Range is simple but brittle. Variance averages squared distance from the mean; standard deviation brings that spread back into the original units so people can interpret it. Frequency tables, histograms, and bar charts make the distribution visible so you are not negotiating with a single headline number.",
      "Inferential work starts only after that picture is clear. Hypothesis tests ask whether an observed difference is compatible with chance under a model. Confidence intervals communicate range, not just a point. Regression relates predictors to outcomes and forces you to confront confounding and fit. None of these tools forgive a convenience sample pretending to be a census.",
      "A QQ (quantile–quantile) plot is one of the most practical visual checks before you lean on distributional assumptions. Quantiles split a distribution into equal-probability parts—quartiles into four, percentiles into a hundred. A QQ plot graphs sample quantiles against theoretical quantiles from a reference distribution, often the normal. If the points roughly follow the diagonal, the sample is compatible with that distribution. Points need not sit exactly on the line; random scatter above and below is expected. A useful heuristic is the fat-pencil test: if a thick pencil covering the reference line also covers the points, the match is plausible. Systematic curves or bends suggest skew, heavy tails, or another family such as lognormal or exponential.",
      "Why does this matter in production analytics? Because payment-integrity, claims, and operational reviews are full of samples that look complete. A week of claims is not the year. One provider peer group is not the network. Descriptive summaries keep teams honest about what the extract contains. Inferential methods—and assumption checks like QQ plots—are what justify statements that reach beyond the extract. Label the claim either way, and the room makes better decisions.",
    ],
  },
  {
    slug: "why-data-formats-still-matter",
    title: "Why data formats still matter",
    summary:
      "Cloud APIs made systems more format-tolerant—but integrity, performance, interoperability, and storage cost still hang on the contracts you define for files and types.",
    date: "2026-09-19",
    readingMinutes: 6,
    tags: ["Data", "Engineering", "Architecture"],
    body: [
      "After enough years close to databases and integration pipelines, “what format is it in?” stops sounding pedantic. Format is the contract that decides whether data survives the trip between systems. That contract includes the container—CSV, JSON, text, Avro, Parquet—and the types inside it. An Excel sheet can show the same value as Feb 19, 2025 or 02/19/2025. Presentation is not the same thing as the typed value underneath. When those disagree across environments, joins and calculations fail in ways that look like business bugs.",
      {
        type: "figure",
        src: "/images/blog/data-toolkit-formats-matter.jpg",
        alt: "Four reasons data formats matter: integrity, performance, interoperability, and storage cost.",
        caption:
          "Formats are contracts. Consistency protects integrity, speed, interoperability, and cost.",
      },
      "Integrity is the first reason formats matter. mm/dd/yyyy versus dd/mm/yyyy is a classic silent corruption. So is an amount stored as integer in one feed and decimal in another. Once two systems disagree about type or layout, every downstream dashboard inherits the ambiguity. Consistent formats keep data recognizable as it moves from operational stores to analytic ones.",
      "Performance is the second. Cleanup is compute. If every job begins by coercing strings into dates, guessing encodings, and reshaping nested JSON into rows, you pay a tax before analysis starts. Columnar formats such as Parquet change scan cost for analytical workloads; row-oriented JSON may be the right choice for APIs and event payloads. The “best” format depends on access pattern—but choosing deliberately is faster than rediscovering the wrong choice in production.",
      "Interoperability is the third. Standard shapes move across vendors and teams with less custom parsing. A clear CSV schema or Avro contract is cheaper than a tribal understanding of “the file Finance drops on Thursdays.” Storage efficiency is the fourth. Compression ratios and encoding choices show up on cloud invoices. The same logical dataset can be inexpensive or painful depending on whether you store it as verbose JSON or a compressed columnar layout.",
      "None of this means formats should be rigid forever. APIs and cloud platforms are more format-tolerant than older batch estates. Payloads get translated, reshaped, and exchanged as needed. That flexibility is useful—especially when producers and consumers evolve on different clocks. But tolerance is not the same as having no contract. Someone still decides the schema at the boundary. Treat formats as flexible containers with explicit types, not as an excuse to skip design.",
      "A practical habit from claims and payment-integrity pipelines: define the exchange contract before the transform logic. Name the file or message type, freeze the field types, document null rules and date layouts, and version the schema when it changes. Then choose CSV for simple tabular handoffs, JSON for API-shaped payloads, and Parquet/Avro when volume and repeated analytic reads dominate. Format choice becomes an architecture decision instead of an afterthought.",
      "Bar charts remain a strong default once the data is trustworthy. Column charts compare categories or time periods; horizontal bars encode magnitude cleanly; stacked bars show parts-to-whole; diverging bars handle gains and losses around a center line. They rank high on perceptual accuracy—but they cannot rescue biased collection, missing values, or a misleading level of aggregation. Format discipline reduces one class of error. Statistical honesty has to handle the rest.",
    ],
  },
  {
    slug: "python-vs-r-production-vs-analysis",
    title: "Python vs R: when each wins in production vs analysis",
    summary:
      "Both are open-source staples for data work—but they pull in different directions. Here’s a practical way to choose for production systems versus statistical analysis.",
    date: "2026-09-14",
    readingMinutes: 6,
    tags: ["Data Science", "Python", "R"],
    body: [
      "If you work with data long enough, the Python-versus-R debate stops being religious and starts being operational. Both languages are open-source and platform-independent. Both have serious communities around analytics, machine learning, and AI. The useful question is not which is “better.” It is which one reduces friction for the job in front of you.",
      "Python is a general-purpose language that happens to be excellent at data. The same runtime can power a web service, an orchestration job, a feature pipeline, and a model scoring endpoint. That breadth is why it shows up so often in production engineering: teams already ship Python beside cloud APIs, containers, and CI. R’s center of gravity is different. It grew up around statistical analysis and representation. Packages, formulas, and plotting idioms are designed so exploratory work moves quickly from question to evidence.",
      "Popularity indexes usually place Python near the top and R much further down. That gap matters less as a scoreboard and more as a hiring and ecosystem signal: more production tooling, tutorials, and platform integrations assume Python first. IDE choice follows the same pattern. Python developers commonly land in VS Code, PyCharm, or Spyder. R work still concentrates in RStudio, with alternatives like RKWard or R Commander for specific workflows.",
      {
        type: "figure",
        src: "/images/blog/data-toolkit-python-vs-r.jpg",
        alt: "Side-by-side comparison of Python and R strengths for data work, production engineering, formats, visualization, and IDEs.",
        caption:
          "Python leans production-generalist; R leans statistical exploration and graphics.",
      },
      "Data access patterns reinforce the split. Python is unusually flexible about sources—CSV, JSON, REST APIs, and web scraping often live in one workflow. R handles Excel, text, and CSV cleanly, supports light scraping well enough for many analyses, and can pull research formats such as SPSS or Minitab into data frames without ceremony. If your day starts by negotiating half a dozen modern API payloads, Python usually hurts less. If your day starts in a statistics-heavy spreadsheet world, R feels native.",
      "Visualization is where R still surprises people who only know Python. Basic charts and plots are quick in base R, and ggplot2 remains one of the clearest grammar-of-graphics toolkits available. Python can produce excellent visuals with matplotlib, seaborn, or plotly—especially for interactive dashboards—but visualization is rarely Python’s first advantage. In analysis reviews, R often gets you to a persuasive figure faster. In product UIs and scheduled reporting services, Python usually integrates more cleanly.",
      "Production is the tie-breaker for many architecture decisions. When a notebook must become a scheduled job, an authenticated API, or a package consumed by other services, Python’s packaging, typing ecosystem, and deployment footprint are hard to ignore. R can absolutely run in production—and many organizations do it well—but the default path from prototype to hardened service is shorter in Python for most engineering teams.",
      {
        type: "figure",
        src: "/images/blog/python-vs-r-decision-guide.jpg",
        alt: "Decision guide showing when to choose Python, when to choose R, and when to use both with a clear handoff.",
        caption:
          "Use the workload—not language loyalty—to decide. Many strong teams deliberately use both.",
      },
      "A practical rule set: choose Python when the artifact must run unattended in a production path, when the surrounding stack is already Python-friendly, or when one language must cover application code and ML. Choose R when the bottleneck is statistical modeling, experimental design, or rapid exploratory graphics, and when the consumers of the work are analysts who live in that environment. Use both when R is the best thinking environment and Python is the best shipping environment—as long as you define the handoff. Shared on-disk formats (Parquet or well-typed CSV), explicit schemas, and clear ownership prevent the dual-language setup from becoming dual truth.",
      "In healthcare and claims systems work, that pattern shows up often: exploratory recovery or anomaly analysis may start where statistical tooling is strongest, then move into Python or .NET services once the rule, score, or feature must execute on a clock. The language decision is really a boundary decision—where exploration ends and operations begin.",
    ],
  },
  {
    slug: "clustering-for-citywide-grocery-delivery",
    title: "Using clustering to design citywide grocery delivery",
    summary:
      "How k-means clustering turns customer locations into delivery territories, store partnerships, and route-friendly hubs—and how the elbow method helps you choose k.",
    date: "2026-09-10",
    readingMinutes: 8,
    tags: ["Data Science", "Clustering", "Operations"],
    body: [
      "Clustering answers a practical question: which things belong together? Unlike supervised models that predict a label you already know, clustering discovers structure in unlabeled data. In city operations, that structure is often geographic—customers, stores, and delivery windows that form natural neighborhoods once you stop treating every address as an isolated point.",
      "A grocery delivery business is a clean example. Orders land across dozens of ZIP codes. Partner stores sit in different parts of the city. Same-day SLAs punish long cross-town hops. The goal is not one warehouse that serves everyone equally poorly. It is a small set of hubs—existing grocery partners or micro-fulfillment points—each responsible for a coherent territory so the average trip stays short.",
      "K-means is a strong first tool for that problem. You choose k, the number of hubs. The algorithm then partitions customers into k groups and places a centroid in each group. Those centroids become candidate store partnerships or distribution hubs. The same partition also guides routing: once a multi-stop run is confined to one cluster, the driver is no longer zigzagging across unrelated neighborhoods.",
      "Start with a map of enrolled customers as green points and candidate stores as blue points. In the first pass, the blue points—or any reasonable seed locations—act as centroids. Each customer is assigned to the nearest centroid using Euclidean distance in a projected coordinate space (or a city-appropriate distance if you have road data). That assignment step is the heart of the algorithm: membership follows proximity.",
      {
        type: "figure",
        src: "/images/blog/clustering-euclidean-distance.jpg",
        alt: "Formula card for Euclidean distance used to assign each customer to the nearest hub centroid.",
        caption:
          "Euclidean distance — assign customer x to the centroid c with the smallest d(x, c).",
      },
      {
        type: "figure",
        src: "/images/blog/clustering-kmeans-assignment.jpg",
        alt: "Illustration of customer locations assigned to the nearest of three store hubs, with lines connecting each customer to its hub.",
        caption:
          "Assignment step — each customer joins the nearest hub. Those neighborhoods become delivery territories.",
      },
      "After every customer has a cluster, recompute each centroid as the average position of its members. The hub “slides” toward the densest part of its territory. Then repeat: re-assign customers to the updated hubs, then recompute averages again. Stop when membership stops changing—or when centroid movement falls below a small threshold. The final centroids are actionable: they are the places where a partner store, dark store, or cross-dock creates the most geographic leverage.",
      {
        type: "figure",
        src: "/images/blog/clustering-centroid-formula.jpg",
        alt: "Formula card showing the centroid update as the mean of all customers in a cluster.",
        caption:
          "Centroid update — hub j moves to the mean of its members Sⱼ, then assignment runs again.",
      },
      {
        type: "figure",
        src: "/images/blog/clustering-centroid-update.jpg",
        alt: "Illustration of an old centroid moving to the average of its cluster members to become the new hub location.",
        caption:
          "Update step — move each hub to the mean of its customers, then re-assign. Iterate until the map stabilizes.",
      },
      "What about k itself? Too few hubs and territories stay oversized; drivers burn time. Too many hubs and partnership cost, inventory complexity, and thin volume per store erode the model. The elbow method helps. Plot within-cluster sum of squares (how far customers sit from their hub) against k. Early increases in k cut that error sharply. Later increases buy little. The “elbow”—where the curve flattens—is a practical starting value for how many store partnerships to pursue.",
      {
        type: "figure",
        src: "/images/blog/clustering-wcss-formula.jpg",
        alt: "Formula card for within-cluster sum of squares used by the elbow method to choose k.",
        caption:
          "WCSS — total squared distance from customers to their hubs; plot against k to find the elbow.",
      },
      {
        type: "figure",
        src: "/images/blog/clustering-elbow-method.jpg",
        alt: "Elbow-method chart plotting within-cluster sum of squares against number of clusters, with the elbow marked near k equals 3.",
        caption:
          "Elbow method — WCSS falls quickly at first, then flattens. The bend is a data-informed guess for k.",
      },
      "In production you refine beyond textbook k-means. Weight customers by order frequency or basket value so high-volume blocks pull hubs harder. Cap cluster radius to honor delivery-time promises. Re-run weekly as the customer map shifts. And treat ZIP codes as a feature or stratification layer, not the whole model—ZIP boundaries are administrative; travel time is operational.",
      "The same pattern shows up outside grocery: provider panels by geography, claims audit sampling by peer groups, or warehouse catchment design. Clustering does not invent strategy. It makes the latent geography visible so partnership and routing decisions stop being gut feel drawn on a whiteboard.",
    ],
  },
  {
    slug: "correlation-in-data-analysis-and-modelling",
    title: "Correlation in data analysis and modelling",
    summary:
      "A practical walkthrough of positive and negative correlation, coefficient strength bands, and three simple scenarios—salary vs experience, car depreciation, and study hours vs scores.",
    date: "2026-09-08",
    readingMinutes: 5,
    tags: ["Data Science", "Statistics", "Modelling"],
    body: [
      "Correlation is the statistical relationship between two variables—how they move together. Ice cream sales rising with temperature is a classic example. That relationship can be positive (both rise together) or negative (one rises while the other falls). Higher employment with lower discretionary spending is one way to think about a negative relationship in everyday terms.",
      "The correlation coefficient summarizes strength on a scale from −1 to 1. In absolute value, roughly: under 0.1 is effectively no correlation; 0.1 to 0.3 is little; 0.3 to 0.5 is medium; 0.5 to 0.7 is high; and 0.7 to 1.0 is very high. Sign tells direction; magnitude tells how tightly the points track a linear pattern.",
      "Scenario 1 looks at years of IT experience against monthly salary (in rupees), with savings-account balance as a third series. Experience and salary move almost in lockstep—about 0.97, a very high positive correlation. Experience and account balance are also related, but the strength is weaker. That distinction matters in modelling: a strong linear signal is useful; a weaker one needs more caution before you treat it as predictive.",
      {
        type: "figure",
        src: "/images/blog/correlation-experience-salary.jpg",
        alt: "Line chart of years of IT experience versus monthly salary and savings account balance, showing a strong positive correlation between experience and salary.",
        caption:
          "Scenario 1 — Experience vs salary (≈0.97): a very high positive correlation; account balance tracks experience more loosely.",
      },
      "Scenario 2 is car appraisal price over the years after purchase. As the car ages, appraisal price falls. The coefficient is about −0.96: again very high in magnitude, but negative. The older the car, the lower the price. Negative correlation is not “bad data”—it is a clear inverse relationship.",
      {
        type: "figure",
        src: "/images/blog/correlation-car-appraisal.jpg",
        alt: "Line chart of years after purchase versus car appraisal price, showing a strong negative correlation as the car ages.",
        caption:
          "Scenario 2 — Years after purchase vs appraisal price (≈−0.96): a very high negative correlation.",
      },
      "Scenario 3 plots hours studied against exam scores. More study time aligns with higher scores, with a coefficient above 0.9—another very high positive correlation. Across all three examples, the lesson is the same: correlation measures association, not causation, but strong coefficients still tell you which pairs deserve a modeler’s attention first.",
      {
        type: "figure",
        src: "/images/blog/correlation-hours-scores.jpg",
        alt: "Line chart of hours studied versus exam scores, showing a strong positive correlation.",
        caption:
          "Scenario 3 — Hours studied vs exam scores (>0.9): another very high positive correlation.",
      },
      "This note grew out of coursework for DSC 500 (Introduction to Data Science) in the Master’s in Data Science program at Bellevue University. The scenarios are teaching examples; in production analytics—claims, recovery, or fraud signals—the same discipline applies: inspect direction, strength, and whether the relationship is stable enough to trust.",
    ],
  },
  {
    slug: "beyond-pay-and-chase-payment-integrity-engine",
    title:
      "Beyond pay-and-chase: a closed-loop payment integrity architecture",
    summary:
      "Pre-pay and post-pay only work together—fast inline scoring for adjudication, deeper retrospective analytics as the feedback loop that keeps the rules honest.",
    date: "2026-09-07",
    readingMinutes: 8,
    tags: ["Payment Integrity", "Architecture", "Healthcare"],
    body: [
      "Payers have lived with an uncomfortable compromise for a long time: pay claims quickly enough to meet prompt-pay rules, then recover improper payments months later through auditors and contingency vendors. That retrospective model—pay-and-chase—still recovers dollars, but it is expensive in ways that do not show up on a single claim. Contingency fees consume a large share of what comes back. Provider disputes and insolvency leave balances uncollectible. And every clawback spends relationship capital the network does not easily replace.",
      "The obvious engineering reaction is to push everything upstream into pre-payment adjudication. That instinct is right about leakage and wrong about latency. If an inline integrity check floods the pend queue with false positives, stalls past state prompt-pay windows, or demands charts the old fax way, the plan trades recovery savings for interest penalties and provider abrasion. The useful question is not pre-pay versus post-pay. It is how the two become one system.",
      "I have spent enough years around QNXT, Facets, and post-pay recovery workflows to see the same split repeat: adjudication teams optimize for throughput, integrity teams optimize for depth, and the handoff between them is a file drop or a vendor portal. The architecture that holds up treats post-pay as the asynchronous research loop and pre-pay as the low-latency execution path those findings eventually harden into.",
      "The tradeoff is latency versus context. Pre-pay sees a point-in-time claim—an 837 or FHIR payload, eligibility at the moment of adjudication, and whatever features you can hydrate in tens of milliseconds. Post-pay sees months of cross-facility history, retrospective eligibility changes, coordination-of-benefits signals, and chart-level evidence. Pre-pay fails when it pends too much. Post-pay fails when money is already gone and the chase costs more than the return. A closed-loop engine accepts both constraints instead of pretending one phase can do the other’s job.",
      "In practice that means a two-phase design connected by an event stream. Phase one is an inline pipeline that must finish before adjudication commits the line—deterministic edits first (NCCI, MUE, mutually exclusive pairs), then feature hydration from a fast store, then a compact model score, then a value-aware routing decision. Not every high anomaly score deserves a human review. A small office visit that would cost more to chart-review than it could save should often fast-path. A high-dollar implant claim with the same score should not.",
      {
        type: "figure",
        src: "/images/blog/payment-integrity-closed-loop.jpg",
        alt: "Pre-pay checks on the left and post-pay analytics on the right, with payment flowing across and candidate rules returning to the inline path.",
        caption:
          "Pre-pay executes. Post-pay learns. Only precise rules travel back.",
      },
      "Phase two starts when payment goes out. The claim is still emitted onto a stream and landed in an analytical store where graph analytics, longitudinal drift detection, and retrospective eligibility can run without a prompt-pay clock. That is where organized billing patterns, impossible rendering hours, and code creep across a peer group become visible. Those findings should not die in a spreadsheet. They should become candidate rules or features, shadow-replayed against recent history for false-positive rate and net dollar impact, and only then promoted into the inline path.",
      "Provider abrasion is the failure mode that kills otherwise good pre-pay designs. Generic additional documentation requests and mail-based chart chases cannot keep pace with a statutory clock. Targeted FHIR exchanges—asking for the specific Observation or Procedure evidence you need—and clear remittance remark codes are part of the architecture, not a polite afterthought. If the provider cannot tell why a claim was edited, the model score does not matter.",
      "The strategic takeaway is simple. Post-pay alone leaves recovery to contingency economics and delayed trust damage. Pre-pay alone risks regulatory pressure and operational gridlock. The durable pattern uses pre-pay as the execution engine and post-pay as the continuous intelligence pipeline—linked by streaming, backtesting, and promotion criteria that prefer precision over theater.",
    ],
  },
  {
    slug: "payment-integrity-architecture-notes",
    title: "Where payment integrity architectures usually break",
    summary:
      "Post-pay recovery fails less from missing rules and more from latency, brittle vendor seams, and claims data that no longer matches adjudication reality.",
    date: "2026-08-12",
    readingMinutes: 6,
    tags: ["Payment Integrity", "Architecture", "Healthcare"],
    body: [
      "Most payment integrity programs start with the right instinct: catch overpayments, credit-balance issues, and subrogation opportunities before leakage compounds. The failure mode is rarely the business rule itself. It is the architecture around the rule.",
      "When recovery workflows sit downstream of fragmented claims platforms, every hop adds delay. SSIS packages stall. Vendor files arrive late or incomplete. Dashboards report yesterday’s truth while finance is already asking for today’s recovery posture. By the time an overpayment is confirmed, the operational cost of collecting it has climbed.",
      {
        type: "figure",
        src: "/images/blog/payment-integrity-break-points.jpg",
        alt: "Three failure points in recovery architecture: latency between systems, late vendor files, and claims context that no longer matches adjudication.",
        caption:
          "Leakage compounds in the hops, the vendor seam, and the stale extract.",
      },
      "The systems that hold up share a few traits. They treat adjudication context as a first-class input, not an afterthought. They keep Auto-Recoup and vendor orchestration close to the claims path. And they make recovery metrics observable in the same cadence leadership actually uses to make decisions.",
      "That is why a decade on QNXT and Facets still matters for integrity work. Payment integrity is not a bolt-on analytics problem. It is a claims-systems problem with financial consequences.",
    ],
  },
  {
    slug: "ssis-to-glue-claims-pipelines",
    title: "Notes from moving claims ETL off SSIS onto AWS Glue",
    summary:
      "A practical look at replacing brittle on-prem SSIS packages with Glue jobs without losing operational control of claims extracts.",
    date: "2026-06-03",
    readingMinutes: 5,
    tags: ["AWS Glue", "ETL", "SQL Server"],
    body: [
      "SSIS is comfortable until it is not. For years it moved claims extracts, payment files, and vendor feeds reliably enough. Then volumes rose, package ownership spread across teams, and a single failed overnight job could freeze an entire recovery cycle.",
      "Migrating to AWS Glue is not a lift-and-shift of DTSX files into the cloud. The useful work is deciding which transforms belong near the warehouse, which should stay close to operational SQL Server, and which vendor handoffs need explicit contracts instead of shared folder folklore.",
      {
        type: "figure",
        src: "/images/blog/ssis-to-glue-contract.jpg",
        alt: "Aged SSIS packages and shared folders compared with AWS Glue jobs that name field types, retries, and the adjudication run.",
        caption:
          "The move pays off when the extract can name the adjudication run it came from.",
      },
      "What improved first was operability: clearer retries, cloud-native scaling for bursty claim loads, and fewer silent failures in lower environments. What still required discipline was lineage. If a payment extract cannot explain which adjudication run it came from, Glue only moves the ambiguity faster.",
      "The lesson for payer engineering teams is simple. Cloud ETL helps when the pipeline contract is designed. It does not forgive an unclear claims data model.",
    ],
  },
  {
    slug: "togaf-in-payer-engineering",
    title: "Using TOGAF without drowning a delivery team",
    summary:
      "How enterprise architecture ceremonies stay useful when the real work is still C#, SQL Server, and production claims traffic.",
    date: "2026-03-18",
    readingMinutes: 4,
    tags: ["TOGAF", "Leadership", ".NET"],
    body: [
      "TOGAF is easy to parody: endless capability maps, slideware roadmaps, and architecture review boards that arrive after the code is already in QA. Used poorly, it becomes ceremony. Used well, it keeps payer platforms from accumulating irreversible coupling.",
      "On claims and payment integrity work, the valuable TOGAF artifacts are the ones that force tradeoffs into the open. Which system owns coordination of benefits? Where does recovery state live? What is the integration boundary with a vendor pricing engine? Those answers prevent six teams from inventing six incompatible truths.",
      {
        type: "figure",
        src: "/images/blog/togaf-delivery-questions.jpg",
        alt: "Three architecture questions around production claims: who owns coordination of benefits, where recovery state lives, and where the pricing vendor boundary sits.",
        caption:
          "Useful architecture is a short list of ownership questions, answered next to the code.",
      },
      "The practice that works for me is architecture in the same loop as delivery. Roadmaps and RFPs matter, but so does staying close enough to the .NET and SQL implementation to know when a diagram is lying.",
      "Enterprise architecture earns trust when it reduces production risk. Everything else is decoration.",
    ],
  },
];

/** Future-dated posts stay in the repo and go live on their date in production. */
export function isReleased(date: string) {
  if (process.env.NODE_ENV !== "production") return true;
  return date <= new Date().toISOString().slice(0, 10);
}

export function getPost(slug: string) {
  const post = posts.find((item) => item.slug === slug);
  if (!post || !isReleased(post.date)) return undefined;
  return post;
}

export function getAllPosts() {
  return posts
    .filter((post) => isReleased(post.date))
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

export function formatPostDate(date: string) {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(date));
}

/** First figure in the article, or the public headshot when a post has none. */
export function postImage(post: BlogPost) {
  for (const block of post.body) {
    if (typeof block !== "string" && "type" in block && block.type === "figure") {
      return block.src;
    }
  }
  return "/images/himanshu-singh-headshot.jpg";
}
