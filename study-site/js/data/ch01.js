/* Module 1: Understanding Systems Operations on AWS */
CHAPTERS.push({
  id: 1,
  short: 'Systems Operations on AWS',
  title: 'Understanding Systems Operations on AWS',
  titleAr: 'فهم عمليات الأنظمة (SysOps) على AWS',
  icon: '🧭',
  color: '#5b5bd6',
  objectives: [
    'Describe system operations in the cloud related to automated and repeatable deployments.',
    'Explain AWS Regions and edge locations, and the criteria for selecting them.',
    'Describe core services for system operations: network, compute, and access.',
    'Explain how AWS Identity and Access Management (IAM) secures AWS account resources.',
    'Describe AWS Command Line Interface (AWS CLI) features.'
  ],
  overview: 'This module introduces what a SysOps engineer does, the three core services every deployment uses (Amazon EC2, Amazon VPC and IAM), where AWS resources “live” (global, Regional or Availability Zone scope), how IAM controls who can do what, and how to work with AWS from the command line.',
  overviewAr: 'في هذا الفصل نتعرف على شغل مهندس الـ <span class="en">SysOps</span>: بناء الأنظمة واختبارها ونشرها ومراقبتها وحمايتها. نتعلم الخدمات الأساسية <span class="en">(EC2, VPC, IAM)</span>، ونطاق كل خدمة (عالمي، إقليمي، أو داخل <span class="en">Availability Zone</span>)، وكيف نتحكم بالصلاحيات عن طريق <span class="en">IAM</span>، وكيف نستخدم <span class="en">AWS CLI</span>.',

  sections: [
    {
      id: 'sysops',
      title: 'What is systems operations (SysOps)?',
      body: `
<p><b>Systems operations</b> are the responsibilities and tasks required to <b>build (create), test, deploy, monitor, maintain, and safeguard</b> complex computing systems.</p>
${H.cards([
  ['🏗️ Build', 'Create reusable infrastructure templates.'],
  ['🧪 Test', 'Make sure the system works as expected.'],
  ['🚀 Deploy', 'Release infrastructure and applications.'],
  ['📈 Monitor', 'Watch health and performance.'],
  ['🔧 Maintain', 'Patch, update and fix.'],
  ['🛡️ Safeguard', 'Keep the system secure.']
])}
${H.h('Systems operations in the cloud = automation')}
<p>In the cloud, system operations are <b>automated</b> using a <b>script, program, or template</b>. Automation enables:</p>
${H.ul([
  '<b>Repeatable deployment</b> of infrastructure and applications on demand.',
  'Creation of <b>self-describing systems</b> (the template documents what is deployed).',
  'Building <b>well-tested, secure systems</b>.'
])}
<p>The same script/template can create identical <b>Development</b>, <b>Test</b>, and <b>Production</b> environments.</p>
${H.ar('الـ <span class="en">SysOps</span> يعني كل المهام اللي نحتاجها عشان <b>نبني ونختبر وننشر ونراقب ونصون ونحمي</b> الأنظمة. في السحابة نسوي هذا الشي <b>بالأتمتة (Automation)</b> باستخدام سكربت أو قالب <span class="en">(template)</span>، فنقدر ننشئ نفس البيئة بالضبط للتطوير والاختبار والإنتاج بدون أخطاء يدوية.')}
${H.ex('One CloudFormation template creates a VPC, subnets and EC2 web servers. You run it three times to get identical <b>Dev</b>, <b>Test</b> and <b>Prod</b> environments — no manual clicking, no differences between them.')}
`
    },
    {
      id: 'core-services',
      title: 'Core services: Compute, Network, Access',
      body: `
<p>Three key AWS services are used in almost every systems operations task (they are covered in detail in later modules):</p>
${H.tbl(['Category', 'Service', 'What it gives you'], [
  ['<b>Compute</b>', 'Amazon Elastic Compute Cloud (Amazon EC2)', 'Virtual computing environments (instances) launched from <b>Amazon Machine Images (AMIs)</b>. Scalable and optimizable.'],
  ['<b>Network</b>', 'Amazon Virtual Private Cloud (Amazon VPC)', 'Virtual networks that are <b>logically isolated</b>. You configure IP ranges, routing, gateways and security settings.'],
  ['<b>Access</b>', 'AWS Identity and Access Management (IAM)', 'Manage access and authentication: <b>users, groups, roles and policies</b>, plus identity federation.']
])}
${H.ar('عندنا ثلاث خدمات أساسية:<br>• <span class="en">EC2</span> = الحوسبة (سيرفرات افتراضية تنطلق من <span class="en">AMI</span>).<br>• <span class="en">VPC</span> = الشبكة الخاصة المعزولة (نحدد فيها الـ <span class="en">IP ranges</span> والـ <span class="en">routing</span> والـ <span class="en">gateways</span>).<br>• <span class="en">IAM</span> = التحكم بالدخول والصلاحيات (مستخدمين، مجموعات، أدوار، سياسات).')}
`
    },
    {
      id: 'scope',
      title: 'Scope of AWS services: Global, Region, Availability Zone',
      body: `
<p>Some AWS resources are <b>global</b>, some are <b>Regional</b>, and some exist only in the <b>Availability Zone (AZ)</b> where you created them. Knowing the scope is important for troubleshooting.</p>
${H.tbl(['Scope', 'Resources (from the slides)'], [
  ['🌍 <b>Global</b>', 'IAM users, groups and roles · Amazon Route 53 hosted zones and record sets · Amazon CloudFront distributions'],
  ['🗺️ <b>Region</b>', 'Amazon S3 buckets · AMIs · Amazon CloudWatch metrics · Amazon EBS snapshots · Amazon ElastiCache clusters · Amazon VPC'],
  ['🏢 <b>Availability Zone</b>', 'Amazon EC2 instances · Amazon EBS volumes · Amazon RDS DB instances · Subnets']
])}
${H.ex('You create an AMI from an EC2 instance in <code>us-east-1</code>. The AMI is Regional, so to launch the same image in <code>eu-central-1</code> you must <b>copy the AMI</b> to that Region first. But an IAM user you create can be used in every Region because IAM is global.')}
${H.h('Choosing a Region')}
${H.ul([
  '<b>Cost</b> — prices vary by Region.',
  '<b>Legal / data governance</b> — a country’s laws can restrict what data can cross borders (data sovereignty).',
  '<b>Latency</b> — choose a Region close to your customers.',
  '<b>Services offered</b> — not every service is available in every Region.'
])}
<p>Every Region has at least <b>two Availability Zones</b>. <b>Edge locations</b> are used by services like Amazon CloudFront and Route 53 to serve users with low latency.</p>
${H.ar('بعض الموارد <b>عالمية</b> مثل <span class="en">IAM</span> و <span class="en">Route 53</span> و <span class="en">CloudFront</span>، وبعضها <b>إقليمية (Region)</b> مثل <span class="en">S3 buckets</span> و <span class="en">AMIs</span> و <span class="en">VPC</span> و <span class="en">EBS snapshots</span>، وبعضها داخل <b>Availability Zone</b> فقط مثل <span class="en">EC2 instances</span> و <span class="en">EBS volumes</span> و <span class="en">Subnets</span> و <span class="en">RDS</span>.<br>نختار الـ <span class="en">Region</span> حسب: <b>التكلفة، القوانين وحماية البيانات، وقرب المكان من العملاء (Latency)</b>.')}
${H.tip('Exam trick: <b>Subnet = AZ</b>, <b>VPC = Region</b>, <b>IAM = Global</b>. An EBS <b>volume</b> is AZ-scoped, but an EBS <b>snapshot</b> is Regional.')}
`
    },
    {
      id: 'limits',
      title: 'Service limits (quotas)',
      body: `
<p>AWS applies default <b>service limits</b> to every account to <b>limit potential excessive charges</b> and keep the AWS network healthy.</p>
${H.tbl(['Type', 'Meaning', 'Example'], [
  ['<b>Soft limit</b>', 'Can be changed on request to AWS Support (Service Limit Increase). Exceeding some soft limits might cause performance degradation.', 'Running On-Demand t2.large instances: default per-Region limit of 20. The 21st gives a capacity error until you request an increase.'],
  ['<b>Hard limit</b>', 'Cannot be changed.', 'Amazon SNS API throttling: 100 Subscribe transactions per second.']
])}
${H.ar('كل حساب له <b>حدود (Limits)</b> عشان يحميك من فواتير كبيرة بالغلط. فيه نوعين:<br>• <b>Soft limit</b>: تقدر تطلب زيادته من <span class="en">AWS Support</span>.<br>• <b>Hard limit</b>: ثابت وما يتغير.')}
`
    },
    {
      id: 'iam-intro',
      title: 'IAM: introduction and authentication',
      body: `
<p><b>AWS Identity and Access Management (IAM)</b> lets you <b>centrally manage authentication and access</b> to AWS resources.</p>
${H.ul([
  'Offered as a feature of your AWS account at <b>no charge</b>.',
  'Create <b>users, groups and roles</b>.',
  'Apply <b>policies</b> to them to control access to AWS resources.'
])}
${H.h('Two ways to authenticate')}
${H.tbl(['Access type', 'Credentials used', 'Used by'], [
  ['<b>Programmatic access</b>', '<b>Access key ID</b> + <b>secret access key</b>', 'API, AWS CLI, SDKs and other development tools'],
  ['<b>Console access</b>', 'Account ID or alias, IAM user name and password (+ MFA code if enabled)', 'AWS Management Console (web browser)']
])}
${H.h('Types of security credentials')}
${H.tbl(['Credential', 'Purpose'], [
  ['Email address + password', 'Associated with the AWS account <b>root user</b>.'],
  ['IAM user name + password', 'Used to sign in to the <b>AWS Management Console</b>.'],
  ['Access keys', 'Typically used with the <b>AWS CLI</b> and programmatic requests (APIs and SDKs).'],
  ['Multi-factor authentication (MFA)', 'Extra layer of security; can be enabled for the root account and IAM users.'],
  ['Key pairs', 'Used only for specific AWS services such as <b>Amazon EC2</b> (e.g., SSH login).']
])}
${H.ar('<span class="en">IAM</span> خدمة <b>مجانية</b> نتحكم فيها مين يدخل (Authentication) وش يقدر يسوي (Authorization).<br>• الدخول البرمجي <span class="en">(CLI / SDK / API)</span> يستخدم <b>Access Key ID + Secret Access Key</b>.<br>• الدخول للـ <span class="en">Console</span> يستخدم <b>اسم المستخدم وكلمة المرور</b> + <span class="en">MFA</span> إذا مفعّل.<br>• الـ <span class="en">Key pairs</span> تُستخدم لخدمات معينة مثل الدخول على <span class="en">EC2</span>.')}
`
    },
    {
      id: 'policies',
      title: 'IAM policies and permissions',
      body: `
<p>A <b>policy</b> is a JSON document that defines permissions. Policy types, in order of how often they are used:</p>
${H.cards([
  ['Identity-based', 'Attached to IAM identities — users, groups, roles. Can be <b>managed</b> (reusable) or <b>inline</b> (embedded in one identity).'],
  ['Resource-based', 'Attached to a resource, e.g. <b>Amazon S3 bucket policies</b> and IAM role trust policies.'],
  ['Organizations SCP', '<b>Service control policies</b> set permission boundaries for AWS Organizations or organizational units (OUs).'],
  ['Access control lists (ACLs)', 'Control which principals in other accounts can access a resource.']
])}
<p>The slides also list <b>permission policies</b>, <b>permission boundaries</b>, <b>managed policies</b> and <b>inline policies</b>.</p>
${H.h('Example IAM policy')}
${H.code(`{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Sid": "MFA-Access",
      "Effect": "Allow",
      "Action": "ec2:*",
      "Resource": "*",
      "Condition": {
        "BoolIfExists": { "aws:MultiFactorAuthPresent": "true" },
        "IpAddress":    { "aws:SourceIp": "1.2.3.4/32" }
      }
    }
  ]
}`)}
${H.tbl(['Element', 'Meaning in this example'], [
  ['<code>Effect</code>', '<b>Allow</b> (or Deny)'],
  ['<code>Action</code>', 'All Amazon EC2 actions (<code>ec2:*</code>)'],
  ['<code>Resource</code>', 'All resources (<code>*</code>)'],
  ['<code>Condition</code>', 'Only if the user signed in with <b>MFA</b> AND the request comes from IP <code>1.2.3.4</code>']
])}
${H.h('User-based vs resource-based permissions')}
${H.ul([
  '<b>User-based</b> answers: “What does a particular entity (e.g., Bob) have access to?”',
  '<b>Resource-based</b> answers: “Who has access to a particular resource (e.g., Resource X)?”'
])}
${H.ar('الـ <span class="en">Policy</span> هي ملف <span class="en">JSON</span> يحدد الصلاحيات. أهم عناصره: <span class="en">Effect</span> (سماح أو منع)، <span class="en">Action</span> (العملية)، <span class="en">Resource</span> (المورد)، <span class="en">Condition</span> (الشرط).<br>المثال يسمح بكل عمليات <span class="en">EC2</span> بشرط إن المستخدم داخل بـ <span class="en">MFA</span> ومن عنوان <span class="en">IP</span> معيّن.<br>• <b>Identity-based</b>: تنربط بالمستخدم/المجموعة/الدور ← "هذا الشخص وش يقدر يوصل؟"<br>• <b>Resource-based</b>: تنربط بالمورد نفسه مثل <span class="en">S3 bucket policy</span> ← "مين يقدر يوصل لهذا المورد؟"')}
`
    },
    {
      id: 'roles',
      title: 'IAM roles and best practices',
      body: `
<p>An <b>IAM role</b> is an identity with permissions that is <b>assumed</b> temporarily — it provides <b>temporary security credentials</b> instead of long-term keys.</p>
${H.h('Using IAM roles, you can provide:')}
${H.ul([
  '<b>AWS services</b> with access to other AWS resources (e.g., an EC2 instance reading from S3).',
  '<b>Switch roles</b> to access resources in your own AWS account or in <b>other AWS accounts (cross-account access)</b>.',
  'Access for <b>single sign-on</b> / identity federation (<b>SAML 2.0, OAuth 2.0</b>) — users are managed outside AWS in a directory.'
])}
<p>A role can be used interactively in the console, programmatically with the AWS CLI, or via the SDKs.</p>
${H.tip('<b>Key takeaway:</b> IAM roles can be assigned to EC2 instances to grant applications access to other AWS services and resources. Access keys provide programmatic access for the AWS CLI and SDKs.')}
${H.h('IAM best practices')}
${H.steps([
  '<b>Avoid using root credentials</b> for daily administration — create IAM users instead.',
  '<b>Delegate administration with least privilege</b> — grant only the permissions that are needed.',
  '<b>Use IAM roles to provide cross-account access.</b>',
  '<b>Implement MFA</b> for an additional level of account security (especially privileged users).',
  'Configure strong password policies and <b>rotate credentials regularly</b>.'
])}
<p>The <b>IAM Policy Simulator</b> lets you test and troubleshoot policies to see whether an action would be allowed or denied.</p>
${H.ar('الـ <span class="en">Role</span> مثل "قبعة" يلبسها مستخدم أو خدمة مؤقتاً، ويعطي <b>صلاحيات مؤقتة</b> بدون ما نحفظ مفاتيح دائمة. نستخدمه عشان:<br>• خدمة مثل <span class="en">EC2</span> توصل لـ <span class="en">S3</span>.<br>• الدخول بين حسابات مختلفة <span class="en">(Cross-account)</span>.<br>• تسجيل الدخول الموحد <span class="en">(SSO / Federation)</span>.<br>أفضل الممارسات: لا تستخدم حساب الـ <span class="en">root</span> يومياً، أعطِ أقل صلاحيات ممكنة <span class="en">(Least privilege)</span>، فعّل <span class="en">MFA</span>، واستخدم الـ <span class="en">Roles</span> للحسابات الأخرى.')}
${H.ex('<b>Module 1 scenario:</b> A contractor with thousands of staff, many AWS accounts and a directory service needs to give auditors access. ✅ Best answer: <b>create a federated identity for each auditor in the directory and assign each auditor a role in each account with appropriate permissions</b>. ❌ Not IAM users in every account (doesn’t scale), ❌ not SSH keys, ❌ never root passwords.', 'Exam scenario — سيناريو امتحان')}
`
    },
    {
      id: 'cli-basics',
      title: 'AWS CLI: installation and configuration',
      body: `
${H.h('Three ways to use AWS')}
${H.tbl(['Tool', 'Description'], [
  ['<b>AWS Management Console</b>', 'Easy-to-use graphical interface for AWS.'],
  ['<b>AWS Command Line Interface (CLI)</b>', 'Access AWS services from a Linux, Windows or Mac command line.'],
  ['<b>Software Development Kits (SDKs)</b>', 'Call AWS service APIs from most major programming languages.']
])}
${H.h('Install the AWS CLI on Linux (pip)')}
${H.code(`$ pip3 install awscli --upgrade --user     # --user installs into ~/.local/bin
$ aws --version
aws-cli/1.16.137 Python/3.7.3 Linux/4.14.77-81.59-amzn2.x86_64 botocore/1.12.127`)}
${H.h('Configure defaults with aws configure')}
${H.code(`$ aws configure
AWS Access Key ID [None]: AKIAIOSFODNN7EXAMPLE
AWS Secret Access Key [None]: wJalrXUtnFEMI/K7MDENG/bPxRfiCYEXAMPLEKEY
Default region name [None]: us-west-2
Default output format [None]: json`)}
${H.h('Output formats')}
${H.tbl(['Format', 'Description'], [
  ['<b>json</b>', '<b>Default</b> format. Useful for programmatic usage.'],
  ['<b>text</b>', 'Tab-delimited lines. Useful in bash or PowerShell scripts (grep, awk).'],
  ['<b>table</b>', 'Tabular form — human readable.']
])}
${H.ar('فيه 3 طرق نتعامل فيها مع <span class="en">AWS</span>: الـ <span class="en">Console</span> (واجهة رسومية)، الـ <span class="en">CLI</span> (أوامر)، والـ <span class="en">SDKs</span> (من داخل الكود).<br>الأمر <code>aws configure</code> نحدد فيه: <span class="en">Access Key</span>، <span class="en">Secret Key</span>، الـ <span class="en">Region</span> الافتراضي، وشكل المخرجات. الشكل الافتراضي هو <b>JSON</b>، و <b>text</b> مفيد للسكربتات، و <b>table</b> سهل القراءة.')}
`
    },
    {
      id: 'cli-commands',
      title: 'AWS CLI: command structure, --query, --filter, --dry-run',
      body: `
${H.h('Command format')}
<p><code>aws &lt;service&gt; &lt;operation&gt; &lt;parameters&gt; &lt;options&gt;</code></p>
${H.code(`aws ec2 stop-instances --instance-id i-1234567890abcdef0 --output json
aws ec2 run-instances  --cli-input-json file://webserver.json

$ aws help                       # general help
$ aws ec2 help                   # all EC2 commands (attach-volume, copy-snapshot, create-image ...)
$ aws ec2 describe-instances help`)}
<p><code>aws ec2 describe-instances</code> returns details of all EC2 instances in <b>JSON</b>: multiple items are returned as <b>arrays</b> (<code>"Instances": [ ... ]</code>) and values as <b>colon-separated name-value pairs</b>.</p>
${H.h('--query (client-side)')}
<p>Limits which <b>fields are displayed</b> from the result the server returned (uses JMESPath syntax).</p>
${H.code(`# first instance only
aws ec2 describe-instances --query 'Reservations[0].Instances[0]'
# state name of the first instance
aws ec2 describe-instances --query 'Reservations[0].Instances[0].State.Name'
# state name of ALL instances (wildcard *)
aws ec2 describe-instances --query 'Reservations[*].Instances[*].State.Name'`)}
${H.h('--filter (server-side)')}
<p>Restricts the <b>result set on the server</b> before it is returned.</p>
${H.code(`# only Windows instances
aws ec2 describe-instances --filter "Name=platform,Values=windows"

# instance IDs of t2.micro and t2.small instances only
aws ec2 describe-instances \\
  --query "Reservations[*].Instances[*].InstanceId" \\
  --filter "Name=instance-type,Values=t2.micro,t2.small"`)}
${H.h('--dry-run')}
<p>Checks whether you have the <b>required permissions without actually making the request</b>; returns an error response if unauthorized.</p>
${H.code(`aws ec2 run-instances --image-id ami-1a2b3c4d --count 1 --instance-type c5.large \\
  --key-name MyKeyPair --security-groups MySecurityGroup --dry-run`)}
${H.h('Common commands')}
${H.tbl(['Amazon EC2', 'Amazon S3'], [
  ['<code>aws ec2 run-instances</code>', '<code>aws s3 ls</code>'],
  ['<code>aws ec2 describe-instances</code>', '<code>aws s3 cp</code>'],
  ['<code>aws ec2 create-volume</code>', '<code>aws s3 mv</code>'],
  ['<code>aws ec2 create-vpc</code>', '<code>aws s3 rm</code>']
])}
${H.tip('<b>--filter</b> = server-side (what the server returns). <b>--query</b> = client-side (what is displayed). <b>--dry-run</b> = permission check, no real action.')}
${H.h('Why use the CLI instead of the console?')}
${H.ul([
  'Expedite administration tasks by running <b>hundreds of commands via a script</b>.',
  '<b>Automate</b> the creation and building of infrastructure.',
  'The solution architecture itself does <b>not</b> change — only the way you create it.'
])}
${H.ar('شكل الأمر: <code>aws service operation parameters options</code>.<br>• <b>--filter</b>: الفلترة تصير <b>على السيرفر</b> (يرجع لك نتائج أقل).<br>• <b>--query</b>: الفلترة تصير <b>عندك على الجهاز</b> (يختار أي حقول تنعرض).<br>• <b>--dry-run</b>: يتأكد إن عندك صلاحية بدون ما ينفذ الأمر فعلياً.<br>نستخدم الـ <span class="en">CLI</span> عشان نكتب سكربتات تنفذ مئات الأوامر ونأتمت بناء البنية التحتية.')}
`
    },
    {
      id: 'project',
      title: 'Mom & Pop Café project and Activity 1',
      body: `
<p>Throughout the course you help <b>Mom & Pop Café & Bakery</b> (owners Phillip and Emma Evans, café manager Sophie, and student Darsh) solve business needs with AWS. The AWS team includes Alejandro (TAM), Raquel (Solutions Architect), Matt (Sr. SysOps Engineer) and Natalia (Developer).</p>
<p>Project objectives: translate customer requirements into a technical solution, present it, and use <b>AWS best practices for a frugal, resilient and secure solution</b>.</p>
${H.h('Module 1 business need')}
<p>Sophie needs help <b>installing the AWS CLI</b> and <b>establishing IAM controls</b> for herself and Darsh.</p>
<p><b>Activity 1:</b> manually install and configure the AWS CLI on a Red Hat EC2 instance (via SSH), then interact with AWS services using the CLI.</p>
<p>You also start a <b>troubleshooting knowledge base</b> — an ongoing document where you record problems and fixes (this module: <i>Security & Compliance</i> and <i>Foundational IT</i>).</p>
${H.ar('مشروع الكورس عن مقهى <b>Mom & Pop Café</b>. في هذا الفصل صوفي تحتاج تثبيت <span class="en">AWS CLI</span> وإعداد صلاحيات <span class="en">IAM</span> لها ولدارش. وكمان نبدأ نكتب <b>قاعدة معرفة لحل المشاكل (Troubleshooting knowledge base)</b> نسجل فيها كل مشكلة وحلها.')}
`
    }
  ],

  terms: [
    ['Systems operations (SysOps)', 'Tasks to build, test, deploy, monitor, maintain and safeguard complex computing systems.', 'المهام المطلوبة لبناء واختبار ونشر ومراقبة وصيانة وحماية الأنظمة.'],
    ['Amazon EC2', 'Compute service providing virtual servers (instances) launched from AMIs.', 'خدمة حوسبة توفر سيرفرات افتراضية.'],
    ['Amazon VPC', 'A logically isolated virtual network in the AWS Cloud.', 'شبكة افتراضية خاصة ومعزولة داخل AWS.'],
    ['IAM', 'AWS Identity and Access Management — free service to centrally manage authentication and access.', 'خدمة مجانية لإدارة الهوية والصلاحيات.'],
    ['Region', 'A geographic area containing at least two Availability Zones.', 'منطقة جغرافية فيها على الأقل منطقتين توافر (AZ).'],
    ['Availability Zone (AZ)', 'One or more isolated data centers inside a Region. EC2 instances, EBS volumes, subnets and RDS instances live here.', 'مركز بيانات معزول داخل الـ Region.'],
    ['Edge location', 'Site used by CloudFront/Route 53 to deliver content to users with low latency.', 'موقع قريب من المستخدم لتوصيل المحتوى بسرعة.'],
    ['Soft limit', 'Service limit that can be raised by requesting an increase from AWS Support.', 'حد يمكن زيادته بطلب من الدعم.'],
    ['Hard limit', 'Service limit that cannot be changed.', 'حد ثابت لا يمكن تغييره.'],
    ['IAM user', 'An identity representing a person or application, with long-term credentials.', 'هوية تمثل شخص أو تطبيق ولها بيانات دخول دائمة.'],
    ['IAM group', 'A collection of IAM users; policies attached to the group apply to all its users.', 'مجموعة مستخدمين تشترك في نفس الصلاحيات.'],
    ['IAM role', 'An identity that is assumed temporarily and provides temporary security credentials.', 'هوية تُستخدم مؤقتاً وتعطي صلاحيات مؤقتة.'],
    ['IAM policy', 'JSON document (Effect, Action, Resource, Condition) that defines permissions.', 'ملف JSON يحدد الصلاحيات.'],
    ['Identity federation', 'Letting users managed outside AWS (e.g., corporate directory, SAML 2.0) access AWS via roles.', 'السماح لمستخدمين من نظام خارجي بالدخول عن طريق Roles.'],
    ['MFA', 'Multi-factor authentication — an extra layer of security (code in addition to password).', 'تحقق متعدد العوامل: طبقة أمان إضافية.'],
    ['Access keys', 'Access key ID + secret access key used for programmatic access (CLI, SDK, API).', 'مفاتيح للدخول البرمجي.'],
    ['Least privilege', 'Grant only the permissions required to perform a task.', 'إعطاء أقل صلاحيات ممكنة.'],
    ['--query', 'Client-side CLI option that limits which fields are displayed.', 'خيار يفلتر النتائج على جهازك.'],
    ['--filter', 'Server-side CLI option that restricts which resources are returned.', 'خيار يفلتر النتائج على السيرفر.'],
    ['--dry-run', 'Checks for required permissions without making the request.', 'يتحقق من الصلاحيات بدون تنفيذ.']
  ],

  summary: [
    'Systems operations = build, test, deploy, monitor, maintain and safeguard systems; in the cloud this is automated with scripts and templates for repeatable deployments.',
    'Core services: EC2 (compute), VPC (network), IAM (access).',
    'Resources have a scope: Global (IAM, Route 53, CloudFront), Regional (S3, AMIs, VPC, EBS snapshots, CloudWatch metrics), or AZ (EC2, EBS volumes, subnets, RDS).',
    'Choose a Region based on cost, legal/data-governance requirements and latency to customers.',
    'Service limits are soft (raise via AWS Support) or hard (cannot change).',
    'IAM is free; it manages users, groups, roles and policies. Use roles for EC2, cross-account access and federation.',
    'IAM best practices: no root for daily work, least privilege, MFA, roles for cross-account access.',
    'AWS CLI: configure with aws configure; output json/text/table; --filter is server-side, --query is client-side, --dry-run checks permissions.'
  ],
  summaryAr: 'الخلاصة: الـ <span class="en">SysOps</span> هو بناء وتشغيل الأنظمة، وفي السحابة نعتمد على الأتمتة. أهم الخدمات <span class="en">EC2</span> و <span class="en">VPC</span> و <span class="en">IAM</span>. لازم نعرف نطاق كل مورد (عالمي/إقليمي/AZ). <span class="en">IAM</span> مجاني ونستخدم فيه الـ <span class="en">Roles</span> بدل المفاتيح الدائمة، ونطبق أقل صلاحيات و <span class="en">MFA</span>. الـ <span class="en">CLI</span> يساعدنا نأتمت الشغل، و <span class="en">--filter</span> على السيرفر بينما <span class="en">--query</span> على جهازك.',
  keyPoints: [
    'IAM is <b>global</b> and <b>free</b>.',
    'IAM roles assigned to EC2 instances let applications access other AWS services — never store access keys on instances.',
    'Auditors / thousands of users with a directory → <b>identity federation + roles</b>.',
    '<b>--filter</b> = server-side; <b>--query</b> = client-side; <b>--dry-run</b> = permission check only.',
    'Default CLI output format is <b>JSON</b>.',
    'Subnets, EC2 instances and EBS volumes are <b>AZ-scoped</b>; VPCs, AMIs and S3 buckets are <b>Regional</b>.'
  ],

  mcq: [
    { q: 'Which of the following is NOT one of the systems operations activities listed in the course?', o: ['Build', 'Monitor', 'Safeguard', 'Market'], a: 3, e: 'SysOps = build, test, deploy, monitor, maintain and safeguard. Marketing is a business activity, not a systems operations task.' },
    { q: 'Which AWS resource is GLOBAL in scope?', o: ['Amazon S3 bucket', 'IAM role', 'Amazon EBS volume', 'Subnet'], a: 1, e: 'IAM users, groups and roles are global. S3 buckets are Regional; EBS volumes and subnets are AZ-scoped.' },
    { q: 'Which resource exists only in the Availability Zone where it was created?', o: ['Amazon VPC', 'Amazon Machine Image (AMI)', 'Amazon EBS volume', 'Amazon CloudFront distribution'], a: 2, e: 'EBS volumes (like EC2 instances, RDS instances and subnets) are AZ-scoped. VPCs and AMIs are Regional; CloudFront is global.' },
    { q: 'A user needs to call AWS from the AWS CLI. Which credentials are used?', o: ['IAM user name and password', 'Access key ID and secret access key', 'EC2 key pair', 'Root email address and password'], a: 1, e: 'Programmatic access (CLI, SDK, API) authenticates with an access key ID and secret access key.' },
    { q: 'Which CLI option limits the results on the SERVER side?', o: ['--query', '--output', '--filter', '--dry-run'], a: 2, e: '--filter restricts the result set on the server. --query is client-side and only limits what is displayed.' },
    { q: 'What does the --dry-run option do?', o: ['Runs the command in a test Region', 'Checks for required permissions without making the request', 'Shows only the first result', 'Formats the output as a table'], a: 1, e: '--dry-run checks whether you have permission and returns an error if unauthorized, without actually performing the action.' },
    { q: 'What is the default output format of the AWS CLI?', o: ['text', 'table', 'JSON', 'YAML'], a: 2, e: 'JSON is the default and is useful for programmatic use. Text is tab-delimited; table is human-readable.' },
    { q: 'An application running on an EC2 instance must read objects from S3. What is the BEST practice?', o: ['Store access keys in a file on the instance', 'Attach an IAM role to the instance', 'Use the root account keys', 'Make the bucket public'], a: 1, e: 'IAM roles (instance profiles) give applications temporary credentials that are rotated automatically — no keys stored on the instance.' },
    { q: 'A company with thousands of staff and a directory service must give auditors access to many AWS accounts. What should they do?', o: ['Create an IAM user for each auditor in each account', 'Give auditors the root passwords', 'Create a federated identity for each auditor and assign a role in each account', 'Give auditors SSH keys to EC2 instances'], a: 2, e: 'Identity federation with the existing directory plus roles in each account scales and follows least privilege. Root access and SSH keys are insecure.' },
    { q: 'Which statement about service limits is correct?', o: ['All limits can be raised by AWS Support', 'Soft limits can be raised on request; hard limits cannot', 'Hard limits can be raised by paying more', 'Limits only exist for free-tier accounts'], a: 1, e: 'Soft limits (e.g., 20 On-Demand t2.large per Region) can be increased through AWS Support; hard limits (e.g., SNS 100 Subscribe TPS) cannot.' },
    { q: 'Which IAM policy type is an Amazon S3 bucket policy?', o: ['Identity-based policy', 'Resource-based policy', 'Service control policy', 'Inline user policy'], a: 1, e: 'Bucket policies are attached to the resource (the bucket), so they are resource-based policies.' },
    { q: 'Which of these is NOT a factor for selecting an AWS Region?', o: ['Cost', 'Latency to customers', 'Legal/data-governance requirements', 'The color of the AWS console'], a: 3, e: 'Region selection is based on cost, data-governance/legal requirements, latency (proximity), and service availability.' },
    { q: 'Which command displays the state name of ALL instances?', o: ["aws ec2 describe-instances --query 'Reservations[0].Instances[0].State.Name'", "aws ec2 describe-instances --query 'Reservations[*].Instances[*].State.Name'", 'aws ec2 describe-instances --filter State', 'aws ec2 describe-instances --dry-run'], a: 1, e: 'The wildcard [*] selects all reservations and all instances; [0] selects only the first.' }
  ],

  tf: [
    { q: 'IAM is offered at no additional charge.', a: true, e: 'IAM is a feature of your AWS account offered at no charge.' },
    { q: 'An AMI created in one Region can be used directly in any other Region.', a: false, e: 'AMIs are Regional. You must copy the AMI to the other Region first.' },
    { q: 'The --query option is a server-side operation.', a: false, e: '--query is client-side; --filter is server-side.' },
    { q: 'You should use the root account credentials for daily administration.', a: false, e: 'Best practice: avoid using root credentials for daily work; create IAM users with least privilege.' },
    { q: 'MFA can be enabled for both the root account and IAM users.', a: true, e: 'MFA adds an extra layer of security and can be enabled for both.' },
    { q: 'Every AWS Region has at least two Availability Zones.', a: true, e: 'Each Region contains multiple (at least two) isolated Availability Zones.' },
    { q: 'Using the AWS CLI instead of the console changes the solution architecture.', a: false, e: 'The architecture stays the same; the CLI just lets you script and automate its creation.' },
    { q: 'Hard limits can be increased by opening a case with AWS Support.', a: false, e: 'Only soft limits can be increased; hard limits cannot be changed.' }
  ],

  practice: [
    { q: 'List the six systems operations activities and explain how automation helps them in the cloud.', a: 'Build, test, deploy, monitor, maintain, safeguard. Automation (scripts, programs, templates) gives <b>repeatable deployments on demand</b>, <b>self-describing systems</b>, and <b>well-tested, secure systems</b> — the same template can build Dev, Test and Prod identically.' },
    { q: 'Classify these resources as Global, Regional or AZ: IAM role, S3 bucket, subnet, EBS snapshot, EC2 instance, Route 53 hosted zone.', a: '<b>Global:</b> IAM role, Route 53 hosted zone. <b>Regional:</b> S3 bucket, EBS snapshot. <b>AZ:</b> subnet, EC2 instance.' },
    { q: 'Explain the difference between --filter and --query with an example.', a: '<code>--filter</code> is applied by the server, so fewer resources are returned (e.g., <code>--filter "Name=platform,Values=windows"</code> returns only Windows instances). <code>--query</code> is applied by the client to choose which fields to display (e.g., <code>--query \'Reservations[*].Instances[*].InstanceId\'</code> shows only IDs).' },
    { q: 'Read this policy condition and explain it: <code>"BoolIfExists": {"aws:MultiFactorAuthPresent": "true"}, "IpAddress": {"aws:SourceIp": "1.2.3.4/32"}</code>', a: 'The Allow statement only applies when the request was authenticated with <b>MFA</b> AND comes from the single IP address <b>1.2.3.4</b> (/32 = one address).' },
    { q: 'Give four IAM best practices.', a: '1) Avoid root credentials for daily administration. 2) Delegate with least privilege. 3) Use IAM roles for cross-account access. 4) Enable MFA (plus strong password policy and regular credential rotation).' },
    { q: 'Why would a SysOps engineer use the AWS CLI instead of the AWS Management Console?', a: 'To expedite administration by running hundreds of commands in a script and to automate the creation/building of infrastructure — making it repeatable and less error-prone.' }
  ]
});
