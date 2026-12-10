/* Module 10: Managing Resource Consumption */
CHAPTERS.push({
  id: 10,
  short: 'Managing Resource Consumption',
  title: 'Managing Resource Consumption',
  titleAr: 'إدارة استهلاك الموارد والتكاليف (Tags · Cost tools · Trusted Advisor)',
  icon: '💰',
  color: '#16a34a',
  objectives: [
    'Explain the purpose and function of tagging in AWS.',
    'Describe cost management strategies associated with tagging.',
    'Describe how to enforce tagging using IAM policies (and AWS Config).',
    'Identify cost benefits of the cloud and AWS cost management tools.',
    'Explain the purpose and function of AWS Trusted Advisor.'
  ],
  overview: 'In the cloud you pay for what you use — so you must know what you are running and turn off what you don’t need. This module covers tags (and how to enforce them), cost management tools (Billing dashboard, Cost Explorer, Budgets, Cost and Usage Report, CloudWatch billing alarms), designing for lower cost, the “stopinator”, and AWS Trusted Advisor.',
  overviewAr: 'في السحابة تدفع على اللي تستخدمه، فلازم تعرف وش عندك شغّال وتطفي اللي ما تحتاجه. نتعلم الـ <span class="en">Tags</span> وكيف نفرضها، وأدوات التكلفة (Billing dashboard، Cost Explorer، Budgets، إنذارات الفواتير)، وتصميم أرخص، وسكربت الـ <span class="en">Stopinator</span>، و <span class="en">Trusted Advisor</span>.',

  sections: [
    {
      id: 'tags',
      title: 'Tags and their characteristics',
      body: `
<p>A <b>tag</b> is a <b>key-value pair</b> attached to an AWS resource that lets you <b>identify and categorize</b> resources.</p>
${H.ex('Without tags, four instances are just i-123, i-456, i-789, i-01a. With tags: <code>Name=CommandHost, Environment=Development</code>, <code>Name=DatabaseServer, Environment=Test</code>… now you instantly know what each one is.')}
${H.h('Characteristics')}
${H.ul([
  'Tag keys and values are <b>case-sensitive</b>.',
  'Maximum of <b>50 tags per resource</b>.',
  'Tags with the <code>aws:</code> prefix are built-in and cannot be removed (e.g., <code>aws:createdBy</code>, <code>aws:cloudformation:stack-name</code>).',
  'Some tags propagate — resources created by a CloudFormation stack inherit the stack tag.',
  'Many resources (EC2, EBS…) can be tagged at creation; otherwise a separate tagging action is needed.',
  'Best practice: use a <b>consistent standard format</b>.'
])}
${H.h('Common tags')}
<p>Environment (production, test), Application, Owner, Department, <b>Cost center</b>, Purpose, Stack.</p>
${H.ar('الـ <b>Tag</b> هو ملصق بصيغة مفتاح=قيمة (مثل <span class="en">Environment=Production</span>) نحطه على الموارد عشان نعرفها ونصنفها ونتابع تكلفتها. الـ Tags <b>حساسة لحالة الأحرف</b>، والحد الأقصى <b>50 لكل مورد</b>، والتي تبدأ بـ <span class="en">aws:</span> محجوزة.')}
`
    },
    {
      id: 'tag-enforce',
      title: 'Using and enforcing tags (CLI, Config, IAM)',
      body: `
${H.h('Tagging in the AWS CLI')}
${H.code(`export TIMESTAMP=\`date\`
aws ec2 create-tags --resources i-1234567890abcdef0 --tags "Key=SecurityCheck,Value=$TIMESTAMP"

aws ec2 describe-instances --filters "Name=tag-key,Values=SecurityCheck" \\
  --query "Reservations[].Instances[].[InstanceId,Tags[?Key=='SecurityCheck'].Value]"`)}
${H.h('Common use cases')}
${H.ul([
  'Start or stop all instances with a specific tag — e.g., shut down all <b>Development</b> instances on weekends.',
  'Enforce tagging standards — “tag or terminate” (e.g., <b>Conformity Monkey</b>): terminate instances missing a required tag.'
])}
${H.h('Enforce with AWS Config')}
<p>Use the <b>required-tags</b> managed rule: specify the required tag key (<code>tag1Key</code>) and optionally value (<code>tag1Value</code>); Config identifies <b>non-compliant</b> resources.</p>
${H.h('Enforce with IAM')}
<p>Use the <b>Condition</b> element so resources can only be created with specific tags:</p>
${H.code(`{ "Effect": "Allow",
  "Action": "ec2:CreateVolume",
  "Resource": "arn:aws:ec2:us-east-1:123456789012:volume/*",
  "Condition": {
    "StringEquals": { "aws:RequestTag/costcenter": "115",
                      "aws:RequestTag/department": "Accounting" },
    "ForAllValues:StringEquals": { "aws:TagKeys": ["costcenter", "department"] }
  } }`)}
${H.h('Tagging best practices')}
${H.ul([
  'Create business-relevant groupings along technical, business and security dimensions.',
  'Use <b>more tags rather than too few</b>.',
  'Use meaningful names for keys and values.',
  'Use a standardized, case-sensitive format consistently.',
  'Automate tag management (e.g., Resource Groups Tagging API).'
])}
${H.ar('نفرض الـ Tags بطريقتين: <b>IAM policy</b> بشرط <span class="en">Condition</span> يمنع إنشاء مورد بدون Tags معينة (وقت الإنشاء)، و <b>AWS Config</b> بقاعدة <span class="en">required-tags</span> تكشف الموارد المخالفة (فحص دوري). ونستخدم الـ Tags لتشغيل/إيقاف مجموعة سيرفرات مع بعض.')}
${H.tip('IAM policy = <b>mandate</b> tags at creation. AWS Config = <b>periodically verify</b> all resources are tagged.')}
`
    },
    {
      id: 'cost-tools',
      title: 'Cost benefits and cost management tools',
      body: `
${H.h('Cost benefits of the AWS Cloud')}
${H.ul([
  'Pay only for what you need, when you need it.',
  'Scripts/templates can shut environments down.',
  'Turn off unused resources: services after business hours and holidays, dev/test environments, disaster recovery environments, instances tagged as temporary.'
])}
${H.tbl(['Tool', 'What it does'], [
  ['<b>AWS Billing dashboard</b>', 'Overall status of costs and usage: month-to-date spend, forecast, spend by service.'],
  ['<b>AWS Cost Explorer</b>', 'Visualize, understand and manage costs over time; access your monthly bill; <b>export to .csv</b>.'],
  ['<b>AWS Budgets</b>', 'Set custom cost and usage budgets; forecast; <b>alerts</b> (email or SNS) when costs exceed or are forecast to exceed the budget; monthly/quarterly/yearly.'],
  ['<b>AWS Cost and Usage Report</b>', 'Most detailed cost and usage data.'],
  ['<b>Amazon CloudWatch billing alarms</b>', 'Alert when estimated charges exceed a threshold.']
])}
${H.h('CloudWatch billing alarms')}
${H.ul([
  'Enabled in the AWS Management Console (billing alerts).',
  'Must be created in the <b>us-east-1</b> Region — central storage for all billing metrics.',
  'Based on total and service-specific estimated charges.',
  'Send email notifications through an <b>SNS topic</b>.'
])}
${H.ar('أدوات التكلفة:<br>• <b>Billing dashboard</b>: نظرة عامة على المصروف.<br>• <b>Cost Explorer</b>: تحليل التكاليف عبر الزمن وتصدير CSV.<br>• <b>Budgets</b>: ميزانية مع تنبيه لو تجاوزتها أو متوقع تتجاوزها.<br>• <b>CloudWatch billing alarm</b>: إنذار للفاتورة، ولازم يتسوى في <b>us-east-1</b>.')}
`
    },
    {
      id: 'reduce',
      title: 'Designing for cost reduction and eliminating waste',
      body: `
${H.h('Design for lower cost')}
${H.ul([
  '<b>Right-size</b> instances.',
  'Consider <b>T2/T3</b> (burstable) instance types.',
  'Purchase <b>Reserved Instances</b> or use <b>Spot Instances</b>.',
  'Use the <b>serverless</b> compute model (Lambda).',
  'Use <b>managed services</b> (RDS, DynamoDB) to reduce cost of ownership.',
  'Use <b>Trusted Advisor</b> for real-time cost optimization guidance.',
  'Set custom cost and usage <b>budgets</b>.'
])}
${H.h('Find and eliminate waste')}
${H.ul(['Use <b>CloudWatch metrics</b> to find long-running idle instances.', 'Use <b>Cost Explorer</b> to find the costs of entire projects or initiatives (via tags).'])}
${H.h('The stopinator')}
<p>A script that <b>turns selected resources (EC2, RDS) off and on by tag</b> — a best practice to reduce cost: <code>stopinator stop [tags]</code> / <code>stopinator start [tags]</code>.</p>
<p><b>Serverless stopinator:</b> you don’t need an EC2 instance to run it — write it as an <b>AWS Lambda</b> function and trigger it with a <b>CloudWatch Events</b> schedule (e.g., every evening at 18:00).</p>
${H.ar('لتقليل التكلفة: اختر الحجم المناسب، استخدم Reserved أو Spot، استخدم Serverless والخدمات المُدارة. وابحث عن السيرفرات الخاملة بـ CloudWatch. والـ <b>Stopinator</b> سكربت يطفي ويشغّل الموارد حسب الـ Tags، والأفضل نشغله بـ <b>Lambda + CloudWatch Events</b> بدل سيرفر.')}
${H.ex('Activity 10: Sophie uninstalls the decommissioned local MariaDB (data now on RDS) and <b>downsizes the instance from t2.small to t2.micro</b>, estimating savings with the AWS Simple Monthly Calculator. Two ways to optimize an EC2 instance: <b>select the right instance type</b> and <b>choose the correct size for attached storage volumes</b>.', 'Project — Activity 10')}
`
    },
    {
      id: 'trusted-advisor',
      title: 'AWS Trusted Advisor',
      body: `
<p><b>AWS Trusted Advisor</b> is an online tool that helps you <b>reduce cost, increase performance and improve security</b> by comparing your environment to AWS best practices and giving <b>real-time guidance</b> with recommended actions.</p>
${H.h('Five categories')}
${H.cards([['💲 Cost optimization', ''], ['⚡ Performance', ''], ['🔒 Security', ''], ['🛡️ Fault tolerance', ''], ['📏 Service limits', '']])}
${H.h('Sample cost optimization checks')}
${H.ul(['Idle resources (EC2 instances, RDS instances)', 'Underused load balancers and EBS volumes', 'Unused Elastic IP addresses'])}
${H.ex('“4 of 7 EBS volumes appear to be underutilized. Monthly savings of up to $1530.20 are available by minimizing underused EBS volumes.”')}
<p>Core checks are available to all customers; <b>additional checks require Business or Enterprise support plans</b>.</p>
${H.ar('<span class="en">Trusted Advisor</span> مستشار يفحص حسابك ويعطيك توصيات في <b>5 فئات</b>: التكلفة، الأداء، الأمان، تحمل الأعطال، وحدود الخدمة. مثلاً يكشف السيرفرات الخاملة والأقراص غير المستخدمة و Elastic IP غير المربوطة. بعض الفحوصات تحتاج خطة دعم Business أو Enterprise.')}
${H.ex('<b>Module 10 scenario:</b> An SCP in AWS Organizations exceeds its maximum size. What is the maximum size? ✅ <b>5,120 bytes</b> (whitespace outside quotes counts, so removing it helps).', 'Exam scenario — سيناريو امتحان')}
`
    }
  ],

  terms: [
    ['Tag', 'Key-value pair attached to a resource to identify and categorize it.', 'ملصق مفتاح=قيمة.'],
    ['aws: prefix', 'Built-in tags that cannot be removed (e.g., aws:cloudformation:stack-name).', 'Tags محجوزة من AWS.'],
    ['Cost center tag', 'Tag used to allocate costs to a department or project.', 'تحديد الجهة المسؤولة عن التكلفة.'],
    ['required-tags rule', 'AWS Config managed rule that flags resources missing required tags.', 'قاعدة Config للتأكد من وجود Tags.'],
    ['aws:RequestTag', 'IAM condition key checking tags sent in the create request.', 'شرط IAM على Tags الطلب.'],
    ['Conformity Monkey', 'Tag-or-terminate approach that removes non-compliant instances.', 'حذف الموارد المخالفة.'],
    ['AWS Billing dashboard', 'Overview of month-to-date costs, forecast and spend by service.', 'لوحة الفواتير.'],
    ['AWS Cost Explorer', 'Visualize and analyze costs over time; export to CSV.', 'تحليل التكاليف.'],
    ['AWS Budgets', 'Custom budgets with alerts when actual or forecast costs exceed them.', 'ميزانيات وتنبيهات.'],
    ['Cost and Usage Report', 'Most detailed report of AWS costs and usage.', 'تقرير تفصيلي للتكلفة.'],
    ['CloudWatch billing alarm', 'Alarm on estimated charges; created in us-east-1; notifies via SNS.', 'إنذار الفاتورة.'],
    ['Right-sizing', 'Matching instance type/size to actual workload needs.', 'اختيار الحجم المناسب.'],
    ['Stopinator', 'Script that stops/starts resources by tag to save cost; can run on Lambda.', 'سكربت إيقاف وتشغيل الموارد.'],
    ['AWS Trusted Advisor', 'Best-practice checks in 5 categories with real-time recommendations.', 'مستشار أفضل الممارسات.'],
    ['Service control policy (SCP)', 'AWS Organizations policy setting permission boundaries; max size 5,120 bytes.', 'سياسة على مستوى المنظمة.']
  ],

  summary: [
    'Tags are case-sensitive key-value pairs (max 50 per resource) for identifying, organizing, automating and cost-tracking resources.',
    'Mandate tags with IAM Condition keys (aws:RequestTag, aws:TagKeys); verify with the AWS Config required-tags rule.',
    'Cloud cost benefit: pay for what you use and turn off what you don’t.',
    'Tools: Billing dashboard, Cost Explorer (CSV export), Budgets (alerts/forecasts), Cost and Usage Report, CloudWatch billing alarms (us-east-1, SNS).',
    'Reduce cost: right-size, T2/T3, Reserved/Spot, serverless, managed services, Trusted Advisor, budgets.',
    'Stopinator stops/starts tagged resources; best run serverless with Lambda + CloudWatch Events.',
    'Trusted Advisor checks cost optimization, performance, security, fault tolerance and service limits.'
  ],
  summaryAr: 'الخلاصة: الـ <span class="en">Tags</span> أساس تنظيم الموارد ومتابعة التكلفة، ونفرضها بـ IAM ونتحقق منها بـ Config. أدوات التكلفة: Billing dashboard و Cost Explorer و Budgets وإنذار الفواتير في us-east-1. نوفر بالحجم المناسب و Reserved/Spot و Serverless وإيقاف الموارد غير المستخدمة (Stopinator)، و <span class="en">Trusted Advisor</span> يعطي توصيات في 5 فئات.',
  keyPoints: [
    'Max <b>50 tags</b> per resource; keys and values are <b>case-sensitive</b>.',
    'IAM = mandate tags at creation; Config = periodically verify.',
    'Billing alarms are created in <b>us-east-1</b>.',
    'Trusted Advisor categories: cost, performance, security, fault tolerance, service limits.',
    'Serverless stopinator = Lambda + CloudWatch Events schedule.',
    'SCP maximum size = <b>5,120 bytes</b>.'
  ],

  mcq: [
    { q: 'What is the maximum number of tags per AWS resource (per the course)?', o: ['10', '50', '100', 'Unlimited'], a: 1, e: 'A maximum of 50 tags per resource.' },
    { q: 'Which statement about tags is true?', o: ['Keys and values are case-insensitive', 'Keys and values are case-sensitive', 'You can delete aws: prefixed tags', 'Tags can only be added at creation'], a: 1, e: 'Tag keys and values are case-sensitive; aws: tags are built-in.' },
    { q: 'How can you prevent users from creating EBS volumes without a costcenter tag?', o: ['AWS Budgets', 'IAM policy with a Condition on aws:RequestTag', 'Cost Explorer', 'Trusted Advisor'], a: 1, e: 'IAM Condition keys like aws:RequestTag and aws:TagKeys enforce tags at creation.' },
    { q: 'Which AWS Config managed rule checks that resources have specific tags?', o: ['required-tags', 'tag-policy', 'ec2-tagged', 'approved-amis'], a: 0, e: 'The required-tags rule takes tag1Key (and optional tag1Value).' },
    { q: 'In which Region must CloudWatch billing alarms be created?', o: ['Any Region', 'us-west-2', 'us-east-1', 'eu-central-1'], a: 2, e: 'Billing metrics are stored centrally in us-east-1.' },
    { q: 'Which tool sends alerts when costs are FORECAST to exceed a set amount?', o: ['AWS Budgets', 'Billing dashboard', 'AWS Config', 'CloudTrail'], a: 0, e: 'Budgets alert on actual or forecasted costs exceeding the budget.' },
    { q: 'Which tool lets you visualize costs over time and export to .csv?', o: ['AWS Cost Explorer', 'Trusted Advisor', 'Systems Manager', 'AWS Budgets'], a: 0, e: 'Cost Explorer visualizes costs over time and exports CSV.' },
    { q: 'Which is NOT a Trusted Advisor category?', o: ['Cost optimization', 'Fault tolerance', 'Service limits', 'Code quality'], a: 3, e: 'Categories: cost optimization, performance, security, fault tolerance, service limits.' },
    { q: 'What is the most efficient way to run a stopinator script every evening at 18:00?', o: ['A t2.micro EC2 instance running cron', 'AWS Lambda triggered by a CloudWatch Events schedule', 'A manual reminder', 'An RDS instance'], a: 1, e: 'A serverless model (Lambda + CloudWatch Events) avoids running a server.' },
    { q: 'Which is a Trusted Advisor cost optimization check?', o: ['Unused Elastic IP addresses', 'MFA on root', 'S3 bucket permissions', 'CloudFront usage'], a: 0, e: 'Idle instances, underused load balancers/volumes and unused Elastic IPs are cost checks.' },
    { q: 'What is the maximum size of an SCP document in AWS Organizations?', o: ['2,048 characters', '5,120 bytes', '10,240 characters', '10,510 bytes'], a: 1, e: 'SCPs can be up to 5,120 bytes.' },
    { q: 'Which approach helps find long-running idle instances?', o: ['CloudWatch metrics', 'AWS SCT', 'Route 53', 'S3 versioning'], a: 0, e: 'Use CloudWatch metrics (e.g., low CPU) to find idle instances.' }
  ],

  tf: [
    { q: 'Tags with the aws: prefix can be edited or removed by users.', a: false, e: 'They are built-in and cannot be removed.' },
    { q: 'Resources created by a CloudFormation stack can inherit the stack tag.', a: true, e: 'aws:cloudformation:stack-name propagates.' },
    { q: 'AWS best practice is to use fewer tags rather than more.', a: false, e: 'Use more tags rather than too few.' },
    { q: 'All Trusted Advisor checks are free for every account.', a: false, e: 'Additional checks need Business or Enterprise support.' },
    { q: 'Billing alerts can send email through an SNS topic.', a: true, e: 'CloudWatch billing alarms notify via SNS.' },
    { q: 'Downsizing an instance type is a way to reduce cost.', a: true, e: 'Right-sizing (e.g., t2.small → t2.micro) saves money.' },
    { q: 'You need an EC2 instance to run a stopinator script.', a: false, e: 'A serverless Lambda function works.' }
  ],

  practice: [
    { q: 'List six common tag keys.', a: 'Environment, Application, Owner, Department, Cost center, Purpose (also Stack).' },
    { q: 'Explain how IAM and AWS Config work together to enforce tagging.', a: 'IAM policy Conditions mandate specific tags when resources are created; AWS Config’s required-tags rule periodically verifies that all resources are tagged and flags non-compliant ones.' },
    { q: 'Write a CLI command that tags instance i-123 with Owner=Sophie.', a: '<code>aws ec2 create-tags --resources i-123 --tags "Key=Owner,Value=Sophie"</code>' },
    { q: 'List five ways to design for cost reduction.', a: 'Right-size; T2/T3; Reserved or Spot Instances; serverless; managed services; Trusted Advisor; budgets.' },
    { q: 'What are the five Trusted Advisor categories? Give two cost checks.', a: 'Cost optimization, performance, security, fault tolerance, service limits. Cost checks: idle EC2/RDS instances, unused Elastic IPs, underused volumes/load balancers.' },
    { q: 'What are two ways to optimize an EC2 instance’s utilization?', a: 'Select the right instance type, and choose the correct size for the attached storage volumes.' }
  ]
});
