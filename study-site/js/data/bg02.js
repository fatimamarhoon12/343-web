/* Beginner layer — Module 2: Tooling and Automation */
BEGINNER[2] = {
  story: '<p>When you have 1 server, you can log in and fix it by hand. When you have <b>100 servers</b>, doing the same thing 100 times is slow, boring and full of mistakes. This chapter is about the <b>tools that do the work for you</b>.</p><p><b>AWS Systems Manager</b> is a “remote control” for many servers at once: run a command on all of them, patch them, keep their settings the same and store passwords safely. <b>CloudFormation</b> builds whole environments from a template file. <b>OpsWorks</b> uses Chef/Puppet to configure servers. At the end you host a simple website on <b>Amazon S3</b> without any server at all.</p>',
  storyAr: 'إذا عندك سيرفر واحد تقدر تدخل وتصلّحه بيدك. بس إذا عندك <b>100 سيرفر</b>، إنك تعيد نفس الشي 100 مرة بطيء وممل وفيه أخطاء. هذا الفصل عن <b>الأدوات اللي تسوي الشغل بدالك</b>.<br><b>AWS Systems Manager</b> مثل «ريموت كنترول» لسيرفرات كثيرة مرة وحدة: تشغّل أمر عليهم كلهم، تحدّثهم، تخلي إعداداتهم نفس الشي، وتحفظ الباسووردات بأمان. <b>CloudFormation</b> يبني بيئات كاملة من ملف قالب. <b>OpsWorks</b> يستخدم Chef و Puppet عشان يضبط السيرفرات. وفي النهاية تستضيف موقع بسيط على <b>S3</b> بدون أي سيرفر.',
  words: [
    ['Managed instance', 'A server (EC2 or on-premises) that Systems Manager can control because the SSM Agent runs on it.', 'سيرفر (EC2 أو عندك في الشركة) يقدر Systems Manager يتحكم فيه لأن الـ SSM Agent شغال عليه.'],
    ['Document (SSM document)', 'A JSON/YAML file that lists the steps Systems Manager should run.', 'ملف JSON أو YAML فيه الخطوات اللي Systems Manager بينفذها.'],
    ['Patch', 'An update that fixes bugs or security holes in software or the operating system.', 'تحديث يصلّح أخطاء أو ثغرات أمنية في البرامج أو نظام التشغيل.'],
    ['Parameter / secret', 'A saved setting (like a DB name) or a private value (like a password).', 'إعداد محفوظ (مثل اسم قاعدة البيانات) أو قيمة سرية (مثل باسوورد).'],
    ['Template', 'A text file (JSON/YAML) that describes the infrastructure to build.', 'ملف نصي (JSON/YAML) يوصف البنية اللي نبي نبنيها.'],
    ['Stack', 'All the resources CloudFormation created from one template, managed as one unit.', 'كل الموارد اللي سواها CloudFormation من قالب واحد، وتنُدار كوحدة وحدة.'],
    ['SDK', 'A library that lets your program (Python, Java…) talk to AWS.', 'مكتبة تخلي برنامجك (Python أو Java…) يتكلم مع AWS.'],
    ['Static website', 'A site made only of ready files (HTML, CSS, images) — no server-side code.', 'موقع كله ملفات جاهزة (HTML و CSS وصور) — بدون كود يشتغل على السيرفر.']
  ],
  lessons: {
    'ssm-overview': {
      en: '<b>AWS Systems Manager</b> is one place to look after many servers — in AWS and in your own data center. It is not one tool but a <b>toolbox</b>: run commands remotely (Run Command), log in safely (Session Manager), install updates (Patch Manager), keep settings the same (State Manager), store settings and passwords (Parameter Store), list installed software (Inventory) and more. The steps for each job are written in <b>SSM documents</b>.',
      like: 'a school principal’s office with a loudspeaker: one announcement reaches every classroom at once, instead of walking to each room.',
      keep: 'Systems Manager = manage many EC2 and on-premises servers from one place, without logging in to each one.',
      ar: '<b>AWS Systems Manager</b> مكان واحد تهتم فيه بسيرفرات كثيرة — في AWS وفي الداتا سنتر حقك. هو مو أداة وحدة، هو <b>صندوق أدوات</b>: تشغّل أوامر عن بعد (Run Command)، تدخل بأمان (Session Manager)، تنزّل التحديثات (Patch Manager)، تخلي الإعدادات ثابتة (State Manager)، تحفظ الإعدادات والباسووردات (Parameter Store)، وتعرف البرامج المنزّلة (Inventory) وغيرها. خطوات كل شغلة مكتوبة في <b>SSM documents</b>.<br><b>تخيّلها كذا:</b> مكتب مديرة المدرسة والميكروفون: إعلان واحد يوصل كل الصفوف مرة وحدة بدل ما تمشي لكل صف.',
      keepAr: 'Systems Manager = إدارة سيرفرات كثيرة من مكان واحد بدون ما تدخل على كل واحد.'
    },
    'ssm-automation-run': {
      en: '<b>Automation</b> runs a list of steps (a document) for common IT jobs, like creating an image of a server. <b>Run Command</b> sends a command or script to many servers at once — you pick them by ID or by tag — and you never have to log in. <b>Session Manager</b> gives you a terminal on a server <b>without SSH keys, without opening port 22 and without a bastion host</b>, and it can record every session.',
      like: 'Run Command is a group text message to all your servers; Session Manager is a secure video call into one server, with no front door left open.',
      keep: 'Question says “no inbound ports / no SSH keys” → <b>Session Manager</b>. “Run a script on many instances” → <b>Run Command</b>.',
      ar: '<b>Automation</b> ينفّذ قائمة خطوات (document) لشغلات IT المتكررة، مثل إنك تسوي صورة من سيرفر. <b>Run Command</b> يرسل أمر أو سكربت لسيرفرات كثيرة مرة وحدة — تختارهم بالـ ID أو بالـ tag — وما تحتاج تدخل عليهم. <b>Session Manager</b> يعطيك terminal على السيرفر <b>بدون مفاتيح SSH، وبدون فتح بورت 22، وبدون bastion host</b>، ويقدر يسجّل كل جلسة.<br><b>تخيّلها كذا:</b> Run Command مثل رسالة جروب لكل السيرفرات، و Session Manager مثل مكالمة فيديو آمنة لسيرفر واحد بدون ما تخلي الباب مفتوح.',
      keepAr: 'السؤال يقول «بدون بورتات مفتوحة / بدون مفاتيح SSH» ← Session Manager.'
    },
    'ssm-patch': {
      en: '<b>Patch Manager</b> installs operating system and software updates on many servers automatically. You decide <b>which</b> patches are approved (a <b>patch baseline</b>) and <b>when</b> they are installed (a <b>maintenance window</b> — e.g. Friday 2 AM, when few customers use the site). <b>State Manager</b> makes sure servers <b>stay</b> in the setup you want (e.g. antivirus always running) by re-applying it on a schedule.',
      like: 'Patch Manager + Maintenance Window = a car service booked for a quiet day; State Manager = a parent checking every evening that the kids’ rooms are still tidy.',
      keep: 'Patch baseline = which patches. Maintenance window = when. State Manager = keep a consistent configuration.',
      ar: '<b>Patch Manager</b> ينزّل تحديثات نظام التشغيل والبرامج على سيرفرات كثيرة تلقائياً. إنت تحدد <b>أي</b> تحديثات مقبولة (<b>patch baseline</b>) و<b>متى</b> تنزل (<b>maintenance window</b> — مثلاً الجمعة الساعة 2 الفجر لما الزباين قليلين). <b>State Manager</b> يتأكد إن السيرفرات <b>تظل</b> على الإعداد اللي تبيه (مثلاً برنامج الحماية دايماً شغّال) ويرجّع يطبّقه على جدول.<br><b>تخيّلها كذا:</b> Patch Manager مع Maintenance Window = حجز صيانة السيارة في يوم هادي، و State Manager = أم تتأكد كل ليلة إن غرف العيال لسه مرتبة.',
      keepAr: 'Baseline = أي تحديثات. Maintenance window = متى. State Manager = إعداد ثابت.'
    },
    'ssm-params': {
      en: '<b>Parameter Store</b> is a safe central place for settings and secrets, with names like folders: <code>/Prod/DB/Password</code>. Your apps and scripts <b>read</b> the value from there instead of writing the password inside the code; secrets can be encrypted with KMS. <b>Inventory</b> collects what is installed on each server, and the <b>Insights</b> dashboard shows all this operational information in one view.',
      like: 'a locked key cabinet in the office: instead of every employee hiding a copy of the key in their desk, everyone takes it from one cabinet — and you only change it in one place.',
      keep: 'Never hard-code passwords in code → store them in Parameter Store (encrypted with KMS) and reference <code>{{ssm:name}}</code>.',
      ar: '<b>Parameter Store</b> مكان مركزي وآمن للإعدادات والأسرار، والأسماء مثل المجلدات: <code>/Prod/DB/Password</code>. البرامج والسكربتات <b>تقرأ</b> القيمة منه بدل ما تكتب الباسوورد داخل الكود، والأسرار نقدر نشفّرها بـ KMS. <b>Inventory</b> يجمع شنو منزّل على كل سيرفر، و<b>Insights</b> يعرض هالمعلومات كلها في شاشة وحدة.<br><b>تخيّلها كذا:</b> خزانة مفاتيح مقفلة في المكتب: بدل ما كل موظف يخبّي نسخة في درجه، الكل ياخذ من خزانة وحدة — وإذا تغيّر المفتاح تغيّره في مكان واحد.',
      keepAr: 'لا تكتب الباسوورد داخل الكود ← احفظه في Parameter Store (مشفّر بـ KMS).'
    },
    'powershell-sdk': {
      en: 'The AWS CLI is not the only way to script AWS. Windows admins can use <b>AWS Tools for PowerShell</b> — the same actions as the CLI but written as PowerShell commands like <code>New-EC2Instance</code> or <code>New-S3Bucket</code>. Programmers use the <b>AWS SDKs</b> to control AWS from inside their own code in Python, Java, JavaScript and other languages.',
      like: 'the same TV can be controlled with the remote, a phone app or by voice — different tools, same result.',
      keep: 'CLI = bash/terminal commands · PowerShell tools = Verb-Noun commands (New-, Get-) · SDK = from inside program code.',
      ar: 'الـ AWS CLI مو الطريقة الوحيدة نكتب فيها سكربتات لـ AWS. مسؤولين Windows يقدرون يستخدمون <b>AWS Tools for PowerShell</b> — نفس عمليات الـ CLI بس على شكل أوامر PowerShell مثل <code>New-EC2Instance</code> أو <code>New-S3Bucket</code>. والمبرمجين يستخدمون <b>AWS SDKs</b> عشان يتحكمون في AWS من داخل الكود حقهم بـ Python أو Java أو JavaScript وغيرها.<br><b>تخيّلها كذا:</b> نفس التلفزيون تقدر تشغّله بالريموت أو بتطبيق في التلفون أو بالصوت — أدوات مختلفة ونفس النتيجة.',
      keepAr: 'CLI = أوامر terminal · PowerShell = أوامر Verb-Noun · SDK = من داخل الكود.'
    },
    'cfn-opsworks': {
      en: '<b>CloudFormation</b> reads a template (JSON or YAML) that describes what you want — a VPC, servers, a database — and <b>builds all of it for you</b> as one group called a <b>stack</b>. Delete the stack and everything goes away together. Before changing a stack you can preview the change (<b>change set</b>), and you can detect if someone changed things by hand (<b>drift</b>). <b>OpsWorks</b> is different: it uses <b>Chef or Puppet</b> to configure the software <b>inside</b> servers.',
      like: 'CloudFormation is the architect’s blueprint that a building company follows to build the whole house; OpsWorks (Chef/Puppet) is the interior designer who sets up what is inside each room.',
      keep: 'CloudFormation = infrastructure as code (template → stack). OpsWorks = configuration management with Chef/Puppet.',
      ar: '<b>CloudFormation</b> يقرأ قالب (JSON أو YAML) يوصف اللي تبيه — VPC وسيرفرات وقاعدة بيانات — و<b>يبنيه كله بدالك</b> كمجموعة وحدة اسمها <b>stack</b>. إذا مسحت الـ stack كل شي ينمسح معاه. قبل ما تعدّل تقدر تشوف التغيير مسبقاً (<b>change set</b>)، وتقدر تكتشف إذا أحد غيّر شي بيده (<b>drift</b>). <b>OpsWorks</b> شي ثاني: يستخدم <b>Chef أو Puppet</b> عشان يضبط البرامج <b>داخل</b> السيرفرات.<br><b>تخيّلها كذا:</b> CloudFormation هو مخطط المهندس اللي تبني عليه الشركة البيت كله، و OpsWorks هو مصمم الديكور اللي يرتب داخل كل غرفة.',
      keepAr: 'CloudFormation = بنية تحتية ككود (قالب ← stack). OpsWorks = ضبط الإعدادات بـ Chef أو Puppet.'
    },
    's3-website': {
      en: 'If your website is only <b>ready-made files</b> (HTML, CSS, JavaScript, pictures), you don’t need a server. You put the files in an <b>S3 bucket</b>, turn on “static website hosting”, allow public read, and S3 gives you a web address (endpoint). The bucket must have an <b>index document</b> (usually <code>index.html</code>) — the first page visitors see. With <b>Route 53</b> you can use your own domain name instead of the long S3 address.',
      like: 'putting posters on a public notice board: anyone walking by can read them, and you don’t need a person standing there to show them.',
      keep: 'Steps: create bucket → enable website hosting + public read → upload files → open the endpoint. Static only — no PHP/server code.',
      ar: 'إذا موقعك كله <b>ملفات جاهزة</b> (HTML و CSS و JavaScript وصور)، ما تحتاج سيرفر. تحط الملفات في <b>S3 bucket</b>، تفعّل «static website hosting»، تسمح بالقراءة للجميع، و S3 يعطيك رابط للموقع (endpoint). لازم يكون فيه <b>index document</b> (عادة <code>index.html</code>) — أول صفحة يشوفها الزائر. ومع <b>Route 53</b> تقدر تستخدم اسم الدومين حقك بدل رابط S3 الطويل.<br><b>تخيّلها كذا:</b> تعلّق بوسترات على لوحة إعلانات عامة: أي أحد يمر يقدر يقراها، وما تحتاج أحد واقف يعرضها.',
      keepAr: 'الخطوات: bucket ← تفعيل website hosting وقراءة عامة ← رفع الملفات ← فتح الـ endpoint. مواقع ثابتة بس.'
    }
  }
};
