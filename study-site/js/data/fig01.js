/* Chapter 1 — diagrams from the course slides, with explanations.
   sec = the lesson the picture belongs to. */
window.FIGURES = window.FIGURES || {};
window.FIGURES[1] = [
  {
    sec: 'sysops', slide: 7, src: 'img/ch01/s07.jpg',
    title: 'The six responsibilities of systems operations',
    en: 'The six dark-blue pillars are the SysOps tasks: <b>Build, Test, Deploy, Monitor, Maintain and Safeguard</b>. The blue arrows show that together they <b>hold up</b> the "complex computing systems" box on top — if one pillar is missing (for example nobody monitors or safeguards), the whole system becomes unstable. The bar at the bottom says these are all "system operations responsibilities and tasks".',
    ar: 'الأعمدة الستة هي مهام الـ SysOps: <b>البناء، الاختبار، النشر، المراقبة، الصيانة، والحماية</b>. الأسهم توضّح إن هذي المهام مع بعض هي اللي <b>تشيل</b> الأنظمة المعقدة فوق — لو نقص عمود (مثلاً ما فيه مراقبة أو حماية) النظام كله يصير غير مستقر.'
  },
  {
    sec: 'sysops', slide: 8, src: 'img/ch01/s08.jpg',
    title: 'Automation: one script deploys every environment',
    en: 'In the cloud, SysOps work is <b>automated</b>. One <b>script, program or template</b> (top) is used to create the <b>Development</b>, <b>Test</b> and <b>Production</b> environments (bottom). Because the same code builds all three, the environments are identical, the deployment is <b>repeatable on demand</b>, the code itself <b>describes</b> the system, and what you tested is exactly what goes to production.',
    ar: 'في السحابة شغل الـ SysOps يكون <b>مؤتمت</b>. سكربت أو قالب واحد (فوق) ينشئ بيئة <b>التطوير</b> و<b>الاختبار</b> و<b>الإنتاج</b> (تحت). لأن نفس الكود يبني الثلاث، تطلع البيئات متطابقة، وتقدر تعيد النشر متى ما تبي، والكود نفسه يوصف النظام.'
  },
  {
    sec: 'scope', slide: 13, src: 'img/ch01/s13.jpg',
    title: 'Scope of AWS services: Global, Region, Availability Zone',
    en: 'This slide sorts services by <b>where they live</b>:<br>• <b>Global</b> (same everywhere): IAM users/groups/roles, Route 53 hosted zones, CloudFront distributions.<br>• <b>Region</b>: S3 buckets, AMIs, CloudWatch metrics, EBS snapshots, ElastiCache clusters, VPCs.<br>• <b>Availability Zone</b> (one data-center group): EC2 instances, EBS volumes, RDS DB instances, subnets.<br><b>Exam tip:</b> an AMI is regional, so to launch it in another Region you must <b>copy</b> it; an EBS volume can only attach to an instance in the <b>same AZ</b>.',
    ar: 'الشريحة تقسّم الخدمات حسب <b>نطاقها</b>:<br>• <b>عالمية</b>: IAM و Route 53 و CloudFront.<br>• <b>على مستوى الـ Region</b>: S3 buckets و AMIs و CloudWatch metrics و EBS snapshots و VPC.<br>• <b>على مستوى الـ AZ</b>: EC2 instances و EBS volumes و RDS و Subnets.<br><b>للامتحان:</b> الـ AMI إقليمية، فلازم تنسخها (copy) لو تبي تستخدمها في Region ثاني، والـ EBS volume ما يرتبط إلا بـ instance في نفس الـ AZ.'
  },
  {
    sec: 'limits', slide: 14, src: 'img/ch01/s14.jpg',
    title: 'Soft limits vs hard limits',
    en: 'The blue arrow pointing <b>up</b> is a <b>soft limit</b>: you can ask AWS Support to <b>raise</b> it (the tool icon). Going over some soft limits can degrade performance. The pink arrow pointing <b>down</b> is a <b>hard limit</b>: it is fixed and <b>cannot be changed</b>. On the right is the reason limits exist: to <b>prevent unexpected, excessive charges</b> and to keep the AWS network healthy for everyone.',
    ar: 'السهم الأزرق اللي فوق هو <b>Soft limit</b>: تقدر تطلب من AWS Support <b>ترفعه</b>. السهم الوردي اللي تحت هو <b>Hard limit</b>: ثابت و<b>ما يتغيّر</b>. وعلى اليمين سبب وجود الحدود: <b>تمنع الفواتير الكبيرة غير المتوقعة</b> وتحافظ على صحة شبكة AWS.'
  },
  {
    sec: 'iam-intro', slide: 17, src: 'img/ch01/s17.jpg',
    title: 'Two ways to authenticate to AWS',
    en: 'In the middle is the AWS Cloud. There are two doors into it:<br>• <b>Left — programmatic access</b> (AWS CLI, SDK, API calls): you authenticate with an <b>access key ID + secret access key</b>.<br>• <b>Right — console access</b> (AWS Management Console in a browser): you sign in with the <b>account ID or alias, IAM user name and password</b>, plus an <b>MFA code</b> if MFA is enabled.',
    ar: 'في النص سحابة AWS، وفيه طريقتين للدخول:<br>• <b>يسار — دخول برمجي</b> (CLI و SDK و API): تستخدم <b>Access key ID + Secret access key</b>.<br>• <b>يمين — دخول من الـ Console</b>: تدخل بـ <b>رقم الحساب أو الاسم المستعار + اسم المستخدم + كلمة المرور</b>، ومعها رمز <b>MFA</b> لو مفعّل.'
  },
  {
    sec: 'policies', slide: 19, src: 'img/ch01/s19.jpg',
    title: 'IAM policy types (ordered by how often they are used)',
    en: 'The arrow on the left shows <b>order of frequency of use</b> — the top row is used most. The columns on the right show what each type can be:<br>• <b>Identity-based</b> (most common): grants permissions and can be a <b>managed</b> or <b>inline</b> policy.<br>• <b>Resource-based</b>: grants permissions and is attached to the resource (for example an S3 bucket policy).<br>• <b>Service control policies (SCPs)</b>: act as a <b>permission boundary</b> for accounts in AWS Organizations — they limit, they do not grant.<br>• <b>Access control lists (ACLs)</b>: grant permissions to principals in other accounts.',
    ar: 'السهم على اليسار يوضّح <b>الأكثر استخداماً</b> (الصف الأول هو الأكثر). الأعمدة توضّح نوع كل سياسة:<br>• <b>Identity-based</b>: الأكثر استخداماً، تعطي صلاحيات وتكون <b>Managed</b> أو <b>Inline</b>.<br>• <b>Resource-based</b>: تنربط بالمورد نفسه (مثل S3 bucket policy).<br>• <b>SCPs</b>: تعمل كـ <b>حد أقصى للصلاحيات</b> في AWS Organizations — تقيّد وما تعطي.<br>• <b>ACLs</b>: تعطي صلاحيات لحسابات ثانية.'
  },
  {
    sec: 'policies', slide: 22, src: 'img/ch01/s22.jpg',
    title: 'User-based vs resource-based permissions',
    en: 'Both boxes describe the <b>same permissions</b> from two angles.<br>• <b>Left — user-based</b> answers "what can <i>this person</i> access?": Bob can Read/Write/List Resource X, Larry can only Read Y and Z, Managers can only List X, Y and Z. These policies are attached to the <b>user, group or role</b>.<br>• <b>Right — resource-based</b> answers "who can access <i>this resource</i>?": the table is attached to Resource X or Y and lists which users can Read, Write or List it.',
    ar: 'المربعين يوضحون <b>نفس الصلاحيات</b> من زاويتين:<br>• <b>يسار — حسب المستخدم</b>: "وش يقدر <i>هذا الشخص</i> يوصل له؟" — مثلاً Bob يقرأ ويكتب ويعرض Resource X. السياسة تنربط بالمستخدم أو المجموعة أو الـ Role.<br>• <b>يمين — حسب المورد</b>: "مين يقدر يوصل <i>لهذا المورد</i>؟" — الجدول مربوط بالمورد نفسه ويوضح مين له صلاحية.'
  },
  {
    sec: 'cli-commands', slide: 31, src: 'img/ch01/s31.jpg',
    title: 'AWS CLI command format',
    en: 'Every CLI command has the same parts, labeled by the arrows: <code>aws</code> + <b>service</b> (<code>ec2</code>) + <b>operation</b> (<code>stop-instances</code>) + <b>parameters</b> (<code>--instance-id i-123…</code>) + <b>options</b> (<code>--output json</code>). The second line shows that parameters can also come from a JSON file with <code>--cli-input-json file://webserver.json</code>. The last box shows how to get help at every level: <code>aws help</code>, <code>aws ec2 help</code>, <code>aws ec2 describe-instances help</code>.',
    ar: 'كل أمر في الـ CLI له نفس الأجزاء: <code>aws</code> + <b>الخدمة</b> (ec2) + <b>العملية</b> (stop-instances) + <b>المعاملات</b> (--instance-id) + <b>الخيارات</b> (--output json). السطر الثاني يوضح إنك تقدر تعطي المعاملات من ملف JSON. والمربع الأخير يوضح كيف تطلب المساعدة بـ <code>help</code> على كل مستوى.'
  }
];
