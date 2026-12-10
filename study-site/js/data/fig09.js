/* Chapter 9 — diagrams from the course slides, with explanations. */
window.FIGURES = window.FIGURES || {};
window.FIGURES[9] = [
  {
    sec: 'cloudwatch', slide: 9, src: 'img/ch09/s09.jpg',
    title: 'Amazon CloudWatch and its key concepts',
    en: '<b>Amazon CloudWatch</b> monitors the state and utilization of most AWS resources. The icons show its building blocks: <b>alarms</b>, <b>events</b> (time-based, like a schedule, or event-based, like a state change) and <b>rules</b> that decide what happens. Key concepts: standard metrics, custom metrics, alarms and notifications. The <b>CloudWatch agent</b> collects extra system-level metrics (like memory and disk) from <b>EC2 instances</b> and <b>on-premises servers</b>.',
    ar: '<b>CloudWatch</b> يراقب حالة واستخدام أغلب موارد AWS. الأيقونات توضح أجزاءه: <b>Alarms</b>، <b>Events</b> (زمنية مثل جدول، أو حسب حدث مثل تغير حالة)، و<b>Rules</b>. المفاهيم: Standard metrics و Custom metrics و Alarms و Notifications. و<b>CloudWatch agent</b> يجمع مقاييس إضافية (مثل الذاكرة والقرص) من <b>EC2</b> و<b>السيرفرات المحلية</b>.'
  },
  {
    sec: 'cloudwatch', slide: 10, src: 'img/ch09/s10.jpg',
    title: 'CloudWatch monitoring example',
    en: 'An EC2 instance with <b>detailed monitoring</b> sends <b>CPU utilization</b> (a <b>standard</b> metric, which comes from the hypervisor) to CloudWatch. Memory is not visible to the hypervisor, so <b>memory utilization</b> is sent as a <b>custom metric</b> (by the agent). A <b>CloudWatch alarm</b> watches "CPU utilization > x%". When it fires it can send an <b>Amazon SNS email alert</b> (and on to a paging or ticket system) and/or put a work item into an <b>Amazon SQS queue</b>.',
    ar: 'جهاز EC2 مع <b>Detailed monitoring</b> يرسل <b>استخدام المعالج</b> (مقياس <b>قياسي</b> يجي من الـ Hypervisor) إلى CloudWatch. الذاكرة ما يشوفها الـ Hypervisor، فتنرسل كـ <b>Custom metric</b>. الـ <b>Alarm</b> يراقب "CPU > x%"، ولما ينطلق يرسل <b>تنبيه إيميل عبر SNS</b> و/أو يحط مهمة في <b>SQS</b>.'
  },
  {
    sec: 'alarms', slide: 15, src: 'img/ch09/s15.jpg',
    title: 'The three states of a CloudWatch alarm',
    en: 'An alarm is always in one of three states: <b>OK</b> — the metric is within the threshold; <b>ALARM</b> — the threshold is exceeded; <b>INSUFFICIENT_DATA</b> — the alarm just started, the metric is not available, or there is not enough data. The alarm compares one metric to a threshold (≥, ≤, …). Note: ALARM does <b>not</b> always mean an emergency — it just means the condition is true.',
    ar: 'الـ Alarm دائماً في وحدة من ثلاث حالات: <b>OK</b> — المقياس ضمن الحد؛ <b>ALARM</b> — تجاوز الحد؛ <b>INSUFFICIENT_DATA</b> — بدأ للتو أو ما فيه بيانات كافية. ملاحظة: حالة ALARM <b>مو دائماً</b> طوارئ — تعني بس إن الشرط تحقق.'
  },
  {
    sec: 'alarms', slide: 16, src: 'img/ch09/s16.jpg',
    title: 'Alarm example: evaluation periods',
    en: 'The blue line is the <b>threshold</b> (3 units) and the red line is the metric <b>value</b> over 11 time periods. The alarm is set to act only after the value is over the threshold for <b>3 periods in a row</b>. In periods 3–5 the value stays above 3 for three periods, so the <b>action is invoked</b>. Around period 9 the value jumps above the threshold for <b>only one period</b>, so <b>no action</b> is taken. This prevents alarms on short spikes.',
    ar: 'الخط الأزرق هو <b>الحد</b> (3) والأحمر هو <b>القيمة</b> عبر 11 فترة. الـ Alarm مضبوط إنه يتصرف بس لو القيمة فوق الحد <b>3 فترات ورا بعض</b>. في الفترات 3–5 بقت فوق الحد ثلاث فترات، فـ <b>انطلق الإجراء</b>. عند الفترة 9 ارتفعت <b>فترة وحدة بس</b>، فـ <b>ما صار شي</b>. هذا يمنع التنبيهات من القفزات القصيرة.'
  },
  {
    sec: 'logs', slide: 26, src: 'img/ch09/s26.jpg',
    title: 'Alarms on log filter metrics',
    en: 'Web server logs go into a CloudWatch <b>log group</b> (HttpAccessLog) made of <b>log streams</b>. A <b>metric filter</b> searches the logs for "404" errors and turns the count into a <b>custom metric</b> called <b>404Count</b>. An <b>alarm</b> watches it — "404Count > x" — and, when it fires, generates an <b>IT support alert or trouble ticket</b>. This is how you get alerted about problems written in log files.',
    ar: 'سجلات سيرفر الويب تدخل في <b>Log group</b> في CloudWatch. <b>Metric filter</b> يدور على أخطاء "404" ويحول عددها إلى <b>Custom metric</b> اسمه <b>404Count</b>. والـ <b>Alarm</b> يراقبه — "404Count > x" — ولما ينطلق يسوي <b>تنبيه للدعم الفني أو تذكرة</b>.'
  },
  {
    sec: 'cloudtrail', slide: 62, src: 'img/ch09/s62.jpg',
    title: 'Investigating a hacked website with CloudTrail',
    en: 'A story from the lab: the café web server\'s content was <b>hacked</b>. <b>AWS CloudTrail</b> records every API call made in the account (from the console, the AWS CLI or SSH sessions using the CLI) and saves the records as <b>CloudTrail logs in an S3 bucket</b>. The administrator then uses <b>Amazon Athena</b> to run SQL queries on those logs to find out <b>who did what, and when</b>.',
    ar: 'قصة من المعمل: محتوى موقع المقهى <b>انخترق</b>. <b>CloudTrail</b> يسجل كل استدعاء API في الحساب ويحفظها كـ <b>Logs في S3 bucket</b>. بعدها المسؤول يستخدم <b>Athena</b> ويكتب استعلامات SQL على السجلات عشان يعرف <b>مين سوّى إيش ومتى</b>.'
  },
  {
    sec: 'athena', slide: 41, src: 'img/ch09/s41.jpg',
    title: 'Getting started with Amazon Athena',
    en: 'Three steps: <b>1.</b> put your data in an <b>Amazon S3 bucket</b> (or use a bucket that already has data); <b>2.</b> <b>define the schema</b> — a table definition that describes the data structure; <b>3.</b> start querying with standard <b>SQL</b>. In the diagram the user sends a SQL query to Athena, Athena reads the data directly from S3, and returns the results. There are no servers to manage and you pay per query.',
    ar: 'ثلاث خطوات: <b>1.</b> حط البيانات في <b>S3</b>؛ <b>2.</b> <b>عرّف الـ Schema</b> (تعريف جدول يوصف البيانات)؛ <b>3.</b> ابدأ الاستعلام بـ <b>SQL</b>. المستخدم يرسل استعلام لـ Athena، و Athena يقرأ من S3 مباشرة ويرجع النتائج. بدون سيرفرات وتدفع لكل استعلام.'
  },
  {
    sec: 'config', slide: 44, src: 'img/ch09/s44.jpg',
    title: 'Why configuration management (AWS Config)',
    en: 'The business challenge and what you need: to <b>report the current status/configuration</b> of resources you need <b>knowledge of the current configuration</b>; to <b>control configuration history</b> you need an <b>understanding of how the configuration changed</b>; and to see possible <b>human errors</b> and control change management you need the <b>ability to monitor configuration changes</b>. <b>AWS Config</b> provides all three.',
    ar: 'التحدي وما تحتاجه: عشان <b>تعرف الحالة الحالية</b> لازم <b>معرفة الإعدادات الحالية</b>؛ وعشان <b>تتحكم بالتاريخ</b> لازم <b>تفهم كيف تغيرت</b>؛ وعشان تشوف <b>الأخطاء البشرية</b> لازم <b>تراقب التغييرات</b>. <b>AWS Config</b> يوفر الثلاثة.'
  }
];
