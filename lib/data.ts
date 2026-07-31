export const about = {
  paragraph:
    "I'm a results-driven Data Engineer with close to 5 years of experience designing cloud-native data platforms using Python, SQL, Snowflake, AWS, Azure, Databricks, and Spark. I specialize in migrating enterprise data into Snowflake, building scalable ETL pipelines, and implementing data governance, CI/CD, and production support for global teams.",
  highlights: [
    "Data Engineering · Python, SQL, PySpark",
    "Cloud · AWS, Azure, Databricks, Snowflake",
    "Big Data · Spark, Kafka, Hadoop, Airflow",
    "MS Information Systems, George Mason University",
  ],
};

export const experience = [
  {
    duration: "Nov 2024 – Present",
    role: "Data Engineer",
    company: "Blue Cross Blue Shield Association",
    technologies: ["AWS", "Snowflake", "PySpark", "Airflow"],
    points: [
      "Migrated enterprise data from Oracle, Salesforce, SQL Server, and third-party APIs into Snowflake using Python, PySpark, AWS Glue, Lambda, and Snowpipe — cut pipeline execution time by 80%.",
      "Built automated data quality, reconciliation, and anomaly detection frameworks using Python and SnowSQL — raised SLA compliance from 92% to 99.5%, cut reporting errors by 40%.",
    ],
  },
  {
    duration: "Aug 2024 – Oct 2024",
    role: "Data Engineer",
    company: "Cognizant Technologies",
    technologies: ["Python", "AWS Glue", "S3", "Redshift"],
    points: [
      "Developed scalable ETL pipelines using Python, AWS Glue, S3, Snowflake, and Redshift, automating enterprise reporting workflows — reduced pipeline runtime by 30%.",
      "Built monitoring, reconciliation, and CloudWatch alerting frameworks to proactively identify pipeline failures — improved production reliability by 35%.",
    ],
  },
  {
    duration: "Aug 2019 – Jul 2022",
    role: "Data Engineer",
    company: "L&T Technology Services",
    technologies: ["Azure", "Databricks", "Kafka", "PySpark"],
    points: [
      "Migrated enterprise workloads from legacy relational databases into Azure Databricks and Synapse using Python, PySpark, Azure Data Factory, and ADLS Gen2, enabling scalable cloud analytics.",
      "Designed dimensional models and optimized SQL workloads in Azure Synapse — improved query performance by 35%, reduced compute costs by 25%.",
    ],
  },
] as const;

export const projects = [
  {
    title: "Real-Time Product Analytics Platform",
    category: "Streaming & Real-Time Analytics",
    challenge:
      "Business teams needed sub-minute analytics from 10M+ daily events across multiple sources, with no reliable way to handle late-arriving data.",
    solution:
      "Built a medallion architecture (Bronze/Silver/Gold) with Kafka, Spark Structured Streaming, and Airflow, orchestrating incremental ETL with automated data-quality validation.",
    impact: ["10M+ streaming events processed daily", "99%+ data completeness delivered"],
  },
  {
    title: "Metadata-Driven Data Platform",
    category: "Platform Engineering & Governance",
    challenge:
      "Onboarding a new data source required manual pipeline configuration each time, slowing delivery and creating inconsistent governance.",
    solution:
      "Engineered a metadata-driven ETL framework in Python/Airflow/Snowflake that auto-generates ingestion pipelines with schema validation and lineage tracking.",
    impact: ["60% faster source onboarding", "40% less engineering effort per pipeline"],
  },
] as const;

