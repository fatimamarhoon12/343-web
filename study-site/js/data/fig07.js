/* Chapter 7 — diagrams from the course slides, with explanations. */
window.FIGURES = window.FIGURES || {};
window.FIGURES[7] = [
  {
    sec: 'vpc', slide: 7, src: 'img/ch07/s07.jpg',
    title: 'AWS networking components in one picture',
    en: 'A summary of the whole chapter. Inside the <b>AWS Cloud</b> is a <b>VPC</b> spanning Availability Zones. It has a <b>public subnet</b> (EC2 instances that internet clients can reach) and a <b>private subnet</b> (instances with no direct internet access). Each instance sits inside a <b>security group</b> and has an <b>elastic network interface</b>. A <b>router</b> connects the subnets to the <b>internet gateway</b> (to internet clients) and to a <b>virtual private gateway</b>, which uses a <b>VPN connection</b> and a <b>customer gateway</b> to reach the <b>corporate data center</b>.',
    ar: 'ملخص الفصل كله. داخل <b>سحابة AWS</b> فيه <b>VPC</b> ممتد على عدة AZs، فيه <b>Public subnet</b> (أجهزة يوصل لها الإنترنت) و<b>Private subnet</b> (بدون إنترنت مباشر). كل جهاز داخل <b>Security group</b> وله <b>ENI</b>. الـ <b>Router</b> يربط الشبكات الفرعية بالـ <b>Internet gateway</b> وبالـ <b>Virtual private gateway</b> اللي يتصل عبر <b>VPN</b> و<b>Customer gateway</b> بمركز بيانات الشركة.'
  },
  {
    sec: 'vpc', slide: 11, src: 'img/ch07/s11.jpg',
    title: 'CIDR notation explained',
    en: 'An address like <code>x.x.x.x/n</code> has two parts: the <b>network prefix</b> and the <b>host identifier</b>. The <b>/n</b> is the <b>length of the prefix</b> — how many bits are fixed. The more bits fixed, the fewer addresses:<br>• <code>10.50.1.0/24</code> → 24 fixed bits, 8 free → 10.50.1.0–10.50.1.255 (256 addresses).<br>• <code>10.50.1.0/27</code> → 5 free bits → 10.50.1.0–10.50.1.31 (32 addresses).<br>• <code>10.50.1.132/32</code> → all bits fixed → <b>one single address</b>.<br>• <code>0.0.0.0/0</code> → nothing fixed → <b>all addresses</b> (the internet).',
    ar: 'العنوان <code>x.x.x.x/n</code> له جزئين: <b>Network prefix</b> و<b>Host identifier</b>. الرقم <b>/n</b> هو <b>عدد البتات الثابتة</b>. كل ما زاد الرقم قلت العناوين:<br>• <code>/24</code> ← 256 عنوان.<br>• <code>/27</code> ← 32 عنوان.<br>• <code>/32</code> ← <b>عنوان واحد فقط</b>.<br>• <code>0.0.0.0/0</code> ← <b>كل العناوين</b> (الإنترنت).'
  },
  {
    sec: 'components', slide: 17, src: 'img/ch07/s17.jpg',
    title: 'Route tables make a subnet public or private',
    en: 'The VPC (10.0.0.0/16) has two subnets. Both route tables have the <b>local</b> route (10.0.0.0/16 → local), so everything inside the VPC can talk. <b>Subnet 1</b> has a <b>custom route table</b> with one extra route: <code>0.0.0.0/0 → IG-id</code> (the internet gateway). That one route is what makes it a <b>public subnet</b>. <b>Subnet 2</b> uses the <b>default route table</b> with only the local route, so it is a <b>private subnet</b>.',
    ar: 'الـ VPC فيه شبكتين فرعيتين. الجدولين فيهم مسار <b>local</b> عشان كل شي داخل الـ VPC يتواصل. <b>Subnet 1</b> عنده جدول مخصص فيه مسار زيادة: <code>0.0.0.0/0 → IG-id</code> (الـ Internet gateway) — هذا المسار هو اللي يخليه <b>Public</b>. <b>Subnet 2</b> ما عنده إلا المسار المحلي، فهو <b>Private</b>.'
  },
  {
    sec: 'nat', slide: 26, src: 'img/ch07/s26.jpg',
    title: 'VPC with a NAT gateway',
    en: 'The <b>public subnet</b> has web servers and a <b>NAT gateway</b> with an Elastic IP (198.51.100.4). Its custom route table sends <code>0.0.0.0/0</code> to the <b>internet gateway</b>. The <b>private subnet</b> has database servers; its main route table sends <code>0.0.0.0/0</code> to the <b>NAT gateway</b>. So the database servers can make <b>outbound</b> connections (for example to download software updates), but nobody on the internet can start a connection <b>to</b> them.',
    ar: 'الـ <b>Public subnet</b> فيه سيرفرات الويب و<b>NAT gateway</b> عنده Elastic IP، وجدوله يرسل <code>0.0.0.0/0</code> للـ <b>Internet gateway</b>. الـ <b>Private subnet</b> فيه سيرفرات قواعد البيانات، وجدوله يرسل <code>0.0.0.0/0</code> للـ <b>NAT gateway</b>. فالسيرفرات الخاصة تقدر <b>تطلع</b> للإنترنت (مثلاً للتحديثات)، بس محد من الإنترنت يقدر <b>يبدأ اتصال</b> معها.'
  },
  {
    sec: 'peering', slide: 27, src: 'img/ch07/s27.jpg',
    title: 'VPC peering between two accounts',
    en: 'A <b>peering connection</b> (middle) links the Account 1 VPC (172.31.0.0/16) and the Account 2 VPC (192.168.20.0/24). Peering alone is not enough — <b>each side must add a route</b>: Account 1\'s route table sends 192.168.20.0/24 to the <b>VPC peer</b>, and Account 2\'s route table sends 172.31.0.0/16 to <b>pcx-xxxx</b> (the peering connection). The two CIDR blocks <b>must not overlap</b>.',
    ar: '<b>Peering connection</b> (في النص) يربط VPC الحساب 1 مع VPC الحساب 2. الربط وحده ما يكفي — <b>كل طرف لازم يضيف مسار</b> في جدوله يوجه شبكة الطرف الثاني إلى الـ Peering (pcx-xxxx). وشرط إن نطاقات الـ CIDR <b>ما تتداخل</b>.'
  },
  {
    sec: 'vpn-endpoints', slide: 33, src: 'img/ch07/s33.jpg',
    title: 'AWS Site-to-Site VPN',
    en: 'The VPC (10.0.0.0/16) has a <b>VPN-only subnet</b> — it has no internet gateway. The <b>main route table</b> sends traffic for the corporate network (192.168.10.0/24) to the <b>virtual private gateway</b> (<code>VGW-id</code>). From there an encrypted <b>VPN connection</b> goes over the internet to the <b>customer gateway</b> in the corporate data center. So the company\'s servers and the VPC instances talk privately.',
    ar: 'الـ VPC فيه <b>Subnet خاص بالـ VPN</b> بدون Internet gateway. الـ <b>Main route table</b> يوجه شبكة الشركة (192.168.10.0/24) إلى <b>Virtual private gateway</b>. ومنه يطلع <b>اتصال VPN مشفر</b> عبر الإنترنت إلى <b>Customer gateway</b> في مركز بيانات الشركة. فسيرفرات الشركة وأجهزة الـ VPC يتواصلون بشكل خاص.'
  },
  {
    sec: 'vpn-endpoints', slide: 37, src: 'img/ch07/s37.jpg',
    title: 'VPC endpoints: interface and gateway',
    en: 'VPC endpoints let instances reach AWS services <b>without going through the internet</b>.<br>• <b>Interface endpoint</b> (top): an <b>elastic network interface</b> with a private IP in your subnet, powered by <b>AWS PrivateLink</b>; it connects to a service in a provider VPC (or many AWS services).<br>• <b>Gateway endpoints</b> (bottom): a target in your <b>route table</b> used only for <b>Amazon S3</b> and <b>Amazon DynamoDB</b>.',
    ar: 'الـ VPC endpoints تخلي الأجهزة توصل لخدمات AWS <b>بدون ما تمر بالإنترنت</b>.<br>• <b>Interface endpoint</b> (فوق): <b>ENI</b> بعنوان خاص في الـ Subnet، يعمل بـ <b>PrivateLink</b>.<br>• <b>Gateway endpoint</b> (تحت): هدف في <b>جدول التوجيه</b> ويستخدم فقط مع <b>S3</b> و<b>DynamoDB</b>.'
  },
  {
    sec: 'vpn-endpoints', slide: 40, src: 'img/ch07/s40.jpg',
    title: 'AWS Transit Gateway',
    en: '<b>AWS Transit Gateway</b> is a <b>single hub</b> that connects many VPCs and on-premises networks. Here the corporate data center connects with <b>one VPN connection</b> to the transit gateway, and the transit gateway connects to both VPCs. Without it you would need a separate peering or VPN link between every pair (a "mesh"). It also supports <b>route propagation</b> from the attached VPCs and VPNs.',
    ar: '<b>Transit Gateway</b> هو <b>مركز واحد</b> يربط عدد كبير من الـ VPCs والشبكات المحلية. هنا مركز البيانات يتصل بـ <b>VPN واحد</b> مع الـ Transit gateway، وهو يتصل بالـ VPCs. بدونه تحتاج ربط منفصل بين كل اثنين. ويدعم <b>نشر المسارات تلقائياً</b>.'
  },
  {
    sec: 'security', slide: 42, src: 'img/ch07/s42.jpg',
    title: 'Layered network defense',
    en: 'Think of the rings as walls around the instance\'s <b>OS</b> in the middle. From outside in: <b>1. VPC route tables</b> (where traffic is allowed to go), <b>2. subnet network ACLs</b> (inbound and outbound rules for the whole subnet), <b>3. security groups</b> on the EC2 instance or network interface, and <b>4. third-party, host-based protection</b> (for example a firewall or antivirus on the OS). An attacker must get through every layer — this is "defense in depth".',
    ar: 'الحلقات مثل أسوار حول <b>نظام التشغيل</b> في النص. من برا لجوا: <b>1. جداول التوجيه</b>، <b>2. Network ACLs</b> على مستوى الـ Subnet، <b>3. Security groups</b> على الـ instance، <b>4. حماية على مستوى الجهاز</b> (برامج طرف ثالث). المهاجم لازم يتجاوز كل الطبقات — هذا مفهوم "الدفاع المتعدد الطبقات".'
  },
  {
    sec: 'security', slide: 45, src: 'img/ch07/s45.jpg',
    title: 'Bastion host',
    en: 'You cannot log in to a <b>private instance</b> directly from the internet. Instead, your local computer connects (SSH for Linux, RDP for Windows) to a <b>bastion host</b> in the <b>public subnet</b>, and from there you log in to the private instance. Its security group allows SSH/RDP only from trusted addresses, and the private instance\'s security group allows access only from the bastion. <b>Do not store private keys on the bastion</b> — for Linux use SSH agent forwarding.',
    ar: 'ما تقدر تدخل على <b>جهاز خاص</b> مباشرة من الإنترنت. بدلها جهازك يتصل (SSH للينكس أو RDP للويندوز) بـ <b>Bastion host</b> في الـ <b>Public subnet</b>، ومنه تدخل على الجهاز الخاص. الـ Security group حق الجهاز الخاص يسمح بس من الـ Bastion. <b>لا تخزن المفاتيح الخاصة على الـ Bastion</b> — استخدم SSH agent forwarding.'
  }
];
