/* Chapter 11 — diagrams from the course slides, with explanations. */
window.FIGURES = window.FIGURES || {};
window.FIGURES[11] = [
  {
    sec: 'config-mgmt', slide: 12, src: 'img/ch11/s12.jpg',
    title: 'Standalone configuration servers',
    en: 'The administrator keeps scripts, CloudFormation templates and OpsWorks recipes in <b>source control</b>, and publishes software packages to a <b>package builder repo</b>. In the AWS Cloud, a <b>configuration management server</b> (for example Chef or Puppet) reads that configuration and <b>runs it on the web servers</b>, which have the config client installed. Change the code once, and every server is updated the same way.',
    ar: 'المسؤول يحفظ السكربتات وقوالب CloudFormation ووصفات OpsWorks في <b>Source control</b>، وينشر الحزم في <b>Package repo</b>. في السحابة <b>سيرفر إدارة الإعدادات</b> (مثل Chef أو Puppet) يقرأ الإعدادات و<b>يطبقها على سيرفرات الويب</b> اللي فيها Config client. تعدل الكود مرة وكل السيرفرات تتحدث بنفس الطريقة.'
  },
  {
    sec: 'ami-strategy', slide: 15, src: 'img/ch11/s15.jpg',
    title: 'AMI strategies: fully baked, hybrid, JeOS',
    en: 'Each column is one AMI strategy; the part labelled <b>Bootstrap</b> or <b>Dynamic at launch</b> is installed when the instance boots, everything else is <b>baked into the AMI</b>.<br>• <b>Fully baked AMI</b> (left): OS, runtime and application all in the image — fastest launch, least flexible.<br>• <b>Hybrid AMIs</b> (middle two): some layers baked, the rest (for example the application) added at launch.<br>• <b>JeOS AMI</b> ("just enough OS", right): only a minimal OS; everything else is installed at boot — most flexible but slowest.<br>The arrows show the trade-off: more <b>flexibility</b> to the right, more <b>simplicity</b> to the left.',
    ar: 'كل عمود استراتيجية AMI؛ الجزء المكتوب عليه <b>Bootstrap</b> أو <b>Dynamic at launch</b> يتثبت وقت التشغيل، والباقي <b>مخبوز في الصورة</b>.<br>• <b>Fully baked</b> (يسار): كل شي داخل الصورة — أسرع تشغيل وأقل مرونة.<br>• <b>Hybrid</b> (الوسط): جزء مخبوز وجزء (مثل التطبيق) يتثبت عند التشغيل.<br>• <b>JeOS</b> (يمين): نظام بسيط فقط والباقي يتثبت عند الإقلاع — أكثر مرونة وأبطأ.<br>الأسهم توضح الموازنة: <b>مرونة</b> لليمين و<b>بساطة</b> لليسار.'
  },
  {
    sec: 'json-yaml', slide: 45, src: 'img/ch11/s45.jpg',
    title: 'The same resource in JSON and YAML',
    en: 'Both boxes describe the <b>same EC2 instance</b> (Type <code>AWS::EC2::Instance</code> with ImageId, InstanceType t2.micro, KeyName, SecurityGroupIds and SubnetId). <b>JSON</b> (left) uses braces <code>{ }</code>, brackets <code>[ ]</code>, quotes and commas. <b>YAML</b> (right) uses <b>indentation</b> instead, so it is shorter and easier to read; a list item starts with <code>-</code>, and <code>!Ref</code> is the short form of the Ref function. CloudFormation accepts both.',
    ar: 'المربعين يوصفون <b>نفس الـ EC2 instance</b>. <b>JSON</b> (يسار) يستخدم الأقواس <code>{ }</code> و <code>[ ]</code> وعلامات التنصيص والفواصل. <b>YAML</b> (يمين) يستخدم <b>المسافات البادئة</b> بدلها، فهو أقصر وأسهل للقراءة؛ عناصر القائمة تبدأ بـ <code>-</code> و<code>!Ref</code> اختصار لدالة Ref. و CloudFormation يقبل الاثنين.'
  },
  {
    sec: 'cloudformation', slide: 50, src: 'img/ch11/s50.jpg',
    title: 'CloudFormation terminology: template and stack',
    en: 'A <b>template</b> (left) is the basic definition of the resources to create, written in <b>JSON or YAML</b>. CloudFormation uses it to <b>create, update or delete</b> a <b>stack</b> (middle) — the collection of AWS resources that was actually built. The stack then creates, updates or deletes the real resources (right): a VPC with instances, DynamoDB, RDS, an S3 bucket and S3 Glacier. One template can be used to create many stacks.',
    ar: 'الـ <b>Template</b> (يسار) هو التعريف الأساسي للموارد بصيغة <b>JSON أو YAML</b>. CloudFormation يستخدمه عشان <b>ينشئ أو يحدث أو يحذف</b> <b>Stack</b> (الوسط) — مجموعة الموارد اللي انبنت فعلاً: VPC وأجهزة و DynamoDB و RDS و S3 و Glacier. وقالب واحد ممكن ينشئ Stacks كثيرة.'
  },
  {
    sec: 'cloudformation', slide: 51, src: 'img/ch11/s51.jpg',
    title: 'Template structure',
    en: 'The main sections of a template and what they are for: <b>Parameters</b> — inputs into the template; <b>Mappings</b> — static variables (typically the latest AMI ID per Region); <b>Resources</b> — the AWS assets to create (the only required section), here an <code>AWS::EC2::Instance</code> with Properties/UserData and <b>Metadata AWS::CloudFormation::Init</b> (packages, groups, users, sources, files, commands, services to set up at startup); <b>WaitCondition</b> — a signal from the instance that user data has finished; <b>Outputs</b> — values from the created resources (URLs, user names, etc.).',
    ar: 'أقسام القالب الرئيسية: <b>Parameters</b> — المدخلات؛ <b>Mappings</b> — متغيرات ثابتة (عادة رقم الـ AMI لكل منطقة)؛ <b>Resources</b> — الموارد المطلوبة (القسم الوحيد الإجباري)، ومنها EC2 مع UserData و <b>CloudFormation::Init</b> (حزم، مستخدمين، ملفات، أوامر، خدمات)؛ <b>WaitCondition</b> — إشارة من الجهاز إن الـ User data خلص؛ <b>Outputs</b> — قيم ناتجة مثل الروابط.'
  },
  {
    sec: 'cfn-init', slide: 65, src: 'img/ch11/s65.jpg',
    title: 'WaitCondition and WaitConditionHandle',
    en: '<b>Left:</b> the template creates a <code>WaitConditionHandle</code> and a <code>WaitCondition</code>. The wait condition <code>DependsOn</code> the web server instance, points to the handle with <code>Ref</code>, and has a <b>Timeout of 3600</b> seconds. <b>Right:</b> in the instance\'s <b>UserData</b>, the last command runs <code>cfn-signal -e 0</code> with the handle URL to say "complete". CloudFormation waits for that signal before marking the stack complete; if no signal arrives within the timeout, the stack fails and rolls back.',
    ar: '<b>يسار:</b> القالب ينشئ <code>WaitConditionHandle</code> و <code>WaitCondition</code> يعتمد على سيرفر الويب ومدة انتظاره <b>3600 ثانية</b>. <b>يمين:</b> في <b>UserData</b> آخر أمر هو <code>cfn-signal -e 0</code> يقول "خلصت". CloudFormation ينتظر الإشارة قبل ما يعتبر الـ Stack مكتمل؛ ولو ما وصلت خلال المدة يفشل ويرجع (Rollback).'
  },
  {
    sec: 'cicd', slide: 79, src: 'img/ch11/s79.jpg',
    title: 'Continuous integration, delivery and deployment',
    en: 'Version 1 of the code moves through <b>source control → build → staging → production</b>. <b>Continuous integration</b> covers the first part: code is merged, built and tested automatically. <b>Continuous delivery</b> goes all the way to production, but needs a human to <b>approve and deploy</b> the last step. <b>Continuous deployment</b> also goes to production with <b>auto deploy</b> — no manual approval.',
    ar: 'الكود (V1) يمر بـ <b>Source control ← Build ← Staging ← Production</b>. <b>Continuous integration</b> يغطي الجزء الأول: دمج وبناء واختبار تلقائي. <b>Continuous delivery</b> يوصل للإنتاج بس آخر خطوة تحتاج <b>موافقة يدوية</b>. <b>Continuous deployment</b> يوصل للإنتاج <b>تلقائياً</b> بدون موافقة.'
  },
  {
    sec: 'cicd', slide: 84, src: 'img/ch11/s84.jpg',
    title: 'AWS services for the software lifecycle',
    en: 'The top arrows are the lifecycle stages: <b>Code → Build → Test → Deploy → Provision</b>. <b>AWS CodePipeline</b> (grey bar) runs across all of them. Under each stage is an example tool: a <b>code repository</b>; <b>AWS CodeBuild</b> (or Jenkins + Docker) to build; <b>Jenkins + Postman</b> to test; <b>Amazon ECS</b> to deploy containers; and <b>AWS CloudFormation</b> to provision the infrastructure.',
    ar: 'الأسهم فوق مراحل دورة البرنامج: <b>Code ← Build ← Test ← Deploy ← Provision</b>. <b>CodePipeline</b> يمر على كل المراحل. وتحت كل مرحلة أداة: <b>مستودع الكود</b>؛ <b>CodeBuild</b> للبناء؛ <b>Jenkins + Postman</b> للاختبار؛ <b>ECS</b> للنشر؛ <b>CloudFormation</b> لتجهيز البنية.'
  },
  {
    sec: 'cicd', slide: 86, src: 'img/ch11/s86.jpg',
    title: 'AWS CodePipeline: pipeline, stages, actions and transitions',
    en: 'The whole box for <b>MyApplication</b> is the <b>pipeline</b>. It has three <b>stages</b>: <b>Code</b> (source from GitHub), <b>Build</b> (Jenkins on EC2) and <b>Deploy to test</b> (a Java app on Elastic Beanstalk). Each box inside a stage is an <b>action</b>. The arrows between stages are <b>transitions</b> — when one stage succeeds, its output moves to the next stage.',
    ar: 'المربع كامل لـ <b>MyApplication</b> هو الـ <b>Pipeline</b>. فيه ثلاث <b>Stages</b>: <b>Code</b> (المصدر من GitHub)، <b>Build</b> (Jenkins على EC2)، <b>Deploy to test</b> (تطبيق Java على Elastic Beanstalk). كل مربع داخل المرحلة هو <b>Action</b>، والأسهم بين المراحل هي <b>Transitions</b> — لما تنجح مرحلة ينتقل الناتج للي بعدها.'
  }
];
