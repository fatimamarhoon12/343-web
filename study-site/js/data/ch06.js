/* Module 6: Computing (Database Services) */
CHAPTERS.push({
  id: 6,
  short: 'Database Services',
  title: 'Computing (Database Services)',
  titleAr: 'خدمات قواعد البيانات (RDS · Aurora · DynamoDB · DMS)',
  icon: '🗄️',
  color: '#ef4444',
  objectives: [
    'Differentiate the managed database services offered by AWS and their recommended use.',
    'Identify factors to consider when selecting a database (engine and workloads).',
    'Explain Amazon RDS, Amazon Aurora and Amazon DynamoDB and their benefits.',
    'Explain AWS Database Migration Service (DMS) and the AWS Schema Conversion Tool (SCT).'
  ],
  overview: 'Managed databases simplify and automate operational tasks such as backups, patching and failover. This module compares SQL and NoSQL, maps each AWS database service to its use case, and dives into Amazon RDS, Amazon Aurora, Amazon DynamoDB, and migrating databases with AWS DMS and SCT.',
  overviewAr: 'قواعد البيانات المُدارة توفر عليك شغل كثير (نسخ احتياطي، تحديثات، تحويل عند العطل). نقارن بين <span class="en">SQL</span> و <span class="en">NoSQL</span>، ونعرف أي خدمة تناسب أي استخدام، ونتعمق في <span class="en">RDS</span> و <span class="en">Aurora</span> و <span class="en">DynamoDB</span>، وكيف ننقل قواعد البيانات بـ <span class="en">DMS</span> و <span class="en">SCT</span>.',

  sections: [
    {
      id: 'options',
      title: 'AWS database options: SQL vs NoSQL',
      body: `
${H.tbl(['', 'SQL (relational)', 'NoSQL (non-relational)'], [
  ['Data storage', 'Rows and columns', 'Key-value (documents, graphs, etc.)'],
  ['Schemas', '<b>Fixed</b>', '<b>Dynamic</b>'],
  ['Querying', 'Uses SQL', 'Focuses on collections of documents'],
  ['Scalability', '<b>Vertical</b> (bigger server)', '<b>Horizontal</b> (more servers)']
])}
${H.ex('SQL row: <code>ISBN 9182932465265 | Cloud Computing Concepts | Wilson, Joe | Paperback</code>.<br>NoSQL item: <code>{ "ISBN": 9182932465265, "Title": "Cloud Computing Concepts", "Author": "Wilson, Joe", "Format": "Paperback" }</code>')}
<p>AWS options: <b>Relational / SQL</b> — Amazon RDS, Amazon Aurora, Amazon Redshift (data warehouse). <b>NoSQL</b> — Amazon DynamoDB, Amazon Neptune (graph), Amazon ElastiCache (in-memory cache).</p>
${H.ar('• <b>SQL</b>: جداول بصفوف وأعمدة، مخطط ثابت، نتوسع <b>عمودياً</b> (سيرفر أقوى).<br>• <b>NoSQL</b>: مفتاح-قيمة أو مستندات، مخطط مرن، نتوسع <b>أفقياً</b> (سيرفرات أكثر).')}
`
    },
    {
      id: 'choosing',
      title: 'Choosing a database service',
      body: `
<p>Choose an engine based on its <b>purpose</b> and the <b>application’s needs</b>. Workload factors to consider: <b>structure, size, compute, cost, access patterns, performance</b>.</p>
${H.tbl(['If you need…', 'Type', 'Consider'], [
  ['Managed relational DB with a choice of 6 popular engines', 'Relational', '<b>Amazon RDS</b>'],
  ['MySQL/PostgreSQL-compatible relational DB built for the cloud', 'Relational', '<b>Amazon Aurora</b>'],
  ['Fully managed NoSQL database', 'NoSQL', '<b>Amazon DynamoDB</b>'],
  ['Managed graph database', 'NoSQL', '<b>Amazon Neptune</b>'],
  ['Managed Redis key-value store (in-memory)', 'NoSQL', '<b>Amazon ElastiCache</b>'],
  ['Columnar storage SQL data warehouse', 'Relational', '<b>Amazon Redshift</b>']
])}
${H.tbl(['Service', 'Best used for'], [
  ['RDS / Aurora', 'Transactional apps: ERP, CRM, e-commerce (Aurora: open source compatible, high performance, low cost).'],
  ['Redshift', 'Analytics and reporting on terabyte- to exabyte-scale data.'],
  ['ElastiCache', 'Real-time, <b>sub-millisecond</b> latency: gaming leaderboards, chat, streaming, IoT.'],
  ['Neptune', 'Highly connected data: social feeds, recommendations, <b>fraud detection</b>.'],
  ['DynamoDB', 'Internet-scale apps: hospitality, dating, ride sharing — structured and unstructured data.']
])}
${H.tip('Unsupported database engines or versions can be hosted yourself on <b>Amazon EC2</b>.')}
${H.ex('<b>Module 6 scenario:</b> A FinTech bank wants to <b>graph connected data</b> about customers’ financial behaviors. ✅ <b>Amazon Neptune</b> (graph database).', 'Exam scenario — سيناريو امتحان')}
${H.ar('اختار قاعدة البيانات حسب استخدامها:<br>• معاملات (متجر، ERP) ← <span class="en">RDS / Aurora</span><br>• تحليلات وتقارير ضخمة ← <span class="en">Redshift</span><br>• سرعة أقل من ملّي ثانية (كاش، لوحة صدارة) ← <span class="en">ElastiCache</span><br>• بيانات مترابطة (علاقات، كشف احتيال) ← <span class="en">Neptune</span><br>• تطبيقات بحجم الإنترنت ← <span class="en">DynamoDB</span>')}
`
    },
    {
      id: 'rds',
      title: 'Amazon RDS: engines, instances and backups',
      body: `
<p><b>Amazon Relational Database Service (RDS)</b> is a managed relational database supporting six engines: <b>Amazon Aurora, MySQL, SQL Server, PostgreSQL, MariaDB, Oracle</b>.</p>
${H.tbl(['DB instance class (compute)', 'DB instance storage'], [
  ['CPU, memory, network performance', 'Magnetic · General Purpose (SSD) · Provisioned IOPS']
])}
${H.h('Backups')}
${H.ul([
  '<b>Automatic:</b> creates automated backups (a full daily snapshot + transaction logs) during the backup window, kept for the retention period. First snapshot is full; later ones are incremental.',
  '<b>Manual:</b> creates a storage volume snapshot of your DB instance whenever you want.'
])}
${H.code(`aws rds create-db-snapshot --db-instance-identifier mytestdb --db-snapshot-identifier mydbsnapshot
aws rds restore-db-instance-from-db-snapshot --db-instance-identifier mytestdb-new --db-snapshot-identifier mydbsnapshot
aws rds copy-db-snapshot --source-db-snapshot-identifier mydbsnapshot --target-db-snapshot-identifier mydbsnapshot-copy --copy-tags
aws rds delete-db-snapshot --db-snapshot-identifier mydbsnapshot`)}
${H.h('Six benefits of RDS')}
${H.cards([['Available & durable', ''], ['Easy to administer', ''], ['Highly scalable', ''], ['Inexpensive', ''], ['Fast', ''], ['Secure', '']])}
${H.ar('<span class="en">RDS</span> قاعدة بيانات علائقية مُدارة تدعم 6 محركات. نختار <b>Instance class</b> (المعالج والذاكرة) ونوع التخزين. النسخ الاحتياطي نوعين: <b>تلقائي</b> (snapshot يومي + سجلات المعاملات) و <b>يدوي</b> (snapshot وقت ما تبغى). لاحظ أوامر <span class="en">CLI</span>: إنشاء، استرجاع، نسخ، حذف snapshot.')}
`
    },
    {
      id: 'rds-ha',
      title: 'RDS high availability (Multi-AZ) and scaling (read replicas)',
      body: `
${H.h('Multi-AZ deployment')}
<p>A <b>primary</b> DB instance in AZ 1 is <b>synchronously replicated</b> to a <b>standby</b> instance in AZ 2 (both in private subnets). If the primary fails, RDS performs an automatic <b>failover</b> to the standby.</p>
${H.h('Scaling RDS')}
${H.ul([
  '<b>Instance class</b> — change it to increase compute and memory (vertical scaling).',
  '<b>Storage capacity</b> — scale storage for existing instances.',
  '<b>Read replicas</b> — <b>asynchronous</b> replication; offload <b>read</b> workloads (the primary handles read/write).'
])}
${H.tbl(['', 'Multi-AZ standby', 'Read replica'], [
  ['Purpose', 'High availability / failover', 'Read scaling / performance'],
  ['Replication', '<b>Synchronous</b>', '<b>Asynchronous</b>'],
  ['Serves traffic?', 'No (until failover)', 'Yes — read-only queries']
])}
${H.ar('• <b>Multi-AZ</b>: نسخة احتياطية <span class="en">(Standby)</span> في AZ ثانية بنسخ <b>متزامن</b>، ولو تعطل الأساسي يتحول عليها تلقائياً ← للتوافرية.<br>• <b>Read replica</b>: نسخة للقراءة بنسخ <b>غير متزامن</b> ← لتوزيع حمل القراءة.')}
${H.tip('Synchronous = Multi-AZ standby (availability). Asynchronous = read replica (read performance).')}
`
    },
    {
      id: 'aurora',
      title: 'Amazon Aurora',
      body: `
<p><b>Amazon Aurora</b> is a <b>MySQL- and PostgreSQL-compatible</b> relational database that combines the performance and availability of high-end commercial databases with the simplicity and cost-effectiveness of open source databases.</p>
${H.cards([['Fast and available', ''], ['Simple', ''], ['Compatible', 'MySQL / PostgreSQL'], ['Pay-as-you-go', ''], ['Managed service', '']])}
${H.h('High availability architecture')}
<p>An Aurora <b>DB cluster</b> has one <b>primary instance</b> (writes and reads) and up to several <b>Aurora replicas</b> (reads), spread across <b>three Availability Zones</b>. They all share one <b>cluster volume</b> that keeps <b>data copies in each of the 3 AZs</b>.</p>
${H.ar('<span class="en">Aurora</span> قاعدة بيانات من AWS متوافقة مع <span class="en">MySQL</span> و <span class="en">PostgreSQL</span>، بأداء قواعد البيانات التجارية الغالية وبسعر المفتوحة المصدر. البيانات محفوظة في <b>Cluster volume</b> بنسخ موزعة على <b>3 AZs</b>، والـ <span class="en">Primary</span> للكتابة والـ <span class="en">Replicas</span> للقراءة.')}
`
    },
    {
      id: 'dynamodb',
      title: 'Amazon DynamoDB',
      body: `
<p><b>DynamoDB</b> is a fast, highly scalable <b>non-relational (NoSQL)</b> database service. Benefits: <b>fully managed, low-latency queries, fine-grained access control, flexibility</b>. It is ideal for high-throughput, latency-sensitive applications.</p>
${H.h('Data model')}
${H.ul([
  '<b>Table</b> = collection of items.',
  '<b>Item</b> = collection of attributes.',
  '<b>Attributes</b> store data elements.',
  '<b>Partition key</b> (e.g., UserID) — data is partitioned by this key.',
  '<b>Sort key</b> (optional, e.g., OrderID) — orders items with the same partition key.'
])}
${H.h('Global tables')}
<p>Replicas of a table in multiple Regions (e.g., us-east-1, us-west-2, eu-central-1) that stay in sync — for globally distributed applications.</p>
${H.ar('<span class="en">DynamoDB</span> قاعدة <span class="en">NoSQL</span> سريعة جداً ومُدارة. البيانات: <b>Table</b> فيه <b>Items</b>، وكل Item فيه <b>Attributes</b>. الـ <b>Partition key</b> يوزع البيانات، والـ <b>Sort key</b> يرتبها. و <b>Global tables</b> تنسخ الجدول في عدة Regions.')}
`
    },
    {
      id: 'dms',
      title: 'AWS DMS and the Schema Conversion Tool',
      body: `
<p><b>AWS Database Migration Service (DMS)</b>, together with the <b>AWS Schema Conversion Tool (SCT)</b>, migrates your database to AWS with <b>minimal downtime</b> — your applications keep running during migration. It supports most commercial and open-source databases, and both <b>homogeneous</b> (same engine) and <b>heterogeneous</b> (different engine) migrations.</p>
${H.h('DMS architecture')}
<p>A <b>replication instance</b> runs a <b>task</b> that moves data from a <b>source endpoint</b> (on-premises DB, RDS, DB on EC2…) to a <b>target endpoint</b>.</p>
${H.tbl(['Source ↓ / Target →', 'On premises', 'RDS, Redshift, S3, DynamoDB', 'Amazon EC2'], [
  ['On premises', 'Not supported', 'Supported', 'Supported'],
  ['Amazon RDS & S3', 'Supported', 'Supported', 'Supported'],
  ['Amazon EC2', 'Supported', 'Supported', 'Supported'],
  ['Azure SQL', 'Not supported', 'Supported', 'Supported']
])}
${H.h('AWS SCT')}
<p>Automates converting the <b>source database schema, views, stored procedures and functions</b> to the target engine. Examples: Oracle → Aurora/MySQL/PostgreSQL/MariaDB; Oracle Data Warehouse, Teradata, Netezza, Greenplum, Vertica → Redshift; SQL Server → Aurora/Redshift/MySQL/PostgreSQL/MariaDB; Apache Cassandra → DynamoDB.</p>
${H.h('Migration process')}
${H.steps(['<b>SCT</b> converts the source <b>schema</b> to the target schema.', '<b>DMS</b> migrates the <b>data</b> from source to target.'])}
${H.ar('<span class="en">DMS</span> ينقل <b>البيانات</b> لـ AWS مع أقل توقف (التطبيق يظل شغال). و <span class="en">SCT</span> يحوّل <b>المخطط (Schema)</b> والـ <span class="en">Views</span> والإجراءات المخزنة لما يكون المحرك مختلف (مثلاً Oracle ← Aurora). الترتيب: أولاً SCT للمخطط، ثانياً DMS للبيانات.')}
${H.ex('Mom & Pop Café keeps order history in MariaDB on one EC2 instance — a single point of failure. In Activity 6 they migrate it to <b>Amazon RDS</b> in private subnets across two AZs (DB subnet group), with a DB security group allowing <b>MySQL/Aurora TCP 3306</b> only from the web server’s security group.', 'Project — Activity 6')}
`
    }
  ],

  terms: [
    ['Relational database (SQL)', 'Rows and columns, fixed schema, SQL queries, vertical scaling.', 'قاعدة بيانات جداول بمخطط ثابت.'],
    ['NoSQL database', 'Key-value/document, dynamic schema, horizontal scaling.', 'قاعدة بيانات مرنة غير علائقية.'],
    ['Amazon RDS', 'Managed relational DB with 6 engines: Aurora, MySQL, SQL Server, PostgreSQL, MariaDB, Oracle.', 'قاعدة بيانات علائقية مُدارة.'],
    ['Amazon Aurora', 'MySQL/PostgreSQL-compatible cloud database; data copies in 3 AZs.', 'قاعدة بيانات سحابية متوافقة مع MySQL و PostgreSQL.'],
    ['Amazon DynamoDB', 'Fully managed, fast, highly scalable NoSQL database.', 'قاعدة NoSQL سريعة ومُدارة.'],
    ['Amazon Redshift', 'Columnar SQL data warehouse for analytics.', 'مستودع بيانات للتحليل.'],
    ['Amazon Neptune', 'Managed graph database for highly connected data.', 'قاعدة بيانات رسوم بيانية للعلاقات.'],
    ['Amazon ElastiCache', 'Managed in-memory (Redis) store with sub-millisecond latency.', 'تخزين مؤقت في الذاكرة.'],
    ['DB instance class', 'Compute capacity (CPU, memory, network) of an RDS instance.', 'قدرة المعالجة لقاعدة البيانات.'],
    ['Automated backup', 'Daily snapshot + transaction logs during the backup window.', 'نسخ احتياطي تلقائي يومي.'],
    ['Manual snapshot', 'User-initiated storage volume snapshot of a DB instance.', 'لقطة يدوية لقاعدة البيانات.'],
    ['Multi-AZ deployment', 'Synchronous standby in another AZ with automatic failover.', 'نسخة احتياطية في AZ أخرى.'],
    ['Read replica', 'Asynchronously replicated copy used for read traffic.', 'نسخة للقراءة فقط.'],
    ['Partition key', 'DynamoDB key used to partition data.', 'مفتاح توزيع البيانات.'],
    ['Sort key', 'Optional DynamoDB key that orders items sharing a partition key.', 'مفتاح الترتيب.'],
    ['Global table', 'DynamoDB table replicated across multiple Regions.', 'جدول منسوخ في عدة مناطق.'],
    ['AWS DMS', 'Database Migration Service — migrates data with minimal downtime.', 'خدمة نقل قواعد البيانات.'],
    ['AWS SCT', 'Schema Conversion Tool — converts schema, views, stored procedures, functions.', 'أداة تحويل المخطط.'],
    ['Homogeneous migration', 'Migration between the same engine (e.g., MySQL → MySQL).', 'نقل بين نفس المحرك.'],
    ['Heterogeneous migration', 'Migration between different engines (e.g., Oracle → Aurora).', 'نقل بين محركات مختلفة.']
  ],

  summary: [
    'Managed databases automate operations; choose based on application requirements.',
    'SQL: rows/columns, fixed schema, vertical scaling. NoSQL: key-value, dynamic schema, horizontal scaling.',
    'RDS/Aurora → transactions; Redshift → analytics; ElastiCache → sub-ms caching; Neptune → graphs; DynamoDB → internet scale.',
    'RDS supports 6 engines; choose instance class and storage type; automated and manual backups.',
    'Multi-AZ = synchronous standby + failover; read replicas = asynchronous read scaling.',
    'Aurora is MySQL/PostgreSQL compatible with data copies across 3 AZs.',
    'DynamoDB: tables, items, attributes; partition and sort keys; global tables.',
    'Migrate with SCT (schema) then DMS (data) with minimal downtime.'
  ],
  summaryAr: 'الخلاصة: نختار قاعدة البيانات حسب الاستخدام. <span class="en">RDS</span> بستة محركات، و <span class="en">Multi-AZ</span> للتوافرية (متزامن) و <span class="en">Read replicas</span> للقراءة (غير متزامن). <span class="en">Aurora</span> متوافقة مع MySQL/PostgreSQL ونسخها على 3 AZs. <span class="en">DynamoDB</span> لـ NoSQL بمفتاح تقسيم ومفتاح ترتيب. والنقل يكون بـ <span class="en">SCT</span> للمخطط ثم <span class="en">DMS</span> للبيانات.',
  keyPoints: [
    'Graph/connected data → <b>Neptune</b>; analytics → <b>Redshift</b>; sub-millisecond cache → <b>ElastiCache</b>.',
    'RDS engines: Aurora, MySQL, SQL Server, PostgreSQL, MariaDB, Oracle.',
    'Multi-AZ = <b>synchronous</b> standby; read replica = <b>asynchronous</b>.',
    'Aurora keeps data copies across <b>3 AZs</b>.',
    'SCT converts schema → DMS moves data.',
    'Unsupported engines can run on EC2.'
  ],

  mcq: [
    { q: 'A bank wants to graph connected data about customer financial behaviors. Which service?', o: ['Amazon Aurora', 'Amazon DynamoDB', 'Amazon ElastiCache', 'Amazon Neptune'], a: 3, e: 'Neptune is the managed graph database for highly connected data (also fraud detection, recommendations).' },
    { q: 'Which service is a columnar storage SQL data warehouse for analytics?', o: ['Amazon RDS', 'Amazon Redshift', 'Amazon DynamoDB', 'Amazon Neptune'], a: 1, e: 'Redshift is for analytics on terabyte- to exabyte-scale data.' },
    { q: 'A gaming leaderboard needs sub-millisecond latency. Which service fits best?', o: ['Amazon ElastiCache', 'Amazon Redshift', 'Amazon RDS', 'AWS DMS'], a: 0, e: 'ElastiCache is an in-memory store for real-time sub-millisecond use cases.' },
    { q: 'Which is NOT an Amazon RDS database engine?', o: ['MariaDB', 'Oracle', 'MongoDB', 'PostgreSQL'], a: 2, e: 'RDS engines: Aurora, MySQL, SQL Server, PostgreSQL, MariaDB, Oracle.' },
    { q: 'How does Multi-AZ replicate data to the standby instance?', o: ['Asynchronously', 'Synchronously', 'Once per day', 'Only manually'], a: 1, e: 'Multi-AZ uses synchronous replication for high availability and failover.' },
    { q: 'What is the main purpose of an RDS read replica?', o: ['Automatic failover', 'Offload read workloads', 'Encrypt the database', 'Back up transaction logs'], a: 1, e: 'Read replicas use asynchronous replication to serve read traffic.' },
    { q: 'NoSQL databases typically scale…', o: ['Vertically', 'Horizontally', 'Not at all', 'Only by adding storage'], a: 1, e: 'NoSQL scales horizontally; SQL scales vertically.' },
    { q: 'Amazon Aurora is compatible with which engines?', o: ['Oracle and SQL Server', 'MySQL and PostgreSQL', 'MongoDB and Cassandra', 'Redis and Memcached'], a: 1, e: 'Aurora is MySQL- and PostgreSQL-compatible.' },
    { q: 'In DynamoDB, which key is used to partition the data?', o: ['Sort key', 'Partition key', 'Foreign key', 'Primary index'], a: 1, e: 'Data is partitioned by the partition key; the sort key orders items.' },
    { q: 'Which tool converts the source schema, views and stored procedures for a heterogeneous migration?', o: ['AWS DMS', 'AWS SCT', 'AWS DataSync', 'AWS Snowball'], a: 1, e: 'SCT converts schema and code; DMS migrates the data.' },
    { q: 'What is the correct order for migrating Oracle to Aurora?', o: ['DMS data then SCT schema', 'SCT schema then DMS data', 'Snapshot then restore', 'Only DMS is needed'], a: 1, e: 'Step 1: SCT converts the schema. Step 2: DMS migrates the data.' },
    { q: 'Which RDS backup type creates a daily snapshot plus transaction logs during the backup window?', o: ['Manual snapshot', 'Automated backup', 'Read replica', 'Global table'], a: 1, e: 'Automated backups take a daily snapshot and capture transaction logs.' },
    { q: 'Your application needs an unsupported database engine version. What can you do?', o: ['Nothing — it cannot run on AWS', 'Host it yourself on Amazon EC2', 'Use DynamoDB instead', 'Use AWS SCT to run it'], a: 1, e: 'Unsupported engines or versions can be hosted on Amazon EC2.' }
  ],

  tf: [
    { q: 'SQL databases use a fixed schema.', a: true, e: 'Relational databases have fixed schemas; NoSQL schemas are dynamic.' },
    { q: 'The Multi-AZ standby instance serves read traffic during normal operation.', a: false, e: 'The standby is for failover; use read replicas for reads.' },
    { q: 'AWS DMS keeps applications running during the migration.', a: true, e: 'DMS migrates with minimal downtime.' },
    { q: 'DynamoDB global tables replicate a table across multiple Regions.', a: true, e: 'Global tables keep replicas in several Regions.' },
    { q: 'Amazon Aurora stores copies of data across three Availability Zones.', a: true, e: 'The cluster volume keeps data copies in 3 AZs.' },
    { q: 'Migrating from on premises to on premises is supported by DMS.', a: false, e: 'On-premises → on-premises is not supported.' },
    { q: 'You can change the RDS instance class to increase compute and memory.', a: true, e: 'Scaling RDS includes changing the instance class.' }
  ],

  practice: [
    { q: 'Compare SQL and NoSQL on storage, schema, querying and scaling.', a: 'SQL: rows/columns, fixed schema, SQL, vertical scaling. NoSQL: key-value, dynamic schema, collections of documents, horizontal scaling.' },
    { q: 'Match the use case to the service: fraud detection, ERP, sub-ms leaderboard, exabyte analytics, ride-sharing app.', a: 'Fraud detection → Neptune; ERP → RDS/Aurora; leaderboard → ElastiCache; analytics → Redshift; ride-sharing → DynamoDB.' },
    { q: 'Explain the difference between Multi-AZ and read replicas.', a: 'Multi-AZ: synchronous standby in another AZ for automatic failover (availability). Read replicas: asynchronous copies serving read traffic (performance).' },
    { q: 'Write the CLI command to take a snapshot of the RDS instance mytestdb.', a: '<code>aws rds create-db-snapshot --db-instance-identifier mytestdb --db-snapshot-identifier mydbsnapshot</code>' },
    { q: 'List six benefits of Amazon RDS.', a: 'Available and durable, easy to administer, highly scalable, inexpensive, fast, secure.' },
    { q: 'Why did Alejandro recommend moving the café’s order data to RDS?', a: 'All order data was on one EC2 instance — a single point of failure. RDS is managed, backed up, and can be highly available.' }
  ]
});
