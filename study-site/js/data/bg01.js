/* Beginner layer — Module 1: Understanding Systems Operations on AWS */
BEGINNER[1] = {
  story: '<p>Imagine a company that needs computers to run its website. In the past it bought real servers, put them in a room and hired people to look after them. With <b>AWS</b> the company <b>rents</b> computers, networks and storage over the internet and pays only for what it uses. A <b>SysOps engineer</b> is the person who builds and runs all of this on AWS — and, as much as possible, does it with <b>scripts and templates instead of clicking by hand</b>.</p><p>This chapter gives you the base for the whole course: the 3 core services (EC2 = computers, VPC = network, IAM = who is allowed to do what), <b>where</b> AWS things live (the whole world, one Region, or one data center), and how to control AWS by typing commands (the AWS CLI).</p>',
  storyAr: 'تخيّل شركة تحتاج كمبيوترات عشان تشغّل موقعها. قبل كانت تشتري سيرفرات حقيقية وتحطها في غرفة وتوظّف ناس يهتمون فيها. مع AWS الشركة <b>تستأجر</b> الكمبيوترات والشبكة والتخزين عن طريق الإنترنت وتدفع بس على اللي تستخدمه. مهندس SysOps هو الشخص اللي يبني ويشغّل كل هذا على AWS — والأفضل يسويه بـ<b>سكربتات وقوالب بدل الضغط اليدوي</b>.<br>هذا الفصل هو الأساس لكل الكورس: الخدمات الثلاث الأساسية (EC2 = الكمبيوترات، VPC = الشبكة، IAM = منو مسموح له يسوي شنو)، و<b>وين</b> تعيش موارد AWS (العالم كله، Region وحدة، أو داتا سنتر واحد)، وكيف نتحكم في AWS بكتابة أوامر (AWS CLI).',
  words: [
    ['Cloud', 'Using someone else’s computers over the internet and paying only for what you use.', 'استخدام كمبيوترات شركة ثانية عن طريق الإنترنت والدفع على قد الاستخدام.'],
    ['Resource', 'Anything you create in AWS: a server, a disk, a network, a user…', 'أي شي تنشئه في AWS: سيرفر، قرص، شبكة، مستخدم…'],
    ['Region', 'A geographic area (e.g. Bahrain, Frankfurt) where AWS has data centers.', 'منطقة جغرافية (مثل البحرين أو فرانكفورت) فيها داتا سنترات لـ AWS.'],
    ['Availability Zone (AZ)', 'One or more separate data centers inside a Region.', 'داتا سنتر (أو أكثر) منفصل داخل الـ Region.'],
    ['Instance', 'A virtual computer (server) you rent in Amazon EC2.', 'كمبيوتر افتراضي (سيرفر) تستأجره من EC2.'],
    ['Permission / Policy', 'A rule that says who can do which action on which resource.', 'قاعدة تحدد منو يقدر يسوي أي عملية على أي مورد.'],
    ['CLI', 'Command Line Interface — controlling AWS by typing commands instead of clicking.', 'واجهة سطر الأوامر — نتحكم في AWS بكتابة أوامر بدل الضغط بالماوس.'],
    ['Automation', 'Letting a script or template do the work so it is fast and the same every time.', 'نخلي سكربت أو قالب يسوي الشغل عشان يكون سريع ونفس النتيجة كل مرة.']
  ],
  lessons: {
    sysops: {
      en: 'SysOps (systems operations) is simply <b>the job of keeping computer systems working</b>: you build them, test them, put them online (deploy), watch them (monitor), fix and update them (maintain) and protect them (safeguard). In the cloud, we try to do all of this <b>automatically</b> with a script or template, so we can create the same system again and again with no mistakes.',
      like: 'a cake recipe. Once you have a good recipe (the template), you can bake the exact same cake for testing, for practice and for the real party (Dev, Test, Prod).',
      keep: 'SysOps = build, test, deploy, monitor, maintain, safeguard. In the cloud the key word is <b>automation</b>.',
      ar: 'الـ SysOps ببساطة هو <b>شغل إنك تخلي الأنظمة شغّالة</b>: تبنيها، تختبرها، تنشرها، تراقبها، تصلّحها وتحدّثها، وتحميها. في السحابة نحاول نسوي كل هذا <b>تلقائياً</b> بسكربت أو قالب، عشان نقدر نسوي نفس النظام مرة ومرتين وثلاث بدون أخطاء.<br><b>تخيّلها كذا:</b> وصفة كيكة. إذا عندك وصفة زينة (القالب) تقدر تسوي نفس الكيكة بالضبط للتجربة وللتدريب وللحفلة الحقيقية (Dev, Test, Prod).',
      keepAr: 'SysOps = بناء، اختبار، نشر، مراقبة، صيانة، حماية. وفي السحابة الكلمة المهمة هي <b>الأتمتة</b>.'
    },
    'core-services': {
      en: 'Almost everything you build on AWS uses three basic services. <b>EC2</b> gives you virtual computers (servers). <b>VPC</b> gives you your own private network where those computers live. <b>IAM</b> decides who is allowed to log in and what they are allowed to do.',
      like: 'opening a shop: EC2 is the workers, VPC is the building with its walls and doors, and IAM is the keys and the list of who may enter which room.',
      keep: 'EC2 = Compute, VPC = Network, IAM = Access.',
      ar: 'تقريباً كل شي تبنيه على AWS يستخدم ثلاث خدمات أساسية: <b>EC2</b> يعطيك كمبيوترات افتراضية (سيرفرات). <b>VPC</b> يعطيك شبكة خاصة فيك تعيش فيها هالسيرفرات. <b>IAM</b> يحدد منو مسموح له يدخل وشنو مسموح له يسوي.<br><b>تخيّلها كذا:</b> إنك تفتح محل: EC2 هم الموظفين، VPC هو المبنى بجدرانه وأبوابه، و IAM هي المفاتيح وقائمة منو يقدر يدخل أي غرفة.',
      keepAr: 'EC2 = الحوسبة، VPC = الشبكة، IAM = الصلاحيات.'
    },
    scope: {
      en: 'AWS has data centers all over the world. They are grouped into <b>Regions</b> (a city/area, like Bahrain or Frankfurt), and each Region has at least two <b>Availability Zones</b> (separate data centers). Every AWS resource “lives” at one of three levels: <b>Global</b> (works everywhere, like IAM users), <b>Regional</b> (lives in one Region, like an S3 bucket or a VPC) or <b>AZ</b> (lives in one data center, like an EC2 instance or a subnet). This matters: if you can’t “see” something, you may simply be looking in the wrong Region.',
      like: 'your phone number works in every country (Global), a city bus card works only in that city (Region), and a locker key opens only one locker in one building (AZ).',
      keep: 'IAM = Global · VPC, S3 bucket, AMI, EBS snapshot = Region · EC2 instance, EBS volume, subnet, RDS instance = AZ. Choose a Region by cost, law, latency (distance) and available services.',
      ar: 'AWS عندها داتا سنترات في كل العالم. تنقسم إلى <b>Regions</b> (مدينة أو منطقة، مثل البحرين أو فرانكفورت)، وكل Region فيها على الأقل <b>Availability Zones</b> اثنين (داتا سنترات منفصلة). كل مورد في AWS «يعيش» في واحد من ثلاث مستويات: <b>عالمي</b> (يشتغل في كل مكان، مثل مستخدمين IAM)، <b>إقليمي</b> (في Region وحدة، مثل S3 bucket أو VPC)، أو <b>AZ</b> (في داتا سنتر واحد، مثل EC2 instance أو subnet). هذا مهم: إذا ما تشوف شي، يمكن بس إنت فاتح Region غلط.<br><b>تخيّلها كذا:</b> رقم تلفونك يشتغل في كل الدول (عالمي)، بطاقة الباص تشتغل بس في مدينتها (Region)، ومفتاح الخزانة يفتح خزانة وحدة في مبنى واحد (AZ).',
      keepAr: 'IAM = عالمي · VPC و S3 bucket و AMI و EBS snapshot = إقليمي · EC2 instance و EBS volume و subnet و RDS = داخل AZ.'
    },
    limits: {
      en: 'Every AWS account has <b>limits (quotas)</b> — for example, how many servers you can run at the same time. They protect you from a huge bill by mistake and protect AWS from overload. A <b>soft limit</b> can be raised if you ask AWS Support; a <b>hard limit</b> can never be changed.',
      like: 'a new credit card: the bank gives you a starting limit (soft — you can ask for more), but some rules of the bank never change (hard).',
      keep: 'Soft limit = can request an increase. Hard limit = fixed. If you suddenly can’t launch more instances, think “limit”.',
      ar: 'كل حساب AWS عنده <b>حدود (Limits)</b> — مثلاً كم سيرفر تقدر تشغّل في نفس الوقت. تحميك من فاتورة كبيرة بالغلط وتحمي AWS من الضغط. الـ <b>Soft limit</b> تقدر تطلب زيادته من AWS Support، والـ <b>Hard limit</b> ما يتغير أبداً.<br><b>تخيّلها كذا:</b> بطاقة ائتمان جديدة: البنك يعطيك حد مبدئي (تقدر تطلب زيادته)، بس بعض قوانين البنك ما تتغير.',
      keepAr: 'Soft = نقدر نطلب زيادة. Hard = ثابت. إذا فجأة ما تقدر تشغّل سيرفرات زيادة، فكّر في الـ limit.'
    },
    'iam-intro': {
      en: '<b>IAM</b> is the free AWS service that controls <b>who you are</b> (authentication = proving your identity) and <b>what you may do</b> (authorization = permissions). There are two ways in: a person in a web browser uses a <b>user name + password</b> (console access), and a program or the CLI uses an <b>access key ID + secret access key</b> (programmatic access).',
      like: 'a company building: your ID card proves who you are (authentication), and the card only opens the doors you are allowed into (authorization).',
      keep: 'Console = password (+ MFA). CLI/SDK/API = access keys. The root user (email + password) is the owner — don’t use it daily.',
      ar: 'الـ <b>IAM</b> خدمة مجانية تتحكم في <b>منو إنت</b> (Authentication = إثبات الهوية) و<b>شنو تقدر تسوي</b> (Authorization = الصلاحيات). فيه طريقتين للدخول: الشخص من المتصفح يستخدم <b>اسم مستخدم وباسوورد</b> (Console)، والبرنامج أو الـ CLI يستخدم <b>Access key ID و Secret access key</b> (Programmatic).<br><b>تخيّلها كذا:</b> مبنى شركة: بطاقتك تثبت منو إنت، والبطاقة تفتح بس الأبواب المسموح لك فيها.',
      keepAr: 'Console = باسوورد (+ MFA). CLI و SDK = access keys. الـ root user هو المالك — لا تستخدمه كل يوم.'
    },
    policies: {
      en: 'A <b>policy</b> is a small JSON document that lists permissions. Each statement says: <b>Effect</b> (Allow or Deny), <b>Action</b> (what can be done, e.g. <code>ec2:*</code>), <b>Resource</b> (on what) and optionally a <b>Condition</b> (only when…, e.g. only with MFA). You attach policies either to a <b>person/role</b> (identity-based: “what can Bob do?”) or to a <b>resource</b> like an S3 bucket (resource-based: “who can use this bucket?”).',
      like: 'a permission slip: “<i>Allow</i> Ahmed to <i>borrow</i> <i>the projector</i>, <i>only on weekdays</i>” = Effect, Action, Resource, Condition.',
      keep: 'Policy = JSON with Effect + Action + Resource (+ Condition). An explicit Deny always wins over an Allow.',
      ar: 'الـ <b>Policy</b> ملف JSON صغير فيه الصلاحيات. كل جملة فيه تقول: <b>Effect</b> (سماح أو منع)، <b>Action</b> (شنو العملية، مثل ec2:*)، <b>Resource</b> (على أي مورد)، و<b>Condition</b> اختياري (بشرط…، مثل بس إذا فيه MFA). نربط الـ policy يا بـ<b>شخص أو Role</b> (Identity-based: «شنو يقدر Bob يسوي؟») يا بـ<b>مورد</b> مثل S3 bucket (Resource-based: «منو يقدر يستخدم هذا الـ bucket؟»).<br><b>تخيّلها كذا:</b> ورقة إذن: «<i>اسمح</i> لأحمد <i>يستعير</i> <i>البروجكتر</i> <i>بس أيام الدوام</i>» = Effect و Action و Resource و Condition.',
      keepAr: 'الـ Policy = JSON فيه Effect و Action و Resource (و Condition). الـ Deny الصريح دايماً يغلب الـ Allow.'
    },
    roles: {
      en: 'A <b>role</b> is like a hat with permissions that someone (or something) can <b>wear for a short time</b>. Whoever “assumes” the role gets <b>temporary</b> keys that expire automatically — so no permanent password or key is stored anywhere. Roles are used for AWS services (e.g. an EC2 server that needs to read S3), for people from another AWS account, and for logging in with a company account (federation). The best practices: don’t use root, give the <b>least privilege</b>, turn on <b>MFA</b>, use roles instead of saved keys.',
      like: 'a visitor badge at reception: it gives you access for today only, then it stops working.',
      keep: 'Role = temporary credentials, no long-term keys. EC2 needs AWS access → give it a role. Least privilege + MFA + no root.',
      ar: 'الـ <b>Role</b> مثل قبّعة فيها صلاحيات، أي شخص (أو خدمة) يقدر <b>يلبسها لفترة قصيرة</b>. اللي يستخدم الـ role ياخذ مفاتيح <b>مؤقتة</b> تنتهي لحالها — يعني ما فيه باسوورد أو مفتاح دائم محفوظ في أي مكان. نستخدم الـ roles للخدمات (مثل سيرفر EC2 يبي يقرأ من S3)، ولناس من حساب AWS ثاني، وللدخول بحساب الشركة (Federation). أفضل الممارسات: لا تستخدم root، أعطِ <b>أقل صلاحية</b> ممكنة، فعّل <b>MFA</b>، واستخدم roles بدل المفاتيح المحفوظة.<br><b>تخيّلها كذا:</b> بطاقة زائر من الاستقبال: تدخّلك اليوم بس، وبعدين توقف.',
      keepAr: 'Role = صلاحيات مؤقتة بدون مفاتيح دائمة. سيرفر EC2 يحتاج يوصل لخدمة AWS ← أعطه role.'
    },
    'cli-basics': {
      en: 'You can control AWS in 3 ways: the <b>Console</b> (website with buttons), the <b>CLI</b> (typing commands in a terminal) and <b>SDKs</b> (from inside your own code). To use the CLI you install it, then run <code>aws configure</code> once and enter 4 things: your access key, your secret key, the default Region and the output format (json, text or table).',
      like: 'ordering food: the Console is pointing at pictures on the menu, the CLI is telling the waiter exactly what you want in one sentence — faster when you know what you want, and easy to repeat.',
      keep: '<code>aws configure</code> = access key ID, secret access key, default Region, output format. Default output = json.',
      ar: 'تقدر تتحكم في AWS بثلاث طرق: <b>Console</b> (موقع فيه أزرار)، <b>CLI</b> (تكتب أوامر في الـ terminal)، و<b>SDKs</b> (من داخل الكود حقك). عشان تستخدم الـ CLI تنزّله، وبعدين تشغّل <code>aws configure</code> مرة وحدة وتدخل 4 أشياء: الـ access key، الـ secret key، الـ Region الافتراضية، وشكل المخرجات (json أو text أو table).<br><b>تخيّلها كذا:</b> تطلب أكل: الـ Console إنك تأشّر على صور المنيو، والـ CLI إنك تقول للجرسون طلبك بالضبط بجملة وحدة — أسرع إذا تعرف شنو تبي وسهل تعيده.',
      keepAr: 'aws configure = access key و secret key و Region و output format. الافتراضي json.'
    },
    'cli-commands': {
      en: 'Every CLI command has the same shape: <code>aws &lt;service&gt; &lt;action&gt; --options</code>, e.g. <code>aws ec2 describe-instances</code>. Results come back as a lot of JSON, so there are two ways to make them smaller: <b>--filter</b> asks the <b>AWS server</b> to send back only matching items, while <b>--query</b> takes what came back and shows <b>only the fields you want on your screen</b>. <b>--dry-run</b> checks if you have permission <b>without really doing</b> the action.',
      like: 'a library: --filter is asking the librarian to bring only the Arabic books; --query is getting the books and then only reading their titles; --dry-run is asking “am I allowed to borrow this?” without borrowing it.',
      keep: '--filter = server-side · --query = client-side (JMESPath) · --dry-run = permission test only. (Officially the EC2 option is spelled <code>--filters</code>.)',
      ar: 'كل أمر CLI له نفس الشكل: <code>aws &lt;service&gt; &lt;action&gt; --options</code>، مثل <code>aws ec2 describe-instances</code>. النتيجة ترجع JSON كثير، فعندنا طريقتين نصغّرها: <b>--filter</b> يطلب من <b>سيرفر AWS</b> يرجّع بس العناصر المطابقة، و<b>--query</b> ياخذ اللي رجع ويعرض <b>بس الحقول اللي تبيها على شاشتك</b>. و<b>--dry-run</b> يتأكد إذا عندك صلاحية <b>بدون ما ينفّذ</b> العملية فعلاً.<br><b>تخيّلها كذا:</b> مكتبة: --filter تطلب من أمين المكتبة يجيب بس الكتب العربية، --query تاخذ الكتب وتقرأ بس عناوينها، و --dry-run تسأل «مسموح لي أستعير هذا؟» بدون ما تستعيره.',
      keepAr: '--filter على السيرفر · --query على جهازك · --dry-run فحص صلاحية بس.'
    },
    project: {
      en: 'The course follows one story: a small family business, <b>Mom & Pop Café</b>, that slowly moves to AWS. In every chapter the café has a new problem and you solve it with that chapter’s services. In Module 1, the manager Sophie needs the AWS CLI installed and IAM permissions set up for herself and the student Darsh.',
      like: 'a story-based game: each level (chapter) unlocks a new tool, and you use it to help the same café.',
      keep: 'Activity 1 = install and configure the AWS CLI on an EC2 instance using SSH, then use it. Keep a troubleshooting notebook of problems and fixes.',
      ar: 'الكورس يمشي على قصة وحدة: مشروع عائلي صغير اسمه <b>Mom & Pop Café</b> ينتقل شوي شوي إلى AWS. في كل فصل المقهى عنده مشكلة جديدة وإنت تحلها بخدمات الفصل. في الفصل الأول المديرة Sophie تحتاج تنزّل الـ AWS CLI وتضبط صلاحيات IAM لها وللطالب Darsh.<br><b>تخيّلها كذا:</b> لعبة فيها قصة: كل مرحلة (فصل) تفتح لك أداة جديدة تساعد فيها نفس المقهى.',
      keepAr: 'Activity 1 = تنزيل وإعداد AWS CLI على سيرفر EC2 عن طريق SSH واستخدامه.'
    }
  }
};
