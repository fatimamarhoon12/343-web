/* Chapter 10 — diagrams from the course slides, with explanations. */
window.FIGURES = window.FIGURES || {};
window.FIGURES[10] = [
  {
    sec: 'tags', slide: 7, src: 'img/ch10/s07.jpg',
    title: 'Tags make resources identifiable',
    en: 'A <b>tag</b> is a <b>key-value pair</b> attached to an AWS resource. <b>Left (without tags):</b> you only see instance IDs like i-123 or i-789 — you cannot tell what each instance is for. <b>Right (with tags):</b> the same instances carry tags such as <code>Name = CommandHost</code>, <code>Name = DatabaseServer</code>, <code>Environment = Development</code> or <code>Environment = Test</code>, so you can immediately identify, filter and group them (and manage costs by tag).',
    ar: 'الـ <b>Tag</b> هو <b>زوج مفتاح وقيمة</b> ينربط بالمورد. <b>يسار (بدون Tags):</b> تشوف أرقام مثل i-123 وما تعرف وش وظيفة كل جهاز. <b>يمين (مع Tags):</b> نفس الأجهزة عليها <code>Name = CommandHost</code> أو <code>Environment = Development</code>، فتعرفها وتفلترها وتجمعها فوراً (وتتابع التكاليف حسب الـ Tag).'
  },
  {
    sec: 'tags', slide: 9, src: 'img/ch10/s09.jpg',
    title: 'Examples of common tags',
    en: 'Common tag keys are <b>Environment</b> (production, test), <b>Application</b>, <b>Owner</b>, <b>Department</b>, <b>Cost center</b>, <b>Purpose</b> and <b>Stack</b>. The three labels show real examples written as key = value: <code>Environment = Production</code>, <code>Cost Center = Marketing</code> and <code>Application = Promotions</code>. Agree on a tagging standard so everyone uses the same keys.',
    ar: 'مفاتيح الـ Tags الشائعة: <b>Environment</b> و <b>Application</b> و <b>Owner</b> و <b>Department</b> و <b>Cost center</b> و <b>Purpose</b> و <b>Stack</b>. والملصقات الثلاثة أمثلة: <code>Environment = Production</code> و <code>Cost Center = Marketing</code> و <code>Application = Promotions</code>. اتفقوا على معيار موحد للـ Tags.'
  },
  {
    sec: 'cost-tools', slide: 18, src: 'img/ch10/s18.jpg',
    title: 'AWS cost management tools',
    en: 'Four tools and what each one does:<br>• <b>AWS Billing dashboard</b> — see the overall status of costs and usage, and access your monthly bill.<br>• <b>AWS Cost Explorer</b> — visualize and manage costs over time, and <b>forecast</b> future costs.<br>• <b>AWS Budgets</b> — set custom cost and usage budgets and get <b>alerts when you exceed them</b>.<br>• <b>Amazon CloudWatch</b> — monitor usage charges and alert when they reach a threshold (billing alarm).<br>The icons also show the <b>AWS Cost and Usage Report</b>, the most detailed billing data.',
    ar: 'أربع أدوات ووظيفة كل وحدة:<br>• <b>Billing dashboard</b> — حالة التكاليف والفاتورة الشهرية.<br>• <b>Cost Explorer</b> — رسوم للتكاليف عبر الزمن و<b>توقع</b> التكاليف القادمة.<br>• <b>AWS Budgets</b> — تحدد ميزانية وتجيك <b>تنبيهات لو تجاوزتها</b>.<br>• <b>CloudWatch</b> — يراقب الرسوم وينبه عند حد معين.<br>والأيقونات فيها <b>Cost and Usage Report</b> — أدق بيانات الفوترة.'
  },
  {
    sec: 'reduce', slide: 23, src: 'img/ch10/s23.jpg',
    title: 'Designing for cost reduction',
    en: 'Five columns, five habits: <b>1.</b> set custom cost and usage <b>budgets</b> (AWS Budgets); <b>2.</b> <b>right-size</b> instances — consider burstable T2/T3 types, and buy <b>Reserved Instances</b> or use <b>Spot Instances</b>; <b>3.</b> consider the <b>serverless</b> model (AWS Lambda); <b>4.</b> use <b>managed services</b> such as Amazon RDS and DynamoDB to cut the cost of ownership; <b>5.</b> use <b>AWS Trusted Advisor</b> for real-time cost optimization advice.',
    ar: 'خمس أعمدة، خمس عادات: <b>1.</b> حدد <b>ميزانيات</b> (AWS Budgets)؛ <b>2.</b> اختر <b>الحجم المناسب</b> — T2/T3، و<b>Reserved</b> أو <b>Spot</b>؛ <b>3.</b> فكر بـ <b>Serverless</b> (Lambda)؛ <b>4.</b> استخدم <b>خدمات مُدارة</b> مثل RDS و DynamoDB؛ <b>5.</b> استخدم <b>Trusted Advisor</b> لنصائح التوفير.'
  },
  {
    sec: 'reduce', slide: 25, src: 'img/ch10/s25.jpg',
    title: 'Stopinator script: stop and start by tag',
    en: 'A <b>stopinator</b> is a script that turns resources off and on. <code>stopinator stop [tags]</code> stops all <b>EC2 instances and RDS databases</b> that have the given tags (for example <code>Environment = Development</code>) — for instance every evening. <code>stopinator start [tags]</code> starts them again in the morning. You stop paying for compute while nobody uses it, which is a best practice to reduce cost.',
    ar: 'الـ <b>Stopinator</b> سكربت يطفي ويشغل الموارد. <code>stopinator stop [tags]</code> يوقف كل أجهزة <b>EC2 وقواعد RDS</b> اللي عليها الـ Tags المحددة (مثل Environment = Development) — مثلاً كل مساء. و<code>stopinator start [tags]</code> يشغلها الصبح. فما تدفع وقت ما أحد يستخدمها.'
  },
  {
    sec: 'trusted-advisor', slide: 31, src: 'img/ch10/s31.jpg',
    title: 'Trusted Advisor recommendation categories',
    en: 'The dashboard has five categories: <b>Cost optimization, Performance, Security, Fault tolerance and Service limits</b>. Under each one the counts mean: green ✓ = no problem, orange ⚠ = investigation recommended, red ! = action recommended. Cost optimization shows <b>$7,516.85</b> potential monthly savings. The example check at the bottom found <b>underutilized EBS volumes</b>: 4 of 7 volumes look underused, and resizing them could save up to $1,530.20 per month.',
    ar: 'اللوحة فيها خمس فئات: <b>توفير التكلفة، الأداء، الأمان، تحمل الأعطال، حدود الخدمة</b>. الأرقام: ✓ أخضر = تمام، ⚠ برتقالي = يحتاج مراجعة، ! أحمر = يحتاج إجراء. التوفير المحتمل <b>$7,516.85</b> شهرياً. والفحص تحت لقى <b>أقراص EBS قليلة الاستخدام</b>: 4 من 7، وتعديلها يوفر حتى $1,530.20 شهرياً.'
  }
];
