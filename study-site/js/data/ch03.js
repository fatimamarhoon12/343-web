/* Module 3: Computing (Servers) */
CHAPTERS.push({
  id: 3,
  short: 'Computing: Servers (EC2)',
  title: 'Computing (Servers) — Amazon EC2',
  titleAr: 'الحوسبة: السيرفرات (Amazon EC2)',
  icon: '🖥️',
  color: '#f97316',
  objectives: [
    'Describe Amazon EC2 virtualization.',
    'Differentiate EC2 instance types and storage options.',
    'Understand the networking components specified when launching an instance.',
    'Explain EC2 user data and instance metadata.',
    'Differentiate the lifecycle states of an EC2 instance.',
    'Explain the shared responsibility model and EC2 purchasing options.'
  ],
  overview: 'Amazon EC2 is the core compute service. In this module you learn how an instance is built (AMI, instance type, storage, network, security group, key pair, IAM role, user data), how to configure it at launch, how its lifecycle affects billing and data, how to secure it, and how to pay for it.',
  overviewAr: '<span class="en">EC2</span> هي الخدمة الأساسية للسيرفرات الافتراضية. نتعلم مكونات الـ <span class="en">Instance</span> (الـ <span class="en">AMI</span>، النوع، التخزين، الشبكة، <span class="en">Security group</span>، <span class="en">Key pair</span>، <span class="en">IAM role</span>، <span class="en">User data</span>)، ودورة حياته وتأثيرها على الفاتورة، ونموذج المسؤولية المشتركة، وطرق الشراء.',

  sections: [
    {
      id: 'virtualization',
      title: 'EC2 virtualization and instance types',
      body: `
<p>EC2 instances run on a <b>hypervisor</b> on AWS host computers. Each instance gets <b>CPUs and RAM</b>, may have an <b>instance store</b> (ephemeral disk on the host), and connects over the network to <b>Amazon EBS</b> (block storage; EBS-optimized instances get a dedicated connection), <b>Amazon S3</b>, and the internet.</p>
${H.h('Instance types')}
${H.ul([
  '<b>Categories:</b> General purpose, Compute optimized, Memory optimized, Storage optimized, Accelerated computing.',
  '<b>Families:</b> collections of types within a category (e.g., t3, m5, c5).',
  '<b>Types:</b> unique selections of virtual hardware (e.g., <code>t3.nano</code> … <code>x1e.32xlarge</code>).',
  '<b>Variations:</b> CPU type, CPU/core count, memory amount, storage type and amount, network performance.'
])}
${H.ex('<code>m5.large</code> → family <b>m</b> (general purpose), generation <b>5</b>, size <b>large</b>. You can change the instance type later if the application needs change.')}
${H.ar('الـ <span class="en">EC2 instance</span> يشتغل فوق <span class="en">Hypervisor</span> على سيرفرات AWS. فيه 5 تصنيفات للأنواع: عام، محسّن للمعالجة، محسّن للذاكرة، محسّن للتخزين، ومسرّع (GPU). اختر النوع الأنسب لتطبيقك وتقدر تغيّره بعدين.')}
`
    },
    {
      id: 'provisioning',
      title: 'Provisioning an instance: AMI and storage',
      body: `
<p>When you launch (provision) an instance you specify: <b>AMI</b>, instance type, <b>network placement and addressing (VPC/subnet)</b>, <b>block storage (instance store or EBS)</b>, <b>tenancy</b>, <b>security group</b>, <b>key pair</b>, <b>server role (IAM role)</b> and <b>user data</b>.</p>
${H.h('Amazon Machine Image (AMI)')}
${H.tbl(['AMIs consist of', 'AMI choices'], [
  ['A template for the instance volumes (root volume)', 'AWS-provided'],
  ['Launch permissions', 'User-built (your own)'],
  ['Block device mappings', 'Community AMIs'],
  ['', 'AWS Marketplace']
])}
${H.h('Block storage for EC2')}
${H.tbl(['Type', 'Volume', 'Notes'], [
  ['SSD', '<b>Provisioned IOPS SSD (io1)</b>', 'Highest performance, I/O-intensive workloads (databases).'],
  ['SSD', '<b>General Purpose SSD (gp2)</b>', 'Balanced price/performance; boot volumes.'],
  ['HDD', '<b>Throughput Optimized HDD (st1)</b>', 'Big data, log processing, frequently accessed throughput workloads.'],
  ['HDD', '<b>Cold HDD (sc1)</b>', 'Lowest cost, infrequently accessed data.'],
  ['Instance store', 'Ephemeral', 'Physically attached to the host; data lost on stop/terminate.']
])}
${H.ex('<b>Module 3 scenario:</b> A SysOps engineer at a university is launching EC2 for the first time. What is the first step? ✅ <b>Determine the AMI that will be used.</b> Instance type, configuration details and permissions come after.', 'Exam scenario — سيناريو امتحان')}
${H.ar('أول خطوة عند إطلاق <span class="en">Instance</span> هي <b>اختيار الـ AMI</b> (القالب اللي فيه نظام التشغيل والبرامج). الـ <span class="en">AMI</span> يحتوي: قالب للقرص الرئيسي، صلاحيات الإطلاق، وربط الأقراص. ممكن يكون من <span class="en">AWS</span> أو من صنعك أو من المجتمع أو من <span class="en">Marketplace</span>.<br>التخزين: <span class="en">SSD (io1, gp2)</span> للأداء، و <span class="en">HDD (st1, sc1)</span> للتكلفة الأقل.')}
`
    },
    {
      id: 'networking',
      title: 'EC2 networking, IP addresses and security groups',
      body: `
<p>Instances live in a <b>subnet</b> of a <b>VPC</b>. Public subnets reach the internet through an <b>internet gateway</b>; corporate data centers connect through a <b>VPN gateway</b> and <b>customer gateway</b>.</p>
${H.h('IP addresses')}
${H.tbl(['Type', 'Example', 'Behavior'], [
  ['Private IP', '172.31.22.16', 'Used inside the VPC; stays with the instance.'],
  ['Public IP', '54.183.34.127', '<b>Transient</b> — changes when the instance is stopped and restarted.'],
  ['Elastic IP', '54.77.95.100', '<b>Static</b> public IP that you allocate and associate.']
])}
${H.h('Security groups')}
${H.ul([
  'Restrict access by <b>port range</b>, <b>IP address range</b>, or <b>resource ID</b> (another security group).',
  'An instance can be associated with <b>multiple</b> security groups.',
  'Allow data ingress (inbound) and egress (outbound).',
  'Can be <b>added or modified after launch</b>.'
])}
${H.tbl(['Rule purpose', 'Port', 'Source'], [
  ['Allow HTTP from anywhere', '80 (HTTP)', '<code>0.0.0.0/0</code>'],
  ['Allow SSH from one computer', '22 (SSH)', '<code>10.50.2.133/32</code>'],
  ['Allow SSH from members of a security group', '22 (SSH)', '<code>sg-4ad3712f</code>'],
  ['Database (MySQL)', '3306', 'Web server security group']
])}
${H.ar('• <b>Private IP</b>: داخل الشبكة فقط.<br>• <b>Public IP</b>: <b>يتغير</b> إذا أوقفت السيرفر وشغلته.<br>• <b>Elastic IP</b>: عنوان عام <b>ثابت</b>.<br>الـ <span class="en">Security group</span> جدار حماية للسيرفر: نحدد فيه المنافذ <span class="en">(ports)</span> ومصادر الـ <span class="en">IP</span> أو حتى <span class="en">Security group</span> ثانية كمصدر. نقدر نعدله بعد الإطلاق، والسيرفر الواحد ممكن يكون له أكثر من وحدة.')}
${H.tip('<code>0.0.0.0/0</code> = anywhere. <code>/32</code> = exactly one IP address. Using a security group ID as the source is a clean way to allow “only my web servers” to reach the database.')}
`
    },
    {
      id: 'instance-profile',
      title: 'Instance profiles (IAM roles for EC2)',
      body: `
<p>An <b>instance profile</b> lets you <b>attach an IAM role to an EC2 instance</b>, so applications on it get credentials automatically.</p>
${H.ul([
  'Avoid storing the access key and secret key locally on EC2.',
  '<b>Automatic propagation</b> of access keys to the instance.',
  '<b>Automatic rotation</b> of access keys multiple times daily.',
  'Use across multiple instances (e.g., an Auto Scaling group).'
])}
${H.ex('EC2 instance with role <b>MyS3Role</b> asks to “get file from mybucket”. The IAM policy on the role allows access to the bucket → <b>Yes: allow access</b>. No keys are stored on the server.')}
${H.warn('<b>Best practice:</b> do NOT store permanent access keys on EC2 instances — credentials could be compromised.')}
${H.ar('الـ <span class="en">Instance profile</span> هو طريقة ربط <span class="en">IAM Role</span> بالسيرفر. التطبيق ياخذ صلاحيات مؤقتة تتجدد تلقائياً عدة مرات في اليوم، فما نحتاج نحفظ مفاتيح داخل السيرفر (لأنها ممكن تنسرق).')}
`
    },
    {
      id: 'userdata',
      title: 'User data and instance metadata',
      body: `
${H.h('User data')}
<p>A <b>script that runs at launch</b>: a Linux shell script (or cloud-init directives), or Windows batch / PowerShell scripts. It is run by <b>cloud-init</b> on Linux and the <b>EC2Launch service</b> on Windows.</p>
${H.code(`#!/bin/bash
yum update -y
yum groupinstall -y "Web Server" "PHP Support"
yum install -y php-mysql
service httpd start
chkconfig httpd on`)}
${H.code(`#cloud-config
repo_update: true
repo_upgrade: all
packages:
  - httpd
  - php
  - php-mysql
runcmd:
  - chkconfig httpd on`)}
<p>Windows user data uses <code>&lt;script&gt;…&lt;/script&gt;</code> for batch commands or <code>&lt;powershell&gt;…&lt;/powershell&gt;</code> for PowerShell (e.g., <code>Install-WindowsFeature web-server</code> to install IIS).</p>
${H.h('Instance metadata')}
<p>Data about your instance that you can use to configure or manage it. The metadata service is available at <b><code>169.254.169.254</code></b>.</p>
${H.code(`# Linux
curl http://169.254.169.254/latest/meta-data/                 # list: ami-id, hostname, iam/, instance-action ...
curl http://169.254.169.254/latest/meta-data/instance-id
curl http://169.254.169.254/latest/meta-data/public-hostname
curl http://169.254.169.254/latest/user-data                 # shows the user data script
export INSTANCE_ID=$(curl http://169.254.169.254/latest/meta-data/instance-id)
aws ec2 describe-instances --instance-id $INSTANCE_ID`)}
<p>You can query metadata <b>inside a user data script</b> — e.g., set the hostname to the instance ID at launch.</p>
${H.ar('• <b>User data</b>: سكربت <b>يشتغل مرة عند إطلاق السيرفر</b> (مثلاً يركّب Apache و PHP). في لينكس يشغله <span class="en">cloud-init</span> وفي ويندوز <span class="en">EC2Launch</span>.<br>• <b>Metadata</b>: معلومات عن السيرفر نفسه (رقمه، الـ <span class="en">AMI</span>، الـ <span class="en">hostname</span>، الـ <span class="en">subnet</span>) نجيبها من العنوان <b>169.254.169.254</b>.')}
${H.tip('Remember the magic address <b>169.254.169.254</b>: <code>/latest/meta-data/</code> for metadata, <code>/latest/user-data</code> for the user data script.')}
`
    },
    {
      id: 'access',
      title: 'Key pairs, remote access and configuration management',
      body: `
${H.tbl(['', 'Linux', 'Windows'], [
  ['Protocol', '<b>SSH</b>', '<b>RDP</b> (Remote Desktop)'],
  ['Port', '<b>22</b>', '<b>3389</b>'],
  ['Login', 'Private key of the key pair. Password-only authentication is <b>disabled by default</b>.', 'Encrypted random password that can only be decrypted using the private key.']
])}
${H.h('Setting your own instance security')}
${H.ul([
  '<b>Windows:</b> integrate with <b>AWS Directory Service</b> (Active Directory).',
  '<b>Linux:</b> Kerberos-based single sign-on, or generate a key pair per user with <code>ssh-keygen</code> and add the public key to <code>~/.ssh/authorized_keys</code>.',
  'Fleet-wide user management: bake users into <b>AMIs</b> or use <b>configuration software</b>.'
])}
<p><b>Configuration management applications</b> — <b>Chef, Puppet, Ansible</b> — simplify granting and revoking access across many machines and reduce it to a few commands.</p>
${H.h('Post-launch configuration options')}
${H.ul([
  '<b>Get instance screenshot</b> — see the console of an unreachable instance.',
  '<b>Enable termination protection</b> — prevents accidental termination.',
  '<b>Disable source/destination check</b> (enabled by default) if the instance performs <b>NAT</b> or acts as a router/firewall.'
])}
${H.h('Launch an instance with the AWS CLI')}
${H.code(`aws ec2 run-instances \\
  --image-id ami-0123456789012345 --instance-type t2.micro --key-name mykeypair \\
  --security-group-ids sg-0123456789012345 --subnet-id subnet-0123456789012345 \\
  --iam-instance-profile Name=EC2Admin --user-data file://UserData.txt \\
  --tag-specifications 'ResourceType=instance,Tags=[{Key=Name,Value=WebServer}]'`)}
${H.ar('لينكس ندخل بـ <span class="en">SSH</span> على منفذ <b>22</b> باستخدام المفتاح الخاص، وويندوز بـ <span class="en">RDP</span> على منفذ <b>3389</b> وكلمة المرور تنفك بالمفتاح الخاص. لإدارة مستخدمين كثير نستخدم أدوات مثل <span class="en">Chef / Puppet / Ansible</span>.<br>خيارات بعد الإطلاق: لقطة شاشة للسيرفر، حماية من الحذف <span class="en">(Termination protection)</span>، وإيقاف <span class="en">Source/Dest check</span> إذا السيرفر يشتغل <span class="en">NAT</span>.')}
`
    },
    {
      id: 'lifecycle',
      title: 'Instance lifecycle, hibernation and resizing',
      body: `
<p>States: <b>pending → running → (rebooting) → stopping → stopped</b>, and <b>shutting-down → terminated</b>.</p>
${H.tbl(['', 'Running', 'Stopped', 'Terminated'], [
  ['Charged?', '✅ Charged', '❌ Not charged', '❌ Not charged'],
  ['Instance store', 'Retained', '<b>Lost</b>', '<b>Lost</b>'],
  ['EBS volumes', 'Retained', 'Retained', 'Deleted if <b>DeleteOnTermination</b> is set'],
  ['Public IP', 'Retained', '<b>Released</b>', 'Released'],
  ['Elastic IP', 'Retained', 'Retained', 'Disassociated']
])}
${H.h('Hibernation')}
<p>Hibernation saves the contents of RAM to the EBS root volume. <b>Stop-hibernate</b>: you are charged only while in the <i>stopping</i> state; EBS volumes, Elastic IP and private IP are retained; the public IP is released. <b>You cannot stop or hibernate instance store-backed instances.</b></p>
${H.ul([
  'Requires a supported instance type and AMI.',
  'Requires an <b>encrypted root EBS volume</b>.',
  'Works with On-Demand, Spot, or Reserved Instances.',
  '<b>Must be enabled at launch</b> — cannot be enabled on an existing instance.'
])}
${H.h('Relaunching and resizing')}
<p>Best practice: design instances for easy build-up and tear-down. Reasons to relaunch: Auto Scaling, downgrading, cost savings, repairing impaired instances, upgrading OS architecture or image type.</p>
${H.steps(['Stop the instance.', 'Modify the instance type: <code>aws ec2 modify-instance-attribute --instance-type m5.xlarge</code>', 'Start the instance.'])}
${H.h('AMI deprecation and updates')}
${H.ul([
  'AMI deprecation does <b>not</b> affect running instances.',
  '<b>Windows AMIs</b> are deprecated soon after a new image is released (within 5 days of Microsoft’s patch) — find them by <b>name</b>, not AMI ID.',
  '<b>Amazon Linux AMIs</b> stay available for years; query the latest one from Systems Manager Parameter Store (<code>aws ssm get-parameters-by-path --path "/aws/service/ami-amazon-linux-latest"</code>).',
  'Updating running instances: Windows Update / manual on Windows; Amazon Linux installs security updates at initial launch; or use Systems Manager, OpsWorks, or third-party tools.'
])}
${H.ar('حالات السيرفر: <span class="en">Running</span> (تدفع)، <span class="en">Stopped</span> (ما تدفع على السيرفر، لكن الـ <span class="en">Instance store</span> يضيع والـ <span class="en">Public IP</span> يتغير)، <span class="en">Terminated</span> (انحذف نهائياً).<br>الـ <b>Hibernation</b> يحفظ محتوى الذاكرة RAM على القرص، ولازم <b>نفعّله وقت الإطلاق</b> ويحتاج قرص <span class="en">root</span> مشفّر.<br>لتغيير نوع السيرفر: أوقفه ← عدّل النوع ← شغّله.')}
${H.tip('If you need hibernation, it must be configured <b>at launch</b>. Stopped instances are not charged for compute (but EBS storage is still billed).')}
`
    },
    {
      id: 'shared-responsibility',
      title: 'Shared responsibility model',
      body: `
<p>AWS is responsible for <b>security OF the cloud</b>; the customer is responsible for <b>security IN the cloud</b>.</p>
${H.tbl(['AWS is responsible for', 'Customer is responsible for'], [
  ['AWS foundation services: compute, storage, database, networking', 'Customer applications and content'],
  ['AWS global infrastructure: Regions, Availability Zones, edge locations', 'Platform, applications, identity and access management'],
  ['Physical security, hardware, hypervisor', 'EC2 <b>operating system</b>, network and firewall configuration (security groups)'],
  ['', 'Client-side and server-side data encryption, network traffic protection']
])}
${H.ex('AWS cannot run Windows Update for your EC2 instances because it has no visibility into the OS layer — patching the guest OS is <b>your</b> job.')}
${H.ar('<b>AWS مسؤولة عن أمان السحابة نفسها</b> (المباني، الأجهزة، الـ <span class="en">Hypervisor</span>، البنية العالمية). <b>وأنت مسؤول عن الأمان داخل السحابة</b>: نظام التشغيل وتحديثاته، التطبيقات، البيانات والتشفير، الـ <span class="en">Security groups</span>، و <span class="en">IAM</span>.')}
`
    },
    {
      id: 'pricing',
      title: 'EC2 purchasing options and Spot Instances',
      body: `
${H.tbl(['Option', 'Benefit', 'Use case'], [
  ['<b>On-Demand</b>', 'Low cost and flexibility; pay per use.', 'Short-term, spiky or unpredictable workloads; apps being developed or tested.'],
  ['<b>Reserved Instances</b>', 'Up to <b>75% discount</b> vs On-Demand plus capacity reservation; No Upfront RI needs no upfront payment.', 'Steady-state or predictable usage; require reserved capacity.'],
  ['<b>Spot Instances</b>', 'Very low prices with flexible start/end times.', 'Urgent computing with steep discounts; large amounts of extra capacity; interruption-tolerant work.'],
  ['<b>Dedicated Hosts</b>', 'Physical host fully dedicated to you; bring your own licenses.', 'Existing per-socket, per-core or per-VM software licenses.'],
  ['<b>Dedicated Instances</b>', 'Run on hardware dedicated to a single account.', 'Regulatory requirements for physical isolation.'],
  ['<b>Bare metal (i3.metal)</b>', 'Run your own OS or virtualization layer directly on the hardware.', 'Workloads needing hardware features such as Intel VT-x.']
])}
${H.h('Spot Instance mechanics')}
${H.ul([
  'Specify interruption behavior: <b>Hibernate</b> (save memory state to disk), <b>Stop</b>, or <b>Terminate</b>.',
  'Interruption warning: the instance receives a <b>2-minute notice</b>.',
  'Hook OS shutdown events to clean up — Linux runlevels (<code>/etc/rc0.d</code>, <code>/etc/rc6.d</code>); Windows: a Shutdown script in local computer policy.'
])}
${H.ar('• <b>On-Demand</b>: تدفع بالساعة/الثانية، مرن، للتجارب والأحمال غير المتوقعة.<br>• <b>Reserved</b>: التزام سنة أو 3 سنوات مقابل خصم <b>حتى 75%</b>، للأحمال الثابتة.<br>• <b>Spot</b>: أرخص شي، لكن AWS ممكن تسترجع السيرفر <b>بإشعار دقيقتين</b>.<br>• <b>Dedicated Hosts</b>: سيرفر فعلي كامل لك (مفيد لتراخيص البرامج).<br>• <b>Dedicated Instances</b>: أجهزة مخصصة لحسابك (للعزل حسب القوانين).')}
${H.ex('Mom & Pop Café redeploys the website as a <b>LAMP stack</b> (Linux, Apache, MariaDB, PHP) on one EC2 instance to support online orders. A database backend lets them record sales, track customer orders and collect customer contact info for marketing.', 'Project — Activity 3')}
`
    }
  ],

  terms: [
    ['Amazon EC2', 'Elastic Compute Cloud — resizable virtual servers (instances).', 'سيرفرات افتراضية قابلة للتغيير.'],
    ['Hypervisor', 'Software layer that runs multiple virtual machines on one physical host.', 'طبقة تشغّل عدة أجهزة افتراضية على جهاز واحد.'],
    ['AMI', 'Amazon Machine Image — template for the root volume, launch permissions and block device mappings.', 'قالب نظام التشغيل الذي ينطلق منه السيرفر.'],
    ['Instance type', 'Virtual hardware configuration (CPU, memory, storage, network), e.g. t3.nano, m5.large.', 'مواصفات السيرفر.'],
    ['Instance store', 'Ephemeral block storage on the host; data lost on stop or terminate.', 'تخزين مؤقت يضيع عند الإيقاف.'],
    ['Amazon EBS', 'Persistent network-attached block storage (gp2, io1, st1, sc1).', 'تخزين دائم متصل بالشبكة.'],
    ['Elastic IP', 'Static public IPv4 address you allocate to your account.', 'عنوان IP عام ثابت.'],
    ['Security group', 'Virtual firewall for instances; rules by port, IP range or source security group.', 'جدار حماية للسيرفر.'],
    ['Instance profile', 'Container that attaches an IAM role to an EC2 instance.', 'طريقة ربط IAM Role بالسيرفر.'],
    ['User data', 'Script that runs when the instance launches (cloud-init / EC2Launch).', 'سكربت يعمل عند الإطلاق.'],
    ['Instance metadata', 'Data about the instance, available at http://169.254.169.254/latest/meta-data/.', 'معلومات عن السيرفر نفسه.'],
    ['Key pair', 'Public/private key used for SSH login (Linux) or decrypting the Windows password.', 'مفتاح عام وخاص للدخول.'],
    ['Termination protection', 'Setting that prevents accidental termination of an instance.', 'حماية من الحذف بالخطأ.'],
    ['Source/destination check', 'On by default; must be disabled for NAT instances.', 'فحص المصدر والوجهة؛ يُطفأ لسيرفر NAT.'],
    ['Hibernation', 'Saves RAM to the encrypted EBS root volume; must be enabled at launch.', 'حفظ الذاكرة على القرص.'],
    ['Shared responsibility model', 'AWS secures OF the cloud; customer secures IN the cloud.', 'AWS تحمي السحابة وأنت تحمي ما بداخلها.'],
    ['On-Demand Instance', 'Pay for compute by the second/hour with no commitment.', 'تدفع حسب الاستخدام بدون التزام.'],
    ['Reserved Instance', 'Commitment that gives up to 75% discount and capacity reservation.', 'خصم مقابل التزام طويل.'],
    ['Spot Instance', 'Spare capacity at steep discount; can be interrupted with a 2-minute notice.', 'أرخص خيار لكن ممكن ينقطع.'],
    ['Dedicated Host', 'Physical server fully dedicated to you; supports bring-your-own-license.', 'سيرفر فعلي مخصص لك.'],
    ['LAMP stack', 'Linux, Apache, MariaDB/MySQL, PHP — open source web stack with a database backend.', 'مجموعة برامج مفتوحة لموقع بقاعدة بيانات.']
  ],

  summary: [
    'EC2 instances run on a hypervisor; choose an instance type (category → family → type) that fits your workload; you can change it later.',
    'Launching requires an AMI (first step), instance type, VPC/subnet, storage, security group, key pair, IAM role and optional user data.',
    'EBS volume types: SSD (io1, gp2) and HDD (st1, sc1); instance store is ephemeral.',
    'Public IPs change on stop/start; Elastic IPs are static.',
    'Security groups filter by port, IP range or security group; multiple per instance; editable after launch.',
    'Use instance profiles (IAM roles) instead of storing access keys on instances.',
    'User data runs at launch; metadata is at 169.254.169.254.',
    'Stopped/terminated instances are not charged; instance store data is lost; hibernation must be enabled at launch with an encrypted root volume.',
    'Shared responsibility: AWS = security OF the cloud, customer = security IN the cloud.',
    'Purchasing: On-Demand, Reserved (up to 75% off), Spot (2-minute interruption notice), Dedicated Hosts, Dedicated Instances, bare metal.'
  ],
  summaryAr: 'الخلاصة: أول خطوة لإطلاق سيرفر هي اختيار الـ <span class="en">AMI</span>. نحدد النوع والتخزين والشبكة والـ <span class="en">Security group</span> والمفتاح والـ <span class="en">Role</span>. الـ <span class="en">User data</span> يشتغل عند الإطلاق والـ <span class="en">Metadata</span> على <span class="en">169.254.169.254</span>. الـ <span class="en">Public IP</span> يتغير والـ <span class="en">Elastic IP</span> ثابت. انتبه لحالات السيرفر وتأثيرها على الفاتورة، و <span class="en">Hibernation</span> يتفعّل وقت الإطلاق فقط. وتذكر نموذج المسؤولية المشتركة وخيارات الشراء.',
  keyPoints: [
    'First step when launching EC2: <b>choose the AMI</b>.',
    'Never store permanent access keys on EC2 — use an <b>instance profile (IAM role)</b>.',
    'Metadata/user data URL: <b>http://169.254.169.254/latest/…</b>',
    'Public IP is <b>released</b> on stop; Elastic IP is <b>retained</b>.',
    'Hibernation must be enabled <b>at launch</b> and needs an <b>encrypted EBS root volume</b>.',
    'Spot Instances get a <b>2-minute</b> interruption notice; Reserved Instances save up to <b>75%</b>.',
    'Linux: SSH port 22; Windows: RDP port 3389.'
  ],

  mcq: [
    { q: 'What is the first step when you launch an Amazon EC2 instance?', o: ['Select instance type and size', 'Determine the AMI that will be used', 'Provide configuration details', 'Launch access and control permissions'], a: 1, e: 'You start by choosing the AMI (the template containing the OS/software); then instance type, configuration, storage, security group and key pair.' },
    { q: 'At which IP address is the EC2 instance metadata service available?', o: ['10.0.0.1', '127.0.0.1', '169.254.169.254', '192.168.0.1'], a: 2, e: 'Metadata is queried from http://169.254.169.254/latest/meta-data/.' },
    { q: 'What happens to an instance’s public IP address (non-Elastic) when it is stopped and started?', o: ['It is retained', 'It changes', 'It becomes an Elastic IP', 'It becomes private'], a: 1, e: 'Public IPs are transient — released on stop. Use an Elastic IP for a static public address.' },
    { q: 'Which statement about instance store volumes is true?', o: ['Data persists after the instance is stopped', 'Data is lost when the instance is stopped or terminated', 'They can be detached and attached to other instances', 'They are stored in Amazon S3'], a: 1, e: 'Instance store is ephemeral — data is lost on stop or terminate.' },
    { q: 'Which is a prerequisite for EC2 hibernation?', o: ['An instance store root volume', 'An encrypted root EBS volume', 'A Dedicated Host', 'An Elastic IP address'], a: 1, e: 'Hibernation requires a supported instance type and AMI, an encrypted EBS root volume, and must be enabled at launch.' },
    { q: 'What is the best way to give an application on EC2 access to an S3 bucket?', o: ['Put access keys in user data', 'Attach an IAM role through an instance profile', 'Hard-code root keys in the application', 'Open port 443 in the security group'], a: 1, e: 'Instance profiles deliver automatically rotated temporary credentials — never store permanent keys on instances.' },
    { q: 'Which program runs user data scripts on Linux instances?', o: ['EC2Launch', 'cloud-init', 'sysprep', 'cfn-signal'], a: 1, e: 'cloud-init runs user data on Linux; EC2Launch runs it on Windows.' },
    { q: 'Which purchasing option offers up to 75% discount for steady, predictable usage?', o: ['On-Demand', 'Spot', 'Reserved Instances', 'Dedicated Hosts'], a: 2, e: 'Reserved Instances give up to 75% discount compared to On-Demand plus capacity reservation.' },
    { q: 'How much warning does a Spot Instance receive before interruption?', o: ['30 seconds', '2 minutes', '10 minutes', '1 hour'], a: 1, e: 'Spot Instances receive a 2-minute interruption notice.' },
    { q: 'Under the shared responsibility model, who is responsible for patching the guest operating system of an EC2 instance?', o: ['AWS', 'The customer', 'The hypervisor vendor', 'Nobody — it is automatic'], a: 1, e: 'The customer is responsible for security IN the cloud, including the EC2 operating system.' },
    { q: 'Which setting must be disabled on an EC2 instance that performs NAT?', o: ['Termination protection', 'Detailed monitoring', 'Source/destination check', 'EBS optimization'], a: 2, e: 'A NAT instance sends/receives traffic that is not addressed to itself, so the source/destination check must be disabled.' },
    { q: 'You want to use existing per-socket software licenses. Which option fits?', o: ['Spot Instances', 'Dedicated Hosts', 'On-Demand Instances', 'Reserved Instances'], a: 1, e: 'Dedicated Hosts give you a physical server so you can bring per-socket, per-core or per-VM licenses.' },
    { q: 'Which port does RDP use to connect to Windows instances?', o: ['22', '80', '443', '3389'], a: 3, e: 'RDP uses port 3389; SSH (Linux) uses port 22.' },
    { q: 'What are the correct steps to change an EBS-backed instance’s type?', o: ['Terminate, modify, launch', 'Stop, modify instance type, start', 'Reboot, modify, reboot', 'Hibernate, snapshot, restore'], a: 1, e: 'Stop the instance, modify the instance type (modify-instance-attribute), then start it.' }
  ],

  tf: [
    { q: 'An EC2 instance can be associated with multiple security groups.', a: true, e: 'Instances can have multiple security groups, and groups can be changed after launch.' },
    { q: 'Stopped EC2 instances are charged for compute time.', a: false, e: 'Running instances are charged; stopped and terminated ones are not (EBS storage is still billed).' },
    { q: 'Hibernation can be enabled on an existing instance after launch.', a: false, e: 'Hibernation must be enabled at launch.' },
    { q: 'An Elastic IP address stays the same when the instance is stopped and restarted.', a: true, e: 'Elastic IPs are static and retained when stopped.' },
    { q: 'Password-only authentication is enabled by default on Linux EC2 instances.', a: false, e: 'Password-only authentication is disabled by default; you log in with SSH keys.' },
    { q: 'AMI deprecation stops instances that are already running from that AMI.', a: false, e: 'Deprecation does not affect running instances.' },
    { q: 'User data can be read from inside the instance at http://169.254.169.254/latest/user-data.', a: true, e: 'This endpoint returns the user data script.' },
    { q: 'AWS is responsible for configuring your security groups.', a: false, e: 'Network and firewall configuration (security groups) is the customer’s responsibility.' }
  ],

  practice: [
    { q: 'List what you specify when provisioning an EC2 instance.', a: 'AMI, instance type, network placement and addressing (VPC/subnet), block storage (instance store or EBS), tenancy, security group, key pair, IAM role (server role), and user data.' },
    { q: 'Fill in the table for a STOPPED instance: charged? instance store? EBS? public IP? Elastic IP?', a: 'Not charged (compute) · instance store data <b>lost</b> · EBS <b>retained</b> · public IP <b>released</b> · Elastic IP <b>retained</b>.' },
    { q: 'Write a security group rule that allows SSH only from the computer 10.50.2.133, and one that allows HTTP from anyone.', a: 'SSH: port 22, source <code>10.50.2.133/32</code>. HTTP: port 80, source <code>0.0.0.0/0</code>.' },
    { q: 'Explain the difference between user data and instance metadata.', a: '<b>User data</b> is a script you provide that runs at launch to configure the instance. <b>Metadata</b> is information about the running instance (instance-id, ami-id, hostname, subnet-id…) read from 169.254.169.254. User data scripts often query metadata.' },
    { q: 'A company runs a batch job that can be interrupted and restarted. Which purchasing option is cheapest, and what should the job do to be safe?', a: '<b>Spot Instances</b>. Configure interruption behavior (stop/hibernate/terminate) and hook the OS shutdown event to save progress during the 2-minute warning.' },
    { q: 'Explain the shared responsibility model with two examples for each side.', a: '<b>AWS (OF the cloud):</b> physical data centers, hardware/hypervisor, global infrastructure (Regions, AZs). <b>Customer (IN the cloud):</b> patching the EC2 OS, configuring security groups, IAM, encrypting data, securing applications.' }
  ]
});
