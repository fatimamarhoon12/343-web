/* Module 2: Tooling and Automation */
CHAPTERS.push({
  id: 2,
  short: 'Tooling and Automation',
  title: 'Tooling and Automation',
  titleAr: 'الأدوات والأتمتة',
  icon: '🛠️',
  color: '#0ea5e9',
  objectives: [
    'Describe the purpose and function of AWS Systems Manager and its features.',
    'Describe the purpose and function of AWS Tools for PowerShell.',
    'Identify additional tools for automation: SDKs, AWS CloudFormation and AWS OpsWorks.',
    'Explain how Amazon S3 can be used to host a static website.'
  ],
  overview: 'This module covers the tools a SysOps engineer uses to automate repetitive work: AWS Systems Manager (Run Command, Session Manager, Patch Manager, Parameter Store and more), AWS Tools for PowerShell, the SDKs, AWS CloudFormation, AWS OpsWorks — and how to host a static website on Amazon S3.',
  overviewAr: 'هذا الفصل عن الأدوات اللي تخلينا نأتمت الشغل المتكرر: أهمها <span class="en">AWS Systems Manager</span> بكل ميزاته، وأدوات <span class="en">PowerShell</span>، والـ <span class="en">SDKs</span>، و <span class="en">CloudFormation</span>، و <span class="en">OpsWorks</span>. وفي النهاية نتعلم كيف نستضيف موقع ثابت <span class="en">(Static website)</span> على <span class="en">S3</span>.',

  sections: [
    {
      id: 'ssm-overview',
      title: 'AWS Systems Manager overview',
      body: `
<p><b>AWS Systems Manager</b> gives you visibility and control of your infrastructure. It helps automate operational tasks across <b>Amazon EC2 instances and on-premises servers</b> — software inventory, OS patches, system images, and OS management and configuration.</p>
${H.h('Features')}
${H.cards([
  ['Automation', 'Automate common IT tasks with automation documents.'],
  ['Run Command', 'Run commands/scripts on many instances remotely.'],
  ['Session Manager', 'Secure shell access without SSH keys or open ports.'],
  ['Patch Manager', 'Deploy OS and software patches automatically.'],
  ['Maintenance Windows', 'Schedule time windows for admin tasks.'],
  ['State Manager', 'Keep instances in a consistent configuration.'],
  ['Parameter Store', 'Store configuration data and secrets.'],
  ['Inventory', 'Collect information about instances and software.'],
  ['Insights dashboard', 'Operational data for each resource.'],
  ['Documents', 'JSON/YAML documents (SSM documents) that define the actions to perform.']
])}
${H.ar('<span class="en">Systems Manager</span> هي "علبة أدوات" لإدارة السيرفرات — سواء على <span class="en">EC2</span> أو سيرفرات داخل الشركة <span class="en">(on-premises)</span>. من خلالها نشغّل أوامر على مئات السيرفرات مرة وحدة، نركّب التحديثات <span class="en">(patches)</span>، نحفظ الإعدادات والأسرار، ونجمع معلومات عن البرامج المثبتة.')}
`
    },
    {
      id: 'ssm-automation-run',
      title: 'Automation, Run Command and Session Manager',
      body: `
${H.h('Automation')}
<p>Safely automate common and repetitive IT operations and management tasks across AWS resources.</p>
${H.steps(['Create an automation document', 'Run the automation document', 'Monitor and test the automation'])}
${H.h('Run Command')}
${H.ul([
  'Use <b>predefined commands</b> (provided by Amazon, e.g. <code>AWS-RunShellScript</code>) or <b>create your own</b>.',
  'Choose target <b>instances or tags</b>.',
  'Choose <b>controls or schedules</b> (e.g., rate control, error threshold).',
  '<b>Run the command</b> — no need to log in to each server.'
])}
${H.ex('In Lab 1, a SysOps user uses <b>Run Command</b> with <code>AWS-RunShellScript</code> to install Apache HTTP Server, PHP and the AWS SDK for PHP on a managed instance — without SSH.')}
${H.h('Session Manager')}
<p>Securely connect to instances <b>without opening inbound ports, using bastion hosts, or maintaining SSH keys</b>. Works for Windows and Linux. Sessions can be <b>logged</b> to <b>Amazon CloudWatch Logs</b> or an <b>Amazon S3 bucket</b>.</p>
${H.code(`aws ssm start-session --target i-0123456789abcdef0`)}
${H.ar('• <b>Automation</b>: نكتب مستند أتمتة، نشغله، ونراقبه.<br>• <b>Run Command</b>: نشغل أمر أو سكربت على مجموعة سيرفرات (نختارها بالـ <span class="en">ID</span> أو الـ <span class="en">Tags</span>) بدون ما ندخل على كل واحد.<br>• <b>Session Manager</b>: ندخل على السيرفر بأمان <b>بدون فتح منفذ 22 وبدون Bastion host وبدون مفاتيح SSH</b>، ونقدر نسجل الجلسة في <span class="en">CloudWatch Logs</span> أو <span class="en">S3</span>.')}
${H.tip('If a question says “connect to instances <b>without opening inbound ports</b> or managing SSH keys” → the answer is <b>Session Manager</b>.')}
`
    },
    {
      id: 'ssm-patch',
      title: 'Patch Manager, Maintenance Windows and State Manager',
      body: `
${H.h('Patch Manager')}
<p>Deploy operating system and software patches <b>automatically across large groups</b> of Amazon EC2 or on-premises instances.</p>
${H.steps(['Create a <b>patch baseline</b>.', 'Create a <b>maintenance window</b> for patching.', 'Apply patches and reboot instances.', 'Audit results with <b>patch compliance</b>.'])}
${H.h('Maintenance Windows')}
<p>Schedule windows of time to run administrative and maintenance tasks across your instances.</p>
${H.steps(['Create a Maintenance Window', 'Assign targets', 'Assign tasks', 'Review status after tasks are complete'])}
${H.h('State Manager')}
<p>Maintain a <b>consistent configuration</b> of Amazon EC2 or on-premises instances.</p>
${H.steps(['Choose a predefined SSM document or create one', 'Associate your instances with the document', 'Specify a schedule for the state', 'Output data to Amazon S3 (optional)'])}
${H.tip('Patch Manager + Maintenance Windows can be used to apply operating system patches based on a <b>predefined schedule</b>.')}
${H.ar('• <b>Patch Manager</b>: يركّب التحديثات تلقائياً على مجموعات كبيرة من السيرفرات (نحدد <span class="en">Patch baseline</span> ← نافذة صيانة ← تطبيق التحديثات ← نراجع الامتثال).<br>• <b>Maintenance Windows</b>: نحدد وقت معيّن (مثلاً الساعة 2 الفجر) لتنفيذ مهام الصيانة.<br>• <b>State Manager</b>: يحافظ إن كل السيرفرات تبقى على نفس الإعدادات دائماً.')}
`
    },
    {
      id: 'ssm-params',
      title: 'Parameter Store, Inventory and Insights',
      body: `
${H.h('Parameter Store')}
<p>Centralized, hierarchical storage for configuration data and secrets (e.g., database user names and passwords). Parameters use <b>unique hierarchical names</b> like <code>/Dev/DB/UserName</code>. Secret values can be encrypted using <b>AWS Key Management Service (KMS)</b>. Documents and scripts reference parameters with <code>{{ssm:name}}</code>.</p>
${H.code(`{
  "schemaVersion": "2.2",
  "description": "Sample schema version 2.2 document v3.",
  "parameters": {
    "dbname": { "type": "String", "default": "{{ssm:/Dev/DB/UserName}}" }
  },
  "mainSteps": [{
    "action": "aws:runShellScript",
    "name": "runShellScript",
    "inputs": { "runCommand": ["echo DBUserName: {{ dbname }}"] }
  }]
}`)}
${H.h('Inventory')}
<p>Collects information about instances and the software installed on them: <b>application data, files, network configurations, Windows services, server roles, updates, and system properties</b>.</p>
${H.h('Insights dashboard')}
<p>A display of operational data for each resource, for example: <b>API calls from AWS CloudTrail</b>, <b>resource configuration changes from AWS Config</b>, software inventory, and <b>patch compliance status</b> by resource group. It integrates with CloudWatch dashboards, Trusted Advisor notifications and Personal Health Dashboard alerts.</p>
${H.ar('• <b>Parameter Store</b>: مكان مركزي نحفظ فيه الإعدادات وكلمات المرور بأسماء هرمية مثل <code>/Dev/DB/UserName</code>، ونقدر نشفرها بـ <span class="en">KMS</span>. بدل ما نكتب كلمة المرور داخل الكود!<br>• <b>Inventory</b>: يجمع معلومات عن السيرفرات والبرامج المثبتة عليها.<br>• <b>Insights</b>: لوحة تعرض بيانات تشغيلية (من <span class="en">CloudTrail</span> و <span class="en">Config</span> وحالة التحديثات).')}
${H.ex('Instead of hard-coding the DB password in a PHP app, the app reads <code>/Prod/DB/Password</code> from Parameter Store. To change the password you update one parameter — no code change.')}
`
    },
    {
      id: 'powershell-sdk',
      title: 'AWS Tools for PowerShell and SDKs',
      body: `
<p><b>AWS Tools for PowerShell</b> let you script operations on AWS resources from the PowerShell command line — e.g., create and configure security groups, launch instances, create/delete S3 buckets, perform IAM tasks, publish CloudWatch metrics.</p>
${H.code(`# Launch an EC2 instance
PS C:\\> New-EC2Instance -ImageId ami-c49c0dac -MinCount 1 -MaxCount 1 -KeyName myPSKeyPair -SecurityGroups myPSSecurityGroup -InstanceType t1.micro

# Create and view a security group in a VPC
PS C:\\> $groupid = New-EC2SecurityGroup -VpcId "vpc-da0013b3" -GroupName "myPSSecurityGroup" -GroupDescription "EC2-VPC from PowerShell"
PS C:\\> Get-EC2SecurityGroup -GroupId sg-5d293231

# Create an S3 bucket
PS C:\\> New-S3Bucket -BucketName website-example -Region us-west-1

# IAM: create a group, a user, and add the user to the group (-Path is optional)
PS C:\\> New-IAMGroup -Path "/ps-created-groups/" -GroupName "powerUsers"
PS C:\\> New-IAMUser -Path "/ps-created-users/" -UserName "myNewUser"
PS C:\\> Add-IAMUserToGroup -UserName myNewUser -GroupName powerUsers`)}
<p>You can also filter results, e.g. <code>Get-EC2Instance -Filter $filter_reservation</code> to view instances of a specific reservation ID.</p>
${H.h('SDKs')}
<p>AWS SDKs let you call AWS from code in: <b>JavaScript, Python, PHP, .NET, Ruby, Go, Node.js, C++ and Java</b>.</p>
${H.ar('أدوات <span class="en">PowerShell</span> تخلينا نتحكم في <span class="en">AWS</span> من سطر أوامر ويندوز. لاحظ أسماء الأوامر بصيغة فعل-اسم مثل <code>New-EC2Instance</code> و <code>New-S3Bucket</code> و <code>New-IAMUser</code>. والـ <span class="en">SDKs</span> مكتبات للغات البرمجة (بايثون، جافا، ...) عشان نستدعي <span class="en">AWS</span> من داخل التطبيق.')}
`
    },
    {
      id: 'cfn-opsworks',
      title: 'AWS CloudFormation and AWS OpsWorks',
      body: `
${H.h('AWS CloudFormation')}
<p>Lets you <b>create, update, and delete a set of resources spanning multiple AWS services as a single unit</b>, called a <b>stack</b>. Templates are written in <b>JSON or YAML</b>.</p>
${H.ul([
  '<b>Preview</b> how proposed changes will impact your environment (change sets).',
  '<b>Detect drift</b> — find resources changed outside CloudFormation.',
  '<b>Enable extensibility</b>.'
])}
${H.h('AWS OpsWorks')}
<p>A <b>configuration management service</b> based on <b>Chef and Puppet</b> that enables infrastructure as code. It automates infrastructure, application management, compliance testing and configuration tasks.</p>
${H.tbl(['OpsWorks offering', 'Notes'], [
  ['AWS OpsWorks for Chef Automate', 'Fully managed Chef server'],
  ['AWS OpsWorks for Puppet Enterprise', 'Fully managed Puppet master'],
  ['AWS OpsWorks Stacks', 'Model applications as stacks and layers (Chef recipes)']
])}
${H.tip('<b>CloudFormation</b> = create/update/delete infrastructure deployments predictably and repeatedly. <b>OpsWorks</b> = configuration management (Chef/Puppet). <b>PowerShell tools</b> = scripting from the PowerShell command line.')}
${H.ar('• <b>CloudFormation</b>: نكتب قالب <span class="en">(JSON/YAML)</span> يوصف كل الموارد، و <span class="en">AWS</span> ينشئها كوحدة وحدة اسمها <span class="en">Stack</span>. يقدر يعرض التغييرات قبل تطبيقها ويكتشف الـ <span class="en">Drift</span> (لو أحد عدّل يدوياً).<br>• <b>OpsWorks</b>: خدمة إدارة إعدادات مبنية على <span class="en">Chef</span> و <span class="en">Puppet</span>، ولها ثلاث نسخ.')}
`
    },
    {
      id: 's3-website',
      title: 'Hosting a static website on Amazon S3',
      body: `
<p>Amazon S3 provides object storage that can host a <b>static website</b> (HTML, CSS, JS, images) — avoiding complex or costly runtime infrastructure (no web servers to manage).</p>
${H.steps([
  'Create a bucket in Amazon S3.',
  'Configure the bucket to <b>enable website hosting</b> and <b>grant public read permission</b>.',
  'Upload the website content.',
  'Access the website at the assigned Amazon S3 website endpoint.'
])}
${H.h('Website endpoint formats')}
<p>The separator before the Region is either a <b>dash</b> or a <b>period</b>, depending on the Region:</p>
${H.code(`http://bucket-name.s3-website-region.amazonaws.com
http://bucket-name.s3-website.region.amazonaws.com`)}
${H.h('Bucket requirements')}
${H.ul([
  'Store the website in a <b>folder hierarchy</b> that reflects its content structure.',
  'Must include an <b>index document</b> defined during configuration — default name <code>index.html</code>.'
])}
${H.h('Using a custom domain (e.g., mompopcafe.com)')}
${H.steps(['Register a domain', 'Create and configure a bucket (named after the domain) and upload data', 'Add <b>alias records</b> in Amazon Route 53 that point to the bucket website endpoints', 'Test'])}
<p>Typically two buckets are used: <code>mompopcafe.com</code> (content) and <code>www.mompopcafe.com</code> (redirects to the first).</p>
${H.ar('نقدر نستضيف موقع <b>ثابت</b> (صفحات HTML وصور بدون كود سيرفر) على <span class="en">S3</span> بخطوات بسيطة: ننشئ <span class="en">bucket</span> ← نفعّل <span class="en">Static website hosting</span> ونعطي صلاحية قراءة عامة ← نرفع الملفات ← نفتح الرابط. لازم يكون فيه <span class="en">index document</span> (عادة <code>index.html</code>). ولو نبغى دومين خاص نستخدم <span class="en">Route 53</span> مع <span class="en">Alias records</span>.')}
${H.ex('<b>Module 2 scenario:</b> A financial company updates website images monthly and must archive last month’s images. Which tool expedites this? ✅ <b>AWS CLI</b> — it can upload/move many files at once and can be scripted, unlike clicking in the console.', 'Exam scenario — سيناريو امتحان')}
${H.h('Mom & Pop Café — Activity 2')}
<p>Sophie wants a website showing the café with images and business details. Because Pop takes many photos and wants frequent updates, Darsh uses the <b>AWS CLI</b> (multiple files at once, programmatic). Requirements: create an IAM user with S3 access for Sophie, create an S3 bucket, enable it as a website, and upload the files.</p>
`
    }
  ],

  terms: [
    ['AWS Systems Manager', 'Service to view and automate operational tasks across EC2 and on-premises instances.', 'خدمة لإدارة وأتمتة العمليات على السيرفرات.'],
    ['Run Command', 'Systems Manager feature to run predefined or custom commands on selected instances or tags.', 'تشغيل أوامر على عدة سيرفرات عن بعد.'],
    ['Session Manager', 'Secure shell sessions without open inbound ports, bastion hosts or SSH keys; can log to CloudWatch Logs/S3.', 'دخول آمن للسيرفر بدون منافذ مفتوحة أو مفاتيح.'],
    ['Patch Manager', 'Automatically deploys OS and software patches across large groups of instances.', 'تركيب التحديثات تلقائياً.'],
    ['Patch baseline', 'Defines which patches are approved for installation.', 'تحديد التحديثات المعتمدة.'],
    ['Maintenance Window', 'Scheduled window of time to run administrative tasks.', 'وقت مجدول لمهام الصيانة.'],
    ['State Manager', 'Keeps instances in a defined, consistent configuration state.', 'يحافظ على إعدادات ثابتة للسيرفرات.'],
    ['Parameter Store', 'Hierarchical storage for configuration data and secrets, optionally encrypted with KMS.', 'تخزين الإعدادات والأسرار بشكل مركزي.'],
    ['Inventory', 'Collects information about instances and installed software.', 'جمع معلومات عن السيرفرات والبرامج.'],
    ['SSM document', 'JSON/YAML document that defines actions Systems Manager performs.', 'مستند يحدد الإجراءات المطلوبة.'],
    ['AWS Tools for PowerShell', 'Cmdlets (e.g., New-EC2Instance) to manage AWS from PowerShell.', 'أوامر PowerShell لإدارة AWS.'],
    ['SDK', 'Software development kit to call AWS APIs from a programming language.', 'مكتبة برمجية للتعامل مع AWS من الكود.'],
    ['AWS CloudFormation', 'Infrastructure as code service: templates (JSON/YAML) create stacks as a single unit.', 'بنية تحتية ككود عبر القوالب.'],
    ['Stack', 'Set of AWS resources created, updated and deleted together from a template.', 'مجموعة موارد تُدار كوحدة واحدة.'],
    ['Drift detection', 'CloudFormation feature that finds resources changed outside the stack.', 'اكتشاف التعديلات اليدوية خارج القالب.'],
    ['AWS OpsWorks', 'Configuration management service based on Chef and Puppet (3 offerings).', 'خدمة إدارة الإعدادات مبنية على Chef و Puppet.'],
    ['Static website', 'Website made of fixed files (HTML/CSS/JS/images) with no server-side code.', 'موقع بملفات ثابتة بدون كود سيرفر.'],
    ['Index document', 'Default page returned by an S3 website (default index.html).', 'الصفحة الافتراضية للموقع.']
  ],

  summary: [
    'AWS Systems Manager automates operational tasks across EC2 and on-premises servers.',
    'Key features: Automation, Run Command, Session Manager, Patch Manager, Maintenance Windows, State Manager, Parameter Store, Inventory, Insights, Documents.',
    'Session Manager gives secure access without inbound ports, bastion hosts or SSH keys.',
    'Patch Manager + Maintenance Windows apply OS patches on a predefined schedule.',
    'AWS Tools for PowerShell script AWS operations from the PowerShell command line; SDKs exist for many languages.',
    'CloudFormation creates/updates/deletes resources as a stack from JSON/YAML templates (preview changes, detect drift).',
    'OpsWorks is a configuration management service based on Chef and Puppet.',
    'S3 can host a static website: create bucket → enable hosting + public read → upload → use endpoint; custom domains use Route 53 alias records.'
  ],
  summaryAr: 'الخلاصة: <span class="en">Systems Manager</span> أهم أداة أتمتة للسيرفرات (أوامر عن بعد، دخول آمن، تحديثات، إعدادات وأسرار). <span class="en">PowerShell</span> و <span class="en">SDKs</span> للسكربتات والبرمجة. <span class="en">CloudFormation</span> للبنية التحتية ككود، و <span class="en">OpsWorks</span> لإدارة الإعدادات بـ <span class="en">Chef/Puppet</span>. و <span class="en">S3</span> يقدر يستضيف موقع ثابت بدون سيرفرات.',
  keyPoints: [
    'Session Manager = no inbound ports, no bastion host, no SSH keys.',
    'Patch Manager + Maintenance Windows = scheduled OS patching.',
    'Parameter Store = store config values and secrets (encrypted with KMS) using hierarchical names like /Dev/DB/UserName.',
    'OpsWorks is based on <b>Chef and Puppet</b>; CloudFormation templates are <b>JSON or YAML</b>.',
    'S3 static website needs: website hosting enabled, public read, and an index document (index.html).',
    'Bulk/monthly file uploads → use the <b>AWS CLI</b>.'
  ],

  mcq: [
    { q: 'Which Systems Manager feature lets you connect to an instance without opening inbound ports or managing SSH keys?', o: ['Run Command', 'Session Manager', 'State Manager', 'Inventory'], a: 1, e: 'Session Manager provides secure, auditable shell access without inbound ports, bastion hosts or SSH keys.' },
    { q: 'Which combination is used to apply OS patches on a predefined schedule?', o: ['Inventory and Insights', 'Patch Manager and Maintenance Windows', 'Parameter Store and Run Command', 'CloudFormation and OpsWorks'], a: 1, e: 'Patch Manager applies patches; Maintenance Windows schedule when they run.' },
    { q: 'Where should an application store a database password so it can be referenced securely by name?', o: ['In the user data script', 'In Systems Manager Parameter Store', 'In the AMI', 'In a public S3 bucket'], a: 1, e: 'Parameter Store stores configuration data and secrets (optionally encrypted with KMS) with hierarchical names like /Dev/DB/UserName.' },
    { q: 'Which Systems Manager feature keeps instances in a consistent configuration?', o: ['State Manager', 'Session Manager', 'Automation', 'Insights'], a: 0, e: 'State Manager maintains a defined, consistent configuration on EC2 or on-premises instances.' },
    { q: 'AWS OpsWorks is based on which technologies?', o: ['Ansible and Terraform', 'Chef and Puppet', 'Docker and Kubernetes', 'Jenkins and Git'], a: 1, e: 'OpsWorks is a configuration management service based on Chef and Puppet.' },
    { q: 'In which formats are AWS CloudFormation templates written?', o: ['XML or CSV', 'JSON or YAML', 'HTML or Markdown', 'Python or Java'], a: 1, e: 'CloudFormation templates are written in JSON or YAML.' },
    { q: 'Which PowerShell cmdlet creates an S3 bucket?', o: ['New-S3Bucket', 'Create-Bucket', 'aws s3 mb', 'New-EC2Bucket'], a: 0, e: 'AWS Tools for PowerShell use verb-noun cmdlets: New-S3Bucket -BucketName website-example -Region us-west-1.' },
    { q: 'What is the default name of the index document for an S3 static website?', o: ['home.html', 'default.htm', 'index.html', 'main.html'], a: 2, e: 'The bucket must include an index document defined during configuration; the default is index.html.' },
    { q: 'Which is NOT a required step for hosting a static website on S3?', o: ['Enable website hosting', 'Grant public read permission', 'Launch an EC2 web server', 'Upload the website content'], a: 2, e: 'S3 hosts static sites without any web servers — that is the benefit (no complex or costly runtime infrastructure).' },
    { q: 'An administrator must upload this month’s website images and archive last month’s quickly. Which tool is best?', o: ['AWS Management Console', 'AWS CLI', 'Amazon EC2', 'AWS OpsWorks'], a: 1, e: 'The AWS CLI can upload/move many files in one command and can be scripted, expediting repetitive tasks.' },
    { q: 'Which Systems Manager feature collects information about installed applications, files, network configurations and Windows services?', o: ['Inventory', 'Patch Manager', 'Maintenance Windows', 'Session Manager'], a: 0, e: 'Inventory collects metadata about instances and their software.' },
    { q: 'To use a custom domain such as mompopcafe.com with an S3 website, which Route 53 record type is added?', o: ['MX record', 'Alias record', 'TXT record', 'PTR record'], a: 1, e: 'You add alias records in Route 53 that point the domain to the S3 website endpoint.' },
    { q: 'Which CloudFormation feature identifies resources that were modified outside of the stack?', o: ['Change sets', 'Drift detection', 'Rollback', 'Stack policy'], a: 1, e: 'Drift detection finds differences between the stack template and the actual resource configuration.' }
  ],

  tf: [
    { q: 'AWS Systems Manager can manage on-premises servers as well as EC2 instances.', a: true, e: 'Systems Manager works across EC2 and on-premises (hybrid) instances.' },
    { q: 'Session Manager requires port 22 to be open in the security group.', a: false, e: 'Session Manager works without opening inbound ports.' },
    { q: 'Run Command can target instances by their tags.', a: true, e: 'You can choose instances directly or by tags.' },
    { q: 'Hosting a static website on S3 requires you to manage web server software.', a: false, e: 'S3 serves the files directly — no runtime infrastructure to manage.' },
    { q: 'Session activity in Session Manager can be logged to Amazon CloudWatch Logs or Amazon S3.', a: true, e: 'Session logging supports CloudWatch Logs and S3.' },
    { q: 'AWS OpsWorks offers three options: Chef Automate, Puppet Enterprise and OpsWorks Stacks.', a: true, e: 'These are the three OpsWorks offerings.' },
    { q: 'The S3 website endpoint always uses a dash before the Region name.', a: false, e: 'Depending on the Region the separator is a dash (s3-website-region) or a period (s3-website.region).' },
    { q: 'CloudFormation can preview how proposed changes will impact your environment.', a: true, e: 'Change sets let you preview changes before applying them.' }
  ],

  practice: [
    { q: 'Name five AWS Systems Manager features and give the purpose of each.', a: '<b>Run Command</b> – run commands on many instances; <b>Session Manager</b> – secure shell without ports/keys; <b>Patch Manager</b> – automated patching; <b>Parameter Store</b> – config data & secrets; <b>State Manager</b> – consistent configuration; (also Automation, Maintenance Windows, Inventory, Insights).' },
    { q: 'List the four steps of patching with Patch Manager.', a: '1) Create a patch baseline. 2) Create a maintenance window for patching. 3) Apply patches and reboot instances. 4) Audit results with patch compliance.' },
    { q: 'What are the four steps to set up a static website with a custom domain?', a: '1) Register a domain. 2) Create and configure a bucket and upload data. 3) Add alias records (Route 53). 4) Test.' },
    { q: 'Compare AWS CloudFormation and AWS OpsWorks.', a: '<b>CloudFormation</b> provisions infrastructure as a stack from JSON/YAML templates (create, update, delete as a unit, drift detection). <b>OpsWorks</b> is a configuration management service based on Chef and Puppet that automates application and server configuration.' },
    { q: 'Write a PowerShell command to create an IAM user called myNewUser and add it to the group powerUsers.', a: '<code>New-IAMUser -UserName "myNewUser"</code> then <code>Add-IAMUserToGroup -UserName myNewUser -GroupName powerUsers</code>.' },
    { q: 'Why is hosting a static site on S3 attractive for a small business like Mom & Pop Café?', a: 'It is cheap and simple: no servers to manage, patch or scale; S3 is highly durable and available; files can be updated quickly with the AWS CLI.' }
  ]
});
