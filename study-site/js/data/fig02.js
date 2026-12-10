/* Chapter 2 — diagrams from the course slides, with explanations. */
window.FIGURES = window.FIGURES || {};
window.FIGURES[2] = [
  {
    sec: 'ssm-overview', slide: 6, src: 'img/ch02/s06.jpg',
    title: 'AWS Systems Manager overview',
    en: 'On the left is <b>AWS Systems Manager</b>. The four branches are the jobs it does for you — <b>software inventory, OS patches, system images, and OS management and configuration</b> — and the big arrow shows it applies them to your <b>fleet of EC2 instances</b> (and on-premises servers). The list on the right is its feature set: Automation, Run Command, Session Manager, Patch Manager, Maintenance Windows, State Manager, Parameter Store, Inventory and the Insights dashboard.',
    ar: 'على اليسار <b>AWS Systems Manager</b>. الفروع الأربعة هي المهام اللي يسويها: <b>جرد البرامج، تحديثات النظام (Patches)، صور الأنظمة، وإدارة وإعداد النظام</b>. السهم يوضح إنه يطبقها على <b>مجموعة EC2 instances</b>. وعلى اليمين قائمة مميزاته: Automation و Run Command و Session Manager و Patch Manager وغيرها.'
  },
  {
    sec: 'ssm-automation-run', slide: 11, src: 'img/ch02/s11.jpg',
    title: 'Session Manager: secure shell access without SSH',
    en: 'A <b>user</b> connects through <b>AWS Systems Manager</b>, which opens a <b>secure session</b> (arrows) to Windows or Linux EC2 instances from the command line or browser. You <b>do not need to open inbound ports, run a bastion host, or manage SSH keys</b>. The downward arrow shows <b>session logging</b>: what the user typed can be saved to an <b>Amazon S3 bucket</b> and <b>CloudWatch Logs</b> for auditing.',
    ar: 'المستخدم يتصل عن طريق <b>Systems Manager</b> اللي يفتح <b>جلسة آمنة</b> لأجهزة EC2 (ويندوز أو لينكس). <b>ما تحتاج تفتح منافذ دخول، ولا Bastion host، ولا مفاتيح SSH</b>. والسهم اللي تحت يوضح إن الجلسة <b>تتسجل</b> في <b>S3</b> و <b>CloudWatch Logs</b> للمراجعة.'
  },
  {
    sec: 'ssm-params', slide: 15, src: 'img/ch02/s15.jpg',
    title: 'Parameter Store: keeping secrets out of your code',
    en: 'Parameter Store keeps values under a <b>unique, hierarchical name</b> — here <code>/Dev/DB/UserName</code> holds a password. The key icon shows that secure values are <b>encrypted with AWS KMS</b>. In the document on the right, instead of writing the real value, the script uses the reference <code>{{ssm:/Dev/DB/UserName}}</code>; Systems Manager fills in the value when the command runs. So the secret never appears in your scripts.',
    ar: 'الـ Parameter Store يحفظ القيم باسم <b>فريد ومتسلسل</b> — هنا <code>/Dev/DB/UserName</code> فيه كلمة مرور. أيقونة المفتاح تعني إن القيم السرية <b>مشفرة بـ KMS</b>. وفي الكود على اليمين، بدل ما تكتب القيمة الحقيقية تكتب <code>{{ssm:/Dev/DB/UserName}}</code> و Systems Manager يحط القيمة وقت التشغيل — فالسر ما يظهر في السكربت أبداً.'
  },
  {
    sec: 'cfn-opsworks', slide: 29, src: 'img/ch02/s29.jpg',
    title: 'AWS OpsWorks and its three offerings',
    en: '<b>AWS OpsWorks</b> is a <b>configuration management service</b> based on <b>Chef and Puppet</b>. It lets you treat infrastructure as code and automates infrastructure, application management, compliance testing and configuration tasks. It comes in three versions (right): <b>OpsWorks for Chef Automate</b> (fully managed Chef server), <b>OpsWorks for Puppet Enterprise</b> (fully managed Puppet master) and <b>OpsWorks Stacks</b> (model your app as stacks and layers using Chef recipes).',
    ar: '<b>AWS OpsWorks</b> خدمة <b>إدارة إعدادات</b> مبنية على <b>Chef و Puppet</b>. تخليك تتعامل مع البنية ككود، وتأتمت البنية وإدارة التطبيقات واختبار الالتزام والإعدادات. لها ثلاث نسخ: <b>Chef Automate</b> و <b>Puppet Enterprise</b> (الاثنين مُدارة بالكامل) و <b>OpsWorks Stacks</b>.'
  },
  {
    sec: 's3-website', slide: 32, src: 'img/ch02/s32.jpg',
    title: 'Four steps to host a static website on S3',
    en: 'Follow the numbers: <b>1.</b> create an S3 bucket (here <code>mompopcafe.com</code>); <b>2.</b> configure it — <b>enable static website hosting</b> and <b>grant public read permission</b>; <b>3.</b> upload the website files, from the console or the AWS CLI (left); <b>4.</b> the client opens the site at the bucket\'s <b>S3 website endpoint</b>, for example <code>http://mybucket.s3-website-us-west-2.amazonaws.com</code>. No web server is needed.',
    ar: 'اتبع الأرقام: <b>1.</b> أنشئ S3 bucket؛ <b>2.</b> فعّل <b>Static website hosting</b> واعطِ <b>صلاحية قراءة عامة</b>؛ <b>3.</b> ارفع ملفات الموقع من الـ Console أو الـ CLI؛ <b>4.</b> العميل يفتح الموقع من <b>S3 website endpoint</b>. ما تحتاج سيرفر ويب أبداً.'
  },
  {
    sec: 's3-website', slide: 34, src: 'img/ch02/s34.jpg',
    title: 'Using a custom domain with Route 53',
    en: 'To use your own name, the client asks <b>Amazon Route 53</b> (the "53" icon) for <code>www.mompopcafe.com</code> or <code>mompopcafe.com</code>. The table on the right shows the <b>alias records</b>: each name points to the S3 website endpoint of a bucket with <b>exactly the same name</b>. The <code>www</code> bucket is set to <b>redirect</b> to the main <code>mompopcafe.com</code> bucket, which holds the content — so both addresses show the same site.',
    ar: 'عشان تستخدم اسم نطاقك، العميل يسأل <b>Route 53</b> عن <code>www.mompopcafe.com</code> أو <code>mompopcafe.com</code>. الجدول يوضح <b>Alias records</b>: كل اسم يأشر على bucket <b>بنفس الاسم بالضبط</b>. وبكت الـ www <b>يحوّل (Redirect)</b> للبكت الرئيسي اللي فيه المحتوى — فالعنوانين يفتحون نفس الموقع.'
  }
];
