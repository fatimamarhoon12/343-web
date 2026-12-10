/* Chapter 8 — diagrams from the course slides, with explanations. */
window.FIGURES = window.FIGURES || {};
window.FIGURES[8] = [
  {
    sec: 'overview', slide: 6, src: 'img/ch08/s06.jpg',
    title: 'Cloud storage services in AWS',
    en: 'The slide groups the storage services by type:<br>• <b>Block storage</b>: Amazon EBS and instance store — disks for EC2.<br>• <b>File storage</b>: Amazon EFS (Linux, NFS), Amazon FSx for Lustre (high-performance computing) and Amazon FSx for Windows File Server (SMB).<br>• <b>Object storage</b>: Amazon S3 and Amazon S3 Glacier (archive).<br>• <b>Hybrid cloud storage</b>: AWS Storage Gateway — connects on-premises servers to AWS storage.',
    ar: 'الشريحة تقسم خدمات التخزين حسب النوع:<br>• <b>تخزين كتل (Block)</b>: EBS و Instance store — أقراص للـ EC2.<br>• <b>تخزين ملفات (File)</b>: EFS للينكس، FSx for Lustre للحوسبة عالية الأداء، FSx for Windows.<br>• <b>تخزين كائنات (Object)</b>: S3 و S3 Glacier للأرشفة.<br>• <b>تخزين هجين</b>: Storage Gateway يربط سيرفراتك المحلية بتخزين AWS.'
  },
  {
    sec: 'ebs', slide: 11, src: 'img/ch08/s11.jpg',
    title: 'Amazon EBS volumes are network-attached',
    en: 'Inside one <b>Availability Zone</b>, two EC2 instances run on a VM host computer. The <b>EBS volume</b> is <b>not</b> inside the host — it is a separate, <b>network-attached</b> disk connected to Instance 1. Because it is separate, the data is <b>persistent</b>: it survives when the instance stops, and the volume can be detached and attached to another instance <b>in the same AZ</b>. EBS can be used as a <b>boot</b> volume or a <b>data</b> volume.',
    ar: 'داخل <b>AZ</b> واحدة فيه instance اثنين على سيرفر واحد. قرص <b>EBS</b> مو داخل السيرفر — هو قرص منفصل <b>متصل عبر الشبكة</b> مع Instance 1. لأنه منفصل، البيانات <b>دائمة</b>: تبقى لو وقف الجهاز، وتقدر تفصله وتربطه بجهاز ثاني <b>في نفس الـ AZ</b>. ويستخدم كقرص <b>إقلاع</b> أو <b>بيانات</b>.'
  },
  {
    sec: 'snapshots', slide: 17, src: 'img/ch08/s17.jpg',
    title: 'EBS incremental snapshots',
    en: 'The letters are blocks of data on the volume. <b>Snapshot 1</b> saves blocks A, B, C. <b>Snapshot 2</b> only saves the <b>new</b> blocks D, E, F (A–C are already stored). Then blocks A and B are replaced by G and H, so <b>Snapshot 3</b> only saves G and H. All snapshot data is stored in <b>Amazon S3</b> (right). Each snapshot can still restore the <b>full</b> volume, but you only pay to store each changed block once — that is what <b>incremental</b> means.',
    ar: 'الحروف هي كتل بيانات على القرص. <b>Snapshot 1</b> تحفظ A و B و C. <b>Snapshot 2</b> تحفظ <b>الجديد فقط</b>: D و E و F. بعدها A و B تتغير إلى G و H، فـ <b>Snapshot 3</b> تحفظ G و H فقط. كل البيانات محفوظة في <b>S3</b>. كل Snapshot تقدر ترجع القرص <b>كامل</b>، بس تدفع على كل كتلة متغيرة مرة وحدة — هذا معنى <b>تزايدي (Incremental)</b>.'
  },
  {
    sec: 'instance-store-efs', slide: 33, src: 'img/ch08/s33.jpg',
    title: 'Setting up an Amazon EFS file system',
    en: 'Follow the numbers: <b>1.</b> create the <b>Amazon EFS file system</b> in the Region; <b>2.</b> create a <b>mount target</b> in a subnet of each Availability Zone — it is a network interface with an IP address; <b>3.</b> the mount target connects the subnet to the file system; <b>4.</b> the EC2 instance <b>mounts</b> the file system through its network interface (using NFS). Many instances in different AZs can mount the same file system at the same time.',
    ar: 'اتبع الأرقام: <b>1.</b> أنشئ <b>EFS file system</b>؛ <b>2.</b> أنشئ <b>Mount target</b> في Subnet بكل AZ — هو واجهة شبكة لها IP؛ <b>3.</b> الـ Mount target يربط الـ Subnet بنظام الملفات؛ <b>4.</b> الـ EC2 <b>يركّب (Mount)</b> نظام الملفات عبر واجهته (NFS). وأجهزة كثيرة في مناطق مختلفة تقدر تستخدمه بنفس الوقت.'
  },
  {
    sec: 's3-features', slide: 46, src: 'img/ch08/s46.jpg',
    title: 'Event notifications for Amazon S3',
    en: 'When objects come into the bucket (the shapes at the top), S3 can send a notification each time an object is <b>added, deleted or overwritten</b>. The notification can go directly to an <b>Amazon SQS queue</b> (as a message), an <b>Amazon SNS topic</b> (as a message), or an <b>AWS Lambda function</b> (as an invocation). Example: a new photo is uploaded → Lambda automatically creates a thumbnail.',
    ar: 'لما تدخل ملفات للبكت (الأشكال فوق)، S3 يقدر يرسل إشعار كل ما ملف <b>ينضاف أو ينحذف أو يتبدل</b>. الإشعار يروح مباشرة إلى <b>SQS queue</b> أو <b>SNS topic</b> أو <b>دالة Lambda</b>. مثال: ترفع صورة جديدة ← Lambda يسوي لها نسخة مصغرة تلقائياً.'
  },
  {
    sec: 'glacier', slide: 54, src: 'img/ch08/s54.jpg',
    title: 'Ways to get data into S3 Glacier',
    en: 'S3 Glacier is <b>extremely low-cost</b> storage for <b>archiving and long-term backup</b>, and you get data back <b>by request</b> (it is not instant). The pink arrows show three ways to put data in: from an <b>instance</b> using the <b>API</b>; from an <b>on-premises server</b> using the <b>AWS CLI</b>; or — most common — from <b>Amazon S3</b> using <b>lifecycle rules</b> that move old objects to Glacier automatically.',
    ar: 'S3 Glacier تخزين <b>رخيص جداً</b> لـ <b>الأرشفة والنسخ الاحتياطي الطويل</b>، واسترجاع البيانات يكون <b>بطلب</b> (مو فوري). الأسهم توضح ثلاث طرق للإدخال: من <b>instance</b> عبر <b>API</b>؛ من <b>سيرفر محلي</b> عبر <b>CLI</b>؛ أو — الأشهر — من <b>S3</b> عبر <b>Lifecycle rules</b> تنقل الملفات القديمة تلقائياً.'
  },
  {
    sec: 'gateway-transfer', slide: 61, src: 'img/ch08/s61.jpg',
    title: 'Storage Gateway — file gateway',
    en: 'A server in the <b>corporate data center</b> talks to the <b>file gateway</b> using normal file protocols — <b>NFS and/or SMB</b>. The gateway sends the files over <b>HTTPS</b> to <b>Amazon S3</b>, where each file becomes an object; files can later be archived to <b>S3 Glacier</b> with lifecycle rules. To the server it looks like an ordinary file share.',
    ar: 'سيرفر في <b>مركز بيانات الشركة</b> يتكلم مع الـ <b>File gateway</b> ببروتوكولات الملفات العادية — <b>NFS أو SMB</b>. الـ Gateway يرسل الملفات عبر <b>HTTPS</b> إلى <b>S3</b> وكل ملف يصير Object، وبعدين ممكن تتأرشف في <b>Glacier</b>. بالنسبة للسيرفر كأنه مجلد مشترك عادي.'
  },
  {
    sec: 'gateway-transfer', slide: 62, src: 'img/ch08/s62.jpg',
    title: 'Storage Gateway — volume gateway',
    en: 'Here the server uses <b>iSCSI</b> — it sees <b>block storage volumes</b> (like a local disk). The <b>volume gateway</b> stores the data in <b>Amazon S3</b> over <b>HTTPS</b>, and you can take point-in-time <b>backups as Amazon EBS snapshots</b>. Those snapshots can be restored on premises or turned into EBS volumes for EC2.',
    ar: 'هنا السيرفر يستخدم <b>iSCSI</b> — يشوف <b>أقراص (Block volumes)</b> كأنها محلية. الـ <b>Volume gateway</b> يحفظ البيانات في <b>S3</b> عبر <b>HTTPS</b>، وتقدر تاخذ <b>نسخ احتياطية كـ EBS snapshots</b> وترجعها محلياً أو تحولها لأقراص EBS.'
  },
  {
    sec: 'gateway-transfer', slide: 63, src: 'img/ch08/s63.jpg',
    title: 'Storage Gateway — tape gateway',
    en: 'The company\'s <b>backup server</b> connects over <b>iSCSI</b> to the <b>tape gateway</b>, which pretends to be a tape library (virtual tape library). <b>Virtual tapes are stored in Amazon S3</b>; when a tape is ejected it is <b>archived to a vault in S3 Glacier</b>. This replaces physical tapes without changing the existing backup software.',
    ar: 'سيرفر <b>النسخ الاحتياطي</b> يتصل بـ <b>iSCSI</b> مع الـ <b>Tape gateway</b> اللي يتظاهر إنه مكتبة أشرطة. <b>الأشرطة الافتراضية تنحفظ في S3</b>، ولما تُخرج تنتقل إلى <b>Vault في Glacier</b>. يستبدل الأشرطة الحقيقية بدون تغيير برنامج النسخ الاحتياطي.'
  }
];
