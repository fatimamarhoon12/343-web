/* Chapter 5 — diagrams from the course slides, with explanations. */
window.FIGURES = window.FIGURES || {};
window.FIGURES[5] = [
  {
    sec: 'serverless', slide: 7, src: 'img/ch05/s07.jpg',
    title: 'How AWS Lambda works',
    en: 'Follow the four numbered steps: <b>1.</b> you <b>upload your code</b> to Lambda; <b>2.</b> you set up a <b>trigger</b> — another AWS service, an HTTP endpoint, a mobile app or in-app activity; <b>3.</b> Lambda <b>runs your code only when it is triggered</b> (it can run many copies in parallel); <b>4.</b> you <b>pay only for the compute time used</b> (the $ chart). You never create or manage a server.',
    ar: 'اتبع الخطوات الأربع: <b>1.</b> <b>ترفع الكود</b> على Lambda؛ <b>2.</b> تحدد <b>المُشغِّل (Trigger)</b> — خدمة AWS أو HTTP endpoint أو تطبيق جوال؛ <b>3.</b> Lambda <b>يشغل الكود بس لما ينطلب</b> (وممكن نسخ كثيرة بنفس الوقت)؛ <b>4.</b> <b>تدفع فقط على وقت التشغيل</b>. ما تنشئ ولا تدير أي سيرفر.'
  },
  {
    sec: 'lambda-deploy', slide: 9, src: 'img/ch05/s09.jpg',
    title: 'Six steps to deploy a Lambda function',
    en: 'The path of arrows shows the deployment order: <b>#1</b> write a <b>handler</b> (the entry function/class) in your code; <b>#2</b> create the Lambda function; <b>#3</b> give it an <b>IAM role</b> that Lambda can assume (its permissions); <b>#4</b> upload the code; <b>#5</b> invoke the function; <b>#6</b> <b>monitor</b> it with <b>Amazon CloudWatch</b> (logs and metrics).',
    ar: 'الأسهم توضح ترتيب النشر: <b>#1</b> تكتب <b>Handler</b> (نقطة البداية) في الكود؛ <b>#2</b> تنشئ دالة Lambda؛ <b>#3</b> تعطيها <b>IAM role</b> (صلاحياتها)؛ <b>#4</b> ترفع الكود؛ <b>#5</b> تستدعي الدالة؛ <b>#6</b> <b>تراقبها</b> بـ <b>CloudWatch</b>.'
  },
  {
    sec: 'lambda-deploy', slide: 10, src: 'img/ch05/s10.jpg',
    title: 'Example: Lambda stops and starts EC2 at night',
    en: 'A real cost-saving example. <b>Top row (stop):</b> 1. a <b>scheduled event</b> fires at night → 2. it triggers a Lambda function, which uses an <b>IAM role</b> with permission to stop instances → 3. the EC2 instances go to the <b>stopped</b> state. <b>Bottom row (start):</b> 4. another schedule fires in the morning → 5. a Lambda function starts them → 6. the instances are <b>running</b> again. You pay for the instances only during working hours.',
    ar: 'مثال حقيقي لتوفير التكلفة. <b>الصف الأول (إيقاف):</b> 1. <b>جدول زمني</b> ينطلق بالليل ← 2. يشغل دالة Lambda عندها <b>Role</b> بصلاحية الإيقاف ← 3. الـ EC2 تصير <b>Stopped</b>. <b>الصف الثاني (تشغيل):</b> 4. جدول ثاني الصبح ← 5. Lambda يشغلها ← 6. ترجع <b>Running</b>. فتدفع بس وقت الدوام.'
  },
  {
    sec: 'api-gateway', slide: 22, src: 'img/ch05/s22.jpg',
    title: 'Amazon API Gateway: the front door to your backend',
    en: 'On the left are client <b>applications</b>. They call <b>APIs</b> published in <b>Amazon API Gateway</b> (the frontend, dark area). API Gateway passes each request to the <b>backend</b> AWS services that do the work — <b>AWS Lambda, Amazon DynamoDB, Amazon EC2</b> or resources in a <b>VPC</b> — and can also reach endpoints on the internet. The bracket on the right says these services process the integration requests and send back the responses.',
    ar: 'على اليسار <b>التطبيقات</b>. تستدعي <b>APIs</b> منشورة في <b>API Gateway</b> (الواجهة). API Gateway يمرر الطلب لخدمات <b>الخلفية</b> اللي تسوي الشغل — <b>Lambda و DynamoDB و EC2</b> أو موارد في <b>VPC</b> — وترجع الردود للتطبيق.'
  },
  {
    sec: 'api-gateway', slide: 24, src: 'img/ch05/s24.jpg',
    title: 'A complete serverless web application',
    en: 'Four services, no servers: <b>1. Amazon S3</b> hosts the static website (HTML, CSS, JavaScript); <b>2. Amazon Cognito</b> registers and signs in users; <b>3. Amazon API Gateway</b> receives the app\'s dynamic API calls (RESTful API); <b>4. AWS Lambda</b> runs the business logic and stores data in <b>Amazon DynamoDB</b> (NoSQL database). The grey area is the serverless backend.',
    ar: 'أربع خدمات بدون سيرفرات: <b>1. S3</b> يستضيف الموقع الثابت؛ <b>2. Cognito</b> يسجل المستخدمين ويدخلهم؛ <b>3. API Gateway</b> يستقبل طلبات الـ API؛ <b>4. Lambda</b> ينفذ المنطق ويحفظ البيانات في <b>DynamoDB</b>. المنطقة الرمادية هي الخلفية بدون سيرفرات.'
  },
  {
    sec: 'containers', slide: 30, src: 'img/ch05/s30.jpg',
    title: 'Docker on premises vs on AWS',
    en: '<b>Left — on premises:</b> one host OS on physical infrastructure, <b>Docker</b> on top, and three apps each in its own container with its own <b>bins/libs</b>. All containers share the same OS kernel, so they are light and start fast. <b>Right — on AWS:</b> the infrastructure runs a <b>hypervisor</b>, which runs several <b>guest OSs</b> (EC2 instances). Docker runs inside the guest OSs, and four applications are spread across three guest OSs — so you get both virtual machines and containers.',
    ar: '<b>يسار — في مركز بياناتك:</b> نظام تشغيل واحد، فوقه <b>Docker</b>، وثلاث تطبيقات كل واحد في Container مع <b>مكتباته</b>. كلها تشارك نفس النواة فتكون خفيفة وسريعة. <b>يمين — على AWS:</b> البنية فيها <b>Hypervisor</b> يشغّل عدة <b>أنظمة ضيف</b> (EC2)، و Docker يشتغل داخلها، وأربع تطبيقات موزعة على ثلاث أنظمة.'
  },
  {
    sec: 'ecs-fargate', slide: 33, src: 'img/ch05/s33.jpg',
    title: 'Amazon ECS: containers, tasks and services',
    en: '<b>Amazon ECS</b> is a highly scalable, high-performance <b>container management service</b> that supports Docker. The small diagram shows its pieces: <b>containers</b> are grouped into a <b>task</b> (described by a task definition), and a <b>service</b> keeps the required number of tasks running and replaces any that fail.',
    ar: '<b>Amazon ECS</b> خدمة <b>لإدارة الـ Containers</b> قابلة للتوسع وتدعم Docker. الرسمة الصغيرة توضح الأجزاء: الـ <b>Containers</b> تتجمع في <b>Task</b> (يوصفها Task definition)، والـ <b>Service</b> يحافظ على عدد الـ Tasks المطلوب ويستبدل أي واحد يخرب.'
  },
  {
    sec: 'eks-ecr', slide: 42, src: 'img/ch05/s42.jpg',
    title: 'Four steps to use Amazon EKS',
    en: 'Amazon EKS runs <b>Kubernetes</b> for you. The four steps: <b>1.</b> provision an EKS cluster (AWS runs the <b>control plane</b>); <b>2.</b> deploy <b>worker nodes</b> (EC2 instances that run your containers); <b>3.</b> connect to EKS with Kubernetes tools such as <code>kubectl</code>; <b>4.</b> run your container applications on the cluster.',
    ar: 'Amazon EKS يشغل لك <b>Kubernetes</b>. الخطوات: <b>1.</b> تنشئ EKS cluster (و AWS تدير الـ <b>Control plane</b>)؛ <b>2.</b> تضيف <b>Worker nodes</b> (أجهزة EC2 تشغل الـ Containers)؛ <b>3.</b> تتصل بـ EKS بأدوات مثل kubectl؛ <b>4.</b> تشغل تطبيقاتك.'
  }
];
