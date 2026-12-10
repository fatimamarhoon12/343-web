/* Chapter 6 — diagrams from the course slides, with explanations. */
window.FIGURES = window.FIGURES || {};
window.FIGURES[6] = [
  {
    sec: 'options', slide: 6, src: 'img/ch06/s06.jpg',
    title: 'AWS database options: SQL vs NoSQL',
    en: 'Rows are the <b>use case</b>, columns are the <b>type</b>:<br>• <b>Transactional databases</b> — SQL: <b>Amazon RDS</b>; NoSQL: <b>Amazon DynamoDB</b>.<br>• <b>Data analytics / relationships</b> — SQL: <b>Amazon Redshift</b> (data warehouse); NoSQL: <b>Amazon Neptune</b> (graph database for highly connected data).<br>• <b>In-memory data store and cache</b> — NoSQL: <b>Amazon ElastiCache</b>.<br>Use this grid to pick a service in exam scenarios.',
    ar: 'الصفوف هي <b>الاستخدام</b> والأعمدة هي <b>النوع</b>:<br>• <b>قواعد معاملات</b> — SQL: <b>RDS</b>؛ NoSQL: <b>DynamoDB</b>.<br>• <b>تحليل البيانات / العلاقات</b> — SQL: <b>Redshift</b>؛ NoSQL: <b>Neptune</b> (قاعدة رسوم بيانية للبيانات المترابطة).<br>• <b>تخزين في الذاكرة وكاش</b> — <b>ElastiCache</b>.<br>استخدم هذا الجدول لاختيار الخدمة في أسئلة السيناريو.'
  },
  {
    sec: 'rds-ha', slide: 19, src: 'img/ch06/s19.jpg',
    title: 'RDS Multi-AZ: synchronous replication',
    en: 'The VPC spans <b>two Availability Zones</b>. Apps on EC2 instances (public subnets) write to the <b>RDS primary instance</b> in a <b>private subnet</b> in AZ 1. RDS copies every change with <b>synchronous replication</b> to a <b>standby instance</b> in AZ 2. The standby does not serve traffic; it is a ready-to-go copy for high availability.',
    ar: 'الـ VPC ممتد على <b>منطقتين (AZ)</b>. التطبيقات تكتب على <b>RDS primary</b> في <b>Private subnet</b> بالمنطقة 1، و RDS ينسخ كل تغيير <b>بشكل متزامن (Synchronous)</b> إلى <b>Standby</b> في المنطقة 2. الـ Standby ما يستقبل طلبات؛ هو نسخة جاهزة للتوفر العالي.'
  },
  {
    sec: 'rds-ha', slide: 20, src: 'img/ch06/s20.jpg',
    title: 'RDS Multi-AZ: automatic failover',
    en: 'Same setup, but the <b>primary instance has failed</b> (pink X). RDS performs an automatic <b>failover</b>: the <b>standby in AZ 2 becomes the new primary</b>, and the applications in <b>both</b> AZs now connect to it. The DB endpoint name stays the same, so the applications do not need to change their connection settings.',
    ar: 'نفس الإعداد، بس الـ <b>Primary خرب</b> (علامة X). RDS يسوي <b>Failover</b> تلقائي: الـ <b>Standby في المنطقة 2 يصير الـ Primary الجديد</b>، والتطبيقات في المنطقتين تتصل فيه. اسم الـ Endpoint ما يتغير، فالتطبيقات ما تحتاج تعديل.'
  },
  {
    sec: 'rds-ha', slide: 21, src: 'img/ch06/s21.jpg',
    title: 'Scaling RDS: instance class, storage and read replicas',
    en: 'You can scale RDS in three ways (right): change the <b>instance class</b> for more CPU and memory, increase <b>storage</b>, and add <b>read replicas</b>. The diagram shows the third: the app sends <b>read/write</b> traffic to the <b>primary</b>, and <b>read-only</b> traffic to a <b>read replica</b>. The replica is updated with <b>asynchronous replication</b>, so it takes read load off the primary. (Compare: Multi-AZ = synchronous, for availability; read replica = asynchronous, for performance.)',
    ar: 'تقدر توسع RDS بثلاث طرق: تغيير <b>Instance class</b> لمعالج وذاكرة أكثر، زيادة <b>التخزين</b>، وإضافة <b>Read replicas</b>. الرسمة توضح الثالثة: التطبيق يرسل <b>القراءة والكتابة</b> للـ Primary، و<b>القراءة فقط</b> للـ Replica اللي تتحدث <b>بشكل غير متزامن</b>. (قارن: Multi-AZ متزامن للتوفر، Read replica غير متزامن للأداء.)'
  },
  {
    sec: 'aurora', slide: 26, src: 'img/ch06/s26.jpg',
    title: 'Amazon Aurora high-availability architecture',
    en: 'An <b>Aurora DB cluster</b> spans <b>three Availability Zones</b>. There is one <b>primary instance</b> (AZ 1) that handles <b>writes</b>, and <b>Aurora replicas</b> in the other AZs that handle <b>reads</b>. All of them share one <b>cluster volume</b> (the grey area) that keeps <b>copies of the data in every AZ</b>. Because the storage is shared, replicas have very little lag, and if the primary fails a replica can take over quickly.',
    ar: '<b>Aurora cluster</b> ممتد على <b>ثلاث مناطق</b>. فيه <b>Primary</b> واحد يستقبل <b>الكتابة</b>، و<b>Replicas</b> في باقي المناطق للـ <b>قراءة</b>. وكلهم يشتركون في <b>Cluster volume</b> واحد يحفظ <b>نسخ من البيانات في كل منطقة</b>. لأن التخزين مشترك، التأخير قليل جداً، ولو خرب الـ Primary تمسك مكانه Replica بسرعة.'
  },
  {
    sec: 'dynamodb', slide: 29, src: 'img/ch06/s29.jpg',
    title: 'DynamoDB data model',
    en: 'A <b>table</b> is a collection of <b>items</b> (each coloured row). An <b>item</b> is a collection of <b>attributes</b> (the small boxes), and attributes store the actual data elements. Items in the same table can have <b>different numbers of attributes</b> — no fixed schema. Each item has a <b>partition key</b> (here User ID) and optionally a <b>sort key</b> (Order ID). The circle shows that DynamoDB uses the partition key to <b>spread data across partitions</b> (A, B, C, D), which is how it scales.',
    ar: 'الـ <b>Table</b> مجموعة من الـ <b>Items</b> (كل صف ملون). الـ <b>Item</b> مجموعة من الـ <b>Attributes</b> (المربعات الصغيرة). العناصر في نفس الجدول ممكن يكون لها <b>عدد مختلف من الخصائص</b> — ما فيه Schema ثابت. كل Item له <b>Partition key</b> (هنا User ID) وممكن <b>Sort key</b> (Order ID). والدائرة توضح إن DynamoDB يوزع البيانات على <b>Partitions</b> حسب الـ Partition key، وهذا سر قابليته للتوسع.'
  },
  {
    sec: 'dynamodb', slide: 30, src: 'img/ch06/s30.jpg',
    title: 'DynamoDB global tables',
    en: 'A <b>global table</b> is one DynamoDB table with <b>replicas in several Regions</b> — here us-west-2, us-east-1 and eu-central-1. Each replica can be read and written, and changes are replicated to the others automatically. Users get <b>low latency</b> by using the replica close to them, and the data survives a Region failure.',
    ar: 'الـ <b>Global table</b> جدول DynamoDB واحد له <b>نسخ في عدة مناطق</b> — هنا أمريكا الغربية والشرقية وأوروبا. كل نسخة تقبل قراءة وكتابة، والتغييرات تنتقل تلقائياً. المستخدمين يحصلون <b>سرعة عالية</b> من النسخة القريبة منهم، والبيانات تبقى حتى لو سقطت منطقة.'
  },
  {
    sec: 'dms', slide: 35, src: 'img/ch06/s35.jpg',
    title: 'AWS DMS architecture',
    en: 'The <b>source</b> (left) can be an on-premises database, an <b>RDS DB instance</b> or a database on an <b>EC2 instance</b>. In the middle, inside a VPC, a <b>replication instance</b> runs a <b>task</b> that reads from the source and writes to the <b>target</b> (right) — which can also be on-premises, RDS or a DB on EC2. The source database keeps running during the migration, so downtime is minimal.',
    ar: 'الـ <b>مصدر</b> (يسار) ممكن يكون قاعدة في مركز بياناتك أو <b>RDS</b> أو قاعدة على <b>EC2</b>. في النص داخل VPC فيه <b>Replication instance</b> يشغّل <b>Task</b> يقرأ من المصدر ويكتب على <b>الهدف</b> (يمين). القاعدة الأصلية تبقى شغالة وقت النقل، فالتوقف قليل جداً.'
  }
];
