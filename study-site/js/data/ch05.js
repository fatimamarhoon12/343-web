/* Module 5: Computing (Containers and Serverless) */
CHAPTERS.push({
  id: 5,
  short: 'Containers & Serverless',
  title: 'Computing (Containers and Serverless)',
  titleAr: 'الحاويات والحوسبة بدون سيرفرات (Lambda · API Gateway · ECS)',
  icon: '📦',
  color: '#a855f7',
  objectives: [
    'Explain the purpose and function of AWS Lambda.',
    'Describe application programming interfaces (APIs), including RESTful APIs.',
    'Explain the benefits and function of Amazon API Gateway.',
    'Explain containers and the AWS services that support them (ECS, Fargate, EKS, ECR).',
    'Explain the purpose and function of AWS Step Functions.'
  ],
  overview: 'Not every workload needs a server you manage. This module covers serverless computing with AWS Lambda, how APIs and REST work, how Amazon API Gateway exposes them, how containers package applications (Docker, ECS, Fargate, Kubernetes/EKS, ECR), and how AWS Step Functions coordinates services into workflows.',
  overviewAr: 'مو كل تطبيق يحتاج سيرفر تديره بنفسك. نتعلم الحوسبة بدون سيرفرات <span class="en">(Serverless)</span> مع <span class="en">Lambda</span>، وفكرة الـ <span class="en">API</span> و <span class="en">REST</span>، وخدمة <span class="en">API Gateway</span>، والحاويات <span class="en">(Containers)</span> مع <span class="en">Docker, ECS, Fargate, EKS, ECR</span>، وأخيراً <span class="en">Step Functions</span> لربط الخدمات في سير عمل.',

  sections: [
    {
      id: 'serverless',
      title: 'Serverless computing and AWS Lambda',
      body: `
<p><b>Serverless computing</b> lets you build and run applications and services <b>without provisioning or managing servers</b>.</p>
${H.tbl(['Traditional deployment — you do all of this', 'Serverless — you only do this'], [
  ['Provision an instance, update the OS, install the application platform, configure automatic scaling and load balancing, continuously patch, secure and monitor servers', '<b>Build and deploy applications</b> and <b>monitor and maintain applications</b>']
])}
${H.h('How AWS Lambda works')}
${H.steps([
  'Upload your code to AWS Lambda.',
  'Set up your code to trigger from other AWS services, HTTP endpoints, or in-app activity (mobile apps).',
  'Lambda runs your code <b>only when triggered</b>.',
  'Pay <b>only for the compute time used</b>.'
])}
${H.h('Key features')}
${H.cards([
  ['Bring your own code', 'Use the language and libraries you like.'],
  ['Automated administration', 'No OS updates or server resizing.'],
  ['Built-in fault tolerance', 'Capacity across multiple AZs.'],
  ['Automatic scaling', 'Scales with incoming requests.'],
  ['Orchestrate functions', 'Build workflows with Step Functions.'],
  ['Integrated security', 'Uses IAM.'],
  ['Pay per use', 'Billed only for compute time.'],
  ['Flexible resource model', 'Choose memory; CPU scales with it.']
])}
${H.ar('الـ <span class="en">Serverless</span> يعني إنك ما تدير أي سيرفر: لا تحديثات نظام ولا توسع ولا موازنة أحمال. ترفع الكود على <span class="en">Lambda</span>، تحدد وش يشغّله (حدث من خدمة، طلب HTTP، تطبيق جوال)، وهو يشتغل <b>فقط عند الحاجة</b> وتدفع <b>على وقت التشغيل فقط</b>.')}
`
    },
    {
      id: 'lambda-deploy',
      title: 'Deploying Lambda, layers and limits',
      body: `
${H.h('Steps to deploy a Lambda function')}
${H.steps([
  'Create a Lambda <b>handler</b> class in your code.',
  'Create your AWS Lambda function.',
  'Allow Lambda to <b>assume an IAM role</b> (permissions).',
  'Upload the code.',
  'Invoke the Lambda function.',
  'Monitor your function (Amazon CloudWatch).'
])}
${H.ex('Schedule-based cost saving: a scheduled event triggers a Lambda function (with an IAM role) at night to <b>stop EC2 instances</b>; another schedule triggers a function in the morning to <b>start</b> them again.')}
${H.h('Lambda layers')}
${H.ul([
  'A layer is a <b>ZIP archive with libraries and a custom runtime</b>.',
  'Lets a function use libraries not in its deployment package.',
  'Keeps the deployment package <b>small</b>, avoids dependency errors, and lets you <b>share libraries</b> with other developers.'
])}
${H.h('Lambda limits')}
${H.ul([
  '<b>Resource limits per invocation</b> — memory, runtime/duration. Max memory <b>3 GB</b>; max runtime <b>15 minutes</b>.',
  '<b>Account limits per Region</b> — e.g., concurrency.',
  '<b>Deployment limits</b> — e.g., package size (250 MB).',
  'Functions that exceed a limit fail with an <b>exceeded limits exception</b>.'
])}
${H.ar('خطوات النشر: نكتب <span class="en">handler</span> ← ننشئ الدالة ← نعطيها <span class="en">IAM role</span> ← نرفع الكود ← نشغّلها ← نراقبها.<br>الـ <b>Layers</b> ملف ZIP فيه مكتبات مشتركة عشان نخلي حزمة الكود صغيرة.<br>الحدود المهمة: <b>3 GB ذاكرة</b> و <b>15 دقيقة</b> أقصى مدة تشغيل.')}
${H.ex('Mom & Pop Café: a CloudWatch Events rule fires at <b>20:00 Monday–Saturday</b> → the <code>salesAnalysisReport</code> Lambda calls the <code>salesAnalysisReportDataExtractor</code> Lambda (which uses a <b>PyMySQL Lambda layer</b> to query the MariaDB database) → the report is published to an <b>Amazon SNS topic</b> that emails Pop.', 'Project — Activity 5')}
`
    },
    {
      id: 'api-rest',
      title: 'APIs and RESTful APIs',
      body: `
<p>An <b>application programming interface (API)</b> provides <b>programmatic access to an application</b>: a client sends a <b>request</b> and gets a <b>response</b>. APIs support multiple programming languages.</p>
<p><b>Representational state transfer (REST)</b> is a design for <b>loosely coupled network-based applications</b>: communication is over <b>HTTP</b>, and resources are exposed at specific <b>URLs</b>. Many web APIs are RESTful.</p>
${H.h('6 RESTful design principles')}
${H.ul(['A uniform interface', 'Stateless', 'Client-server architecture', 'Cacheable', 'Layered system', 'Code on demand (optional)'])}
${H.h('Components of a REST request')}
${H.tbl(['Component', 'Description'], [
  ['Endpoint', 'A URL'],
  ['Method', '<b>GET</b> – read · <b>POST</b> – create · <b>PUT</b> – update · <b>DELETE</b> – delete'],
  ['Header', 'e.g. <code>-H "Content-Type: application/json"</code>'],
  ['Data (body)', 'Typically part of POST and PUT requests']
])}
${H.code(`curl -i -X POST -d @file.json -H "Content-Type: application/json" https://www.example.com/someresource/
# Response:  { "Status": "Accepted" }`)}
${H.h('HTTP status codes')}
${H.tbl(['Range', 'Meaning'], [
  ['1xx', 'Informational response'], ['2xx', 'Success'], ['3xx', 'Redirection'], ['4xx', 'Client errors'], ['5xx', 'Server errors']
])}
${H.ar('الـ <span class="en">API</span> هو "الواجهة" اللي تخلي البرامج تتكلم مع بعض (طلب ← رد). الـ <span class="en">REST</span> أسلوب تصميم يعتمد على <span class="en">HTTP</span> وروابط <span class="en">URL</span>. الطرق: <b>GET</b> قراءة، <b>POST</b> إنشاء، <b>PUT</b> تعديل، <b>DELETE</b> حذف. أكواد الحالة: 2xx نجاح، 4xx خطأ من العميل، 5xx خطأ من السيرفر.')}
`
    },
    {
      id: 'api-gateway',
      title: 'Amazon API Gateway',
      body: `
<p><b>Amazon API Gateway</b> lets developers <b>create and maintain APIs</b> (e.g., a REST API for an application on AWS). It is <b>fully managed</b> and handles <b>scaling, access control and monitoring</b>.</p>
<p>It sits between applications on the internet (frontend) and backend services such as <b>AWS Lambda, Amazon EC2, Amazon DynamoDB</b> or resources in an Amazon VPC.</p>
${H.h('Benefits')}
${H.ul(['Low costs and efficiency', 'Performance at any scale', 'Easily monitor API activity', 'Streamline API development', 'Flexible security controls', 'Run APIs without servers', 'Create RESTful API endpoints for existing services'])}
${H.h('Example: serverless web application')}
${H.steps([
  '<b>Amazon S3</b> hosts static content (HTML, CSS, JavaScript).',
  '<b>Amazon Cognito</b> registers and authenticates users.',
  '<b>Amazon API Gateway</b> exposes a RESTful API.',
  '<b>AWS Lambda</b> (serverless backend) performs business logic and stores data in <b>Amazon DynamoDB</b> (NoSQL).'
])}
${H.ar('<span class="en">API Gateway</span> خدمة مُدارة بالكامل لإنشاء الـ <span class="en">APIs</span> وتتكفل بالتوسع والصلاحيات والمراقبة. مثال تطبيق كامل بدون سيرفرات: الواجهة على <span class="en">S3</span>، تسجيل الدخول بـ <span class="en">Cognito</span>، الـ <span class="en">API</span> عبر <span class="en">API Gateway</span>، المنطق في <span class="en">Lambda</span>، والبيانات في <span class="en">DynamoDB</span>.')}
`
    },
    {
      id: 'containers',
      title: 'Containers and Docker',
      body: `
<p><b>Containers</b> are a method of <b>operating system virtualization</b>: an application and its dependencies run in <b>resource-isolated processes</b>. A container holds everything the software needs to run: <b>code, runtime, system tools and libraries</b>.</p>
${H.h('Benefits of containers')}
${H.cards([
  ['Environment consistency', 'Runs the same everywhere.'],
  ['Operational efficiency', 'Lightweight, fast to start.'],
  ['Developer productivity', 'Build/test/deploy faster.'],
  ['Version control', 'Images are versioned.']
])}
<p><b>Docker</b> is a software platform to <b>build, test and deploy applications quickly</b> by packaging software into standardized units called containers. Docker can run on a single host OS (on premises) or across several guest OSs on a hypervisor (as on AWS). A single application can span multiple containers.</p>
${H.h('Container management challenges')}
${H.ul(['Container use is growing rapidly', 'Container sprawl avoidance', 'Version differences', 'Ownership', 'Bin packing (placing containers efficiently on hosts)', 'Containers no longer needed (zombie containers)', 'Disappearing containers'])}
${H.ar('الـ <b>Container</b> صندوق يحتوي التطبيق وكل اللي يحتاجه (الكود، بيئة التشغيل، الأدوات، المكتبات) فيشتغل بنفس الشكل في أي مكان. <span class="en">Docker</span> هو المنصة اللي تبني هذي الحاويات. لكن لما تكثر الحاويات تصير إدارتها صعبة (انتشار، نسخ مختلفة، حاويات "زومبي")، وهنا نحتاج خدمات مثل <span class="en">ECS</span>.')}
`
    },
    {
      id: 'ecs-fargate',
      title: 'Amazon ECS and AWS Fargate',
      body: `
<p><b>Amazon Elastic Container Service (ECS)</b> is a highly scalable, high-performance <b>container management service</b> that supports <b>Docker</b> containers. A <b>task definition</b> describes containers; running it creates a <b>task</b>; a <b>service</b> keeps tasks running.</p>
<p>ECS benefits: container management service, flexible scheduling, integrated and extensible, security, performance at scale, task definitions.</p>
${H.h('AWS Fargate')}
<p><b>Fargate</b> is a technology for ECS that runs containers <b>without having to manage servers or clusters</b>. Benefits: no clusters to manage, seamless scaling, integrated with ECS, flexible configuration, resource-based pricing.</p>
${H.tbl(['Managed by the customer', 'Managed by Fargate'], [
  ['ECS scheduling & orchestration (task definitions → tasks)', 'Placement engine, cluster manager, and infrastructure: ECS agent, Docker agent, ECS AMI']
])}
${H.h('Using Fargate')}
${H.steps(['Build your container image', 'Specify CPU and memory requirements', 'Define IAM and networking policies', 'Launch'])}
${H.tbl(['Use ECS (EC2 launch type) when…', 'Use Fargate when…'], [
  ['Using Spot or Reserved Instances', 'Running containers without managing a fleet of EC2 instances'],
  ['Running Windows clusters', 'Needing a quick start for a new app'],
  ['Needing more granular control for compliance', 'Porting a monolithic app'],
  ['Requiring specialized hardware', 'Dealing with highly variable workloads']
])}
${H.ar('<span class="en">ECS</span> يدير حاويات <span class="en">Docker</span> على سيرفرات <span class="en">EC2</span>. أما <span class="en">Fargate</span> فيشغّل الحاويات <b>بدون ما تدير سيرفرات أو Clusters</b>: أنت بس تبني الصورة وتحدد CPU والذاكرة والصلاحيات. استخدم <span class="en">ECS</span> لو تحتاج تحكم دقيق أو Spot/Reserved أو ويندوز أو أجهزة خاصة، واستخدم <span class="en">Fargate</span> للبداية السريعة والأحمال المتغيرة.')}
`
    },
    {
      id: 'eks-ecr',
      title: 'Kubernetes, Amazon EKS and Amazon ECR',
      body: `
<p><b>Kubernetes</b> is <b>open source container management and orchestration</b> software. Use it to manage clusters of EC2 instances and run containers on them with processes for deployment, maintenance and scaling.</p>
<p><b>Amazon EKS</b> (Elastic Container Service for Kubernetes) runs Kubernetes on AWS; AWS manages the <b>control plane</b>, you run the <b>nodes</b>.</p>
${H.steps(['Provision an Amazon EKS cluster', 'Deploy worker nodes', 'Connect to Amazon EKS', 'Run container applications'])}
<p>Kubernetes benefits: run applications at scale, seamlessly move applications, run anywhere, add new functionality.</p>
${H.h('Amazon ECR')}
<p><b>Amazon Elastic Container Registry (ECR)</b> is a <b>fully managed Docker container registry</b> to <b>store, manage and deploy Docker container images</b>. Features: ECS integration, Docker support, high availability and durability, team collaboration, access control, encryption at rest, third-party integrations.</p>
${H.ar('• <b>Kubernetes</b>: برنامج مفتوح المصدر لتنظيم وإدارة الحاويات.<br>• <b>EKS</b>: تشغيل <span class="en">Kubernetes</span> على AWS، و AWS تدير الـ <span class="en">Control plane</span>.<br>• <b>ECR</b>: مستودع لحفظ صور <span class="en">Docker</span> بشكل آمن ومُدار.')}
${H.ex('<b>Module 5 scenario:</b> A trucking company wants to avoid vendor lock-in. When are <b>containers</b> the better option? ✅ <b>Desire to manage resources/policies and oversee security</b>, ✅ <b>move software between environments through isolation</b>, ✅ <b>portability and vendor-agnosticism</b>. (Scaling back/tearing down and letting the provider manage capacity describe serverless.)', 'Exam scenario — سيناريو امتحان')}
`
    },
    {
      id: 'step-functions',
      title: 'AWS Step Functions',
      body: `
<p><b>AWS Step Functions</b> coordinates AWS services into <b>serverless workflows</b>. A workflow is a series of steps where <b>the output of one step is the input to the next</b>. Workflows are expressed as a <b>state machine</b>; states can do work (tasks) or make choices (branches).</p>
${H.ex('Step Functions lets AWS Lambda functions and Amazon ECS tasks work together in one workflow.')}
${H.h('How it works')}
${H.steps(['Define the steps in the workflow', 'Configure tasks to coordinate an AWS service action', 'Run as needed — up to <b>1 year</b> (maximum runtime)', 'Swap out tasks or steps without changing code'])}
<p>Benefits: build and update distributed applications; write less code.</p>
${H.ar('<span class="en">Step Functions</span> يربط عدة خدمات (مثل عدة دوال Lambda) في <b>سير عمل</b> متسلسل: مخرجات خطوة = مدخلات الخطوة اللي بعدها. يقدر يستمر حتى <b>سنة كاملة</b>، ونقدر نغير الخطوات بدون تعديل الكود.')}
`
    }
  ],

  terms: [
    ['Serverless computing', 'Building and running applications without provisioning or managing servers.', 'تشغيل التطبيقات بدون إدارة سيرفرات.'],
    ['AWS Lambda', 'Runs code only when triggered; pay for compute time used; max 3 GB memory and 15 minutes.', 'تشغيل الكود عند الحدث والدفع حسب الاستخدام.'],
    ['Lambda handler', 'The function in your code that Lambda calls when invoked.', 'الدالة التي تستدعيها Lambda.'],
    ['Lambda layer', 'ZIP archive with libraries/custom runtime shared across functions.', 'حزمة مكتبات مشتركة للدوال.'],
    ['API', 'Application programming interface — programmatic access to an application (request/response).', 'واجهة تخاطب البرامج مع بعض.'],
    ['REST', 'Representational state transfer — loosely coupled design over HTTP exposing resources at URLs.', 'أسلوب تصميم APIs عبر HTTP.'],
    ['HTTP methods', 'GET read, POST create, PUT update, DELETE delete.', 'طرق الطلب: قراءة، إنشاء، تعديل، حذف.'],
    ['Amazon API Gateway', 'Fully managed service to create and maintain APIs (scaling, access control, monitoring).', 'خدمة لإنشاء وإدارة الـ APIs.'],
    ['Amazon Cognito', 'User directory and authentication for applications.', 'خدمة تسجيل ودخول المستخدمين.'],
    ['Container', 'OS-level virtualization: app + dependencies in resource-isolated processes.', 'حاوية فيها التطبيق وكل متطلباته.'],
    ['Docker', 'Platform to build, test and deploy applications packaged as containers.', 'منصة لبناء الحاويات.'],
    ['Amazon ECS', 'Scalable container management service for Docker containers (tasks, services, task definitions).', 'خدمة إدارة الحاويات.'],
    ['Task definition', 'Blueprint describing the containers, CPU/memory and settings for an ECS task.', 'وصف الحاويات وإعداداتها.'],
    ['AWS Fargate', 'Runs ECS containers without managing servers or clusters.', 'تشغيل الحاويات بدون سيرفرات.'],
    ['Kubernetes', 'Open source container orchestration software.', 'برنامج مفتوح لتنظيم الحاويات.'],
    ['Amazon EKS', 'Managed Kubernetes on AWS (AWS manages the control plane).', 'Kubernetes مُدار على AWS.'],
    ['Amazon ECR', 'Fully managed Docker container image registry.', 'مستودع صور Docker.'],
    ['AWS Step Functions', 'Coordinates services into serverless workflows (state machines), up to 1 year.', 'ربط الخدمات في سير عمل.'],
    ['Zombie containers', 'Containers that are no longer needed but still running.', 'حاويات غير مستخدمة لكنها تعمل.']
  ],

  summary: [
    'Serverless = no servers to provision or manage; you focus on code.',
    'Lambda runs code only when triggered, scales automatically, has built-in fault tolerance, and you pay per use; limits: 3 GB memory, 15 minutes.',
    'Deploy Lambda: handler → function → IAM role → upload → invoke → monitor. Layers share libraries.',
    'APIs give programmatic access; REST uses HTTP, URLs and methods GET/POST/PUT/DELETE; status codes 1xx–5xx.',
    'API Gateway is a fully managed service for creating APIs (scaling, access control, monitoring).',
    'Containers package code, runtime, tools and libraries; Docker builds them.',
    'ECS manages Docker containers; Fargate runs them without managing servers/clusters; EKS runs Kubernetes; ECR stores images.',
    'Step Functions coordinates services into workflows where each step’s output feeds the next.'
  ],
  summaryAr: 'الخلاصة: <span class="en">Lambda</span> تشغّل الكود عند الحاجة وتدفع على وقت التشغيل (حد 3GB و 15 دقيقة). الـ <span class="en">REST API</span> يعتمد على HTTP وطرق GET/POST/PUT/DELETE، و <span class="en">API Gateway</span> يديرها. الحاويات تجمع التطبيق مع متطلباته، و <span class="en">ECS</span> يديرها، و <span class="en">Fargate</span> بدون سيرفرات، و <span class="en">EKS</span> لـ Kubernetes، و <span class="en">ECR</span> لحفظ الصور. و <span class="en">Step Functions</span> يربط الخطوات في سير عمل.',
  keyPoints: [
    'Lambda limits: <b>3 GB</b> memory, <b>15 minutes</b> max runtime; exceeding limits → exceeded limits exception.',
    'Lambda: pay only for compute time; built-in fault tolerance and automatic scaling.',
    'GET = read, POST = create, PUT = update, DELETE = delete.',
    '4xx = client error, 5xx = server error.',
    'Fargate = containers <b>without managing servers or clusters</b>.',
    'Containers favor portability, vendor-agnosticism and control; serverless favors provider-managed capacity.',
    'Step Functions workflows can run up to <b>1 year</b>.'
  ],

  mcq: [
    { q: 'What is the maximum runtime for a single AWS Lambda function invocation?', o: ['5 minutes', '15 minutes', '1 hour', '24 hours'], a: 1, e: 'Lambda functions can run for a maximum of 15 minutes.' },
    { q: 'What is the maximum memory allocation for a Lambda function (per the course)?', o: ['512 MB', '1 GB', '3 GB', '16 GB'], a: 2, e: 'The course states the maximum memory for a single Lambda function is 3 GB.' },
    { q: 'How are you charged for AWS Lambda?', o: ['Per hour the function is deployed', 'For the compute time used when the code runs', 'A fixed monthly fee', 'Per GB stored'], a: 1, e: 'Lambda runs only when triggered and you pay for the compute time used.' },
    { q: 'Which Lambda feature lets you share libraries across functions and keep deployment packages small?', o: ['Layers', 'Aliases', 'Triggers', 'Handlers'], a: 0, e: 'A Lambda layer is a ZIP archive with libraries and a custom runtime.' },
    { q: 'Which HTTP method is used to UPDATE an existing resource in REST?', o: ['GET', 'POST', 'PUT', 'DELETE'], a: 2, e: 'GET reads, POST creates, PUT updates, DELETE deletes.' },
    { q: 'An HTTP 404 response belongs to which category?', o: ['Success', 'Redirection', 'Client error', 'Server error'], a: 2, e: '400-series codes are client errors; 500-series are server errors.' },
    { q: 'Which service is a fully managed service for creating, publishing and maintaining APIs?', o: ['Amazon API Gateway', 'AWS Step Functions', 'Amazon ECR', 'Amazon Cognito'], a: 0, e: 'API Gateway handles scaling, access control and monitoring of APIs.' },
    { q: 'In the serverless web app example, which service registers and authenticates users?', o: ['Amazon S3', 'Amazon Cognito', 'Amazon DynamoDB', 'AWS Lambda'], a: 1, e: 'Cognito provides the user directory and authentication.' },
    { q: 'Which technology runs ECS containers without managing servers or clusters?', o: ['Amazon EKS', 'AWS Fargate', 'Amazon ECR', 'Docker Swarm'], a: 1, e: 'Fargate manages the placement engine, cluster manager and infrastructure for you.' },
    { q: 'You need Windows clusters and Spot Instances for your containers. What should you use?', o: ['AWS Fargate', 'Amazon ECS with the EC2 launch type', 'AWS Lambda', 'Amazon API Gateway'], a: 1, e: 'Use ECS (EC2 launch type) for Spot/Reserved Instances, Windows clusters, granular compliance control or specialized hardware.' },
    { q: 'Which service is a fully managed Docker container registry?', o: ['Amazon ECS', 'Amazon ECR', 'Amazon EKS', 'AWS CodeBuild'], a: 1, e: 'ECR stores, manages and deploys Docker container images.' },
    { q: 'Which open source software is used for container orchestration and is offered as a managed service by Amazon EKS?', o: ['Docker', 'Kubernetes', 'Chef', 'Jenkins'], a: 1, e: 'Kubernetes is open source container orchestration; EKS runs it with a managed control plane.' },
    { q: 'In AWS Step Functions, what is the input to each step?', o: ['A random event', 'The output of the previous step', 'Always an S3 object', 'A CloudFormation template'], a: 1, e: 'Workflows are a series of steps where the output of one step is the input to the next.' },
    { q: 'Which is a principle of RESTful design?', o: ['Stateful sessions on the server', 'Stateless', 'Tightly coupled components', 'Binary-only messages'], a: 1, e: 'REST principles: uniform interface, stateless, client-server, cacheable, layered system, code on demand (optional).' }
  ],

  tf: [
    { q: 'With serverless computing you still have to patch the operating system.', a: false, e: 'Serverless removes OS patching and server management.' },
    { q: 'A Lambda function that exceeds its limits fails with an exceeded limits exception.', a: true, e: 'Functions exceeding any limit fail.' },
    { q: 'REST communication is over HTTP and exposes resources at URLs.', a: true, e: 'That is the definition of REST.' },
    { q: 'Containers include the code, runtime, system tools and libraries the software needs.', a: true, e: 'Containers hold everything needed to run.' },
    { q: 'A single application can span multiple containers.', a: true, e: 'Applications are often split across several containers.' },
    { q: 'With Fargate, the customer manages the ECS agent and the ECS AMI.', a: false, e: 'Fargate manages the placement engine, cluster manager, agents and AMI.' },
    { q: 'Step Functions workflows can run for up to one year.', a: true, e: 'Maximum runtime timeout is 1 year.' },
    { q: 'POST requests typically include a data body.', a: true, e: 'The body is typically part of POST and PUT requests.' }
  ],

  practice: [
    { q: 'Compare traditional and serverless deployment. What tasks disappear with serverless?', a: 'With serverless you no longer provision instances, update the OS, install the platform, configure scaling/load balancing, or patch and secure servers. You only build/deploy and monitor/maintain the application.' },
    { q: 'List the six steps to deploy an AWS Lambda function.', a: '1) Create a handler. 2) Create the function. 3) Allow Lambda to assume an IAM role. 4) Upload the code. 5) Invoke the function. 6) Monitor it.' },
    { q: 'Describe how Lambda can reduce EC2 costs at night.', a: 'A scheduled CloudWatch Events rule triggers a Lambda function (with an IAM role allowing EC2 stop/start) to stop instances at night and another to start them in the morning.' },
    { q: 'Name the four components of a REST request and the four main methods.', a: 'Endpoint (URL), method, header, data (body). Methods: GET (read), POST (create), PUT (update), DELETE (delete).' },
    { q: 'When should you choose ECS over Fargate, and vice versa?', a: '<b>ECS (EC2)</b>: Spot/Reserved Instances, Windows clusters, granular compliance control, specialized hardware. <b>Fargate</b>: no EC2 fleet to manage, quick start, porting a monolith, highly variable workloads.' },
    { q: 'What other business requirement could Lambda solve for Mom & Pop Café?', a: 'A Lambda function could extract web access information from log files and send the relevant information to Mom and Pop.' }
  ]
});
