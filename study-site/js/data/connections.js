/* =========================================================
   "Connect the Dots" — ideas that appear in more than one chapter.
   Each thread follows one idea through the course; every stop links to a lesson.
   stop = { ch, sec, en, ar }   (sec = lesson id inside that chapter)
   ========================================================= */
window.CONNECTIONS = [
  {
    id: 'iam-roles', icon: '🎭', color: '#7c5cff',
    title: 'IAM roles: temporary permissions everywhere',
    titleAr: 'IAM Roles: صلاحيات مؤقتة في كل مكان',
    idea: 'A <b>role</b> gives an AWS service or user <b>temporary credentials</b> instead of stored access keys. You learn it once in Chapter 1, then the same idea is used by EC2, Lambda and other services.',
    ideaAr: 'الـ <b>Role</b> يعطي الخدمة أو المستخدم <b>صلاحيات مؤقتة</b> بدل مفاتيح مخزنة. تتعلمه مرة في الفصل 1، وبعدها نفس الفكرة تستخدمها EC2 و Lambda وغيرها.',
    stops: [
      { ch: 1, sec: 'roles', en: 'What a role is, who can assume it, and best practices (least privilege, no root keys).', ar: 'تعريف الـ Role ومين يقدر يستخدمه وأفضل الممارسات.' },
      { ch: 1, sec: 'policies', en: 'The policy attached to the role decides what it is allowed to do.', ar: 'الـ Policy المربوطة بالـ Role تحدد وش يقدر يسوي.' },
      { ch: 3, sec: 'instance-profile', en: 'An <b>instance profile</b> puts a role on an EC2 instance so the app can read S3 without access keys.', ar: '<b>Instance profile</b> يربط Role بالـ EC2 عشان التطبيق يقرأ من S3 بدون مفاتيح.' },
      { ch: 5, sec: 'lambda-deploy', en: 'Every Lambda function needs an <b>execution role</b> (step #3 of deployment).', ar: 'كل دالة Lambda تحتاج <b>Execution role</b> (الخطوة 3 في النشر).' },
      { ch: 10, sec: 'tag-enforce', en: 'IAM policies can <b>require tags</b> or limit actions by tag.', ar: 'سياسات IAM تقدر <b>تفرض Tags</b> أو تقيّد الإجراءات حسب الـ Tag.' }
    ],
    tip: 'If an exam answer says "store access keys on the instance" or "hard-code root keys", it is wrong. The correct answer is almost always <b>attach an IAM role</b>.',
    tipAr: 'لو الإجابة تقول "خزّن المفاتيح على الجهاز" فهي غلط. الصحيح غالباً <b>اربط IAM role</b>.'
  },
  {
    id: 'regions-azs', icon: '🌍', color: '#0ea5e9',
    title: 'Regions and Availability Zones: the base of high availability',
    titleAr: 'المناطق ومناطق التوفر: أساس التوفر العالي',
    idea: 'Chapter 1 says each service lives at a <b>Global, Region or AZ</b> level. Every later "high availability" design is just this idea applied: put copies in <b>more than one AZ</b> (or Region).',
    ideaAr: 'الفصل 1 يوضح إن كل خدمة لها نطاق: <b>عالمي أو Region أو AZ</b>. وكل تصميم "توفر عالي" بعدها هو تطبيق لنفس الفكرة: حط نسخ في <b>أكثر من AZ</b> أو Region.',
    stops: [
      { ch: 1, sec: 'scope', en: 'Which services are Global, Regional or tied to one AZ (EC2, EBS, subnets are AZ-level).', ar: 'أي خدمة عالمية أو إقليمية أو مربوطة بـ AZ (EC2 و EBS و Subnets على مستوى AZ).' },
      { ch: 4, sec: 'elb-components', en: 'Load balancer targets are spread across AZs; health checks remove failed targets.', ar: 'أهداف الـ Load balancer موزعة على عدة AZs، والـ Health check يشيل الخربان.' },
      { ch: 4, sec: 'termination', en: 'Auto Scaling keeps AZs balanced — it terminates from the AZ with the most instances.', ar: 'Auto Scaling يحافظ على توازن الـ AZs — يحذف من المنطقة اللي فيها أكثر.' },
      { ch: 6, sec: 'rds-ha', en: 'RDS <b>Multi-AZ</b>: synchronous standby in a second AZ with automatic failover.', ar: 'RDS <b>Multi-AZ</b>: نسخة Standby متزامنة في AZ ثانية مع Failover تلقائي.' },
      { ch: 6, sec: 'aurora', en: 'Aurora keeps data copies in <b>three AZs</b>.', ar: 'Aurora يحفظ نسخ البيانات في <b>ثلاث AZs</b>.' },
      { ch: 6, sec: 'dynamodb', en: 'DynamoDB <b>global tables</b> go one step further: replicas in several <b>Regions</b>.', ar: '<b>Global tables</b> في DynamoDB: نسخ في عدة <b>Regions</b>.' },
      { ch: 7, sec: 'components', en: 'A subnet lives in exactly <b>one AZ</b>; you need subnets in several AZs for HA.', ar: 'الـ Subnet موجود في <b>AZ وحدة</b> فقط؛ تحتاج Subnets في عدة AZs للتوفر العالي.' }
    ],
    tip: 'The phrase "highly available" in a question usually means: <b>use at least two Availability Zones</b>.',
    tipAr: 'كلمة "Highly available" في السؤال تعني غالباً: <b>استخدم على الأقل AZ اثنتين</b>.'
  },
  {
    id: 's3-journey', icon: '🪣', color: '#16a34a',
    title: 'Amazon S3 shows up in almost every chapter',
    titleAr: 'Amazon S3 موجود تقريباً في كل فصل',
    idea: 'S3 is object storage, but the course uses it for websites, backups, logs, archives and as a trigger. Seeing all its jobs together helps you recognise it in any scenario.',
    ideaAr: 'S3 تخزين كائنات، بس الكورس يستخدمه للمواقع والنسخ الاحتياطي والسجلات والأرشفة وكمُشغِّل. لما تشوف كل استخداماته مع بعض تعرفه في أي سيناريو.',
    stops: [
      { ch: 1, sec: 'cli-commands', en: 'Basic <code>aws s3</code> CLI commands (ls, cp, mv, rm).', ar: 'أوامر <code>aws s3</code> الأساسية في الـ CLI.' },
      { ch: 2, sec: 's3-website', en: 'Host a <b>static website</b> on S3, with a custom domain through Route 53.', ar: 'استضافة <b>موقع ثابت</b> على S3 مع نطاق خاص عبر Route 53.' },
      { ch: 8, sec: 's3', en: 'Storage classes, durability and <b>versioning</b>.', ar: 'فئات التخزين والاعتمادية و<b>Versioning</b>.' },
      { ch: 8, sec: 's3-features', en: '<b>Event notifications</b> to SQS, SNS or Lambda; Object Lock; security.', ar: '<b>إشعارات الأحداث</b> إلى SQS أو SNS أو Lambda؛ والأمان.' },
      { ch: 8, sec: 'snapshots', en: 'EBS snapshots are stored in S3.', ar: 'الـ EBS snapshots محفوظة في S3.' },
      { ch: 8, sec: 'glacier', en: 'Lifecycle rules move old objects to <b>S3 Glacier</b>.', ar: 'Lifecycle rules تنقل الملفات القديمة إلى <b>Glacier</b>.' },
      { ch: 9, sec: 'cloudtrail', en: 'CloudTrail writes its logs into an S3 bucket.', ar: 'CloudTrail يكتب سجلاته في S3 bucket.' },
      { ch: 9, sec: 'athena', en: 'Athena runs SQL directly on data stored in S3.', ar: 'Athena يشغل SQL مباشرة على بيانات S3.' },
      { ch: 7, sec: 'vpn-endpoints', en: 'A <b>gateway endpoint</b> lets private instances reach S3 without the internet.', ar: '<b>Gateway endpoint</b> يخلي الأجهزة الخاصة توصل لـ S3 بدون إنترنت.' }
    ],
    tip: 'S3 is <b>Regional</b>, bucket names are <b>globally unique</b>, and S3 is object storage — not a disk you mount (that is EBS) and not a shared file system (that is EFS).',
    tipAr: 'S3 <b>إقليمي</b>، واسم البكت <b>فريد عالمياً</b>، وهو تخزين كائنات — مو قرص (هذا EBS) ولا نظام ملفات مشترك (هذا EFS).'
  },
  {
    id: 'cloudwatch-everywhere', icon: '📈', color: '#e11d48',
    title: 'CloudWatch: the alarm that drives everything',
    titleAr: 'CloudWatch: التنبيه اللي يحرك كل شي',
    idea: 'Chapter 9 teaches CloudWatch in detail, but its <b>metrics and alarms</b> are what trigger scaling, monitoring and cost alerts in other chapters.',
    ideaAr: 'الفصل 9 يشرح CloudWatch بالتفصيل، بس <b>المقاييس والتنبيهات</b> حقه هي اللي تشغّل التوسع والمراقبة وتنبيهات التكلفة في باقي الفصول.',
    stops: [
      { ch: 9, sec: 'cloudwatch', en: 'Standard vs custom metrics, and the CloudWatch agent.', ar: 'المقاييس القياسية والمخصصة، والـ Agent.' },
      { ch: 9, sec: 'alarms', en: 'Alarm states (OK, ALARM, INSUFFICIENT_DATA) and evaluation periods.', ar: 'حالات الـ Alarm وفترات التقييم.' },
      { ch: 4, sec: 'scaling-types', en: '<b>Dynamic scaling</b> uses CloudWatch alarms (e.g. CPU > 70%) to add or remove instances.', ar: '<b>Dynamic scaling</b> يستخدم CloudWatch alarms (مثل CPU > 70%) لإضافة أو حذف أجهزة.' },
      { ch: 4, sec: 'challenge', en: 'The prediction challenge reads CloudWatch graphs to decide when scaling happens.', ar: 'تحدي التوقع يعتمد على رسوم CloudWatch.' },
      { ch: 5, sec: 'lambda-deploy', en: 'Step #6: <b>monitor</b> Lambda functions with CloudWatch.', ar: 'الخطوة 6: <b>مراقبة</b> Lambda بـ CloudWatch.' },
      { ch: 2, sec: 'ssm-automation-run', en: 'Session Manager can send session logs to CloudWatch Logs.', ar: 'Session Manager يرسل سجلات الجلسات إلى CloudWatch Logs.' },
      { ch: 10, sec: 'cost-tools', en: 'A CloudWatch <b>billing alarm</b> alerts you when charges reach a threshold.', ar: '<b>Billing alarm</b> ينبهك لما الرسوم توصل حد معين.' }
    ],
    tip: 'Memory and disk usage are <b>not</b> standard EC2 metrics — you need the <b>CloudWatch agent</b> (custom metrics).',
    tipAr: 'استخدام الذاكرة والقرص <b>مو</b> مقاييس قياسية — تحتاج <b>CloudWatch agent</b>.'
  },
  {
    id: 'network-security', icon: '🛡️', color: '#f97316',
    title: 'Network security: from one instance to the whole VPC',
    titleAr: 'أمان الشبكة: من جهاز واحد إلى الـ VPC كامل',
    idea: 'Chapter 3 introduces <b>security groups</b> on one EC2 instance. Chapter 6 puts databases in <b>private subnets</b>. Chapter 7 shows the full picture: route tables, NACLs, security groups, NAT and bastion hosts as layers.',
    ideaAr: 'الفصل 3 يقدم <b>Security groups</b> على جهاز واحد. الفصل 6 يحط قواعد البيانات في <b>Private subnets</b>. والفصل 7 يعطي الصورة الكاملة: جداول التوجيه و NACLs و Security groups و NAT و Bastion كطبقات.',
    stops: [
      { ch: 3, sec: 'networking', en: 'Security groups, private/public/Elastic IPs for a single instance.', ar: 'Security groups وأنواع الـ IP لجهاز واحد.' },
      { ch: 3, sec: 'access', en: 'Key pairs, SSH (22) and RDP (3389) access.', ar: 'Key pairs والدخول بـ SSH (22) و RDP (3389).' },
      { ch: 6, sec: 'rds-ha', en: 'RDS primary and standby live in <b>private subnets</b>.', ar: 'RDS في <b>Private subnets</b>.' },
      { ch: 7, sec: 'nat', en: 'NAT gateway: private instances go <b>out</b> to the internet, nobody comes <b>in</b>.', ar: 'NAT gateway: الأجهزة الخاصة <b>تطلع</b> للإنترنت، ومحد <b>يدخل</b> لها.' },
      { ch: 7, sec: 'security', en: 'Layered defense, security groups vs NACLs, and the <b>bastion host</b>.', ar: 'الدفاع المتعدد الطبقات، Security groups مقابل NACLs، والـ <b>Bastion host</b>.' },
      { ch: 2, sec: 'ssm-automation-run', en: '<b>Session Manager</b> is the alternative to a bastion: no inbound ports, no SSH keys.', ar: '<b>Session Manager</b> بديل الـ Bastion: بدون منافذ دخول ولا مفاتيح SSH.' },
      { ch: 3, sec: 'shared-responsibility', en: 'Configuring the OS firewall and security groups is the <b>customer\'s</b> job.', ar: 'إعداد الجدار الناري و Security groups مسؤولية <b>العميل</b>.' }
    ],
    tip: 'Security groups are <b>stateful</b> and only have <b>allow</b> rules; NACLs are <b>stateless</b>, have allow and deny rules, and apply to the whole subnet.',
    tipAr: 'Security groups <b>Stateful</b> وفيها <b>سماح فقط</b>؛ NACLs <b>Stateless</b> وفيها سماح ومنع وتطبق على الـ Subnet كامل.'
  },
  {
    id: 'ebs-life', icon: '💽', color: '#64748b',
    title: 'The life of an EBS volume',
    titleAr: 'حياة قرص EBS',
    idea: 'Follow one EBS volume through the course: it is attached when the instance launches, survives a stop, is backed up as snapshots, and finally gets flagged if you are paying for it without using it.',
    ideaAr: 'تابع قرص EBS واحد عبر الكورس: ينربط لما يشتغل الجهاز، يبقى لو وقف، ينسخ كـ Snapshots، وفي النهاية ينبهك Trusted Advisor لو تدفع عليه وما تستخدمه.',
    stops: [
      { ch: 3, sec: 'provisioning', en: 'Choose the root/data volumes when launching an instance.', ar: 'تختار الأقراص عند تشغيل الجهاز.' },
      { ch: 3, sec: 'lifecycle', en: 'Stop: EBS <b>kept</b>. Terminate: deleted only if <b>DeleteOnTermination</b> is set.', ar: 'الإيقاف: EBS <b>يبقى</b>. الحذف: ينحذف فقط لو <b>DeleteOnTermination</b> مفعّل.' },
      { ch: 8, sec: 'ebs', en: 'Volume types, network-attached, same-AZ rule.', ar: 'أنواع الأقراص، متصلة بالشبكة، وشرط نفس الـ AZ.' },
      { ch: 8, sec: 'snapshots', en: 'Incremental snapshots stored in S3; automate with Data Lifecycle Manager.', ar: 'Snapshots تزايدية في S3؛ وأتمتتها بـ Data Lifecycle Manager.' },
      { ch: 1, sec: 'scope', en: 'Volumes are AZ-level; snapshots are Region-level (copy them to move Regions).', ar: 'الأقراص على مستوى AZ؛ والـ Snapshots على مستوى Region.' },
      { ch: 10, sec: 'trusted-advisor', en: 'Trusted Advisor flags <b>underutilized EBS volumes</b> to save money.', ar: 'Trusted Advisor ينبه على <b>أقراص EBS قليلة الاستخدام</b> للتوفير.' }
    ],
    tip: 'To move a volume to another AZ: take a <b>snapshot</b>, then create a new volume from it in the target AZ.',
    tipAr: 'لنقل قرص لـ AZ ثانية: سو <b>Snapshot</b> ثم أنشئ قرص جديد منها في المنطقة المطلوبة.'
  },
  {
    id: 'automation', icon: '🤖', color: '#8b5cf6',
    title: 'Automation and infrastructure as code',
    titleAr: 'الأتمتة والبنية ككود',
    idea: 'Chapter 1 says SysOps should be <b>automated</b> with scripts or templates. Chapter 2 introduces the tools, Chapter 3 shows user data, and Chapter 11 goes deep into CloudFormation and CI/CD.',
    ideaAr: 'الفصل 1 يقول إن الـ SysOps لازم <b>يتأتمت</b> بسكربتات أو قوالب. الفصل 2 يقدم الأدوات، الفصل 3 يوضح User data، والفصل 11 يتعمق في CloudFormation و CI/CD.',
    stops: [
      { ch: 1, sec: 'sysops', en: 'One script/template builds Dev, Test and Production identically.', ar: 'سكربت أو قالب واحد يبني التطوير والاختبار والإنتاج بنفس الشكل.' },
      { ch: 1, sec: 'cli-basics', en: 'The AWS CLI is the first step to scripting AWS.', ar: 'الـ CLI أول خطوة لكتابة سكربتات AWS.' },
      { ch: 2, sec: 'cfn-opsworks', en: 'First look at CloudFormation and OpsWorks (Chef/Puppet).', ar: 'نظرة أولى على CloudFormation و OpsWorks.' },
      { ch: 3, sec: 'userdata', en: '<b>User data</b> runs a script at first boot.', ar: '<b>User data</b> يشغل سكربت أول ما يقلع الجهاز.' },
      { ch: 11, sec: 'cloudformation', en: 'Templates, stacks and the template sections.', ar: 'القوالب والـ Stacks وأقسام القالب.' },
      { ch: 11, sec: 'cfn-init', en: '<b>CloudFormation::Init</b> vs user data, and WaitCondition + cfn-signal.', ar: '<b>CloudFormation::Init</b> مقابل User data، و WaitCondition مع cfn-signal.' },
      { ch: 11, sec: 'cicd', en: 'CodePipeline automates code → build → test → deploy.', ar: 'CodePipeline يؤتمت الكود ← البناء ← الاختبار ← النشر.' }
    ],
    tip: 'User data (Ch 3) is a simple script; <b>CloudFormation::Init</b> (Ch 11) is declarative, cleaner, and can be re-run when metadata changes.',
    tipAr: 'User data سكربت بسيط؛ <b>CloudFormation::Init</b> تصريحي وأنظف ويقدر يعاد تشغيله لما تتغير البيانات.'
  },
  {
    id: 'amis', icon: '💿', color: '#0891b2',
    title: 'AMIs: from launching one instance to a full strategy',
    titleAr: 'الـ AMIs: من تشغيل جهاز إلى استراتيجية كاملة',
    idea: 'An AMI is the template an instance starts from. Chapter 3 uses it to launch one instance, Chapter 4 uses it in launch templates for Auto Scaling, and Chapter 11 decides how much to bake into it.',
    ideaAr: 'الـ AMI هو القالب اللي يبدأ منه الجهاز. الفصل 3 يستخدمه لتشغيل جهاز، الفصل 4 في Launch templates للـ Auto Scaling، والفصل 11 يقرر كم نحط فيه مسبقاً.',
    stops: [
      { ch: 3, sec: 'provisioning', en: 'Step 1 of launching an instance: choose the AMI.', ar: 'أول خطوة لتشغيل جهاز: اختيار الـ AMI.' },
      { ch: 1, sec: 'scope', en: 'AMIs are <b>Regional</b> — copy them to use in another Region.', ar: 'الـ AMI <b>إقليمي</b> — انسخه لو تبيه في Region ثاني.' },
      { ch: 4, sec: 'asg', en: 'A <b>launch template</b> (with the AMI) tells Auto Scaling what to launch.', ar: '<b>Launch template</b> (فيه الـ AMI) يحدد للـ Auto Scaling وش يشغل.' },
      { ch: 11, sec: 'ami-strategy', en: 'Fully baked vs hybrid vs JeOS — speed vs flexibility.', ar: 'Fully baked مقابل Hybrid مقابل JeOS — السرعة مقابل المرونة.' },
      { ch: 11, sec: 'cfn-functions', en: '<b>Mappings</b> + <code>Fn::FindInMap</code> pick the right AMI ID per Region.', ar: '<b>Mappings</b> مع <code>Fn::FindInMap</code> تختار رقم الـ AMI المناسب لكل منطقة.' }
    ],
    tip: 'Need instances to start <b>fast</b> when Auto Scaling adds them? Bake more into the AMI (fully baked).',
    tipAr: 'تبي الأجهزة <b>تشتغل بسرعة</b> وقت التوسع؟ حط أكثر داخل الـ AMI (Fully baked).'
  },
  {
    id: 'save-money', icon: '💰', color: '#ca8a04',
    title: 'Saving money: the same tricks in different chapters',
    titleAr: 'توفير المال: نفس الحيل في فصول مختلفة',
    idea: 'Cost saving is the topic of Chapter 10, but the tools for it are taught earlier: purchase options, scaling in, serverless, scheduled stop/start and storage classes.',
    ideaAr: 'التوفير موضوع الفصل 10، بس أدواته تنشرح قبل: خيارات الشراء، تقليل الأجهزة، Serverless، الإيقاف المجدول، وفئات التخزين.',
    stops: [
      { ch: 3, sec: 'pricing', en: 'Purchase options: On-Demand, <b>Reserved</b> and <b>Spot</b> Instances.', ar: 'خيارات الشراء: On-Demand و <b>Reserved</b> و <b>Spot</b>.' },
      { ch: 3, sec: 'lifecycle', en: 'A stopped instance is <b>not charged</b> (EBS still is).', ar: 'الجهاز الموقف <b>ما يندفع عليه</b> (بس EBS يندفع).' },
      { ch: 4, sec: 'scaling-overview', en: 'Auto Scaling removes instances you do not need.', ar: 'Auto Scaling يشيل الأجهزة اللي ما تحتاجها.' },
      { ch: 5, sec: 'lambda-deploy', en: 'Lambda on a schedule stops EC2 at night and starts it in the morning.', ar: 'Lambda بجدول زمني يوقف EC2 بالليل ويشغله الصبح.' },
      { ch: 5, sec: 'serverless', en: 'Serverless: pay only for compute time used.', ar: 'Serverless: تدفع فقط على وقت التشغيل.' },
      { ch: 8, sec: 's3', en: 'Cheaper storage classes for less-used data.', ar: 'فئات تخزين أرخص للبيانات القليلة الاستخدام.' },
      { ch: 10, sec: 'reduce', en: 'Right-sizing and the <b>stopinator</b> script (stop/start by tag).', ar: 'اختيار الحجم المناسب وسكربت <b>Stopinator</b>.' },
      { ch: 10, sec: 'trusted-advisor', en: 'Trusted Advisor finds idle and underused resources.', ar: 'Trusted Advisor يكتشف الموارد الخاملة.' }
    ],
    tip: 'Interruptible, flexible work → <b>Spot</b>. Steady 24/7 work for 1–3 years → <b>Reserved</b>. Short or unpredictable → <b>On-Demand</b>.',
    tipAr: 'شغل مرن يتحمل الانقطاع ← <b>Spot</b>. شغل ثابت لسنة–3 ← <b>Reserved</b>. قصير أو غير متوقع ← <b>On-Demand</b>.'
  },
  {
    id: 'tags', icon: '🏷️', color: '#db2777',
    title: 'Tags connect cost, security and automation',
    titleAr: 'الـ Tags تربط التكلفة والأمان والأتمتة',
    idea: 'A tag is just a key-value label, but many services read it: IAM to allow or deny, AWS Config to check rules, scripts to stop resources, and billing to split costs.',
    ideaAr: 'الـ Tag مجرد مفتاح وقيمة، بس خدمات كثيرة تقرأه: IAM للسماح أو المنع، AWS Config للتحقق، السكربتات للإيقاف، والفوترة لتقسيم التكاليف.',
    stops: [
      { ch: 10, sec: 'tags', en: 'What tags are and common tag keys.', ar: 'تعريف الـ Tags والمفاتيح الشائعة.' },
      { ch: 10, sec: 'tag-enforce', en: 'Enforce tags with IAM policies, AWS Config rules and the CLI.', ar: 'فرض الـ Tags بسياسات IAM وقواعد Config والـ CLI.' },
      { ch: 9, sec: 'config', en: 'AWS Config rules can check that resources are tagged correctly.', ar: 'قواعد AWS Config تتحقق إن الموارد عليها Tags صحيحة.' },
      { ch: 10, sec: 'reduce', en: 'The stopinator stops everything with a given tag.', ar: 'الـ Stopinator يوقف كل شي عليه Tag معين.' },
      { ch: 1, sec: 'policies', en: 'IAM policy conditions can use tags.', ar: 'شروط سياسات IAM تقدر تستخدم الـ Tags.' }
    ],
    tip: 'Tags are <b>case-sensitive</b>: <code>Environment</code> and <code>environment</code> are two different keys.',
    tipAr: 'الـ Tags <b>حساسة لحالة الأحرف</b>: Environment و environment مفتاحين مختلفين.'
  },
  {
    id: 'audit', icon: '🔍', color: '#0f766e',
    title: 'Who did what? Logging and auditing',
    titleAr: 'مين سوّى إيش؟ السجلات والتدقيق',
    idea: 'Every action in AWS is an API call made by an IAM identity. CloudTrail records those calls, CloudWatch Logs holds application and session logs, Config records configuration history, and Athena searches the logs.',
    ideaAr: 'كل إجراء في AWS هو استدعاء API من هوية IAM. CloudTrail يسجل الاستدعاءات، CloudWatch Logs يحفظ سجلات التطبيقات والجلسات، Config يسجل تاريخ الإعدادات، و Athena يبحث في السجلات.',
    stops: [
      { ch: 1, sec: 'iam-intro', en: 'Every request is authenticated as an IAM user or role.', ar: 'كل طلب يتوثق كمستخدم أو Role.' },
      { ch: 2, sec: 'ssm-automation-run', en: 'Session Manager logs sessions to S3 and CloudWatch Logs.', ar: 'Session Manager يسجل الجلسات في S3 و CloudWatch Logs.' },
      { ch: 9, sec: 'cloudtrail', en: 'CloudTrail records API calls: who, what, when, from where.', ar: 'CloudTrail يسجل الاستدعاءات: مين، إيش، متى، ومن وين.' },
      { ch: 9, sec: 'logs', en: 'CloudWatch Logs, metric filters and alarms on log patterns.', ar: 'CloudWatch Logs و Metric filters والتنبيهات على أنماط السجلات.' },
      { ch: 9, sec: 'athena', en: 'Query CloudTrail logs in S3 with SQL.', ar: 'استعلام سجلات CloudTrail في S3 بـ SQL.' },
      { ch: 9, sec: 'config', en: 'AWS Config: what the configuration was and how it changed.', ar: 'AWS Config: وش كانت الإعدادات وكيف تغيرت.' }
    ],
    tip: 'CloudTrail = <b>who made the API call</b>. CloudWatch = <b>how the resource is performing</b>. Config = <b>how the configuration changed</b>.',
    tipAr: 'CloudTrail = <b>مين سوّى الاستدعاء</b>. CloudWatch = <b>أداء المورد</b>. Config = <b>تغير الإعدادات</b>.'
  },
  {
    id: 'dns', icon: '🧭', color: '#6d28d9',
    title: 'Route 53: names that point to your resources',
    titleAr: 'Route 53: أسماء تأشر على مواردك',
    idea: 'Route 53 is a Global service (Chapter 1). Chapter 2 uses it to give an S3 website a real domain name, and Chapter 4 uses its routing policies for failover, latency and blue/green deployments.',
    ideaAr: 'Route 53 خدمة عالمية (الفصل 1). الفصل 2 يستخدمه لإعطاء موقع S3 اسم نطاق، والفصل 4 يستخدم سياسات التوجيه للـ Failover والسرعة و Blue/green.',
    stops: [
      { ch: 1, sec: 'scope', en: 'Route 53 hosted zones are <b>Global</b>.', ar: 'Hosted zones في Route 53 <b>عالمية</b>.' },
      { ch: 2, sec: 's3-website', en: 'Alias records point the domain to the S3 website bucket.', ar: 'Alias records توجه النطاق إلى بكت الموقع.' },
      { ch: 4, sec: 'route53', en: 'Seven routing policies, health checks, blue/green with weighted routing.', ar: 'سبع سياسات توجيه، Health checks، و Blue/green بالـ Weighted routing.' },
      { ch: 4, sec: 'elb-types', en: 'Route 53 usually points to a load balancer, which spreads traffic to instances.', ar: 'Route 53 غالباً يأشر على Load balancer يوزع على الأجهزة.' },
      { ch: 7, sec: 'components', en: 'DNS inside a VPC (DNS hostnames/resolution settings).', ar: 'الـ DNS داخل الـ VPC.' }
    ],
    tip: 'For an S3 website with a custom domain, the <b>bucket name must exactly match</b> the domain name.',
    tipAr: 'لموقع S3 مع نطاق خاص، <b>اسم البكت لازم يطابق</b> اسم النطاق بالضبط.'
  },
  {
    id: 'serverless-app', icon: '⚡', color: '#ea580c',
    title: 'Building a serverless app uses many chapters',
    titleAr: 'بناء تطبيق Serverless يجمع فصول كثيرة',
    idea: 'A full serverless application connects pieces from different chapters: S3 for the website, API Gateway and Lambda for the logic, DynamoDB for data, IAM roles for permissions and CloudWatch for monitoring.',
    ideaAr: 'تطبيق Serverless كامل يربط أجزاء من فصول مختلفة: S3 للموقع، API Gateway و Lambda للمنطق، DynamoDB للبيانات، IAM roles للصلاحيات، و CloudWatch للمراقبة.',
    stops: [
      { ch: 2, sec: 's3-website', en: 'Front end: static website on S3.', ar: 'الواجهة: موقع ثابت على S3.' },
      { ch: 5, sec: 'api-gateway', en: 'API Gateway receives the API calls.', ar: 'API Gateway يستقبل الطلبات.' },
      { ch: 5, sec: 'serverless', en: 'Lambda runs the business logic.', ar: 'Lambda ينفذ المنطق.' },
      { ch: 6, sec: 'dynamodb', en: 'DynamoDB stores the data (NoSQL, serverless).', ar: 'DynamoDB يحفظ البيانات.' },
      { ch: 8, sec: 's3-features', en: 'S3 events can trigger Lambda (e.g. process an upload).', ar: 'أحداث S3 تشغّل Lambda (مثل معالجة ملف مرفوع).' },
      { ch: 9, sec: 'events', en: 'CloudWatch Events (EventBridge) can trigger Lambda on a schedule or event.', ar: 'CloudWatch Events يشغّل Lambda بجدول أو حدث.' },
      { ch: 1, sec: 'roles', en: 'Each function uses an IAM role to reach DynamoDB or S3.', ar: 'كل دالة تستخدم Role للوصول لـ DynamoDB أو S3.' }
    ],
    tip: '"No servers to manage" + "pay per request" in a question → think <b>Lambda + API Gateway + DynamoDB + S3</b>.',
    tipAr: '"بدون سيرفرات" + "تدفع لكل طلب" ← فكر في <b>Lambda + API Gateway + DynamoDB + S3</b>.'
  },
  {
    id: 'hybrid', icon: '🏢', color: '#475569',
    title: 'Connecting your data center to AWS',
    titleAr: 'ربط مركز بياناتك مع AWS',
    idea: 'Hybrid setups appear in three places: network links (Chapter 7), storage links (Chapter 8) and database migration (Chapter 6).',
    ideaAr: 'الربط الهجين يظهر في ثلاث أماكن: روابط الشبكة (الفصل 7)، روابط التخزين (الفصل 8)، ونقل قواعد البيانات (الفصل 6).',
    stops: [
      { ch: 7, sec: 'vpn-endpoints', en: 'Site-to-Site VPN, Direct Connect, Transit Gateway.', ar: 'Site-to-Site VPN و Direct Connect و Transit Gateway.' },
      { ch: 8, sec: 'gateway-transfer', en: 'Storage Gateway (file, volume, tape), DataSync and Snowball.', ar: 'Storage Gateway (ملفات، أقراص، أشرطة) و DataSync و Snowball.' },
      { ch: 6, sec: 'dms', en: 'DMS migrates a running on-premises database with minimal downtime.', ar: 'DMS ينقل قاعدة بيانات محلية شغالة بأقل توقف.' },
      { ch: 2, sec: 'ssm-overview', en: 'Systems Manager can also manage on-premises servers.', ar: 'Systems Manager يقدر يدير السيرفرات المحلية بعد.' },
      { ch: 9, sec: 'cloudwatch', en: 'The CloudWatch agent collects metrics from on-premises servers too.', ar: 'CloudWatch agent يجمع مقاييس من السيرفرات المحلية.' }
    ],
    tip: 'Huge amount of data + slow internet → <b>Snowball</b>. Ongoing sync over the network → <b>DataSync</b>. Keep using files locally but store in AWS → <b>Storage Gateway</b>.',
    tipAr: 'بيانات ضخمة + إنترنت بطيء ← <b>Snowball</b>. مزامنة مستمرة ← <b>DataSync</b>. تستخدم الملفات محلياً وتحفظها في AWS ← <b>Storage Gateway</b>.'
  },
  {
    id: 'limits', icon: '🚦', color: '#9333ea',
    title: 'Limits, quotas and policies with size rules',
    titleAr: 'الحدود والحصص والسياسات',
    idea: 'Service limits from Chapter 1 come back when Trusted Advisor checks them, and policy rules from Chapter 1 come back as SCPs with a maximum document size in Chapter 10.',
    ideaAr: 'حدود الخدمات من الفصل 1 ترجع لما Trusted Advisor يفحصها، وقواعد السياسات ترجع كـ SCPs لها حد أقصى للحجم في الفصل 10.',
    stops: [
      { ch: 1, sec: 'limits', en: 'Soft limits (can be raised) vs hard limits (fixed).', ar: 'الحدود القابلة للرفع مقابل الثابتة.' },
      { ch: 1, sec: 'policies', en: 'Policy types, including <b>SCPs</b> in AWS Organizations.', ar: 'أنواع السياسات ومنها <b>SCPs</b>.' },
      { ch: 10, sec: 'trusted-advisor', en: 'Trusted Advisor\'s <b>Service limits</b> category warns before you hit a limit.', ar: 'فئة <b>Service limits</b> في Trusted Advisor تنبهك قبل الوصول للحد.' },
      { ch: 10, sec: 'tag-enforce', en: 'SCPs used to enforce tagging; an SCP document has a <b>maximum size of 5,120 bytes</b>.', ar: 'SCPs لفرض الـ Tags؛ وحجم الـ SCP <b>أقصاه 5,120 بايت</b>.' },
      { ch: 5, sec: 'lambda-deploy', en: 'Lambda also has limits (timeout, memory, package size).', ar: 'Lambda له حدود بعد (المدة، الذاكرة، حجم الحزمة).' }
    ],
    tip: 'SCPs <b>never grant</b> permissions — they only set the maximum that IAM policies can allow.',
    tipAr: 'الـ SCPs <b>ما تعطي</b> صلاحيات أبداً — تحدد بس الحد الأقصى.'
  }
];
