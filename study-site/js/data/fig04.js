/* Chapter 4 — diagrams from the course slides, with explanations. */
window.FIGURES = window.FIGURES || {};
window.FIGURES[4] = [
  {
    sec: 'elb-types', slide: 8, src: 'img/ch04/s08.jpg',
    title: 'Elastic Load Balancing distributes traffic',
    en: '<b>Elastic Load Balancing (ELB)</b> is a <b>managed</b> service. All <b>user traffic</b> goes to one place — the load balancer (orange icon) — and it spreads the requests across several targets (the three "App" instances). Targets can be <b>EC2 instances, containers or IP addresses</b>. If one instance is busy or unhealthy, users are sent to the others.',
    ar: '<b>Elastic Load Balancing</b> خدمة <b>مُدارة</b>. كل طلبات المستخدمين تروح لمكان واحد — الـ Load balancer — وهو يوزعها على عدة أهداف (الـ App الثلاثة). الأهداف ممكن تكون <b>EC2 instances أو Containers أو IP addresses</b>. لو واحد مشغول أو خربان، يرسل المستخدمين للباقين.'
  },
  {
    sec: 'elb-components', slide: 15, src: 'img/ch04/s15.jpg',
    title: 'Application Load Balancer components',
    en: 'Read top to bottom: one <b>load balancer</b> has one or more <b>listeners</b> (a port + protocol it listens on). Each listener has <b>rules</b> that decide where a request goes. Rules forward to <b>target groups</b> — here one for <code>example.com</code>, one for <code>example.com/blog</code> and one for <code>example.com/mobile</code>. Each target group contains <b>targets</b> (instances) and runs a <b>health check</b>; the coloured bars show the health status, and only healthy targets receive traffic.',
    ar: 'من فوق لتحت: الـ <b>Load balancer</b> عنده <b>Listener</b> أو أكثر (منفذ + بروتوكول). كل Listener عنده <b>Rules</b> تحدد وين يروح الطلب، والـ Rules توجه إلى <b>Target groups</b> — هنا وحدة لـ example.com ووحدة لـ /blog ووحدة لـ /mobile. كل Target group فيها <b>Targets</b> وتسوي <b>Health check</b>، والطلبات تروح بس للأهداف السليمة.'
  },
  {
    sec: 'elb-components', slide: 16, src: 'img/ch04/s16.jpg',
    title: 'Example: path-based routing with an ALB',
    en: 'Requests to <code>www.example.com</code> go to the ALB. It looks at the <b>URL path</b>: <code>/orders</code> goes to the Orders servers, <code>/images</code> to the Images servers and <code>/registration</code> to the Reg servers. Each group has instances in <b>both Availability Zone A and B</b>, so the site keeps working if one AZ fails. This content-based (path) routing is something only the <b>Application Load Balancer</b> can do.',
    ar: 'الطلبات لـ www.example.com تروح للـ ALB، وهو يشوف <b>مسار الرابط</b>: /orders يروح لسيرفرات الطلبات، /images لسيرفرات الصور، /registration لسيرفرات التسجيل. كل مجموعة لها سيرفرات في <b>AZ A و AZ B</b> عشان لو سقطت منطقة يستمر الموقع. التوجيه حسب المسار ميزة في <b>Application Load Balancer</b>.'
  },
  {
    sec: 'termination', slide: 27, src: 'img/ch04/s27.jpg',
    title: 'Auto Scaling termination policy',
    en: 'On the right: <b>scale out</b> means a new instance is <b>added</b> to the Auto Scaling group; <b>scale in</b> means an instance is <b>removed</b> (the pink X). The <b>termination policy</b> decides <b>which</b> instance is removed and in what order. By default Auto Scaling first picks the <b>Availability Zone with the most instances</b>, to keep the AZs balanced. You can list multiple policies; they run in the order listed.',
    ar: 'على اليمين: <b>Scale out</b> يعني <b>إضافة</b> instance للمجموعة، و<b>Scale in</b> يعني <b>حذف</b> instance (علامة X). الـ <b>Termination policy</b> تحدد <b>أي instance ينحذف</b>. افتراضياً يختار أولاً <b>الـ AZ اللي فيها أكثر عدد</b> عشان تبقى المناطق متوازنة. وتقدر تحط أكثر من سياسة وتنفذ بالترتيب.'
  },
  {
    sec: 'asg', slide: 44, src: 'img/ch04/s44.jpg',
    title: 'Auto Scaling lifecycle hooks',
    en: 'A lifecycle hook <b>pauses</b> an instance so you can do something before it goes into service or before it is destroyed.<br>• <b>Scale out</b> (top row): Auto Scaling launches the instance and sends a notification → the instance waits → you act on it (for example <b>install software</b>) → it is added to the group.<br>• <b>Scale in</b> (bottom row): Auto Scaling removes the instance from the group and sends a notification → you act on it (for example <b>retrieve logs</b>) → it is terminated.',
    ar: 'الـ Lifecycle hook <b>يوقف</b> الـ instance مؤقتاً عشان تسوي شي قبل ما يبدأ أو قبل ما ينحذف.<br>• <b>Scale out</b> (الصف الأول): يشغّل الـ instance ويرسل إشعار ← تسوي عليه شغلك (مثل <b>تثبيت برامج</b>) ← ينضاف للمجموعة.<br>• <b>Scale in</b> (الصف الثاني): يشيله من المجموعة ويرسل إشعار ← تسوي شغلك (مثل <b>تحميل الـ Logs</b>) ← ينحذف.'
  },
  {
    sec: 'route53', slide: 48, src: 'img/ch04/s48.jpg',
    title: 'Route 53 and its seven routing policies',
    en: 'The picture shows <b>Route 53</b> stopping traffic to an <b>unhealthy load balancer</b> (pink X) and sending it to a <b>healthy</b> one (blue tick) — that is failover using health checks. The list gives the <b>seven routing policies</b>: Simple, Weighted, Latency, Failover, Geolocation (based on where the DNS query comes from), Geoproximity (based on Region or latitude/longitude, with traffic flow) and Multivalue answer.',
    ar: 'الصورة توضح <b>Route 53</b> يوقف الإرسال لـ <b>Load balancer خربان</b> (X) ويرسل للـ <b>سليم</b> (✓) — هذا Failover باستخدام Health checks. والقائمة فيها <b>سياسات التوجيه السبع</b>: Simple و Weighted و Latency و Failover و Geolocation (حسب موقع السائل) و Geoproximity (حسب المنطقة أو الإحداثيات) و Multivalue answer.'
  },
  {
    sec: 'route53', slide: 50, src: 'img/ch04/s50.jpg',
    title: 'Latency-based routing',
    en: 'The application runs behind two load balancers: one in <b>us-west-2</b> (USA) and one in <b>ap-southeast-2</b> (Sydney). A user in Europe asks Route 53 for the site. With <b>latency-based routing</b>, Route 53 answers with the endpoint that gives this user the <b>lowest network latency</b> — the solid green line to us-west-2 — instead of the slower, far-away one (dotted line).',
    ar: 'التطبيق شغال ورا Load balancer اثنين: واحد في <b>أمريكا (us-west-2)</b> وواحد في <b>سيدني (ap-southeast-2)</b>. مستخدم في أوروبا يطلب الموقع، و Route 53 بسياسة <b>Latency</b> يعطيه العنوان <b>الأسرع استجابة</b> له — الخط الأخضر — بدل البعيد البطيء (الخط المنقط).'
  },
  {
    sec: 'route53', slide: 51, src: 'img/ch04/s51.jpg',
    title: 'Blue/green deployment with weighted routing',
    en: 'There are two copies of the system, each in its own VPC with its own load balancer: the <b>existing (blue)</b> system and the <b>new (green)</b> system. <b>Route 53 weighted routing</b> decides how much traffic each one gets. The numbers show the end of the switch-over: <b>0</b> to blue and <b>100</b> to green. You move the weights step by step (for example 90/10, 50/50, then 0/100), and if something goes wrong you can shift traffic back to blue quickly.',
    ar: 'فيه نسختين من النظام، كل وحدة في VPC مع Load balancer: النظام <b>القديم (الأزرق)</b> و<b>الجديد (الأخضر)</b>. <b>Weighted routing</b> في Route 53 يحدد نسبة الزيارات لكل واحد. الأرقام توضح نهاية التحويل: <b>0</b> للأزرق و<b>100</b> للأخضر. تنقل النسب خطوة بخطوة، ولو صار خطأ ترجع الزيارات للأزرق بسرعة.'
  }
];
