/* Module 11: Creating Automated and Repeatable Deployments */
CHAPTERS.push({
  id: 11,
  short: 'Automated Deployments (IaC)',
  title: 'Creating Automated and Repeatable Deployments',
  titleAr: 'النشر الآلي والمتكرر (CloudFormation · AMIs · CI/CD)',
  icon: '🚀',
  color: '#2563eb',
  objectives: [
    'Identify AWS services for configuration management.',
    'Describe cloud deployment challenges and solutions.',
    'Describe infrastructure as code (IaC), JSON and YAML.',
    'Describe AWS CloudFormation, its template structure, errors, best practices and troubleshooting.',
    'Describe CI/CD deployment on AWS.'
  ],
  overview: 'The final module ties everything together: configuration management, building AMIs, launch templates, the infrastructure lifecycle, JSON/YAML, AWS CloudFormation in depth (templates, parameters, mappings, resources, cfn-init, WaitConditions, outputs, troubleshooting, best practices) and CI/CD pipelines.',
  overviewAr: 'الفصل الأخير يجمع كل شي: إدارة الإعدادات، بناء الـ <span class="en">AMIs</span>، الـ <span class="en">Launch templates</span>، دورة حياة البنية التحتية، <span class="en">JSON/YAML</span>، و <span class="en">CloudFormation</span> بالتفصيل (القوالب، المعاملات، الخرائط، الموارد، cfn-init، WaitCondition، المخرجات، حل الأخطاء وأفضل الممارسات)، وأخيراً <span class="en">CI/CD</span>.',

  sections: [
    {
      id: 'config-mgmt',
      title: 'Configuration management and configuration servers',
      body: `
${H.h('Benefits of configuration management')}
${H.ul(['Increase efficiency', 'Documentation for every change', 'Validate every change before release', 'Reduce cost by removing unwanted resources', 'Enforce security at every layer', 'Deploy configuration changes to running instances', 'Make configuration automated and repeatable'])}
<p>Management tools: Amazon CloudWatch, AWS CloudFormation, AWS OpsWorks. Technologies for configuring EC2: <b>user data</b>, <b>AMIs</b>, and configuration/deployment frameworks (<b>OpsWorks, CloudFormation</b>).</p>
${H.h('Creating a configuration strategy')}
${H.ul(['Start with AMIs (foundational components, company-wide tools and standards)', 'Use configuration software', 'Have a source control and change policy in place', 'Explore and experiment'])}
${H.h('Configuration servers (Chef, Puppet…)')}
${H.ul([
  'Simplify common admin tasks such as provisioning/de-provisioning access to EC2.',
  'Configuration is <b>idempotent</b>: resources are allocated only once; <b>manual changes are detected and rolled back</b>.',
  'Supply <b>user data</b> to kick off client configuration; install the client (e.g., <b>Knife</b> for Chef) plus credentials, and specify templates to run.',
  'Standalone setup: admin publishes scripts/templates/recipes to source control → configuration management server → runs configuration on web servers with clients installed.'
])}
${H.ar('إدارة الإعدادات تخلي كل تغيير موثّق ومختبر ومتكرر. خوادم الإعدادات مثل <span class="en">Chef/Puppet</span> تكون <b>Idempotent</b>: تطبيقها أكثر من مرة يعطي نفس النتيجة، وأي تعديل يدوي ينكشف ويرجع.')}
`
    },
    {
      id: 'ami-strategy',
      title: 'AMI building strategy',
      body: `
<p>Build a <b>custom AMI</b> as a base configuration: launch an instance → install internal tools, security packages, etc. → create an AMI → launch new instances from it (plus user data).</p>
${H.tbl(['Approach', 'What is baked in', 'Trade-off'], [
  ['<b>Fully baked AMI</b>', 'OS + everything; little bootstrap', 'Simplest, fastest launch, least flexible'],
  ['<b>Hybrid AMI</b>', 'OS + some components; rest dynamic at launch', 'Balance'],
  ['<b>JeOS AMI</b> (Just enough OS)', 'Only the OS; everything else installed at launch', 'Most flexible, slower and more complex']
])}
${H.h('Creating and copying AMIs')}
${H.code(`aws ec2 create-image --instance-id i-1234567890abcdef0 --name "Our_Base_Image-2018-09-17"
aws ec2 copy-image --source-image-id ami-1234567890abcdef0 --source-region us-east-1 \\
  --region ap-northeast-1 --name "My server"
aws ec2 register-image --root-device-name '/dev/sda1' --name "MyImage"`)}
${H.ul([
  'The AMI is <b>anchored to the current Region</b>; it must be <b>explicitly copied</b> to other Regions (copy may fail if no matching Amazon Kernel Image exists).',
  'The instance is <b>rebooted by default</b> to ensure consistency.',
  'EBS-backed AMIs include all attached volumes — <b>one snapshot per volume</b> (snapshot storage costs apply).',
  'Linux AMIs can be registered from a root volume snapshot (console or <code>register-image</code>).'
])}
${H.h('Windows AMIs')}
<p>Run <b>EC2Launch v2</b> before capturing the AMI (runs once at boot; use the latest version). It runs Microsoft <b>sysprep</b>, which strips instance-specific information. Sysprep phases: <b>Generalize → Specialize → Out-of-Box Experience (OOBE)</b>.</p>
${H.h('EC2 launch templates')}
${H.ul([
  'Store launch parameters (AMI ID, instance type, subnet, key pair) so you don’t specify them every time — reduces deployment errors.',
  'Templates have <b>versions</b>; any version can be used or set as the <b>default</b> (initially version 1).'
])}
${H.ar('الـ AMI المخصص يسرّع الإطلاق. <b>Fully baked</b> = كل شي جاهز (بسيط وأقل مرونة)، <b>JeOS</b> = نظام فقط والباقي وقت الإطلاق (مرن أكثر)، و <b>Hybrid</b> بينهم. الـ AMI <b>إقليمي</b> ولازم ننسخه يدوياً لـ Region ثانية. لويندوز نشغل <span class="en">EC2Launch v2</span> و <span class="en">sysprep</span>. والـ <b>Launch template</b> يحفظ إعدادات الإطلاق وله إصدارات.')}
`
    },
    {
      id: 'lifecycle',
      title: 'Infrastructure resource lifecycle',
      body: `
${H.tbl(['Stage', 'Focus', 'AWS service'], [
  ['1. Resource provisioning', 'Infrastructure as code, repeatable process', 'AWS CloudFormation'],
  ['2. Configuration management', 'Incremental changes after provisioning', 'Systems Manager, OpsWorks for Chef'],
  ['3. Monitoring and performance', 'Metrics-driven monitoring', 'Amazon CloudWatch'],
  ['4. Governance and compliance', 'Tracking changes', 'AWS Config'],
  ['5. Resource optimization', 'Data-driven decisions', 'AWS Trusted Advisor']
])}
${H.ar('دورة حياة البنية التحتية 5 مراحل: <b>التجهيز</b> (CloudFormation) ← <b>إدارة الإعدادات</b> (Systems Manager/OpsWorks) ← <b>المراقبة</b> (CloudWatch) ← <b>الحوكمة والامتثال</b> (Config) ← <b>التحسين</b> (Trusted Advisor).')}
`
    },
    {
      id: 'json-yaml',
      title: 'JSON and YAML',
      body: `
${H.h('JSON (JavaScript Object Notation)')}
${H.ul([
  'Syntax for storing and transporting data: <b>key-value pairs</b>, <b>arrays</b> and nested objects.',
  '<b>Object</b> = unordered set of key-value pairs in <code>{ }</code>; key followed by <code>:</code>; pairs separated by <code>,</code>.',
  '<b>Array</b> = ordered list of values in <code>[ ]</code> separated by commas; values can be string, number, object, array, Boolean.',
  'Pros: lightweight, easy for humans to read/write and machines to parse. Cons: not tabular; no native binary data.'
])}
${H.code(`{ "dessert": "Cake", "price": 20, "flavor": "Chocolate", "feeds": 8,
  "toppings": ["Blueberries", "Mint"] }`)}
${H.h('YAML (YAML Ain’t Markup Language)')}
${H.ul([
  'Human-readable data serialization, often for configuration files; similar capabilities to JSON.',
  'Indentation with <b>spaces (2 standard) — never tabs</b>.',
  'Comments start with <code>#</code>.',
  'Lists: one item per line starting with <code>-</code>, or <code>[a, b]</code>.',
  'Key-value: <code>key: value</code>; strings usually unquoted.'
])}
${H.tbl(['YAML advantages', 'JSON advantages'], [
  ['Optimized for readability; less verbose (no braces, fewer quotes); supports comments; easier to debug', 'More widely used by other systems; easy to generate and parse']
])}
${H.code(`WebServer:
  Type: AWS::EC2::Instance
  Properties:
    ImageId: ami-09ead922c1dad67e4
    InstanceType: t2.micro
    KeyName: myKey
    SecurityGroupIds:
      - !Ref SecurityGroupID
    SubnetId: subnet-42b01138`)}
${H.ar('• <b>JSON</b>: أقواس <code>{}</code> للكائنات و <code>[]</code> للمصفوفات، والمفتاح بعده <code>:</code>. خفيف وسهل للبرامج.<br>• <b>YAML</b>: يعتمد على <b>المسافات (مو Tab)</b>، يدعم التعليقات بـ <code>#</code>، والقوائم بـ <code>-</code>. أسهل للقراءة.')}
`
    },
    {
      id: 'cloudformation',
      title: 'AWS CloudFormation: concepts and template structure',
      body: `
${H.h('Cloud deployment challenges')}
${H.ul(['Updating live servers', 'Rolling out across geographic locations', 'Managing rollback', 'Managing dependencies', 'Documenting all changes', 'Repeatable, identical environments', 'Debugging deployments'])}
<p>Technologies: custom scripts (CLI/API), <b>CloudFormation</b> (JSON/YAML template → stack), <b>OpsWorks</b> (declarative DSL).</p>
${H.h('CloudFormation')}
${H.ul([
  'Models and provisions cloud resources; supports most AWS services.',
  'Creates, updates and deletes resources as a single unit — a <b>stack</b>.',
  '<b>Template</b> = definition of resources (JSON/YAML); a template can be instantiated many times.',
  '<b>Change set</b> = preview changes before updating; <b>drift detection</b> on stacks and resources.',
  'Edit with the CloudFormation template editor (Visual Studio/Eclipse), JSON/YAML editors, or <b>CloudFormation Designer</b> (drag-and-drop).'
])}
${H.h('Template sections')}
${H.tbl(['Section', 'Purpose'], [
  ['<b>Parameters</b>', 'Inputs into the template'],
  ['<b>Mappings</b>', 'Static variables / lookup tables (typically latest AMIs per Region)'],
  ['<b>Resources</b>', 'AWS assets to create (the only required section)'],
  ['<b>AWS::CloudFormation::Init</b>', 'Custom applications to run at startup'],
  ['<b>WaitCondition</b>', 'Signal from the instance that user data finished'],
  ['<b>Outputs</b>', 'Values returned (URLs, user names, etc.)']
])}
${H.h('Launching and deleting stacks')}
${H.ul([
  'Launch via console, CLI or API.',
  'If an error occurs at launch, <b>all resources roll back by default</b>.',
  'Deleting a stack deletes its resources; optionally enable <b>termination protection</b>.'
])}
${H.ar('<span class="en">CloudFormation</span> يحوّل قالب <span class="en">JSON/YAML</span> إلى <b>Stack</b> (مجموعة موارد تنشأ وتتعدل وتنحذف مع بعض). أقسام القالب: <b>Parameters</b> (مدخلات)، <b>Mappings</b> (جداول ثابتة مثل AMI لكل Region)، <b>Resources</b> (الموارد — القسم الإلزامي)، <b>Outputs</b> (مخرجات مثل رابط الموقع). لو صار خطأ، كل شي <b>يرجع تلقائياً (Rollback)</b>.')}
`
    },
    {
      id: 'cfn-functions',
      title: 'Parameters, Ref, mappings, resources and outputs',
      body: `
${H.h('Parameters')}
<p>Optional section to customize templates per stack. Each has a unique logical name and a type: <b>String, Number, List, CommaDelimitedList, AWS-specific parameter, or SSM parameter</b>.</p>
${H.code(`"KeyPairName": { "Type": "AWS::EC2::KeyPair::KeyName" }
"KeyName": { "Ref": "KeyPairName" }
"AvailabilityZone": { "Fn::Select": [ "0", { "Ref": "AvailableAZs" } ] }`)}
${H.h('Ref and pseudo parameters')}
<p><b>Ref</b> references parameters and resources (returns a string). <b>Pseudo parameters</b> are predefined, e.g. <code>AWS::Region</code>, stack name, account ID.</p>
${H.code(`"MyEIP": { "Type": "AWS::EC2::EIP", "Properties": { "InstanceId": { "Ref": "MyEC2Instance" } } }
"Outputs": { "MyStacksRegion": { "Value": { "Ref": "AWS::Region" } } }`)}
${H.h('Mappings + Fn::FindInMap')}
${H.code(`"Mappings": { "AWSRegionToAMI": {
    "us-east-1": { "AMI": "ami-76817c1e" },
    "us-west-2": { "AMI": "ami-d13845e1" } } }

"ImageId": { "Fn::FindInMap": [ "AWSRegionToAMI", { "Ref": "AWS::Region" }, "AMI" ] }`)}
${H.h('Resources + DependsOn')}
${H.code(`"Resources": {
  "MyRDSInstance": { "Type": "AWS::RDS::DBInstance", "Properties": { "AllocatedStorage": "5" } },
  "WebServer": { "Type": "AWS::EC2::Instance", "DependsOn": [ "MyRDSInstance" ], "Properties": { } } }`)}
${H.h('Outputs')}
${H.code(`"Outputs": { "WebSiteURL": {
    "Description": "The URL of the website",
    "Value": { "Fn::Join": [ "", [ "http://", { "Fn::GetAtt": [ "ElasticLoadBalancer", "DNSName" ] } ] ] } } }`)}
${H.ar('• <b>Ref</b>: يجيب قيمة Parameter أو معرّف مورد.<br>• <b>Pseudo parameters</b> مثل <code>AWS::Region</code> جاهزة بدون تعريف.<br>• <b>Fn::FindInMap</b>: يبحث في الـ Mappings (مثلاً AMI حسب الـ Region).<br>• <b>DependsOn</b>: يجبر مورد ينشأ بعد مورد ثاني.<br>• <b>Fn::GetAtt</b> يجيب خاصية مورد، و <b>Fn::Join</b> يدمج نصوص.')}
`
    },
    {
      id: 'cfn-init',
      title: 'CloudFormation::Init, WaitCondition and stack options',
      body: `
${H.h('AWS::CloudFormation::Init + cfn-init')}
<p>Metadata in the template read by the <b>cfn-init helper script</b> on the instance to: <b>install packages, manage groups and users, write files, run commands, enable/disable and start/stop services</b>.</p>
${H.tbl(['User data in CloudFormation', 'CloudFormation::Init'], [
  ['Script file; greater control; <b>greater potential for error</b>', '<b>Can roll back automatically on failure</b>; cleaner; metadata attached in template; configsets']
])}
${H.h('WaitCondition and WaitConditionHandle')}
${H.ul([
  'Used when bootstrapping instances: <b>WaitCondition blocks stack completion</b> until the handle is signaled or the <b>timeout</b> is reached.',
  'You can require a number of success signals (default <b>1</b>).',
  'Signal success/failure with <b>cfn-signal</b>.',
  'Use cases: coordinating creation of stack resources, and tracking the status of a configuration process.'
])}
${H.code(`"WebServerWaitHandle": { "Type": "AWS::CloudFormation::WaitConditionHandle" },
"WebServerWaitCondition": {
  "Type": "AWS::CloudFormation::WaitCondition",
  "DependsOn": "WebServerInstance",
  "Properties": { "Handle": { "Ref": "WebServerWaitHandle" }, "Timeout": "3600" } }

# in user data:
/opt/aws/bin/cfn-signal -e 0 -r "complete" "<WebServerWaitHandle URL>"`)}
${H.h('Stack options')}
${H.code(`aws cloudformation create-stack --stack-name NewStack \\
  --template-body file://path/to/template.yml --on-failure DO_NOTHING      # prevent rollback
aws cloudformation continue-update-rollback --stack-name ExistingStack    # after UPDATE_ROLLBACK_FAILED`)}
${H.ul(['Prevent rollback on failure', 'Set a <b>stack policy</b> to control updates', 'Enable <b>termination protection</b>', 'If a rollback fails (UPDATE_ROLLBACK_FAILED): fix the cause, then <b>continue-update-rollback</b>'])}
${H.ar('<b>cfn-init</b> يقرأ الـ Metadata من القالب ويركّب الحزم وينشئ المستخدمين والملفات ويشغّل الخدمات، وميزته إنه يرجع تلقائياً عند الفشل. الـ <b>WaitCondition</b> يخلي الـ Stack ينتظر إشارة <b>cfn-signal</b> من السيرفر إن الإعداد خلص (أو ينتهي الوقت). و <code>--on-failure DO_NOTHING</code> يمنع الـ Rollback عشان نقدر نفحص السجلات.')}
${H.ex('<b>Module 11 scenario:</b> When should WaitCondition be applied in addition to CreationPolicy? ✅ <b>Coordinating the creation of stack resources</b> and ✅ <b>tracking the status of a configuration process</b>.', 'Exam scenario — سيناريو امتحان')}
`
    },
    {
      id: 'cfn-best-troubleshoot',
      title: 'CloudFormation best practices and troubleshooting',
      body: `
${H.h('Best practices')}
${H.tbl(['Area', 'Practices'], [
  ['Planning & organizing', 'Organize stacks by lifecycle and ownership; reuse templates for dev/test/prod; verify limits for all resource types'],
  ['Creating templates', '<b>Do not embed credentials</b>; use AWS-specific parameter types; use parameter constraints; use CloudFormation::Init for software on EC2; <b>validate templates</b> before use'],
  ['Managing stacks', '<b>Manage all stack resources through CloudFormation</b> (no manual changes); create <b>change sets</b> before updating; use stack policies; log CloudFormation calls with <b>CloudTrail</b>; code reviews and revision control']
])}
${H.h('Troubleshooting')}
${H.ul([
  '<b>“TemplateURL must reference a valid Amazon S3 bucket”</b> → the bucket must exist and you need permissions.',
  '<b>Resources fail to create</b> → check permissions, missing required parameters, compare with working templates, check the documented syntax.',
  '<b>WaitCondition timeout/error</b> → error in CloudFormation::Init code: analyze <code>cfn-init.log</code> and <code>cfn-wire.log</code>, collect via CloudWatch Logs, use <code>--on-failure DO_NOTHING</code> to log in and inspect. <b>Most common error:</b> referenced URLs (scripts, MSIs) return <b>HTTP 403 or 404</b>.',
  'Template/resource errors appear in the console and stdout; user data/Init errors are in <code>cloud-init.log</code>, <code>cfn-init.log</code>, <code>cfn-wire.log</code> — Linux <code>/var/log/</code>, Windows <code>C:\\cfn\\</code>.'
])}
${H.ar('أفضل الممارسات: <b>لا تحط كلمات مرور داخل القالب</b>، تحقق من القالب قبل الاستخدام، استخدم <span class="en">Change sets</span> قبل التحديث، و<b>لا تعدّل الموارد يدوياً</b> (كل شي عبر CloudFormation). عند الفشل: راجع الصلاحيات والمعاملات، وسجلات <code>cfn-init.log</code> في <code>/var/log/</code>. أشهر خطأ في WaitCondition: روابط ترجع 403 أو 404.')}
${H.ex('Activity 11: Sophie practices creating stacks and troubleshooting when resources are <b>manually modified</b> (drift) — moving toward separate development and production environments built with CloudFormation.', 'Project — Activity 11')}
`
    },
    {
      id: 'cicd',
      title: 'CI/CD on AWS',
      body: `
${H.tbl(['Practice', 'Meaning'], [
  ['<b>Continuous integration</b>', 'Developers frequently merge code to source control; it is automatically built and tested.'],
  ['<b>Continuous delivery</b>', 'Every change is built, tested and staged; production deploy needs <b>manual approval</b>.'],
  ['<b>Continuous deployment</b>', 'Every passing change is <b>deployed to production automatically</b>.']
])}
${H.h('Release process phases')}
${H.steps([
  '<b>Code</b> — check in source, peer review.',
  '<b>Build</b> — compile, unit tests, style checks, create container images.',
  '<b>Test</b> — integration, load, UI and penetration tests.',
  '<b>Deploy</b> — to production environments.'
])}
<p>Without CI/CD: code → <i>wait</i> → build → <i>wait</i> → test → <i>wait</i> → deploy. Amazon moved from a <b>monolithic application</b> to <b>microservices</b> with <b>two-pizza teams</b>, each with its own delivery pipeline.</p>
${H.tbl(['Stage', 'Services'], [
  ['Code', 'Code repository (e.g., GitHub)'], ['Build', 'AWS CodeBuild or Jenkins + Docker'], ['Test', 'Jenkins + Postman'], ['Deploy', 'Amazon ECS'], ['Provision', 'AWS CloudFormation'], ['Orchestrate', '<b>AWS CodePipeline</b>']
])}
<p><b>AWS CodePipeline</b> terms: <b>pipeline</b> → <b>stages</b> (Source, Build, Deploy) → <b>actions</b> (e.g., GitHub, Jenkins on EC2, Elastic Beanstalk), connected by <b>transitions</b>.</p>
${H.ar('• <b>CI</b>: دمج الكود باستمرار مع بناء واختبار تلقائي.<br>• <b>Continuous delivery</b>: كل شي جاهز للنشر لكن الإنتاج يحتاج <b>موافقة يدوية</b>.<br>• <b>Continuous deployment</b>: النشر للإنتاج <b>تلقائي</b>.<br>المراحل: Code ← Build ← Test ← Deploy. و <span class="en">CodePipeline</span> ينظمها: Pipeline فيه Stages، وكل Stage فيه Actions، بينهم Transitions.')}
`
    }
  ],

  terms: [
    ['Configuration management', 'Automated, documented, validated and repeatable control of system configuration.', 'إدارة الإعدادات.'],
    ['Idempotent', 'Applying the same configuration repeatedly gives the same result; manual drift is rolled back.', 'تكرار التطبيق يعطي نفس النتيجة.'],
    ['Fully baked AMI', 'AMI containing OS and all software — simple, fast, less flexible.', 'AMI جاهز بالكامل.'],
    ['JeOS AMI', 'Just enough OS — everything else installed at launch; most flexible.', 'نظام تشغيل فقط.'],
    ['Sysprep', 'Windows tool (run by EC2Launch v2) that generalizes an image; phases Generalize, Specialize, OOBE.', 'أداة تجهيز صورة ويندوز.'],
    ['Launch template', 'Versioned set of launch parameters (AMI, type, subnet, key pair).', 'قالب إطلاق بإصدارات.'],
    ['Infrastructure as code', 'Defining infrastructure in templates/code for repeatable provisioning.', 'البنية التحتية ككود.'],
    ['JSON', 'Key-value objects { } and arrays [ ]; lightweight, easy to parse.', 'صيغة بيانات بأقواس.'],
    ['YAML', 'Readable, indentation-based (spaces), supports comments.', 'صيغة بيانات بالمسافات.'],
    ['Template', 'JSON/YAML definition of resources.', 'قالب الموارد.'],
    ['Stack', 'Collection of resources created from a template as one unit.', 'مجموعة موارد كوحدة.'],
    ['Change set', 'Preview of how an update will change a stack.', 'معاينة التغييرات.'],
    ['Parameters', 'Template inputs (String, Number, List, CommaDelimitedList, AWS-specific, SSM).', 'مدخلات القالب.'],
    ['Mappings', 'Two-level lookup tables used with Fn::FindInMap (e.g., AMI per Region).', 'جداول بحث ثابتة.'],
    ['Ref', 'Intrinsic function referencing a parameter or resource.', 'دالة الإشارة.'],
    ['Pseudo parameter', 'Predefined parameter such as AWS::Region.', 'معاملات جاهزة.'],
    ['DependsOn', 'Forces one resource to be created after another.', 'ترتيب الإنشاء.'],
    ['cfn-init', 'Helper script that applies AWS::CloudFormation::Init metadata on the instance.', 'سكربت تطبيق الإعدادات.'],
    ['WaitCondition', 'Blocks stack completion until signaled via cfn-signal or timeout.', 'انتظار إشارة من السيرفر.'],
    ['Outputs', 'Values returned by a stack (e.g., website URL via Fn::GetAtt).', 'مخرجات القالب.'],
    ['Continuous delivery', 'Automated build/test/stage; manual approval to production.', 'تسليم مستمر بموافقة.'],
    ['Continuous deployment', 'Automatic deployment of every passing change to production.', 'نشر تلقائي.'],
    ['AWS CodePipeline', 'Orchestrates release pipelines: stages, actions, transitions.', 'خدمة خطوط النشر.']
  ],

  summary: [
    'Configuration management brings validation, automation, documentation, cost reduction and security; config servers are idempotent.',
    'AMI strategies: fully baked, hybrid, JeOS; AMIs are Regional and must be copied explicitly; Windows uses EC2Launch v2 + sysprep.',
    'Launch templates store versioned launch parameters.',
    'Infrastructure lifecycle: provisioning → configuration management → monitoring → governance → optimization.',
    'JSON uses { } and [ ]; YAML uses space indentation and supports comments.',
    'CloudFormation templates (Parameters, Mappings, Resources, Outputs…) create stacks; errors roll back by default.',
    'Ref, Fn::FindInMap, Fn::GetAtt, Fn::Join, DependsOn, cfn-init, WaitCondition + cfn-signal.',
    'Best practices: no embedded credentials, validate templates, change sets, manage everything through CloudFormation.',
    'Troubleshoot with cfn-init.log/cfn-wire.log; --on-failure DO_NOTHING; continue-update-rollback.',
    'CI/CD: code → build → test → deploy, orchestrated by CodePipeline.'
  ],
  summaryAr: 'الخلاصة: الأتمتة تبدأ بـ AMI مخصص و Launch template، ثم <span class="en">CloudFormation</span> لإنشاء الـ Stack من قالب JSON/YAML (Parameters, Mappings, Resources, Outputs) مع cfn-init و WaitCondition. نتبع أفضل الممارسات ونحل الأخطاء من السجلات. وأخيراً CI/CD عبر CodePipeline: Code ← Build ← Test ← Deploy.',
  keyPoints: [
    'CloudFormation rolls back <b>all resources by default</b> on failure; use <b>--on-failure DO_NOTHING</b> to debug.',
    'Most common WaitCondition error: referenced URLs return <b>403/404</b>.',
    'Logs: <b>cfn-init.log, cfn-wire.log, cloud-init.log</b> in /var/log (Linux) or C:\\cfn (Windows).',
    '<b>Never embed credentials</b> in templates; use change sets before updates.',
    'AMIs are Regional — copy explicitly; creation reboots the instance by default.',
    'Continuous delivery = manual approval to prod; continuous deployment = automatic.',
    'Lifecycle: provisioning, configuration, monitoring, governance/compliance, optimization.'
  ],

  mcq: [
    { q: 'What does CloudFormation do by default if an error occurs while creating a stack?', o: ['Keeps the created resources', 'Rolls back all resources', 'Retries forever', 'Deletes the template'], a: 1, e: 'All resources are rolled back by default; use --on-failure DO_NOTHING to keep them for debugging.' },
    { q: 'Which template section is used for lookup tables such as AMI IDs per Region?', o: ['Parameters', 'Mappings', 'Outputs', 'Conditions'], a: 1, e: 'Mappings define two-level lookup tables used with Fn::FindInMap.' },
    { q: 'Which intrinsic function retrieves an attribute like a load balancer’s DNSName?', o: ['Ref', 'Fn::GetAtt', 'Fn::Select', 'Fn::Base64'], a: 1, e: 'Fn::GetAtt returns an attribute of a resource.' },
    { q: 'Which helper script reads AWS::CloudFormation::Init metadata to install packages and start services?', o: ['cfn-signal', 'cfn-init', 'cloud-init', 'sysprep'], a: 1, e: 'cfn-init applies the Init metadata.' },
    { q: 'What does a WaitCondition do?', o: ['Delays deletion of a stack', 'Blocks stack completion until signaled or timed out', 'Waits for user approval', 'Schedules a stack'], a: 1, e: 'WaitCondition waits for cfn-signal success signals (default 1) or the timeout.' },
    { q: 'What is the most common cause of a WaitCondition failure?', o: ['Wrong Region', 'Referenced URLs returning HTTP 403 or 404', 'Too many outputs', 'YAML comments'], a: 1, e: 'Scripts/MSIs referenced by URL that return 403/404 are the most common error.' },
    { q: 'Where are cfn-init logs on Linux?', o: ['C:\\cfn\\', '/var/log/', '/etc/cfn/', '/tmp/'], a: 1, e: 'Linux: /var/log/; Windows: C:\\cfn\\.' },
    { q: 'Which is a CloudFormation best practice?', o: ['Embed passwords in templates', 'Make manual changes to stack resources', 'Create change sets before updating stacks', 'Skip template validation'], a: 2, e: 'Use change sets; never embed credentials; manage all resources through CloudFormation; validate templates.' },
    { q: 'Which AMI approach gives the MOST flexibility (everything installed at launch)?', o: ['Fully baked', 'Hybrid', 'JeOS', 'Marketplace'], a: 2, e: 'JeOS (just enough OS) is most flexible but least simple.' },
    { q: 'What must you do to use an AMI in another Region?', o: ['Nothing, AMIs are global', 'Explicitly copy it with copy-image', 'Share it publicly', 'Create a snapshot only'], a: 1, e: 'AMIs are anchored to their Region and must be explicitly copied.' },
    { q: 'Which YAML rule is correct?', o: ['Use tabs for indentation', 'Use spaces (2 is standard) — never tabs', 'Comments start with //', 'Lists use curly braces'], a: 1, e: 'YAML uses space indentation; comments use #; lists use - or [ ].' },
    { q: 'In continuous DELIVERY, deployment to production is…', o: ['Automatic', 'Done after manual approval', 'Never done', 'Done by CloudTrail'], a: 1, e: 'Continuous delivery requires approval; continuous deployment is automatic.' },
    { q: 'Which stage of the infrastructure lifecycle uses AWS Config?', o: ['Resource provisioning', 'Monitoring and performance', 'Governance and compliance', 'Resource optimization'], a: 2, e: 'Config tracks changes for governance and compliance.' },
    { q: 'A stack is in UPDATE_ROLLBACK_FAILED. After fixing the cause, which command do you run?', o: ['aws cloudformation delete-stack', 'aws cloudformation continue-update-rollback', 'aws cloudformation create-stack', 'aws cloudformation validate-template'], a: 1, e: 'continue-update-rollback tells CloudFormation to continue rolling back.' },
    { q: 'Which two situations call for a WaitCondition (in addition to CreationPolicy)?', o: ['Auto scaling resources and VPC responses', 'Coordinating stack resource creation and tracking configuration status', 'Tracking EC2 configuration and VPC responses', 'Auto scaling and tracking configuration'], a: 1, e: 'WaitConditions coordinate resource creation and track the status of configuration processes.' }
  ],

  tf: [
    { q: 'CloudFormation templates can be written in JSON or YAML.', a: true, e: 'Both formats are supported.' },
    { q: 'Pseudo parameters such as AWS::Region must be declared in the Parameters section.', a: false, e: 'They are predefined; just Ref them.' },
    { q: 'Creating an AMI reboots the instance by default.', a: true, e: 'To ensure consistency.' },
    { q: 'CloudFormation::Init can roll back automatically on failure, unlike plain user data.', a: true, e: 'Init is cleaner and supports automatic rollback.' },
    { q: 'JSON supports comments natively.', a: false, e: 'YAML supports comments; JSON does not.' },
    { q: 'EC2 launch templates support multiple versions.', a: true, e: 'Any version can be used or set as default.' },
    { q: 'AWS recommends making manual changes to stack resources for quick fixes.', a: false, e: 'Manage all stack resources through CloudFormation to avoid drift.' },
    { q: 'Configuration management servers are idempotent.', a: true, e: 'Manual changes are detected and rolled back.' }
  ],

  practice: [
    { q: 'Name the template sections and what each does.', a: 'Parameters (inputs), Mappings (lookup tables, e.g. AMIs), Resources (assets to create), CloudFormation::Init (startup apps), WaitCondition (completion signal), Outputs (returned values).' },
    { q: 'Write a FindInMap expression that picks the AMI for the current Region from AWSRegionToAMI.', a: '<code>{ "Fn::FindInMap": [ "AWSRegionToAMI", { "Ref": "AWS::Region" }, "AMI" ] }</code>' },
    { q: 'A WaitCondition times out. How do you troubleshoot it?', a: 'Re-create with <code>--on-failure DO_NOTHING</code>, log in to the instance, check <code>cfn-init.log</code> and <code>cfn-wire.log</code> (or CloudWatch Logs); look especially for referenced URLs returning 403/404.' },
    { q: 'Compare fully baked, hybrid and JeOS AMIs.', a: 'Fully baked: everything pre-installed (simple, fast, inflexible). Hybrid: some components baked, rest at launch. JeOS: OS only, everything dynamic at launch (flexible, complex).' },
    { q: 'List the five stages of the infrastructure resource lifecycle with a service for each.', a: 'Provisioning (CloudFormation), configuration management (Systems Manager/OpsWorks), monitoring & performance (CloudWatch), governance & compliance (Config), optimization (Trusted Advisor).' },
    { q: 'Explain CI, continuous delivery and continuous deployment.', a: 'CI: frequent merges with automatic build/test. Continuous delivery: changes built, tested and staged; prod needs manual approval. Continuous deployment: passing changes go to prod automatically.' }
  ]
});
