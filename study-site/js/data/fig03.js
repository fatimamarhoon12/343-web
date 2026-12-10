/* Chapter 3 — diagrams from the course slides, with explanations. */
window.FIGURES = window.FIGURES || {};
window.FIGURES[3] = [
  {
    sec: 'virtualization', slide: 6, src: 'img/ch03/s06.jpg',
    title: 'How EC2 virtualization works',
    en: 'Read the box from bottom to top. A physical host has real <b>CPUs, RAM and instance-store disks</b>. The <b>hypervisor</b> (grey bar) splits that hardware into several <b>EC2 instances</b> (orange chips on top). On the right, the host connects through the <b>network</b> to the internet, other EC2 instances and Amazon S3, and through an <b>EBS-optimized</b> (dedicated) link to <b>Amazon EBS</b> volumes. The instance store is <b>ephemeral</b> — it is physically on the host and disappears when the instance stops.',
    ar: 'اقرأ المربع من تحت لفوق: السيرفر الحقيقي فيه <b>معالجات وذاكرة وأقراص Instance store</b>. الـ <b>Hypervisor</b> يقسّم هذا العتاد إلى عدة <b>EC2 instances</b>. على اليمين: السيرفر يتصل عن طريق <b>الشبكة</b> بالإنترنت و S3، وعن طريق رابط <b>EBS-optimized</b> مخصص بأقراص <b>EBS</b>. الـ Instance store <b>مؤقت</b> — يضيع إذا وقفت الـ instance.'
  },
  {
    sec: 'virtualization', slide: 7, src: 'img/ch03/s07.jpg',
    title: 'Instance types: variations, categories, families and types',
    en: 'This slide explains how EC2 instance types are organized, from general to specific:<br>• <b>Variations</b> — what can differ: CPU type, core count, memory, storage type and amount, network performance.<br>• <b>Categories</b> — General purpose, Compute optimized, Memory optimized, Accelerated computing, Storage optimized.<br>• <b>Families</b> — groups of types inside a category (for example the t3 family).<br>• <b>Types</b> — one exact hardware size.<br>The chip on the right shows the range: from the tiny <b>t3.nano</b> up to the huge <b>x1e.32xlarge</b>.',
    ar: 'الشريحة توضح ترتيب أنواع EC2 من العام للخاص:<br>• <b>الاختلافات</b>: نوع المعالج، عدد الأنوية، الذاكرة، التخزين، أداء الشبكة.<br>• <b>الفئات</b>: General purpose، Compute optimized، Memory optimized، Accelerated computing، Storage optimized.<br>• <b>العائلات</b>: مجموعة أنواع داخل فئة (مثل t3).<br>• <b>النوع</b>: حجم عتاد محدد.<br>والصورة على اليمين توضح المدى: من <b>t3.nano</b> الصغير إلى <b>x1e.32xlarge</b> الضخم.'
  },
  {
    sec: 'networking', slide: 12, src: 'img/ch03/s12.jpg',
    title: 'Private, public and Elastic IP addresses',
    en: 'Two instances sit in a <b>public subnet</b> of a VPC. Inside the VPC they talk using the <b>private IP</b> (172.31.22.16), which never changes while the instance exists. <b>Instance 1</b> reaches the internet with a <b>public IP</b> (54.183.34.127) that is <b>transient</b> — it changes if you stop and start the instance. <b>Instance 2</b> uses an <b>Elastic IP</b> (54.77.95.100), which is <b>static</b>: it stays the same, so use it when the address must not change.',
    ar: 'فيه instance اثنين في <b>Public subnet</b>. داخل الـ VPC يتكلمون بالـ <b>Private IP</b> اللي ما يتغير. <b>Instance 1</b> عنده <b>Public IP</b> <b>مؤقت</b> — يتغير لو أوقفته وشغلته. <b>Instance 2</b> عنده <b>Elastic IP</b> <b>ثابت</b> ما يتغير — استخدمه لما تحتاج عنوان ثابت.'
  },
  {
    sec: 'instance-profile', slide: 16, src: 'img/ch03/s16.jpg',
    title: 'Instance profile: an EC2 instance using a role to reach S3',
    en: 'Follow the arrows left to right. The <b>EC2 instance</b> has the <b>MyS3Role</b> role attached (the red hat, through an instance profile). The application asks to "get file from mybucket". AWS checks the role\'s <b>IAM policy</b> (the checklist) — it allows access to the bucket — so the answer is "Yes: allow access" and the request reaches the <b>S3 bucket</b>. No access keys are stored on the instance; the role gives it temporary credentials automatically.',
    ar: 'اتبع الأسهم من اليسار: الـ <b>EC2 instance</b> مربوط فيه Role اسمه <b>MyS3Role</b> (القبعة الحمراء). التطبيق يطلب ملف من mybucket، و AWS يتحقق من <b>IAM policy</b> حق الـ Role — وتسمح — فيوصل الطلب لـ <b>S3</b>. ما فيه مفاتيح مخزنة على الجهاز؛ الـ Role يعطيه صلاحيات مؤقتة تلقائياً.'
  },
  {
    sec: 'access', slide: 25, src: 'img/ch03/s25.jpg',
    title: 'Key pairs and remote access: SSH vs RDP',
    en: 'Both sides use the same <b>key pair</b> (the keys at the top) for <b>remote access</b>, but differently:<br>• <b>Linux — SSH on port 22</b>: you log in with SSH and your private key; password-only login is disabled by default.<br>• <b>Windows — RDP on port 3389</b>: the instance has an encrypted random Administrator password, and you <b>decrypt it with your private key</b>, then log in with RDP.',
    ar: 'الجهتين تستخدم نفس <b>Key pair</b> للدخول عن بُعد، بس بطريقة مختلفة:<br>• <b>لينكس — SSH على المنفذ 22</b>: تدخل بالمفتاح الخاص، والدخول بكلمة مرور فقط مقفل افتراضياً.<br>• <b>ويندوز — RDP على المنفذ 3389</b>: كلمة مرور الـ Administrator مشفرة، و<b>تفكها بمفتاحك الخاص</b> ثم تدخل بـ RDP.'
  },
  {
    sec: 'lifecycle', slide: 33, src: 'img/ch03/s33.jpg',
    title: 'EC2 instance lifecycle states',
    en: 'The circles show the states: an instance goes <b>Pending → Running</b>; it can be <b>rebooted</b> (stays running), <b>stopped</b> (Shutting down → Stopped, and started again), or <b>terminated</b> (deleted for good). The table is the key part for the exam:<br>• <b>Charged</b> only while <b>Running</b>.<br>• <b>Instance store</b> data is <b>lost</b> when stopped or terminated.<br>• <b>EBS volumes</b> are kept when stopped; on terminate they are deleted only if <b>DeleteOnTermination</b> is set.<br>• The <b>public IP is released</b> on stop/terminate; an <b>Elastic IP stays</b> on stop and is <b>disassociated</b> on terminate.',
    ar: 'الدوائر توضح الحالات: <b>Pending ← Running</b>، وبعدها ممكن <b>Reboot</b> أو <b>Stop</b> (ثم تشغيل مرة ثانية) أو <b>Terminate</b> (حذف نهائي). الجدول مهم للامتحان:<br>• <b>تدفع</b> فقط وهو <b>Running</b>.<br>• بيانات الـ <b>Instance store تضيع</b> عند الإيقاف أو الحذف.<br>• أقراص <b>EBS تبقى</b> عند الإيقاف، وتنحذف عند الـ Terminate فقط لو <b>DeleteOnTermination</b> مفعّل.<br>• الـ <b>Public IP ينفك</b>، والـ <b>Elastic IP يبقى</b> عند الإيقاف وينفصل عند الحذف.'
  },
  {
    sec: 'lifecycle', slide: 34, src: 'img/ch03/s34.jpg',
    title: 'Hibernating an EC2 instance',
    en: '<b>Stop-Hibernate</b> saves the contents of RAM to the EBS root volume, then the instance goes <b>Stopping → Stopped-Hibernate</b>. When you <b>start</b> it, memory is restored and apps continue where they were. The table: while hibernated you are <b>not charged</b> (only during the stopping phase); EBS volumes, Elastic IP and private IP are <b>retained</b>; the <b>public IP is released</b>; and <b>instance-store-backed instances cannot be stopped or hibernated</b>.',
    ar: '<b>Stop-Hibernate</b> يحفظ محتوى الذاكرة في قرص EBS الأساسي، وبعدها الحالة تصير <b>Stopping ← Stopped-Hibernate</b>. لما تشغله ترجع الذاكرة والتطبيقات تكمل من مكانها. من الجدول: <b>ما تدفع</b> وهو نايم؛ EBS و Elastic IP و Private IP <b>تبقى</b>؛ الـ <b>Public IP ينفك</b>؛ والـ instances اللي تعتمد على Instance store <b>ما تقدر توقفها أو تنيمها</b>.'
  },
  {
    sec: 'shared-responsibility', slide: 42, src: 'img/ch03/s42.jpg',
    title: 'The shared responsibility model',
    en: 'The dotted line splits the work. <b>Below the line — AWS</b> is responsible for security <b>of</b> the cloud: the global infrastructure (Regions, Availability Zones, edge locations) and the foundation services (compute, storage, database, networking hardware). <b>Above the line — the customer</b> is responsible for security <b>in</b> the cloud: their data and applications, identity and access management, the <b>EC2 operating system, network and firewall configuration</b> (patches and security groups), and data encryption and network traffic protection.',
    ar: 'الخط المنقط يقسم المسؤولية. <b>تحت الخط — AWS</b> مسؤولة عن أمان <b>السحابة نفسها</b>: البنية العالمية (Regions و AZs و Edge locations) والخدمات الأساسية. <b>فوق الخط — العميل</b> مسؤول عن الأمان <b>داخل السحابة</b>: بياناته وتطبيقاته، IAM، <b>نظام تشغيل الـ EC2 والشبكة والجدار الناري</b> (التحديثات و Security groups)، والتشفير.'
  }
];