export const techStack = [
  {
    category: "Data Warehousing",
    items: [
      { label: "Snowflake", initials: "SF", color: "#29B5E8" },
      { label: "Redshift", initials: "RS", color: "#8C4FFF" },
      { label: "PostgreSQL", initials: "PG", color: "#336791" },
      { label: "DynamoDB", initials: "DY", color: "#4053D6" },
    ],
  },
  {
    category: "Big Data & Streaming",
    items: [
      { label: "Apache Spark", initials: "SP", color: "#E25A1C" },
      { label: "Kafka", initials: "KF", color: "#ECECEC" },
      { label: "Hadoop", initials: "HD", color: "#66CCFF" },
      { label: "Airflow", initials: "AF", color: "#017CEE" },
    ],
  },
  {
    category: "Cloud Platforms",
    items: [
      { label: "AWS", initials: "AWS", color: "#FF9900" },
      { label: "Azure", initials: "AZ", color: "#0078D4" },
      { label: "Databricks", initials: "DB", color: "#FF3621" },
      { label: "Docker", initials: "DK", color: "#2496ED" },
      { label: "Kubernetes", initials: "K8", color: "#326CE5" },
    ],
  },
  {
    category: "Languages & Tooling",
    items: [
      { label: "Python", initials: "PY", color: "#3776AB" },
      { label: "SQL", initials: "SQL", color: "#00618A" },
      { label: "Git", initials: "GIT", color: "#F05032" },
      { label: "Jenkins", initials: "JK", color: "#D24939" },
      { label: "Terraform", initials: "TF", color: "#7B42BC" },
    ],
  },
  {
    category: "Visualization",
    items: [
      { label: "Power BI", initials: "BI", color: "#F2C811" },
      { label: "Tableau", initials: "TB", color: "#E97627" },
      { label: "QuickSight", initials: "QS", color: "#759C3E" },
    ],
  },
] as const;

export const proficiency = [
  {
    group: "Data Modeling & Architecture",
    items: [
      { skill: "Dimensional & Star Schema Design", level: "Expert" },
      { skill: "Data Warehousing (Snowflake)", level: "Expert" },
      { skill: "Lakehouse & Delta Lake Patterns", level: "Advanced" },
    ],
  },
  {
    group: "Pipeline & ETL/ELT Design",
    items: [
      { skill: "Batch & Streaming Pipelines", level: "Expert" },
      { skill: "PySpark & Distributed Processing", level: "Advanced" },
      { skill: "Workflow Orchestration (Airflow)", level: "Advanced" },
    ],
  },
  {
    group: "Data Quality & Governance",
    items: [
      { skill: "Validation & Reconciliation Frameworks", level: "Expert" },
      { skill: "Data Lineage & Cataloging", level: "Advanced" },
      { skill: "Compliance & Access Controls", level: "Proficient" },
    ],
  },
  {
    group: "Cloud & Platform Engineering",
    items: [
      { skill: "AWS Architecture (Glue, Lambda, S3)", level: "Expert" },
      { skill: "Azure & Databricks", level: "Advanced" },
      { skill: "CI/CD & Infrastructure as Code", level: "Advanced" },
    ],
  },
  {
    group: "Production Support & RCA",
    items: [
      { skill: "Monitoring & Alerting", level: "Expert" },
      { skill: "Root Cause Analysis", level: "Advanced" },
      { skill: "On-Call Incident Response", level: "Advanced" },
    ],
  },
  {
    group: "Analytics Enablement",
    items: [
      { skill: "SQL & Ad-Hoc Analysis", level: "Expert" },
      { skill: "Power BI / Tableau", level: "Advanced" },
    ],
  },
] as const;

export const education = [
  {
    degree: "M.S., Information Systems",
    school: "George Mason University, Virginia, USA",
    years: "Aug 2022 — May 2024",
    note: "Graduate Teaching Assistant, 2023 — 2024",
  },
  {
    degree: "B.Tech, Computer Science",
    school: "Jawaharlal Nehru Technological University, Hyderabad, India",
    years: "Aug 2015 — May 2019",
  },
] as const;

export const contact = {
  email: "rvaijayanthi12@outlook.com",
  linkedin: "https://linkedin.com/in/vaijayanthi-raya/",
  github: "https://github.com/Vaijayanthi-Raya",
};
