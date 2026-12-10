/* Module 9: Monitoring and Security */
CHAPTERS.push({
  id: 9,
  short: 'Monitoring and Security',
  title: 'Monitoring and Security',
  titleAr: 'المراقبة والأمان (CloudWatch · CloudTrail · Config · Athena)',
  icon: '📊',
  color: '#db2777',
  objectives: [
    'Explain the benefits of Amazon CloudWatch.',
    'Describe CloudWatch monitoring features, including metrics and alarms.',
    'Describe CloudWatch Events and CloudWatch Logs features.',
    'Explain the purpose and function of AWS CloudTrail.',
    'Describe AWS Config and Amazon Athena integrations.'
  ],
  overview: 'You cannot manage what you cannot see. This module covers Amazon CloudWatch (metrics, alarms, dashboards, events, logs), AWS CloudTrail for auditing API calls, Amazon Athena for querying logs in S3 with SQL, and AWS Config for tracking configuration changes and compliance.',
  overviewAr: 'ما تقدر تدير شي ما تشوفه. نتعلم <span class="en">CloudWatch</span> (المقاييس، الإنذارات، اللوحات، الأحداث، السجلات)، و <span class="en">CloudTrail</span> لتسجيل مين سوى وش، و <span class="en">Athena</span> للاستعلام عن السجلات بـ SQL، و <span class="en">AWS Config</span> لتتبع تغييرات الإعدادات والامتثال.',

  sections: [
    {
      id: 'cloudwatch',
      title: 'Amazon CloudWatch and metrics',
      body: `
<p><b>Amazon CloudWatch</b> is a monitoring and management service that provides data and actionable insights for AWS resources: <b>collect logs, monitor, analyze, and respond to events</b>.</p>
${H.ul([
  'Monitors the state and utilization of most AWS resources.',
  'Key concepts: <b>standard metrics, custom metrics, alarms, notifications</b>.',
  'The <b>CloudWatch agent</b> collects <b>system-level metrics</b> (e.g., memory) from EC2 instances and on-premises servers.'
])}
${H.h('Metric components')}
${H.tbl(['Component', 'Meaning'], [
  ['Metric', 'Name and value (e.g., CPUUtilization)'],
  ['<b>Namespace</b>', 'Groups related metrics together (e.g., AWS/S3, AWS/EC2)'],
  ['<b>Dimensions</b>', 'Name-value pairs that categorize metrics (e.g., InstanceId). Metric name + dimension = a new unique metric'],
  ['<b>Period</b>', 'Time (seconds) over which the metric was collected']
])}
${H.code(`{ "Metrics": [ {
    "Namespace": "AWS/S3",
    "Dimensions": [ { "Name": "StorageType", "Value": "GlacierStorage" },
                    { "Name": "BucketName",  "Value": "mybucket" } ],
    "MetricName": "BucketSizeBytes" } ] }`)}
${H.tbl(['Standard metrics', 'Custom metrics'], [
  ['Grouped by service name; graphable; appear only if the service was used in the past 15 months; available via CLI/API; <b>free</b>', 'Grouped by a <b>user-defined namespace</b>; published via CLI, API or the CloudWatch agent (e.g., memory utilization)']
])}
${H.h('Basic vs detailed monitoring')}
<p>By default EC2 reports metrics every <b>5 minutes</b> (basic, free). <b>Detailed monitoring</b> reports every <b>1 minute</b> — extra charges apply.</p>
${H.ar('<span class="en">CloudWatch</span> يراقب مواردك: يجمع <b>Metrics</b> (مثل CPU)، ويطلق <b>Alarms</b>، ويرسل إشعارات. الـ <span class="en">Namespace</span> يجمع المقاييس المتشابهة، والـ <span class="en">Dimension</span> يميّزها (مثل رقم السيرفر). المقاييس الأساسية <b>مجانية كل 5 دقائق</b>، والمراقبة التفصيلية <b>كل دقيقة بتكلفة</b>. لقياس الذاكرة نحتاج <b>CloudWatch agent</b> (مقياس مخصص).')}
${H.tip('Memory utilization is NOT a standard EC2 metric — you need the CloudWatch agent to publish it as a custom metric.')}
`
    },
    {
      id: 'alarms',
      title: 'CloudWatch alarms, dashboards and security monitoring',
      body: `
<p>An alarm tests a metric against a threshold (≥ or ≤) over a number of periods.</p>
${H.tbl(['State', 'Meaning'], [
  ['<b>OK</b>', 'Threshold not exceeded'],
  ['<b>ALARM</b>', 'Threshold exceeded (not necessarily an emergency)'],
  ['<b>INSUFFICIENT_DATA</b>', 'Alarm just started, metric not available, or not enough data']
])}
${H.ex('An alarm configured for “3 periods over threshold”: one period above the threshold → no action; after 3 consecutive periods → the action is invoked (e.g., SNS email, SQS work item, Auto Scaling, third-party paging).')}
${H.h('Dashboards')}
<p>CloudWatch (automatic) dashboards surface data about your running AWS ecosystem and can be used by existing monitoring tools.</p>
${H.h('Monitoring for security')}
${H.ul(['Unusual, prolonged spikes in usage — CPU, disk activity, RDS usage.', 'Alerts on <b>billing metrics</b> (must be enabled in account settings).'])}
${H.ar('الإنذار له <b>3 حالات</b>: <span class="en">OK</span> (طبيعي)، <span class="en">ALARM</span> (تجاوز الحد — مو شرط كارثة)، <span class="en">INSUFFICIENT_DATA</span> (بيانات غير كافية). ونقدر نحدد إن الإجراء ما يصير إلا بعد عدة فترات متتالية. ونستخدم CloudWatch أمنياً لكشف الارتفاعات الغريبة وإنذارات الفواتير.')}
`
    },
    {
      id: 'events',
      title: 'CloudWatch Events',
      body: `
<p><b>CloudWatch Events</b> can trigger services based on <b>near real-time events</b> or on a <b>schedule</b>. A <b>rule</b> matches an event (event-based or time-based) and sends it to a <b>target</b>.</p>
${H.ex('Create a CloudWatch Events rule: <b>every time Auto Scaling launches an EC2 instance</b> → <b>run a specific Systems Manager Run Command script</b> on that instance.')}
${H.ar('<span class="en">CloudWatch Events</span> يراقب الأحداث (مثل إطلاق سيرفر جديد) أو جدول زمني، ولما تتحقق القاعدة <span class="en">(Rule)</span> يشغّل هدف <span class="en">(Target)</span> مثل Lambda أو Run Command.')}
`
    },
    {
      id: 'logs',
      title: 'CloudWatch Logs, metric filters and filter patterns',
      body: `
${H.h('Typical log analysis process')}
${H.steps([
  '<b>Configure</b> — decide what to save (format, delimiters, fields).',
  '<b>Collect</b> — upload logs from many resources to a central place (S3, Amazon EMR, third party).',
  '<b>Analyze</b> — use tools like <b>CloudWatch Logs Insights</b> to report errors, investigate, monitor releases and trends.'
])}
${H.h('CloudWatch Logs functionality')}
${H.ul([
  'Automatically collect logs (e.g., from EC2 instances).',
  'Aggregate data into <b>log groups</b> (made of log streams).',
  '<b>Metric filters</b> on a log group look for string patterns; each match increments a <b>custom metric</b>, which can trigger alarms or notifications.',
  'Query logs and create visualizations with <b>CloudWatch Logs Insights</b>.'
])}
${H.ex('HttpAccessLog log group → metric filter counts HTTP 404s → custom metric <b>404Count</b> → alarm “404Count &gt; x” → generates an IT support alert or trouble ticket.')}
${H.h('Log format and filter patterns')}
${H.code(`# Apache httpd.conf
LogFormat "%h %l %u %t \\"%r\\" %>s %b" common
# Result (space-delimited):
127.0.0.1 - frank [10/Oct/2000:13:55:36 -0700] "GET /apache_pb.gif HTTP/1.0" 200 2326

# Filter: requests containing "html" with any 4xx status
[ip, user, username, timestamp, request = *html*, status_code = 4*, bytes]`)}
<p>Filter patterns are <b>case-sensitive</b>; multiple terms must <b>all</b> appear to match.</p>
${H.ar('<span class="en">CloudWatch Logs</span> يجمع السجلات في <b>Log groups</b>. الـ <b>Metric filter</b> يدور على نص معين (مثل 404) ويزيد عداد مقياس مخصص، ومنه نسوي إنذار. والفلاتر <b>حساسة لحالة الأحرف</b> ولازم كل الكلمات تكون موجودة.')}
`
    },
    {
      id: 'cloudtrail',
      title: 'AWS CloudTrail',
      body: `
<p><b>AWS CloudTrail</b> logs, continuously monitors and retains <b>account activity</b> across your AWS infrastructure:</p>
${H.ul([
  'Records <b>API calls</b> for most AWS services, including <b>console and CLI</b> activity.',
  'Automatically pushes logs to <b>Amazon S3</b> once configured.',
  '<b>Does NOT track events inside an EC2 instance</b> (e.g., a manual OS shutdown).'
])}
${H.h('Questions CloudTrail answers')}
${H.ul(['Who terminated a specific instance?', 'Who changed a security group configuration?', 'Is any activity coming from an unknown IP range?', 'What activities were denied due to lack of permissions?'])}
${H.h('Configure a trail')}
${H.steps([
  'Configure a new or existing <b>S3 bucket</b> for log files.',
  'Define a trail to log desired events (management events logged by default).',
  'Create an <b>SNS topic</b> for notifications.',
  'Configure <b>CloudWatch Logs</b> to receive CloudTrail logs (optional).',
  'Turn on <b>log file encryption and integrity validation</b>.',
  'Add tags to your trail.'
])}
${H.h('Log entry fields')}
<p>A log entry includes <code>userIdentity</code> (type, ARN, userName), <code>eventTime</code>, <code>eventSource</code> (e.g., signin.amazonaws.com), <code>eventName</code> (e.g., ConsoleLogin), <code>awsRegion</code>, <code>sourceIPAddress</code>, <code>userAgent</code>, and <code>responseElements</code> (e.g., <code>"ConsoleLogin": "Success"</code> or <code>"Failure"</code> with <code>"errorMessage": "Failed authentication"</code>, plus <code>MFAUsed</code>).</p>
${H.h('Detecting unauthorized use')}
<p>Examine CloudWatch Logs and CloudTrail for failed console sign-ins or sign-ins from suspicious IPs, unauthorized API access, and suspicious resource launches.</p>
${H.ar('<span class="en">CloudTrail</span> هو "كاميرا المراقبة" للحساب: يسجل <b>كل استدعاء API</b> (من الكونسول أو CLI) — مين، متى، من أي IP، وهل نجح. يحفظ السجلات في <span class="en">S3</span>. لكن <b>ما يسجل اللي يصير داخل نظام تشغيل السيرفر</b>. مفيد للتدقيق والامتثال.')}
${H.ex('Activity 9: random images appear on the café website — was it hacked? Sophie uses CloudTrail logs in S3, queried with <b>Amazon Athena</b>, to find <b>who</b> made changes and <b>when</b>. Benefits of CloudTrail: who took what action; CloudWatch alarms for specific actions (e.g., bucket made public); regulatory compliance (audit trail).', 'Project — Activity 9')}
`
    },
    {
      id: 'athena',
      title: 'Amazon Athena',
      body: `
<p><b>Amazon Athena</b> is an <b>interactive query service</b> to analyze data in <b>Amazon S3 using standard SQL</b>.</p>
${H.ul(['Handles large datasets with ease', '<b>Serverless</b> — no ETL needed', 'Pay only for the queries you run', 'Queries run in parallel — fast results'])}
${H.steps(['Create an S3 bucket and load data (or use an existing bucket)', 'Define the <b>schema</b> (table definition)', 'Query the data with SQL'])}
<p>Athena makes it easy to query logs from <b>AWS CloudTrail, Application Load Balancer, and Amazon VPC Flow Logs</b>.</p>
${H.ar('<span class="en">Athena</span> يخليك تكتب استعلامات <b>SQL</b> مباشرة على ملفات في <span class="en">S3</span> بدون سيرفرات وتدفع لكل استعلام. مفيد جداً لتحليل سجلات CloudTrail و ALB و VPC Flow Logs.')}
`
    },
    {
      id: 'config',
      title: 'AWS Config',
      body: `
<p>Configuration management challenges: knowing the current configuration, understanding change history, and monitoring changes (to report status, control history, see human errors and control change management).</p>
${H.h('AWS Config lets you')}
${H.ul(['Retrieve an <b>inventory</b> of AWS resources', 'Discover new and deleted resources', '<b>Record configuration changes continuously</b>', 'Get notified when configurations change'])}
${H.h('AWS Config rules')}
${H.ul([
  'Check recorded configuration changes against rules — invoked automatically for continuous assessment.',
  'Use <b>predefined managed rules</b> or author <b>custom rules with AWS Lambda</b>.',
  'Dashboard to visualize compliance and identify offending changes.'
])}
<p>Example rules: EBS volumes are encrypted · EC2 instances are properly tagged · instances use approved AMIs · Elastic IPs are attached to instances.</p>
${H.tbl(['Service', 'Answers'], [
  ['CloudWatch', 'How is my resource <b>performing</b>? (metrics, alarms, logs)'],
  ['CloudTrail', '<b>Who</b> did <b>what</b> and when? (API calls)'],
  ['AWS Config', 'What does my resource <b>configuration</b> look like and how has it changed? Is it compliant?']
])}
${H.ar('<span class="en">AWS Config</span> يسجل <b>إعدادات</b> مواردك وتاريخ تغييرها، ويقيّم الامتثال بقواعد (مثلاً: هل كل الأقراص مشفرة؟ هل كل السيرفرات عليها Tags؟). الفرق: <span class="en">CloudWatch</span> = الأداء، <span class="en">CloudTrail</span> = مين سوى وش، <span class="en">Config</span> = الإعدادات والامتثال.')}
${H.ex('<b>Module 9 scenario:</b> When you verify the CloudWatch agent is running from the CLI, which output is displayed? ✅ <b>Status</b>, ✅ <b>Start Time</b>, ✅ <b>Version</b>.', 'Exam scenario — سيناريو امتحان')}
`
    }
  ],

  terms: [
    ['Amazon CloudWatch', 'Monitoring service: metrics, alarms, dashboards, events and logs.', 'خدمة المراقبة.'],
    ['Metric', 'Time-ordered data points (name + value), e.g. CPUUtilization.', 'مقياس.'],
    ['Namespace', 'Container that groups related metrics (e.g., AWS/EC2).', 'مجموعة مقاييس متشابهة.'],
    ['Dimension', 'Name-value pair that categorizes a metric (e.g., InstanceId).', 'صفة تميّز المقياس.'],
    ['Custom metric', 'Metric you publish (e.g., memory) in a user-defined namespace.', 'مقياس مخصص.'],
    ['CloudWatch agent', 'Collects system-level metrics and logs from EC2 and on-premises servers.', 'وكيل جمع المقاييس.'],
    ['Detailed monitoring', 'EC2 metrics every 1 minute (paid) vs basic 5 minutes (free).', 'مراقبة كل دقيقة.'],
    ['CloudWatch alarm', 'Watches a metric against a threshold; states OK, ALARM, INSUFFICIENT_DATA.', 'إنذار.'],
    ['CloudWatch Events', 'Rules that match events or schedules and invoke targets in near real time.', 'أحداث تشغّل إجراءات.'],
    ['Log group', 'Collection of log streams in CloudWatch Logs.', 'مجموعة سجلات.'],
    ['Metric filter', 'Pattern on a log group that increments a custom metric for each match.', 'فلتر يحوّل السجلات لمقياس.'],
    ['CloudWatch Logs Insights', 'Query and visualize log data.', 'تحليل السجلات.'],
    ['AWS CloudTrail', 'Records API calls and account activity; logs to S3; not inside the OS.', 'سجل نشاط الحساب.'],
    ['Trail', 'CloudTrail configuration that delivers log files to an S3 bucket.', 'إعداد تسجيل CloudTrail.'],
    ['Amazon Athena', 'Serverless SQL queries on data in S3; pay per query.', 'استعلام SQL على S3.'],
    ['AWS Config', 'Inventory, configuration history, change notifications and compliance rules.', 'تتبع الإعدادات والامتثال.'],
    ['Config rule', 'Managed or custom (Lambda) rule that evaluates resource compliance.', 'قاعدة امتثال.']
  ],

  summary: [
    'CloudWatch collects logs, monitors, analyzes and responds; standard metrics are free (5-minute basic monitoring).',
    'Metrics have namespaces, dimensions and periods; custom metrics (e.g., memory) via the CloudWatch agent.',
    'Alarms have three states: OK, ALARM, INSUFFICIENT_DATA; actions can notify SNS, Auto Scaling, etc.',
    'CloudWatch Events trigger targets based on near real-time events or schedules.',
    'CloudWatch Logs: log groups, metric filters → custom metrics → alarms; Logs Insights for queries.',
    'CloudTrail records API calls (console + CLI) to S3 for auditing; it does not see inside instances.',
    'Athena runs serverless SQL on S3 data (CloudTrail, ALB, VPC Flow Logs).',
    'AWS Config records configuration changes and checks compliance with managed or Lambda-based rules.'
  ],
  summaryAr: 'الخلاصة: <span class="en">CloudWatch</span> للأداء (مقاييس، إنذارات بثلاث حالات، أحداث، سجلات وفلاتر)، و <span class="en">CloudTrail</span> لتسجيل كل استدعاءات API (مين/متى/وين) في S3، و <span class="en">Athena</span> لتحليل السجلات بـ SQL، و <span class="en">Config</span> لتتبع الإعدادات والامتثال بالقواعد.',
  keyPoints: [
    'Basic monitoring = <b>5 min</b> (free); detailed = <b>1 min</b> (paid).',
    'Alarm states: <b>OK, ALARM, INSUFFICIENT_DATA</b>.',
    'Memory metrics need the <b>CloudWatch agent</b>.',
    'CloudTrail = <b>who did what</b> (API calls); does <b>not</b> track events inside EC2.',
    'Config = configuration history + compliance rules (custom rules via Lambda).',
    'Athena = serverless SQL on S3, pay per query.',
    'Billing alerts must be enabled in account settings.'
  ],

  mcq: [
    { q: 'How often do EC2 instances report metrics to CloudWatch with basic (default) monitoring?', o: ['Every 1 minute', 'Every 5 minutes', 'Every 15 minutes', 'Every hour'], a: 1, e: 'Basic monitoring = 5 minutes (free); detailed = 1 minute (paid).' },
    { q: 'Which is NOT a CloudWatch alarm state?', o: ['OK', 'ALARM', 'INSUFFICIENT_DATA', 'WARNING'], a: 3, e: 'Alarms have three states: OK, ALARM and INSUFFICIENT_DATA.' },
    { q: 'You need to monitor memory utilization of EC2 instances. What is required?', o: ['Nothing — it is a standard metric', 'The CloudWatch agent publishing a custom metric', 'AWS Config', 'CloudTrail'], a: 1, e: 'Memory is a system-level metric collected by the CloudWatch agent.' },
    { q: 'Which service answers "Who terminated this instance?"', o: ['Amazon CloudWatch', 'AWS CloudTrail', 'Amazon Athena', 'AWS Trusted Advisor'], a: 1, e: 'CloudTrail records API calls, including who made them.' },
    { q: 'Which activity would CloudTrail NOT record?', o: ['Terminating an instance from the console', 'Changing a security group via the CLI', 'A user shutting down the OS from inside the instance', 'Creating an S3 bucket'], a: 2, e: 'CloudTrail does not track events within an EC2 instance.' },
    { q: 'What groups related metrics together in CloudWatch?', o: ['Dimension', 'Namespace', 'Period', 'Alarm'], a: 1, e: 'A namespace (e.g., AWS/S3) groups related metrics.' },
    { q: 'How can you get alerted every time "404" appears in web server logs more than X times?', o: ['CloudTrail trail', 'CloudWatch Logs metric filter + alarm', 'AWS Config rule', 'Athena query'], a: 1, e: 'A metric filter increments a custom metric (404Count) and an alarm triggers on the threshold.' },
    { q: 'Which service lets you run standard SQL against CloudTrail logs in S3 without servers?', o: ['Amazon Redshift', 'Amazon Athena', 'Amazon RDS', 'AWS Glue Gateway'], a: 1, e: 'Athena is a serverless interactive query service for S3.' },
    { q: 'Which service continuously records resource configuration changes and evaluates compliance?', o: ['AWS Config', 'Amazon CloudWatch', 'AWS CloudTrail', 'Amazon Inspector'], a: 0, e: 'AWS Config keeps configuration history and evaluates rules.' },
    { q: 'How can you write a custom AWS Config rule?', o: ['With an AWS Lambda function', 'With a CloudFormation stack only', 'With an S3 lifecycle rule', 'It is not possible'], a: 0, e: 'Custom Config rules are authored with Lambda.' },
    { q: 'Which CloudWatch feature can run a Run Command script every time Auto Scaling launches an instance?', o: ['CloudWatch Events rule', 'Detailed monitoring', 'Dashboards', 'Logs Insights'], a: 0, e: 'An Events rule matches the launch event and invokes the target.' },
    { q: 'Where does CloudTrail deliver log files?', o: ['Amazon EBS', 'Amazon S3', 'Instance store', 'Amazon EFS'], a: 1, e: 'CloudTrail automatically pushes logs to an S3 bucket (optionally also CloudWatch Logs).' },
    { q: 'Verifying the CloudWatch agent is running from the CLI displays which three items?', o: ['Action, Effect, Version', 'Status, Start Time, Version', 'Effect, Status, Action', 'Start Time, Action, Effect'], a: 1, e: 'The agent status output shows status, start time and version.' }
  ],

  tf: [
    { q: 'An ALARM state always means an emergency.', a: false, e: 'The ALARM state is not necessarily an emergency.' },
    { q: 'CloudWatch standard metrics are free.', a: true, e: 'Standard metrics are complimentary; detailed monitoring costs extra.' },
    { q: 'CloudWatch filter patterns are case-sensitive.', a: true, e: 'And all terms must appear for a match.' },
    { q: 'CloudTrail records both console and CLI activity.', a: true, e: 'API calls from console, CLI and SDKs are recorded.' },
    { q: 'Athena requires you to provision servers and an ETL pipeline.', a: false, e: 'Athena is serverless and avoids ETL.' },
    { q: 'Billing alerts are enabled by default.', a: false, e: 'You must enable billing alerts in account settings.' },
    { q: 'CloudTrail log file integrity validation can be turned on.', a: true, e: 'Enable encryption and integrity validation when configuring the trail.' },
    { q: 'The CloudWatch agent can collect metrics from on-premises servers.', a: true, e: 'It works for EC2 and on-premises servers.' }
  ],

  practice: [
    { q: 'Explain namespace, dimension and period with an example.', a: 'Namespace AWS/EC2 groups EC2 metrics; dimension InstanceId=i-123 identifies which instance’s CPUUtilization; period 300 seconds is the aggregation interval.' },
    { q: 'Describe how to create an alert for too many 404 errors.', a: 'Send Apache logs to a CloudWatch Logs log group; create a metric filter matching status 404 that increments custom metric 404Count; create an alarm 404Count &gt; x that notifies via SNS or creates a ticket.' },
    { q: 'List the six steps to configure a CloudTrail trail.', a: 'S3 bucket; define trail/events; SNS topic; (optional) CloudWatch Logs; encryption & integrity validation; tags.' },
    { q: 'Compare CloudWatch, CloudTrail and Config.', a: 'CloudWatch = performance monitoring (metrics/alarms/logs). CloudTrail = audit of API calls (who/what/when). Config = resource configuration history and compliance.' },
    { q: 'Give three benefits of CloudTrail.', a: 'Shows who took what action; supports CloudWatch alarms for actions (e.g., bucket made public); supports regulatory compliance (audit trail).' },
    { q: 'Give four examples of AWS Config rules.', a: 'EBS volumes encrypted; EC2 properly tagged; instances use approved AMIs; Elastic IPs attached to instances.' }
  ]
});
