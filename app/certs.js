window.CERTS = [
 {
  "id": "de-pro",
  "name": "Databricks Certified Data Engineer Professional",
  "level": "professional",
  "order": 1,
  "status": "active",
  "examVersion": "2026-10-09",
  "questions": 60,
  "minutes": 120,
  "guideUrl": "https://www.databricks.com/sites/default/files/2026-10/Databricks-Certified-Data-Engineer-Professional-Exam-Guide-9-Oct-2026.pdf",
  "url": "https://www.databricks.com/learn/certification/data-engineer-professional",
  "sections": [
   {
    "name": "Developing Code for Data Processing using Python and SQL",
    "weight": 23,
    "topics": [
     {
      "t": "Structure Python projects for Declarative Automation Bundles with modular code and CI/CD",
      "lesson": "bundle"
     },
     {
      "t": "Troubleshoot library install and dependency conflicts across serverless, pipelines and bundles",
      "lesson": "tests"
     },
     {
      "t": "Write Python, pandas and SQL UDFs, including Unity Catalog functions",
      "lesson": "udfs"
     },
     {
      "t": "Build production streaming pipelines with Lakeflow Pipelines and Auto Loader",
      "lesson": "autol"
     },
     {
      "t": "Create and automate ETL with Lakeflow Jobs via UI, API and CLI",
      "lesson": "api"
     },
     {
      "t": "Choose streaming table or materialized view by latency, cost and refresh needs",
      "lesson": "stmv"
     },
     {
      "t": "Implement CDC with AUTO CDC, SCD Type 1 and Type 2",
      "lesson": "logpos"
     },
     {
      "t": "Choose Structured Streaming or Spark Declarative Pipelines for given constraints",
      "lesson": "sdpchoice"
     },
     {
      "t": "Use Lakeflow Jobs control flow: If/Else and For Each",
      "lesson": "jobsflow"
     },
     {
      "t": "Choose compute and environment settings: serverless, dependencies, performance mode, high memory, retries",
      "lesson": "envs"
     },
     {
      "t": "Write unit and integration tests with assertDataFrameEqual, assertSchemaEqual and DataFrame.transform",
      "lesson": "tests"
     },
     {
      "t": "Apply stateful streaming: watermarks, output modes, foreachBatch, checkpoints, exactly-once",
      "lesson": "state"
     }
    ]
   },
   {
    "name": "Data Ingestion & Acquisition",
    "weight": 12,
    "topics": [
     {
      "t": "Ingest Delta, Parquet, JSON, Iceberg, CSV and binary data from message buses and cloud storage",
      "lesson": "kafka"
     },
     {
      "t": "Configure incremental CDC pipelines writing to Delta or Iceberg targets",
      "lesson": "cdctarget"
     },
     {
      "t": "Ingest CDC from SQL Server, MySQL and PostgreSQL with Lakeflow Connect",
      "lesson": "lfc"
     },
     {
      "t": "Implement OpenSharing and Clean Rooms for privacy-preserving collaboration",
      "lesson": "share"
     },
     {
      "t": "Configure Lakehouse Federation with Unity Catalog permissions and connection credentials",
      "lesson": "fed"
     }
    ]
   },
   {
    "name": "Data Manipulation",
    "weight": 12,
    "topics": [
     {
      "t": "Apply window functions, joins and aggregations in Spark SQL and PySpark",
      "lesson": "windows"
     },
     {
      "t": "Model and query semi-structured data with VARIANT",
      "lesson": "variant"
     },
     {
      "t": "Use AI functions such as ai_query for inference inside pipelines",
      "lesson": "aifn"
     },
     {
      "t": "Use pipeline expectations to quarantine, drop or fail on bad records",
      "lesson": "expect"
     }
    ]
   },
   {
    "name": "Monitoring and Alerting",
    "weight": 10,
    "topics": [
     {
      "t": "Use system tables for cost analysis, auditing and workload monitoring",
      "lesson": "sysmon"
     },
     {
      "t": "Monitor jobs and pipelines with REST API, CLI and SDK",
      "lesson": "api"
     },
     {
      "t": "Monitor pipeline health and data quality with the pipeline event log",
      "lesson": "expect"
     },
     {
      "t": "Use alerts on metrics, data quality, cost, warehouse health, audit events, agent quality and job branching",
      "lesson": "sysmon"
     },
     {
      "t": "Monitor job status and performance in the Jobs UI and Jobs API",
      "lesson": "jobmon"
     }
    ]
   },
   {
    "name": "Cost & Performance Optimization",
    "weight": 15,
    "topics": [
     {
      "t": "Explain how managed tables, Predictive Optimization and Liquid Clustering cut maintenance",
      "lesson": "po"
     },
     {
      "t": "Choose deletion vectors, Liquid Clustering or CLUSTER BY AUTO for an access pattern",
      "lesson": "layout"
     },
     {
      "t": "Explain how disk cache speeds up repeated reads",
      "lesson": "cache"
     },
     {
      "t": "Use Change Data Feed for incremental downstream processing",
      "lesson": "cdf"
     },
     {
      "t": "Find bottlenecks in the query profile: skipping, joins, shuffle",
      "lesson": "prof"
     },
     {
      "t": "Compare Liquid Clustering with partitioning and ZORDER",
      "lesson": "layout"
     }
    ]
   },
   {
    "name": "Ensuring Data Security and Compliance",
    "weight": 8,
    "topics": [
     {
      "t": "Apply least-privilege access to Unity Catalog objects and workspace resources",
      "lesson": "grants"
     },
     {
      "t": "Enforce row filters and column masks at scale with ABAC and governed tags",
      "lesson": "abac"
     },
     {
      "t": "Anonymize and pseudonymize data: hashing, tokenization, suppression, generalization",
      "lesson": "pii"
     },
     {
      "t": "Build pipelines that detect and mask PII in batch and streaming",
      "lesson": "pii"
     },
     {
      "t": "Purge data to meet retention and GDPR erasure rules",
      "lesson": "erase"
     }
    ]
   },
   {
    "name": "Data Governance",
    "weight": 5,
    "topics": [
     {
      "t": "Use tags and comments to make objects discoverable",
      "lesson": "tags"
     },
     {
      "t": "Explain Unity Catalog permission inheritance",
      "lesson": "grants"
     }
    ]
   },
   {
    "name": "Debugging and Deploying",
    "weight": 10,
    "topics": [
     {
      "t": "Troubleshoot errors with Spark UI, cluster logs, system tables and query profiles",
      "lesson": "sparkui"
     },
     {
      "t": "Fix failed job runs with repair and parameter overrides",
      "lesson": "jobsflow"
     },
     {
      "t": "Deploy resources with Declarative Automation Bundles",
      "lesson": "bundle"
     },
     {
      "t": "Set up Git-based CI/CD with Databricks Git folders",
      "lesson": "jobmon"
     }
    ]
   },
   {
    "name": "Data Modeling",
    "weight": 5,
    "topics": [
     {
      "t": "Design Delta or Iceberg layouts: partitioning by grain, clustering, compaction",
      "lesson": "layout"
     },
     {
      "t": "Design dimensional models with materialized views and metric views",
      "lesson": "model"
     }
    ]
   }
  ],
  "notes": {
   "ru": "Первый в маршруте после интервью: он проверяет production data engineering, это основа для остальных экзаменов.",
   "en": "First in the route after the interview: it tests production data engineering, the base for the other exams.",
   "de": "Erste Prüfung der Route nach dem Interview: Sie prüft Data Engineering in Produktion, die Basis für die weiteren Prüfungen."
  }
 },
 {
  "id": "genai",
  "name": "Databricks Certified Generative AI Engineer Associate",
  "level": "associate",
  "order": 2,
  "status": "active",
  "examVersion": "2026-03-18",
  "questions": 45,
  "minutes": 90,
  "guideUrl": "https://www.databricks.com/sites/default/files/2026-10/databricks-certified-gen-ai-associate-exam-guide-august-2026.pdf",
  "url": "https://www.databricks.com/learn/certification/genai-engineer-associate",
  "sections": [
   {
    "name": "Design Applications",
    "weight": 14,
    "topics": [
     {
      "t": "Design a prompt that returns a specified format",
      "lesson": "prompts"
     },
     {
      "t": "Choose model tasks for a business requirement",
      "lesson": null
     },
     {
      "t": "Choose chain components for the desired inputs and outputs",
      "lesson": null
     },
     {
      "t": "Turn a business goal into AI pipeline inputs and outputs",
      "lesson": null
     },
     {
      "t": "Define and order tools for multi-stage reasoning",
      "lesson": "agents"
     },
     {
      "t": "Decide when and how to use Agent Bricks",
      "lesson": null
     }
    ]
   },
   {
    "name": "Data Preparation",
    "weight": 14,
    "topics": [
     {
      "t": "Choose a chunking strategy for document structure and model limits",
      "lesson": "ragprep"
     },
     {
      "t": "Filter out content that degrades RAG quality",
      "lesson": "ragprep"
     },
     {
      "t": "Pick a Python package to extract document content",
      "lesson": null
     },
     {
      "t": "Write chunked text into Unity Catalog Delta tables",
      "lesson": "ragprep"
     },
     {
      "t": "Identify the source documents a RAG application needs",
      "lesson": null
     },
     {
      "t": "Evaluate retrieval performance with tools and metrics",
      "lesson": "rerank"
     },
     {
      "t": "Design retrieval with advanced chunking",
      "lesson": "ragprep"
     },
     {
      "t": "Explain re-ranking in retrieval",
      "lesson": "rerank"
     }
    ]
   },
   {
    "name": "Application Development",
    "weight": 30,
    "topics": [
     {
      "t": "Select LangChain or similar tools",
      "lesson": null
     },
     {
      "t": "Assess responses for quality and safety issues",
      "lesson": "evals"
     },
     {
      "t": "Choose chunking based on model and retrieval evaluation",
      "lesson": null
     },
     {
      "t": "Augment a prompt with context from the user input",
      "lesson": null
     },
     {
      "t": "Adjust a prompt to move output from baseline to target",
      "lesson": null
     },
     {
      "t": "Implement LLM guardrails",
      "lesson": "prompts"
     },
     {
      "t": "Select an LLM by application attributes",
      "lesson": null
     },
     {
      "t": "Choose embedding context length from documents, queries and optimization goals",
      "lesson": null
     },
     {
      "t": "Pick a model from a hub or marketplace using model cards",
      "lesson": null
     },
     {
      "t": "Choose the best model from experiment metrics",
      "lesson": null
     },
     {
      "t": "Build agentic systems with MLflow and Agent Framework",
      "lesson": "agents"
     },
     {
      "t": "Compare evaluation and monitoring in the GenAI lifecycle",
      "lesson": "tracing"
     },
     {
      "t": "Let multi-agent systems retrieve data through Genie Spaces or the conversational API",
      "lesson": "multiagent"
     }
    ]
   },
   {
    "name": "Assembling and Deploying Applications",
    "weight": 22,
    "topics": [
     {
      "t": "Code a pyfunc chain with pre- and post-processing",
      "lesson": "serveagent"
     },
     {
      "t": "Control resource access from model serving endpoints",
      "lesson": "serveagent"
     },
     {
      "t": "Code a simple chain to requirements",
      "lesson": null
     },
     {
      "t": "Choose RAG basics: model flavor, embedding model, retriever, dependencies, input example, signature",
      "lesson": "serveagent"
     },
     {
      "t": "Register a model to Unity Catalog with MLflow",
      "lesson": "serveagent"
     },
     {
      "t": "Create and query a Vector Search index",
      "lesson": "aisearch"
     },
     {
      "t": "Serve an LLM application on Foundation Model APIs",
      "lesson": null
     },
     {
      "t": "Explain Vector Search concepts and components",
      "lesson": "aisearch"
     },
     {
      "t": "Use ai_query for batch inference workloads",
      "lesson": "aifn"
     },
     {
      "t": "Configure Vector Search for size, update frequency, latency and cost",
      "lesson": "aisearch"
     },
     {
      "t": "Configure a persistent store for agent memory and structured data",
      "lesson": null
     },
     {
      "t": "Apply CI/CD to indexes, prompt promotion and agent component tests",
      "lesson": null
     },
     {
      "t": "Integrate managed, external and custom MCP servers",
      "lesson": "agents"
     },
     {
      "t": "Version prompts and manage their lifecycle",
      "lesson": "prompts"
     },
     {
      "t": "Build a user interface for an agent, for example Apps or chat tools",
      "lesson": null
     }
    ]
   },
   {
    "name": "Governance",
    "weight": 8,
    "topics": [
     {
      "t": "Use masking as a guardrail for a performance goal",
      "lesson": null
     },
     {
      "t": "Choose guardrails against malicious user input",
      "lesson": "prompts"
     },
     {
      "t": "Respect licensing and legal terms of data sources",
      "lesson": null
     },
     {
      "t": "Recommend alternatives for problematic text in source data",
      "lesson": null
     }
    ]
   },
   {
    "name": "Evaluation and Monitoring",
    "weight": 12,
    "topics": [
     {
      "t": "Choose LLM size and architecture from quantitative metrics",
      "lesson": null
     },
     {
      "t": "Select metrics to monitor for an LLM deployment",
      "lesson": "tracing"
     },
     {
      "t": "Evaluate agents with MLflow scorers and tracing",
      "lesson": "evals"
     },
     {
      "t": "Assess a deployed RAG app with inference logging",
      "lesson": null
     },
     {
      "t": "Control LLM cost with Databricks features",
      "lesson": "gateway"
     },
     {
      "t": "Track a live endpoint with inference tables and Agent Monitoring",
      "lesson": "tracing"
     },
     {
      "t": "Know which judges need ground truth",
      "lesson": "evals"
     },
     {
      "t": "Use AI Gateway inference tables, usage tables and rate limits",
      "lesson": "gateway"
     },
     {
      "t": "Evaluate agents and LLMs with custom scorers",
      "lesson": "evals"
     },
     {
      "t": "Use SME feedback to improve an agent",
      "lesson": "tracing"
     }
    ]
   }
  ],
  "notes": {
   "ru": "Второй в маршруте: RAG, агенты, serving и MLflow. Это новый слой поверх знаний Data Engineer.",
   "en": "Second in the route: RAG, agents, serving and MLflow. It adds a new layer on top of data engineering.",
   "de": "Zweite Prüfung der Route: RAG, Agents, Serving und MLflow. Eine neue Schicht über dem Data Engineering."
  }
 },
 {
  "id": "ml-associate",
  "name": "Databricks Certified Machine Learning Associate",
  "level": "associate",
  "order": 3,
  "status": "active",
  "examVersion": "2026-12-09",
  "questions": 45,
  "minutes": 90,
  "guideUrl": "https://www.databricks.com/sites/default/files/2026-11/Databricks-Certified-Machine-Learning-Associate-Transition-Exam-Guide-Dec-9-2026.pdf",
  "url": "https://www.databricks.com/learn/certification/machine-learning-associate",
  "sections": [
   {
    "name": "Databricks Machine Learning",
    "weight": 36,
    "topics": [
     {
      "t": "Identify MLOps best practices",
      "lesson": "mlops"
     },
     {
      "t": "Identify advantages of ML runtimes",
      "lesson": "mlstart"
     },
     {
      "t": "Explain account-level feature tables in Unity Catalog versus workspace level",
      "lesson": null
     },
     {
      "t": "Create a feature table in Unity Catalog",
      "lesson": "features"
     },
     {
      "t": "Write data to a feature table",
      "lesson": null
     },
     {
      "t": "Train a model with feature table features",
      "lesson": "features"
     },
     {
      "t": "Score a model with feature table features",
      "lesson": "features"
     },
     {
      "t": "Compare online and offline feature tables",
      "lesson": "features"
     },
     {
      "t": "Find the best run with the MLflow Client API",
      "lesson": "mltrack"
     },
     {
      "t": "Log metrics, artifacts and models manually in an MLflow run",
      "lesson": "mltrack"
     },
     {
      "t": "Know what the MLflow UI shows",
      "lesson": null
     },
     {
      "t": "Register a model in Unity Catalog with the MLflow Client API",
      "lesson": "mltrack"
     },
     {
      "t": "Explain benefits of the Unity Catalog model registry",
      "lesson": "mltrack"
     },
     {
      "t": "Choose between promoting code and promoting models",
      "lesson": "mlops"
     },
     {
      "t": "Set or remove model tags",
      "lesson": "mlops"
     },
     {
      "t": "Promote a challenger to champion with aliases",
      "lesson": "mltrack"
     },
     {
      "t": "Compare two MLflow runs to pick a production model",
      "lesson": "mltrack"
     },
     {
      "t": "Use autologging for metrics and hyperparameters",
      "lesson": null
     }
    ]
   },
   {
    "name": "Data Processing",
    "weight": 20,
    "topics": [
     {
      "t": "Compute summary statistics with summary() or dbutils data summaries",
      "lesson": null
     },
     {
      "t": "Remove outliers by standard deviation or IQR",
      "lesson": "mlstart"
     },
     {
      "t": "Visualize categorical and continuous features",
      "lesson": null
     },
     {
      "t": "Compare two categorical or two continuous features",
      "lesson": null
     },
     {
      "t": "Compare mean, median and mode imputation",
      "lesson": "mlstart"
     },
     {
      "t": "Impute missing values",
      "lesson": "mlstart"
     },
     {
      "t": "One-hot encode categorical features",
      "lesson": null
     },
     {
      "t": "Know when one-hot encoding fits or not",
      "lesson": "mlstart"
     },
     {
      "t": "Know when a log scale transform helps",
      "lesson": null
     }
    ]
   },
   {
    "name": "Model Development",
    "weight": 31,
    "topics": [
     {
      "t": "Choose an algorithm for a scenario",
      "lesson": null
     },
     {
      "t": "Mitigate class imbalance",
      "lesson": null
     },
     {
      "t": "Compare estimators and transformers",
      "lesson": null
     },
     {
      "t": "Develop a training pipeline",
      "lesson": "mltrain"
     },
     {
      "t": "Tune with random, grid or Bayesian search",
      "lesson": "mltrain"
     },
     {
      "t": "Parallelize tuning of single-node models",
      "lesson": "mltrain"
     },
     {
      "t": "Weigh cross-validation against a train-validation split",
      "lesson": null
     },
     {
      "t": "Fit models with cross-validation",
      "lesson": "mltrain"
     },
     {
      "t": "Count models trained by grid search with cross-validation",
      "lesson": "mltrain"
     },
     {
      "t": "Use classification metrics such as F1, log loss and ROC/AUC",
      "lesson": "mlstart"
     },
     {
      "t": "Use regression metrics such as RMSE, MAE and R-squared",
      "lesson": null
     },
     {
      "t": "Choose the metric for an objective",
      "lesson": "mlstart"
     },
     {
      "t": "Exponentiate log-transformed values before evaluating or interpreting",
      "lesson": "mlstart"
     },
     {
      "t": "Assess complexity and the bias-variance tradeoff",
      "lesson": null
     },
     {
      "t": "Run distributed tuning with Optuna",
      "lesson": "mltrain"
     },
     {
      "t": "Decide whether ML fits a business problem: data, baseline, ROI",
      "lesson": null
     },
     {
      "t": "Compare compute, training time and data needs of deep and classic learning",
      "lesson": null
     },
     {
      "t": "Explain predictions with SHAP",
      "lesson": null
     },
     {
      "t": "Select features by feature importance",
      "lesson": null
     }
    ]
   },
   {
    "name": "Model Deployment and Monitoring",
    "weight": 13,
    "topics": [
     {
      "t": "Compare batch, real-time and streaming serving",
      "lesson": "serving"
     },
     {
      "t": "Deploy a custom model to an endpoint",
      "lesson": "serving"
     },
     {
      "t": "Run batch inference with pandas",
      "lesson": null
     },
     {
      "t": "Run streaming inference with Lakeflow pipelines",
      "lesson": null
     },
     {
      "t": "Deploy and query a real-time endpoint",
      "lesson": "serving"
     },
     {
      "t": "Split traffic between real-time endpoints",
      "lesson": "serving"
     },
     {
      "t": "Detect drift with Databricks Data profiling",
      "lesson": "drift"
     },
     {
      "t": "Create a custom metric",
      "lesson": null
     },
     {
      "t": "Choose deploy code or deploy model by size, training cost and organization",
      "lesson": "mlops"
     }
    ]
   }
  ],
  "notes": {
   "ru": "Третий шаг: базовый ML на Databricks перед уровнем Professional. Версия экзамена обновилась 9 декабря 2026.",
   "en": "Third step: core ML on Databricks before the Professional level. The exam version changed on 9 December 2026.",
   "de": "Dritter Schritt: ML-Grundlagen auf Databricks vor dem Professional-Niveau. Die Prüfungsversion wurde am 9. Dezember 2026 geändert."
  }
 },
 {
  "id": "ml-pro",
  "name": "Databricks Certified Machine Learning Professional",
  "level": "professional",
  "order": 4,
  "status": "active",
  "examVersion": "2025-09-30",
  "questions": 59,
  "minutes": 120,
  "guideUrl": "https://www.databricks.com/sites/default/files/2026-10/databricks-certified-machine-learning-professional-exam-guide-august.pdf",
  "url": "https://www.databricks.com/learn/certification/machine-learning-professional",
  "sections": [
   {
    "name": "Model Development",
    "weight": 44,
    "topics": [
     {
      "t": "Know when SparkML is the right choice",
      "lesson": "mltrain"
     },
     {
      "t": "Build a SparkML pipeline",
      "lesson": "mltrain"
     },
     {
      "t": "Apply the right estimator or transformer",
      "lesson": null
     },
     {
      "t": "Tune a SparkML model with MLlib",
      "lesson": "mltrain"
     },
     {
      "t": "Evaluate a SparkML model",
      "lesson": null
     },
     {
      "t": "Score a SparkML model in batch or streaming",
      "lesson": null
     },
     {
      "t": "Choose SparkML or single-node models by inference type",
      "lesson": null
     },
     {
      "t": "Scale training with SparkML and pandas function APIs or UDFs",
      "lesson": "mltrain"
     },
     {
      "t": "Tune hyperparameters with Optuna and MLflow",
      "lesson": "mltrain"
     },
     {
      "t": "Tune hyperparameters with Ray",
      "lesson": null
     },
     {
      "t": "Weigh vertical against horizontal scaling",
      "lesson": null
     },
     {
      "t": "Choose model parallelism or data parallelism",
      "lesson": null
     },
     {
      "t": "Compare Ray and Spark for distributed training",
      "lesson": null
     },
     {
      "t": "Train and score per group with the pandas Function API",
      "lesson": "mltrain"
     },
     {
      "t": "Track complex experiments with nested MLflow runs",
      "lesson": null
     },
     {
      "t": "Log custom metrics, parameters and artifacts in MLflow",
      "lesson": "mltrack"
     },
     {
      "t": "Create custom models with real-time feature engineering",
      "lesson": null
     },
     {
      "t": "Keep point-in-time correctness in feature lookups",
      "lesson": "features"
     },
     {
      "t": "Automate feature pipelines with the FeatureEngineering client",
      "lesson": null
     },
     {
      "t": "Configure online tables with the Databricks SDK",
      "lesson": "features"
     },
     {
      "t": "Ingest and process streams into real-time features",
      "lesson": null
     },
     {
      "t": "Serve on-demand features consistently in training and production",
      "lesson": "features"
     }
    ]
   },
   {
    "name": "MLOps",
    "weight": 44,
    "topics": [
     {
      "t": "Implement lifecycle pipelines in the deploy code strategy",
      "lesson": "mlops"
     },
     {
      "t": "Map Databricks features to model lifecycle activities",
      "lesson": null
     },
     {
      "t": "Unit test functions in notebooks",
      "lesson": "tests"
     },
     {
      "t": "Know unit and integration tests per environment stage",
      "lesson": "mlops"
     },
     {
      "t": "Design an integration test for an ML system",
      "lesson": "mlops"
     },
     {
      "t": "Compare ways to organize functions and unit tests",
      "lesson": "tests"
     },
     {
      "t": "Design scalable environments for ML projects",
      "lesson": "mlops"
     },
     {
      "t": "Define serving endpoints, experiments and registered models with DABs",
      "lesson": null
     },
     {
      "t": "Retrain automatically on drift or performance alerts",
      "lesson": "drift"
     },
     {
      "t": "Select the best model during automated retraining",
      "lesson": "mlops"
     },
     {
      "t": "Apply statistical drift tests in Lakehouse Monitoring",
      "lesson": "drift"
     },
     {
      "t": "Choose the table type and monitoring feature for a use case",
      "lesson": "drift"
     },
     {
      "t": "Build monitors for snapshot, time series and inference tables",
      "lesson": "drift"
     },
     {
      "t": "Identify components of a monitoring pipeline",
      "lesson": "drift"
     },
     {
      "t": "Alert when drift metrics pass thresholds",
      "lesson": "drift"
     },
     {
      "t": "Detect drift against a baseline or between time windows",
      "lesson": "drift"
     },
     {
      "t": "Track model performance over time with inference tables",
      "lesson": "drift"
     },
     {
      "t": "Define custom monitoring metrics",
      "lesson": null
     },
     {
      "t": "Evaluate metrics by granularity and feature slice",
      "lesson": "drift"
     },
     {
      "t": "Monitor endpoint health: latency, request and error rate, CPU, memory",
      "lesson": null
     }
    ]
   },
   {
    "name": "Model Deployment",
    "weight": 12,
    "topics": [
     {
      "t": "Compare blue-green and canary deployment",
      "lesson": "serving"
     },
     {
      "t": "Roll out models with Model Serving",
      "lesson": "serving"
     },
     {
      "t": "Register a custom PyFunc model with artifacts in Unity Catalog",
      "lesson": "serving"
     },
     {
      "t": "Query custom models via REST API or MLflow Deployments SDK",
      "lesson": "serving"
     },
     {
      "t": "Deploy custom models via SDK, REST API or UI",
      "lesson": "serving"
     }
    ]
   }
  ],
  "notes": {
   "ru": "Четвёртый шаг: продолжает ML Associate. Фокус: distributed training, MLOps, drift и serving.",
   "en": "Fourth step: it continues ML Associate. Focus: distributed training, MLOps, drift and serving.",
   "de": "Vierter Schritt: Fortsetzung von ML Associate. Fokus: verteiltes Training, MLOps, Drift und Serving."
  }
 },
 {
  "id": "context-engineer",
  "name": "Databricks Certified Context Engineer Associate",
  "level": "associate",
  "order": 5,
  "status": "active",
  "examVersion": "2026-07-29",
  "questions": 45,
  "minutes": 90,
  "guideUrl": "https://www.databricks.com/sites/default/files/2026-10/Databricks-Certified-Context-Engineer-Associate-Exam-Guide-August-2026.pdf",
  "url": "https://www.databricks.com/learn/certification/context-engineer-associate",
  "sections": [
   {
    "name": "Foundations of Context Engineering",
    "weight": 16,
    "topics": [
     {
      "t": "Pick the context technique that fixes a given agent failure",
      "lesson": null
     },
     {
      "t": "Reduce context pressure early: minimal tools, just-in-time retrieval, scoped results",
      "lesson": null
     },
     {
      "t": "Diagnose context poisoning, distraction, confusion and clash from a trace",
      "lesson": null
     },
     {
      "t": "Choose among Unity Catalog, Lakebase, MCP and MLflow 3 for a scenario",
      "lesson": null
     },
     {
      "t": "Find context elements that consume too much attention budget",
      "lesson": null
     },
     {
      "t": "Choose a reasoning mode within the token budget",
      "lesson": null
     },
     {
      "t": "Detect quality loss from long context and fix it",
      "lesson": null
     }
    ]
   },
   {
    "name": "System Prompt and Instruction Design",
    "weight": 9,
    "topics": [
     {
      "t": "Choose instructions, sample questions and trusted SQL for a Genie space",
      "lesson": null
     },
     {
      "t": "Select few-shot examples within a token budget",
      "lesson": null
     },
     {
      "t": "Revise a miscalibrated system prompt at low token cost",
      "lesson": null
     },
     {
      "t": "Judge whether a longer prompt is worth its cost from experiment results",
      "lesson": null
     }
    ]
   },
   {
    "name": "Knowledge Retrieval and Genie Configuration",
    "weight": 20,
    "topics": [
     {
      "t": "Improve Unity Catalog metadata that hurts agent accuracy",
      "lesson": null
     },
     {
      "t": "Curate tables, views, queries and functions into a Genie space",
      "lesson": null
     },
     {
      "t": "Diagnose and fix AI Search configuration behind poor retrieval",
      "lesson": "rerank"
     },
     {
      "t": "Design a RAG pipeline over governed documents",
      "lesson": "ragprep"
     },
     {
      "t": "Choose chunking by document structure, embedding length and query types",
      "lesson": "ragprep"
     },
     {
      "t": "Select the context an agent needs to scope and run a task",
      "lesson": null
     },
     {
      "t": "Choose up-front retrieval or just-in-time agentic retrieval",
      "lesson": null
     },
     {
      "t": "Identify retrieval failures with MLflow logs and metadata and fix them with governance",
      "lesson": null
     },
     {
      "t": "Restrict agent retrieval to authoritative data assets",
      "lesson": null
     }
    ]
   },
   {
    "name": "Memory Architecture with Lakebase and MLflow",
    "weight": 18,
    "topics": [
     {
      "t": "Fix a mismatch between memory type and information need",
      "lesson": "agents"
     },
     {
      "t": "Know when a Delta-backed state object beats an in-context scratchpad",
      "lesson": null
     },
     {
      "t": "Choose AI Search or structured queries to read Lakebase memory",
      "lesson": null
     },
     {
      "t": "Pick the most reliable context configuration from MLflow 3 runs",
      "lesson": null
     },
     {
      "t": "Weigh static against dynamic retrieval from Lakebase",
      "lesson": null
     },
     {
      "t": "Diagnose over-retrieval and under-retrieval in memory",
      "lesson": null
     },
     {
      "t": "Configure durable cross-session memory on Lakebase",
      "lesson": null
     },
     {
      "t": "Resolve user intent before context retrieval",
      "lesson": null
     }
    ]
   },
   {
    "name": "Tool Design, MCP, and Agent Context",
    "weight": 13,
    "topics": [
     {
      "t": "Apply staged tool discovery for MCP to save tokens",
      "lesson": null
     },
     {
      "t": "Fix overlapping MCP tool descriptions",
      "lesson": "agents"
     },
     {
      "t": "Explain how progressive disclosure limits tool context",
      "lesson": null
     },
     {
      "t": "Decide which old tool outputs to clear",
      "lesson": null
     },
     {
      "t": "Choose the right Unity Catalog tool for a task",
      "lesson": "agents"
     },
     {
      "t": "Package rarely used instructions as Agent Skills",
      "lesson": null
     }
    ]
   },
   {
    "name": "Context Compression and Compaction",
    "weight": 11,
    "topics": [
     {
      "t": "Repair a compaction prompt that dropped needed information",
      "lesson": null
     },
     {
      "t": "Tune a compaction prompt for recall first, then precision",
      "lesson": null
     },
     {
      "t": "Decide whether simple trimming rules are enough",
      "lesson": null
     },
     {
      "t": "Identify content safe to remove in compaction",
      "lesson": null
     },
     {
      "t": "Weigh aggressive against conservative compaction",
      "lesson": null
     }
    ]
   },
   {
    "name": "Multi-Agent and Long-Horizon Task Design",
    "weight": 13,
    "topics": [
     {
      "t": "Diagnose multi-agent failures from too little shared context",
      "lesson": "multiagent"
     },
     {
      "t": "Fix sub-agents that get task messages instead of needed history",
      "lesson": "multiagent"
     },
     {
      "t": "Change context propagation to prevent conflicting outputs",
      "lesson": "multiagent"
     },
     {
      "t": "Reduce orchestrator context through better sub-agent outputs",
      "lesson": null
     },
     {
      "t": "Diagnose wrong agent boundaries",
      "lesson": null
     },
     {
      "t": "Replace a mismatched long-horizon strategy",
      "lesson": null
     }
    ]
   }
  ],
  "notes": {
   "ru": "Новый экзамен про контекст агентов. Логично сдавать после Generative AI Engineer: темы пересекаются.",
   "en": "A new exam about agent context. It fits after Generative AI Engineer because the topics overlap.",
   "de": "Eine neue Prüfung zum Kontext von Agents. Sie passt nach Generative AI Engineer, weil sich die Themen überschneiden."
  }
 },
 {
  "id": "data-analyst",
  "name": "Databricks Certified Data Analyst Associate",
  "level": "associate",
  "order": 6,
  "status": "active",
  "examVersion": "2026-10-19",
  "questions": 45,
  "minutes": 90,
  "guideUrl": "https://www.databricks.com/sites/default/files/2026-10/Databricks-Certified-Data-Analyst-Associate-Exam-Guide-August-2026.pdf",
  "url": "https://www.databricks.com/learn/certification/data-analyst-associate",
  "sections": [
   {
    "name": "Understanding of Databricks Data Intelligence Platform",
    "weight": 11,
    "topics": [
     {
      "t": "Describe core platform components",
      "lesson": null
     },
     {
      "t": "Understand catalogs, tables, access, views, certification, metric views and lineage in Catalog Explorer",
      "lesson": null
     },
     {
      "t": "Describe Databricks Marketplace",
      "lesson": null
     }
    ]
   },
   {
    "name": "Managing Data",
    "weight": 8,
    "topics": [
     {
      "t": "Discover and manage certified datasets in Unity Catalog",
      "lesson": null
     },
     {
      "t": "Tag assets with governed tags and view lineage",
      "lesson": "tags"
     },
     {
      "t": "Clean invalid and missing data in SQL",
      "lesson": null
     }
    ]
   },
   {
    "name": "Importing Data",
    "weight": 5,
    "topics": [
     {
      "t": "Choose ingestion: S3, sharing, APIs, Auto Loader, Lakeflow Connect, Marketplace",
      "lesson": null
     },
     {
      "t": "Upload a file in the workspace UI",
      "lesson": null
     }
    ]
   },
   {
    "name": "Executing queries using Databricks SQL and SQL Warehouses",
    "weight": 20,
    "topics": [
     {
      "t": "Use Genie Code to write and debug queries",
      "lesson": null
     },
     {
      "t": "Explain the role of a SQL warehouse",
      "lesson": null
     },
     {
      "t": "Join Delta tables with a federated source",
      "lesson": "fed"
     },
     {
      "t": "Use materialized views and know when to use streaming tables or dynamic views",
      "lesson": "stmv"
     },
     {
      "t": "Compute aggregates and summary statistics",
      "lesson": "windows"
     },
     {
      "t": "Combine tables with joins and set operations",
      "lesson": null
     },
     {
      "t": "Sort and filter tables",
      "lesson": null
     },
     {
      "t": "Create managed and external tables from several sources",
      "lesson": null
     },
     {
      "t": "Query history with Delta time travel",
      "lesson": null
     }
    ]
   },
   {
    "name": "Analyzing Queries",
    "weight": 15,
    "topics": [
     {
      "t": "Explain Photon features and workloads",
      "lesson": null
     },
     {
      "t": "Find slow queries with query insights and the profiler",
      "lesson": "prof"
     },
     {
      "t": "Audit and compare history with Delta Lake",
      "lesson": null
     },
     {
      "t": "Use query history and caching to lower latency",
      "lesson": "cache"
     },
     {
      "t": "Decide when to use Predictive Optimization and automatic Liquid Clustering",
      "lesson": "po"
     },
     {
      "t": "Fix a query to get the desired result",
      "lesson": null
     }
    ]
   },
   {
    "name": "Working with Dashboards and Visualizations",
    "weight": 16,
    "topics": [
     {
      "t": "Build AI/BI dashboards with pages, datasets and widgets",
      "lesson": null
     },
     {
      "t": "Create visualizations in notebooks and SQL editor",
      "lesson": null
     },
     {
      "t": "Define and test query and dashboard parameters",
      "lesson": null
     },
     {
      "t": "Share and embed dashboards with permissions",
      "lesson": null
     },
     {
      "t": "Schedule dashboard refresh",
      "lesson": null
     },
     {
      "t": "Configure an alert with threshold and destination",
      "lesson": null
     },
     {
      "t": "Choose an effective visualization type",
      "lesson": null
     }
    ]
   },
   {
    "name": "Developing, Sharing, and Maintaining AI/BI Genie Agents",
    "weight": 12,
    "topics": [
     {
      "t": "Describe Genie Agents and their components",
      "lesson": "multiagent"
     },
     {
      "t": "Create a Genie Agent with sample questions, instructions, warehouse, datasets and trusted assets",
      "lesson": null
     },
     {
      "t": "Assign permissions and distribute Genie Agents",
      "lesson": null
     },
     {
      "t": "Improve Genie Agents with feedback, benchmarks and metadata",
      "lesson": null
     }
    ]
   },
   {
    "name": "Data Modeling with Databricks SQL",
    "weight": 5,
    "topics": [
     {
      "t": "Apply star, snowflake and data vault modeling",
      "lesson": "model"
     },
     {
      "t": "Map models to the medallion architecture",
      "lesson": null
     }
    ]
   },
   {
    "name": "Securing Data",
    "weight": 8,
    "topics": [
     {
      "t": "Secure objects with Unity Catalog roles and sharing settings",
      "lesson": "grants"
     },
     {
      "t": "Explain the three-level namespace",
      "lesson": null
     },
     {
      "t": "Protect data through ownership and PII handling",
      "lesson": "pii"
     }
    ]
   }
  ],
  "notes": {
   "ru": "После инженерных и AI экзаменов: фокус на Databricks SQL, AI/BI Dashboards и Genie.",
   "en": "After the engineering and AI exams: the focus is Databricks SQL, AI/BI dashboards and Genie.",
   "de": "Nach den Engineering- und AI-Prüfungen: Fokus auf Databricks SQL, AI/BI Dashboards und Genie."
  }
 },
 {
  "id": "spark-developer",
  "name": "Databricks Certified Associate Developer for Apache Spark",
  "level": "associate",
  "order": 7,
  "status": "active",
  "examVersion": "2026-10-08",
  "questions": 45,
  "minutes": 90,
  "guideUrl": "https://www.databricks.com/sites/default/files/2026-10/databricks-certified-associate-developer-apache-spark-exam-guide-august-2026.pdf",
  "url": "https://www.databricks.com/learn/certification/apache-spark-developer-associate",
  "sections": [
   {
    "name": "Apache Spark Architecture and Components",
    "weight": 20,
    "topics": [
     {
      "t": "Identify advantages and challenges of Spark",
      "lesson": null
     },
     {
      "t": "Explain cluster, driver, executors, cores and memory",
      "lesson": "jvm"
     },
     {
      "t": "Describe DataFrame and Dataset, SparkSession, caching, storage levels and garbage collection",
      "lesson": null
     },
     {
      "t": "Explain the execution hierarchy",
      "lesson": null
     },
     {
      "t": "Configure partitioning and shuffles",
      "lesson": null
     },
     {
      "t": "Explain actions, transformations and lazy evaluation",
      "lesson": null
     },
     {
      "t": "Identify Spark modules",
      "lesson": null
     }
    ]
   },
   {
    "name": "Using Spark SQL",
    "weight": 20,
    "topics": [
     {
      "t": "Read and write JDBC and file sources, with overwrite and partitioning",
      "lesson": null
     },
     {
      "t": "Query files directly and use save modes",
      "lesson": null
     },
     {
      "t": "Save persistent tables with sorting and partitioning",
      "lesson": null
     },
     {
      "t": "Register DataFrames as temporary views",
      "lesson": null
     }
    ]
   },
   {
    "name": "Developing Apache Spark DataFrame/DataSet API Applications",
    "weight": 30,
    "topics": [
     {
      "t": "Change columns and rows, filter and explode arrays",
      "lesson": null
     },
     {
      "t": "Deduplicate and validate data",
      "lesson": "windows"
     },
     {
      "t": "Aggregate with count, approximate distinct count, mean and summary",
      "lesson": null
     },
     {
      "t": "Work with dates and Unix time",
      "lesson": null
     },
     {
      "t": "Combine DataFrames with joins and unions",
      "lesson": null
     },
     {
      "t": "Read and write DataFrames with schemas",
      "lesson": null
     },
     {
      "t": "Sort, iterate, print schemas and convert to collections",
      "lesson": null
     },
     {
      "t": "Create UDFs, including stateful ones with state stores",
      "lesson": null
     },
     {
      "t": "Use broadcast variables and accumulators",
      "lesson": null
     },
     {
      "t": "Explain broadcast joins",
      "lesson": "joins"
     }
    ]
   },
   {
    "name": "Troubleshooting and Tuning",
    "weight": 10,
    "topics": [
     {
      "t": "Tune partitioning, skew and shuffle to use the cluster well",
      "lesson": "joins"
     },
     {
      "t": "Describe Adaptive Query Execution",
      "lesson": "joins"
     },
     {
      "t": "Use driver and executor logs to diagnose memory and utilization problems",
      "lesson": "sparkui"
     }
    ]
   },
   {
    "name": "Structured Streaming",
    "weight": 10,
    "topics": [
     {
      "t": "Explain micro-batches, exactly-once and fault tolerance",
      "lesson": null
     },
     {
      "t": "Write streaming DataFrames with output modes and sinks",
      "lesson": null
     },
     {
      "t": "Select, project, window and aggregate streams",
      "lesson": "state"
     },
     {
      "t": "Deduplicate streams with and without watermark",
      "lesson": "state"
     }
    ]
   },
   {
    "name": "Using Spark Connect to Deploy Applications",
    "weight": 5,
    "topics": [
     {
      "t": "Describe Spark Connect",
      "lesson": null
     },
     {
      "t": "Describe client, cluster and local deployment modes",
      "lesson": null
     }
    ]
   },
   {
    "name": "Using Pandas API on Spark",
    "weight": 5,
    "topics": [
     {
      "t": "Explain benefits of the pandas API on Spark",
      "lesson": null
     },
     {
      "t": "Create and call a pandas UDF",
      "lesson": "udfs"
     }
    ]
   }
  ],
  "notes": {
   "ru": "Ближе к концу маршрута: DataFrame API на Python. Часть тем уже закрывают Data Engineer экзамены.",
   "en": "Late in the route: the DataFrame API in Python. Data engineering exams already cover part of it.",
   "de": "Spät in der Route: die DataFrame API in Python. Die Data-Engineering-Prüfungen decken einen Teil bereits ab."
  }
 },
 {
  "id": "de-associate",
  "name": "Databricks Certified Data Engineer Associate",
  "level": "associate",
  "order": 8,
  "status": "active",
  "examVersion": "2026-08-06",
  "questions": 45,
  "minutes": 90,
  "guideUrl": "https://www.databricks.com/sites/default/files/2026-10/Databricks-Certified-Data-Engineer-Associate-Exam-Guide-August-2026.pdf",
  "url": "https://www.databricks.com/learn/certification/data-engineer-associate",
  "sections": [
   {
    "name": "Databricks Intelligence Platform",
    "weight": 6,
    "topics": [
     {
      "t": "Understand architecture, Delta Lake and Unity Catalog",
      "lesson": "acid"
     },
     {
      "t": "Choose compute by characteristics, limits and cost model",
      "lesson": null
     }
    ]
   },
   {
    "name": "Data Ingestion and Loading",
    "weight": 21,
    "topics": [
     {
      "t": "Explain batch, streaming and incremental ingestion, including Lakeflow Connect connectors",
      "lesson": "lfc"
     },
     {
      "t": "Load files incrementally with COPY INTO",
      "lesson": null
     },
     {
      "t": "Use Auto Loader with schema enforcement and evolution",
      "lesson": "autol"
     },
     {
      "t": "Configure Lakeflow Connect for enterprise sources",
      "lesson": "lfc"
     },
     {
      "t": "Load data with JDBC/ODBC or REST clients from notebooks",
      "lesson": null
     },
     {
      "t": "Choose between Auto Loader, Lakeflow Connect, partner connectors and others",
      "lesson": null
     },
     {
      "t": "Ingest JSON and nested data through managed connectors",
      "lesson": null
     }
    ]
   },
   {
    "name": "Data Transformation and Modeling",
    "weight": 22,
    "topics": [
     {
      "t": "Clean bronze data into silver with PySpark or SQL",
      "lesson": null
     },
     {
      "t": "Combine DataFrames with joins and unions",
      "lesson": "joins"
     },
     {
      "t": "Reshape columns and rows, explode arrays",
      "lesson": null
     },
     {
      "t": "Deduplicate and aggregate",
      "lesson": "windows"
     },
     {
      "t": "Use basic Spark tuning parameters and measure the effect",
      "lesson": null
     },
     {
      "t": "Build gold objects: materialized views, views, streaming tables, tables",
      "lesson": "stmv"
     },
     {
      "t": "Apply data quality checks",
      "lesson": "expect"
     }
    ]
   },
   {
    "name": "Working with Lakeflow Jobs",
    "weight": 16,
    "topics": [
     {
      "t": "Add retries, branching and loops",
      "lesson": "jobsflow"
     },
     {
      "t": "Configure task types and dependencies",
      "lesson": null
     },
     {
      "t": "Schedule with time, file arrival and table update triggers",
      "lesson": null
     },
     {
      "t": "Choose time-based or data-driven triggers",
      "lesson": null
     }
    ]
   },
   {
    "name": "Implementing CI/CD",
    "weight": 10,
    "topics": [
     {
      "t": "Work with branches, commits and pull requests in Git folders",
      "lesson": null
     },
     {
      "t": "Use bundle variables and overrides per target",
      "lesson": "bundle"
     },
     {
      "t": "Deploy bundles to dev, test and prod",
      "lesson": "bundle"
     },
     {
      "t": "Validate and deploy with the Databricks CLI",
      "lesson": "bundle"
     }
    ]
   },
   {
    "name": "Troubleshooting, Monitoring, and Optimization",
    "weight": 10,
    "topics": [
     {
      "t": "Compare job run history to baselines",
      "lesson": null
     },
     {
      "t": "Read job status, task graph, run times and failure rates",
      "lesson": null
     },
     {
      "t": "Find skew, shuffle and spill in the Spark UI",
      "lesson": "sparkui"
     },
     {
      "t": "Understand Liquid Clustering and Predictive Optimization",
      "lesson": "layout"
     },
     {
      "t": "Diagnose cluster startup, library and out-of-memory problems",
      "lesson": null
     }
    ]
   },
   {
    "name": "Governance and Security",
    "weight": 15,
    "topics": [
     {
      "t": "Create and convert managed and external tables",
      "lesson": null
     },
     {
      "t": "GRANT, REVOKE and DENY to principals",
      "lesson": "grants"
     },
     {
      "t": "Restrict data with column masks and row filters",
      "lesson": "abac"
     },
     {
      "t": "Use ABAC policies for central masking and filtering",
      "lesson": "abac"
     }
    ]
   }
  ],
  "notes": {
   "ru": "Входной уровень data engineering. Professional идёт глубже, поэтому маршрут начинается с него. Для держателей сертификата есть отдельный renewal exam: 25 вопросов, 60 минут: https://www.databricks.com/learn/certification/data-engineering-associate-renewal",
   "en": "Entry level of data engineering. Professional goes deeper, so the route starts there. Holders can take a separate renewal exam: 25 questions, 60 minutes: https://www.databricks.com/learn/certification/data-engineering-associate-renewal",
   "de": "Einstiegsniveau im Data Engineering. Professional geht tiefer, darum beginnt die Route dort. Zertifikatsinhaber können eine separate Renewal-Prüfung ablegen: 25 Fragen, 60 Minuten: https://www.databricks.com/learn/certification/data-engineering-associate-renewal"
  }
 }
];
