/* Beginner layer — Module 5: Computing (Containers and Serverless) */
BEGINNER[5] = {
  story: '<p>In chapters 3–4 you ran your code on EC2 servers that you had to manage yourself. This chapter shows two lighter ways to run code.</p><p><b>Serverless (AWS Lambda)</b>: you upload just a small function, and AWS runs it <b>only when something happens</b> (a file upload, a web request, a timer). No server to patch, and you pay only for the milliseconds it runs. <b>API Gateway</b> gives that function a web address. <b>Containers (Docker)</b>: you pack your app with everything it needs into one box that runs the same everywhere; <b>ECS, Fargate and EKS</b> run many of those boxes for you, and <b>ECR</b> stores them. <b>Step Functions</b> connects several steps into one workflow.</p>',
  storyAr: 'في الفصل 3 و 4 شغّلنا الكود على سيرفرات EC2 لازم نديرها بنفسنا. هذا الفصل يورينا طريقتين أخف نشغّل فيها الكود.<br><b>Serverless (AWS Lambda)</b>: ترفع بس function صغيرة، و AWS يشغّلها <b>بس لما يصير شي</b> (رفع ملف، طلب ويب، مؤقت). ما فيه سيرفر تحدّثه، وتدفع بس على الأجزاء من الثانية اللي اشتغلت فيها. و<b>API Gateway</b> يعطي هالـ function رابط على الويب. <b>Containers (Docker)</b>: تحط تطبيقك مع كل اللي يحتاجه في صندوق واحد يشتغل نفس الشي في أي مكان، و<b>ECS و Fargate و EKS</b> يشغّلون لك صناديق كثيرة، و<b>ECR</b> يخزنها. و<b>Step Functions</b> يربط خطوات كثيرة في workflow واحد.',
  words: [
    ['Serverless', 'You run code without creating or managing any server; AWS handles it all.', 'تشغّل الكود بدون ما تنشئ أو تدير أي سيرفر؛ AWS يتكفل بكل شي.'],
    ['Function', 'A small piece of code that does one job (e.g. resize a picture).', 'جزء صغير من الكود يسوي شغلة وحدة (مثل يصغّر صورة).'],
    ['Trigger / event', 'Something that happens and starts the function (upload, HTTP request, schedule).', 'شي يصير ويشغّل الـ function (رفع ملف، طلب HTTP، جدول زمني).'],
    ['API', 'A defined way for one program to ask another program for something.', 'طريقة محددة يطلب فيها برنامج شي من برنامج ثاني.'],
    ['Container', 'A box with the app + everything it needs (libraries, runtime) that runs the same anywhere.', 'صندوق فيه التطبيق وكل اللي يحتاجه، ويشتغل نفس الشي في أي مكان.'],
    ['Image (container image)', 'The saved “recipe/package” a container is started from.', 'الحزمة المحفوظة اللي يبدأ منها الـ container.'],
    ['Orchestration', 'Software that starts, stops, places and restarts many containers for you.', 'برنامج يشغّل ويوقف ويوزّع ويعيد تشغيل containers كثيرة بدالك.'],
    ['Workflow', 'A series of steps where the output of one step is the input of the next.', 'سلسلة خطوات، مخرجات الخطوة هي مدخلات اللي بعدها.']
  ],
  lessons: {
    serverless: {
      en: 'With EC2 you rent a whole server that runs 24/7, even when nobody uses it, and you must patch and scale it. With <b>AWS Lambda</b> you upload only your <b>code</b>. It sleeps until a <b>trigger</b> happens (a file lands in S3, someone calls an API, a schedule fires), then AWS runs it, scales it automatically if 1,000 requests come at once, and you pay <b>only for the time it actually runs</b>. You choose the memory; CPU grows with it.',
      like: 'motion-sensor lights: they are off (and cost nothing) until someone walks in, then they turn on by themselves.',
      keep: 'Lambda = upload code → set a trigger → runs only when triggered → pay per use. No servers to manage.',
      ar: 'مع EC2 تستأجر سيرفر كامل شغّال 24/7 حتى لو ما أحد يستخدمه، ولازم تحدّثه وتوسّعه. مع <b>AWS Lambda</b> ترفع بس <b>الكود</b>. ينام لين يصير <b>Trigger</b> (ملف ينزل في S3، أحد ينادي API، جدول زمني)، وبعدين AWS يشغّله، ويوسّعه تلقائياً لو جا 1,000 طلب مرة وحدة، وتدفع <b>بس على الوقت اللي اشتغل فيه</b>. إنت تختار الذاكرة والمعالج يزيد معاها.<br><b>تخيّلها كذا:</b> ليتات الحساس: طافية (وما تكلّف شي) لين أحد يدخل، وبعدين تشتغل لحالها.',
      keepAr: 'Lambda = ارفع الكود ← حدد trigger ← يشتغل بس وقت الحدث ← تدفع على الاستخدام.'
    },
    'lambda-deploy': {
      en: 'To deploy a Lambda function: write a <b>handler</b> (the entry point of your code), create the function, give it an <b>IAM role</b> (what it may access), upload the code, invoke it and watch it in <b>CloudWatch</b>. <b>Layers</b> are ZIP files of shared libraries that many functions can reuse, so each function stays small. Lambda has <b>limits</b>: one run can last at most <b>15 minutes</b>, and memory and package size are limited — long or heavy jobs belong on EC2 or containers.',
      like: 'a layer is a shared toolbox in the office: instead of every worker carrying the same heavy tools in their bag, they all use the one in the corner.',
      keep: 'Max run time 15 minutes. Layers = shared libraries. A classic use: a scheduled Lambda that stops EC2 at night and starts it in the morning.',
      ar: 'عشان تنشر Lambda function: اكتب <b>Handler</b> (نقطة بداية الكود)، أنشئ الـ function، أعطها <b>IAM role</b> (شنو تقدر توصل له)، ارفع الكود، شغّلها وراقبها في <b>CloudWatch</b>. والـ <b>Layers</b> ملفات ZIP فيها مكتبات مشتركة تستخدمها functions كثيرة، عشان كل function تظل صغيرة. والـ Lambda لها <b>حدود</b>: التشغيل الواحد أقصاه <b>15 دقيقة</b>، والذاكرة وحجم الحزمة محدودين — الشغل الطويل أو الثقيل مكانه EC2 أو containers.<br><b>تخيّلها كذا:</b> الـ layer مثل صندوق عدة مشترك في المكتب: بدل ما كل عامل يشيل نفس العدة الثقيلة في شنطته، الكل يستخدم اللي في الزاوية.',
      keepAr: 'أقصى وقت 15 دقيقة. Layers = مكتبات مشتركة. مثال مشهور: Lambda بجدول توقف EC2 في الليل وتشغّلها الصبح.'
    },
    'api-rest': {
      en: 'An <b>API</b> is how one program asks another for something: the <b>client sends a request</b> and gets a <b>response</b>. A <b>REST API</b> does this over normal web addresses (URLs) using HTTP. A request has an <b>endpoint</b> (the URL), a <b>method</b> (GET = read, POST = create, PUT = update, DELETE = delete), <b>headers</b> (extra info like the content type) and sometimes a <b>body</b> (the data). The answer comes with a <b>status code</b>: 2xx = success, 4xx = your mistake (404 = not found), 5xx = server’s mistake.',
      like: 'a waiter: you (client) give an order (request) from the menu (API), the kitchen (server) prepares it, and the waiter brings back the dish (response) — or says “we don’t have that” (404).',
      keep: 'GET read · POST create · PUT update · DELETE delete. 2xx OK · 3xx redirect · 4xx client error · 5xx server error.',
      ar: 'الـ <b>API</b> هي الطريقة اللي برنامج يطلب فيها شي من برنامج ثاني: <b>العميل يرسل طلب</b> وياخذ <b>رد</b>. الـ <b>REST API</b> تسوي هذا عن طريق روابط الويب العادية (URLs) باستخدام HTTP. الطلب فيه <b>Endpoint</b> (الرابط)، <b>Method</b> (GET قراءة، POST إنشاء، PUT تعديل، DELETE حذف)، <b>Headers</b> (معلومات زيادة مثل نوع المحتوى)، وأحياناً <b>Body</b> (البيانات). والرد يجي مع <b>Status code</b>: 2xx نجاح، 4xx غلطتك (404 مو موجود)، 5xx غلطة السيرفر.<br><b>تخيّلها كذا:</b> الجرسون: إنت (العميل) تطلب (request) من المنيو (API)، المطبخ (السيرفر) يجهّزه، والجرسون يجيب الصحن (response) — أو يقول «ما عندنا» (404).',
      keepAr: 'GET قراءة · POST إنشاء · PUT تعديل · DELETE حذف. 2xx نجاح · 4xx خطأ العميل · 5xx خطأ السيرفر.'
    },
    'api-gateway': {
      en: '<b>Amazon API Gateway</b> is the managed <b>front door for your APIs</b>. It receives requests from apps and websites and passes them to the backend — usually a <b>Lambda function</b>, but also EC2, DynamoDB or other services. It handles scaling, security (who is allowed to call), throttling and monitoring for you. A full <b>serverless web app</b> is: <b>S3</b> (web pages) + <b>Cognito</b> (user sign-in) + <b>API Gateway</b> (the API) + <b>Lambda</b> (the logic) + <b>DynamoDB</b> (the data).',
      like: 'the reception desk of a hotel: guests never walk into the kitchen or laundry directly; they ask reception, which sends the request to the right team.',
      keep: 'API Gateway = create, secure and run APIs (often in front of Lambda). Serverless app = S3 + Cognito + API Gateway + Lambda + DynamoDB.',
      ar: '<b>Amazon API Gateway</b> هو <b>الباب الأمامي المُدار للـ APIs</b>. يستقبل الطلبات من التطبيقات والمواقع ويوصلها للـ backend — عادة <b>Lambda function</b>، وممكن EC2 أو DynamoDB أو خدمات ثانية. يتكفل بالتوسّع والأمان (منو مسموح له ينادي) وتحديد عدد الطلبات والمراقبة. والـ <b>Serverless web app</b> الكامل: <b>S3</b> (صفحات الموقع) + <b>Cognito</b> (تسجيل دخول المستخدمين) + <b>API Gateway</b> (الـ API) + <b>Lambda</b> (المنطق) + <b>DynamoDB</b> (البيانات).<br><b>تخيّلها كذا:</b> استقبال الفندق: الضيوف ما يدخلون المطبخ أو المغسلة مباشرة؛ يطلبون من الاستقبال، والاستقبال يرسل الطلب للفريق الصح.',
      keepAr: 'API Gateway = إنشاء وحماية وتشغيل الـ APIs (عادة قدّام Lambda).'
    },
    containers: {
      en: 'A <b>container</b> packs your app together with <b>everything it needs to run</b> — code, runtime, libraries, settings — into one portable unit. It runs <b>the same</b> on your laptop, a test server and in AWS, so “it works on my machine” problems disappear. Containers share the host’s operating system, so they are much <b>lighter and faster to start</b> than full virtual machines. <b>Docker</b> is the most popular tool to build and run containers. When you have hundreds of containers, managing them becomes hard — which is why the next lessons exist.',
      like: 'a shipping container: whatever is inside, every ship, train and truck knows how to carry it, because the box is a standard size.',
      keep: 'Container = app + dependencies, isolated, portable, light. Docker builds and runs them. Many containers → you need an orchestrator.',
      ar: 'الـ <b>Container</b> يحط تطبيقك مع <b>كل شي يحتاجه عشان يشتغل</b> — الكود والـ runtime والمكتبات والإعدادات — في وحدة وحدة تنقلها لأي مكان. يشتغل <b>نفس الشي</b> على لابتوبك وعلى سيرفر الاختبار وفي AWS، فتختفي مشكلة «عندي يشتغل!». الـ containers تتشارك نظام تشغيل الجهاز، فهي <b>أخف وأسرع في التشغيل</b> من الأجهزة الافتراضية الكاملة. و<b>Docker</b> أشهر أداة لبناء وتشغيل الـ containers. ولما يصير عندك مئات منها، إدارتها تصعب — وعشان كذا فيه الدروس الجاية.<br><b>تخيّلها كذا:</b> حاوية الشحن: أياً كان اللي داخلها، كل سفينة وقطار وشاحنة تعرف تشيلها لأن حجم الصندوق موحّد.',
      keepAr: 'Container = التطبيق مع اللي يحتاجه، معزول وخفيف وينتقل بسهولة. Docker يبنيه ويشغّله.'
    },
    'ecs-fargate': {
      en: '<b>Amazon ECS</b> is AWS’s service to <b>run and manage Docker containers</b>. You describe your container in a <b>task definition</b> (image, CPU, memory, ports); a running copy is a <b>task</b>; a <b>service</b> keeps the right number of tasks running. ECS needs somewhere to run them: either <b>your own EC2 instances</b> (EC2 launch type — more control, can use Spot/Reserved) or <b>AWS Fargate</b>, where AWS provides the servers invisibly and you <b>only say how much CPU and memory</b> each task needs.',
      like: 'ECS on EC2 = renting a kitchen and running it yourself; Fargate = a cloud kitchen where you just send your recipes and they cook them.',
      keep: 'Task definition → task → service. Fargate = serverless containers (no EC2 to manage). Need Spot/Reserved, Windows or special hardware → EC2 launch type.',
      ar: '<b>Amazon ECS</b> هي خدمة AWS عشان <b>تشغّل وتدير Docker containers</b>. توصف الـ container في <b>Task definition</b> (الـ image والمعالج والذاكرة والبورتات)، النسخة الشغالة اسمها <b>Task</b>، والـ <b>Service</b> يخلي العدد الصحيح من الـ tasks شغّال دايماً. ECS يحتاج مكان يشغّلها فيه: يا <b>سيرفرات EC2 حقتك</b> (EC2 launch type — تحكم أكثر، وتقدر تستخدم Spot أو Reserved) يا <b>AWS Fargate</b>، وهنا AWS يوفّر السيرفرات بدون ما تشوفها وإنت <b>بس تقول كم معالج وذاكرة</b> تحتاج كل task.<br><b>تخيّلها كذا:</b> ECS على EC2 = تستأجر مطبخ وتديره بنفسك، و Fargate = مطبخ سحابي ترسل له الوصفات بس وهم يطبخون.',
      keepAr: 'Task definition ← Task ← Service. Fargate = containers بدون سيرفرات تديرها.'
    },
    'eks-ecr': {
      en: '<b>Kubernetes</b> is a very popular open-source system for running containers at large scale (it is an alternative to ECS). <b>Amazon EKS</b> runs Kubernetes for you: AWS manages the “brain” (the <b>control plane</b>), and you run the <b>worker nodes</b> where containers live. <b>Amazon ECR</b> is a private, managed <b>registry</b> — a storage place for your container images, from which ECS and EKS download them.',
      like: 'ECR is the warehouse where the packed boxes (images) are stored; ECS/EKS are the delivery companies that take boxes from the warehouse and run them.',
      keep: 'EKS = managed Kubernetes. ECR = store your Docker images. ECS = AWS’s own container orchestrator.',
      ar: '<b>Kubernetes</b> نظام مفتوح المصدر مشهور جداً لتشغيل الـ containers على نطاق كبير (بديل لـ ECS). و<b>Amazon EKS</b> يشغّل Kubernetes بدالك: AWS تدير «العقل» (<b>Control plane</b>)، وإنت تشغّل <b>Worker nodes</b> اللي تعيش فيها الـ containers. و<b>Amazon ECR</b> هو <b>Registry</b> خاص ومُدار — مخزن للـ container images، ومنه ECS و EKS ينزّلونها.<br><b>تخيّلها كذا:</b> ECR هو المستودع اللي تنحفظ فيه الصناديق (images)، و ECS و EKS شركات التوصيل اللي تاخذ الصناديق من المستودع وتشغّلها.',
      keepAr: 'EKS = Kubernetes مُدار. ECR = مخزن الـ Docker images. ECS = منسّق الـ containers حق AWS.'
    },
    'step-functions': {
      en: '<b>AWS Step Functions</b> connects many small pieces (Lambda functions, ECS tasks, other AWS services) into one <b>workflow</b>, drawn as a <b>state machine</b>. Each step passes its <b>output to the next step</b>; steps can also make choices (if/else), retry on errors, or run in parallel. You can change a step without rewriting all your code, and a workflow can run for up to a year.',
      like: 'an online order: check payment → if OK, pack the item → ship it → send an email. Step Functions is the manager who makes sure each step happens in the right order, and decides what to do if a step fails.',
      keep: 'Step Functions = serverless workflow (state machine) that coordinates Lambda, ECS and other services.',
      ar: '<b>AWS Step Functions</b> يربط قطع صغيرة كثيرة (Lambda functions و ECS tasks وخدمات ثانية) في <b>Workflow</b> واحد، مرسوم كـ <b>State machine</b>. كل خطوة ترسل <b>مخرجاتها للخطوة اللي بعدها</b>؛ والخطوات تقدر تختار (if/else)، تعيد المحاولة إذا صار خطأ، أو تشتغل بالتوازي. تقدر تغيّر خطوة بدون ما تعيد كتابة كل الكود، والـ workflow يقدر يشتغل لين سنة.<br><b>تخيّلها كذا:</b> طلب أونلاين: تأكد من الدفع ← إذا تمام غلّف الغرض ← اشحنه ← أرسل إيميل. Step Functions هو المدير اللي يتأكد إن كل خطوة تصير بالترتيب، ويقرر شنو يسوي إذا خطوة فشلت.',
      keepAr: 'Step Functions = workflow بدون سيرفرات (State machine) ينسّق بين Lambda و ECS وغيرها.'
    }
  }
};
