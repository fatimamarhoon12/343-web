/* Beginner layer — Module 9: Monitoring and Security */
BEGINNER[9] = {
  story: '<p>Once your system is running, you need to <b>know what is happening</b>: Is the server too busy? Did errors suddenly increase? Who deleted that file? Is anything set up in an unsafe way? You can’t watch every screen yourself, so AWS gives you tools that <b>watch, record and alert</b> for you.</p><p>The three stars of this chapter answer three different questions: <b>CloudWatch</b> — “<i>how is my system performing?</i>” (numbers, alarms, logs). <b>CloudTrail</b> — “<i>who did what, and when?</i>” (a record of every API call). <b>AWS Config</b> — “<i>how is everything configured, and is it following our rules?</i>”. <b>Athena</b> helps you search big log files with simple SQL.</p>',
  storyAr: 'لما نظامك يشتغل، تحتاج <b>تعرف شنو قاعد يصير</b>: السيرفر مضغوط؟ الأخطاء زادت فجأة؟ منو مسح هالملف؟ فيه شي مضبوط بطريقة مو آمنة؟ ما تقدر تراقب كل الشاشات بنفسك، فـ AWS تعطيك أدوات <b>تراقب وتسجّل وتنبّهك</b>.<br>النجوم الثلاث في هذا الفصل يجاوبون على ثلاث أسئلة مختلفة: <b>CloudWatch</b> — «<i>كيف أداء نظامي؟</i>» (أرقام وتنبيهات وسجلات). <b>CloudTrail</b> — «<i>منو سوّى شنو ومتى؟</i>» (سجل لكل API call). <b>AWS Config</b> — «<i>كيف كل شي مضبوط، وهل يمشي على قوانيننا؟</i>». و<b>Athena</b> يساعدك تدوّر في ملفات logs كبيرة بـ SQL بسيط.',
  words: [
    ['Metric', 'A number measured over time, e.g. CPUUtilization every 5 minutes.', 'رقم ينقاس مع الوقت، مثل نسبة المعالج كل 5 دقائق.'],
    ['Alarm', 'Watches a metric and acts (e.g. sends an email) when it crosses a threshold.', 'يراقب metric ويسوي شي (مثل يرسل إيميل) لما يتعدى حد معيّن.'],
    ['Threshold', 'The limit value that triggers an alarm, e.g. CPU > 80%.', 'القيمة الحد اللي تشغّل التنبيه، مثل المعالج > 80%.'],
    ['Log', 'A text record of events written by an app or service.', 'سجل نصي للأحداث يكتبه تطبيق أو خدمة.'],
    ['API call', 'Any action done in AWS (console, CLI or code) — e.g. RunInstances, DeleteBucket.', 'أي عملية تنعمل في AWS (Console أو CLI أو كود) — مثل RunInstances أو DeleteBucket.'],
    ['Audit', 'Checking records later to see who did what and whether rules were followed.', 'نراجع السجلات بعدين عشان نعرف منو سوّى شنو وهل القوانين انطبقت.'],
    ['Compliance', 'Following required rules (company or legal), e.g. “all disks must be encrypted”.', 'الالتزام بالقوانين المطلوبة (الشركة أو القانون)، مثل «كل الأقراص لازم تكون مشفّرة».'],
    ['SNS', 'Simple Notification Service — sends messages/emails/SMS when something happens.', 'خدمة ترسل رسائل أو إيميلات أو SMS لما يصير شي.']
  ],
  lessons: {
    cloudwatch: {
      en: '<b>Amazon CloudWatch</b> is AWS’s monitoring service. It collects <b>metrics</b> — numbers over time, like CPU usage or network traffic — from almost every AWS service, for free. A metric belongs to a <b>namespace</b> (e.g. AWS/EC2) and is described by <b>dimensions</b> (e.g. which InstanceId). EC2 sends metrics every <b>5 minutes</b> by default (basic), or every <b>1 minute</b> if you pay for detailed monitoring. Some things AWS can’t see from outside the server — like <b>memory</b> or <b>disk space</b> used — so you install the <b>CloudWatch agent</b> to send them as <b>custom metrics</b>.',
      like: 'the dashboard of a car: speed, fuel and temperature gauges are the metrics, always updating while you drive.',
      keep: 'Memory and disk-space usage are NOT default EC2 metrics → install the CloudWatch agent (custom metric). Basic = 5 min, detailed = 1 min.',
      ar: '<b>Amazon CloudWatch</b> خدمة المراقبة في AWS. تجمع <b>Metrics</b> — أرقام مع الوقت، مثل استخدام المعالج أو حركة الشبكة — من تقريباً كل خدمات AWS ببلاش. كل metric ينتمي لـ <b>Namespace</b> (مثل AWS/EC2) وينوصف بـ <b>Dimensions</b> (مثل أي InstanceId). EC2 يرسل metrics كل <b>5 دقائق</b> افتراضياً (basic)، أو كل <b>دقيقة</b> إذا دفعت على detailed monitoring. فيه أشياء AWS ما تشوفها من برا السيرفر — مثل <b>الذاكرة</b> أو <b>مساحة القرص</b> المستخدمة — فتنزّل <b>CloudWatch agent</b> عشان يرسلها كـ <b>Custom metrics</b>.<br><b>تخيّلها كذا:</b> عدّادات السيارة: السرعة والبانزين والحرارة هي الـ metrics، وتتحدث طول ما إنت تسوق.',
      keepAr: 'الذاكرة ومساحة القرص مو metrics افتراضية ← تحتاج CloudWatch agent. Basic = 5 دقائق، Detailed = دقيقة.'
    },
    alarms: {
      en: 'A <b>CloudWatch alarm</b> watches one metric and compares it to a <b>threshold</b> (e.g. CPU ≥ 80%) over a number of periods. It has 3 states: <b>OK</b> (fine), <b>ALARM</b> (threshold crossed) and <b>INSUFFICIENT_DATA</b> (not enough data yet). When it goes into ALARM it can <b>do something</b>: send an email through <b>SNS</b>, tell <b>Auto Scaling</b> to add servers, or stop/reboot an instance. Requiring several periods in a row avoids false alarms from a short spike. <b>Dashboards</b> put many graphs on one screen; <b>billing alarms</b> warn you when your bill gets too high.',
      like: 'a smoke detector: it constantly checks the air (metric), and only when smoke stays above a level (threshold for a while) does it ring and call for help (action).',
      keep: 'Alarm states: OK, ALARM, INSUFFICIENT_DATA. Actions: SNS notification, Auto Scaling, EC2 action.',
      ar: 'الـ <b>CloudWatch alarm</b> يراقب metric واحد ويقارنه بـ <b>Threshold</b> (مثل المعالج ≥ 80%) على عدد من الفترات. له 3 حالات: <b>OK</b> (تمام)، <b>ALARM</b> (تعدّى الحد)، و<b>INSUFFICIENT_DATA</b> (ما فيه بيانات كافية لسه). لما يصير ALARM يقدر <b>يسوي شي</b>: يرسل إيميل عن طريق <b>SNS</b>، يقول لـ <b>Auto Scaling</b> يضيف سيرفرات، أو يوقف أو يعيد تشغيل سيرفر. إنك تشترط كم فترة ورا بعض يمنع التنبيهات الغلط من ارتفاع قصير. و<b>Dashboards</b> تحط رسومات كثيرة في شاشة وحدة، و<b>Billing alarms</b> تنبّهك إذا الفاتورة زادت.<br><b>تخيّلها كذا:</b> كاشف الدخان: يفحص الهوا دايماً (metric)، وبس لما الدخان يظل فوق حد معيّن لفترة (threshold) يرن ويطلب مساعدة (action).',
      keepAr: 'حالات الـ alarm: OK و ALARM و INSUFFICIENT_DATA. الإجراءات: SNS أو Auto Scaling أو إجراء على EC2.'
    },
    events: {
      en: '<b>CloudWatch Events</b> (today called <b>Amazon EventBridge</b>) reacts to things that <b>happen</b> in AWS. You write a <b>rule</b>: “when <i>this event</i> happens (or at <i>this time</i>), send it to <i>this target</i>”. For example: when an EC2 instance changes to “stopped”, run a Lambda function; or every night at 8 PM, start a report.',
      like: 'an “if this, then that” automation on your phone: “if I arrive home, turn on the lights”.',
      keep: 'Event rule = event pattern or schedule → target (Lambda, SNS, Systems Manager Run Command…).',
      ar: '<b>CloudWatch Events</b> (اسمها الحين <b>Amazon EventBridge</b>) تتفاعل مع الأشياء اللي <b>تصير</b> في AWS. تكتب <b>Rule</b>: «لما <i>هالحدث</i> يصير (أو في <i>هالوقت</i>)، أرسله لـ<i>هالهدف</i>». مثلاً: لما سيرفر EC2 يصير «stopped» شغّل Lambda function، أو كل ليلة الساعة 8 ابدأ تقرير.<br><b>تخيّلها كذا:</b> أتمتة «إذا صار كذا، سوِّ كذا» في تلفونك: «إذا وصلت البيت، شغّل الليتات».',
      keepAr: 'Rule = حدث أو جدول زمني ← هدف (Lambda أو SNS أو Run Command…).'
    },
    logs: {
      en: 'Apps and servers write <b>logs</b> — lines of text about what happened (requests, errors…). <b>CloudWatch Logs</b> collects them in one place: logs are grouped into <b>log groups</b>, each made of <b>log streams</b> (e.g. one stream per server). A <b>metric filter</b> searches the logs for a pattern — for example the word “ERROR” or HTTP status <code>404</code> — and turns every match into a number (a custom metric) that you can put an <b>alarm</b> on. <b>Logs Insights</b> lets you query logs and make graphs.',
      like: 'a school attendance register: each class (stream) has its own page inside the school book (group), and the principal counts how many times “absent” appears (metric filter) and is alerted if it gets too high (alarm).',
      keep: 'Log group → log streams. Metric filter turns log text into a metric → alarm. Filter patterns are case-sensitive.',
      ar: 'التطبيقات والسيرفرات تكتب <b>Logs</b> — أسطر نصية عن اللي صار (طلبات، أخطاء…). <b>CloudWatch Logs</b> يجمعها في مكان واحد: تنقسم إلى <b>Log groups</b>، وكل وحدة فيها <b>Log streams</b> (مثلاً stream لكل سيرفر). والـ <b>Metric filter</b> يدوّر في الـ logs على نمط — مثل كلمة «ERROR» أو كود <code>404</code> — ويحوّل كل تطابق لرقم (custom metric) تقدر تحط عليه <b>alarm</b>. و<b>Logs Insights</b> يخليك تسأل الـ logs وتسوي رسومات.<br><b>تخيّلها كذا:</b> دفتر الحضور في المدرسة: كل صف (stream) له صفحته داخل دفتر المدرسة (group)، والمديرة تعد كم مرة انكتب «غائب» (metric filter) وتتنبّه إذا زاد (alarm).',
      keepAr: 'Log group ← Log streams. الـ Metric filter يحوّل نص الـ logs لرقم ← alarm. الأنماط حساسة لحالة الأحرف.'
    },
    cloudtrail: {
      en: '<b>AWS CloudTrail</b> records <b>every API call</b> made in your account — from the console, the CLI or code: <b>who</b> did it (user/role), <b>what</b> they did (e.g. TerminateInstances), <b>when</b>, <b>from which IP</b>, and whether it succeeded. You create a <b>trail</b> that saves these logs to an <b>S3 bucket</b> (and optionally to CloudWatch Logs for alarms). It is your security camera and audit history. Note: it records actions <b>on AWS</b>, not what happens <b>inside</b> the operating system of a server.',
      like: 'the CCTV and visitor log of a building: it doesn’t stop anyone, but later you can see exactly who opened which door and when.',
      keep: '“Who terminated my instance / changed the security group?” → CloudTrail. It logs API calls to S3; it does NOT see inside the EC2 OS.',
      ar: '<b>AWS CloudTrail</b> يسجّل <b>كل API call</b> تنعمل في حسابك — من الـ Console أو الـ CLI أو الكود: <b>منو</b> سوّاها (user أو role)، <b>شنو</b> سوّى (مثل TerminateInstances)، <b>متى</b>، <b>من أي IP</b>، وهل نجحت. تسوي <b>Trail</b> يحفظ هالسجلات في <b>S3 bucket</b> (واختيارياً في CloudWatch Logs عشان التنبيهات). هو كاميرا الأمن وتاريخ التدقيق حقك. انتبه: يسجّل العمليات <b>على AWS</b>، مو اللي يصير <b>داخل</b> نظام تشغيل السيرفر.<br><b>تخيّلها كذا:</b> كاميرات المراقبة وسجل الزوار في المبنى: ما تمنع أحد، بس بعدين تشوف بالضبط منو فتح أي باب ومتى.',
      keepAr: '«منو مسح السيرفر أو غيّر الـ security group؟» ← CloudTrail. يحفظ في S3 وما يشوف داخل نظام التشغيل.'
    },
    athena: {
      en: 'Log files in S3 can be huge and hard to read. <b>Amazon Athena</b> lets you ask questions about files in S3 using normal <b>SQL</b> (<code>SELECT … WHERE …</code>) — no servers and no database to load into. You define a <b>table</b> that describes the file format, then run queries and pay only for the data scanned. It is perfect for searching CloudTrail logs, load balancer logs and VPC Flow Logs.',
      like: 'a smart search box for a warehouse full of paper files: you ask “show me every page where Sarah deleted something last week” and get the answer in seconds, without moving the files.',
      keep: 'Athena = serverless SQL queries directly on data in S3; pay per query. Used in Activity 9 to search CloudTrail logs.',
      ar: 'ملفات الـ logs في S3 ممكن تكون ضخمة وصعبة القراءة. <b>Amazon Athena</b> يخليك تسأل عن الملفات اللي في S3 بـ <b>SQL</b> عادي (<code>SELECT … WHERE …</code>) — بدون سيرفرات وبدون ما تنقلها لقاعدة بيانات. تعرّف <b>Table</b> يوصف شكل الملف، وبعدين تشغّل الاستعلامات وتدفع بس على البيانات اللي انقرأت. ممتاز للبحث في CloudTrail logs و load balancer logs و VPC Flow Logs.<br><b>تخيّلها كذا:</b> مربع بحث ذكي لمستودع مليان أوراق: تسأل «وريني كل صفحة سارة مسحت فيها شي الأسبوع اللي فات» وتاخذ الجواب في ثواني بدون ما تحرّك الملفات.',
      keepAr: 'Athena = استعلامات SQL بدون سيرفرات مباشرة على بيانات S3، وتدفع على كل استعلام.'
    },
    config: {
      en: '<b>AWS Config</b> keeps an <b>inventory</b> of your resources and a <b>history of every configuration change</b> (“this security group had port 22 closed on Monday and open on Tuesday”). With <b>Config rules</b> it checks resources against your standards — e.g. “all EBS volumes must be encrypted”, “every instance must have a CostCenter tag” — and marks each one <b>compliant</b> or <b>non-compliant</b>. You can use AWS managed rules or write your own with Lambda.',
      like: 'a school inspector with a checklist: they record how every classroom is set up, notice what changed since last visit, and mark which rooms break the rules.',
      keep: 'CloudWatch = how is it performing? CloudTrail = who did what? Config = what is the configuration, how did it change, is it compliant?',
      ar: '<b>AWS Config</b> يحتفظ بـ<b>قائمة</b> مواردك و<b>تاريخ كل تغيير في الإعدادات</b> («هالـ security group كان بورت 22 فيه مسكّر يوم الاثنين ومفتوح يوم الثلاثاء»). ومع <b>Config rules</b> يفحص الموارد على معاييرك — مثل «كل أقراص EBS لازم تكون مشفّرة»، «كل سيرفر لازم عليه tag اسمه CostCenter» — ويحدد كل واحد إذا <b>Compliant</b> أو <b>Non-compliant</b>. تقدر تستخدم قواعد جاهزة من AWS أو تكتب قواعدك بـ Lambda.<br><b>تخيّلها كذا:</b> مفتش مدارس معاه قائمة: يسجّل كيف كل صف مرتّب، ويلاحظ شنو تغيّر من آخر زيارة، ويحدد أي صفوف مخالفة.',
      keepAr: 'CloudWatch = الأداء؟ CloudTrail = منو سوّى شنو؟ Config = شنو الإعدادات وكيف تغيّرت وهل هي مطابقة؟'
    }
  }
};
