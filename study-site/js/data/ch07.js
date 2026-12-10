/* Module 7: Networking */
CHAPTERS.push({
  id: 7,
  short: 'Networking (VPC)',
  title: 'Networking — Amazon VPC',
  titleAr: 'الشبكات: Amazon VPC',
  icon: '🌐',
  color: '#0891b2',
  objectives: [
    'Explain the foundational role of an Amazon VPC in AWS Cloud networking.',
    'Identify the networking components inside a VPC and their purpose.',
    'Differentiate the options for VPC connectivity.',
    'Describe the layered network defense model inside a VPC.',
    'List the steps to troubleshoot common VPC network issues.'
  ],
  overview: 'The VPC is the foundation of networking on AWS. This module covers IP addressing and CIDR, subnets, route tables, network interfaces, connectivity options (NAT, peering, VPN, Direct Connect, endpoints, Transit Gateway), layered security (route tables, NACLs, security groups, bastion hosts), and a troubleshooting checklist.',
  overviewAr: 'الـ <span class="en">VPC</span> هي أساس الشبكات في AWS. نتعلم عناوين الـ <span class="en">IP</span> و <span class="en">CIDR</span>، والـ <span class="en">Subnets</span>، وجداول التوجيه، وطرق الاتصال (NAT، Peering، VPN، Direct Connect، Endpoints، Transit Gateway)، وطبقات الحماية (NACL و Security groups و Bastion)، وخطوات حل المشاكل.',

  sections: [
    {
      id: 'vpc',
      title: 'Amazon VPC and IP addressing (CIDR)',
      body: `
<p>An <b>Amazon VPC</b> is a virtual network provisioned in a <b>logically isolated</b> section of the AWS Cloud. It supports logical separation with <b>subnets</b>, offers <b>fine-grained security</b>, and supports an optional hardware <b>VPN</b>.</p>
${H.h('IP addressing')}
${H.ul([
  'Use valid private ranges defined by <b>RFC 1918</b>: 10.0.0.0/8, 172.16.0.0/12, 192.168.0.0/16.',
  'In a VPC you can only define networks between <b>/16 and /28</b>.',
  '<b>Best practice:</b> use <b>non-overlapping</b> IP ranges and restrict VPCs to RFC 1918 ranges to avoid routing issues.'
])}
${H.code(`aws ec2 create-vpc --cidr-block 10.0.0.0/16`)}
${H.h('CIDR notation x.x.x.x/n')}
<p>The number after the slash is the <b>length of the network prefix</b>; the remaining bits identify hosts.</p>
${H.tbl(['CIDR block', 'Address range', 'Addresses'], [
  ['10.50.1.0/24', '10.50.1.0 – 10.50.1.255', '256'],
  ['10.50.1.0/27', '10.50.1.0 – 10.50.1.31', '32'],
  ['10.50.1.132/32', '10.50.1.132', '1 (single address)'],
  ['0.0.0.0/0', '0.0.0.0 – 255.255.255.255', 'All addresses']
])}
${H.tip('Number of addresses = 2^(32 − n). /16 = 65,536 · /24 = 256 · /28 = 16.')}
${H.h('Reserved IP addresses (5 per subnet)')}
${H.tbl(['Address (10.0.0.0/24)', 'Reserved for'], [
  ['10.0.0.0', 'Network address'],
  ['10.0.0.1', 'VPC router'],
  ['10.0.0.2', 'DNS server (base of the VPC range + 2)'],
  ['10.0.0.3', 'Future use'],
  ['10.0.0.255', 'Network broadcast address (broadcast not supported, so reserved)']
])}
${H.ar('الـ <span class="en">VPC</span> شبكتك الخاصة المعزولة داخل AWS. نستخدم نطاقات <span class="en">RFC 1918</span> الخاصة، وحجم الشبكة بين <b>/16 و /28</b>. في <span class="en">CIDR</span> الرقم بعد الشرطة هو عدد بتات الشبكة: كل ما زاد الرقم قلّت العناوين (/24 = 256 عنوان، /32 = عنوان واحد، 0.0.0.0/0 = كل العناوين). وفي كل <span class="en">Subnet</span> فيه <b>5 عناوين محجوزة</b> لـ AWS.')}
`
    },
    {
      id: 'components',
      title: 'Subnets, route tables, ENIs, default VPC and DNS',
      body: `
${H.h('Subnets')}
<p>A subnet is a range of IPs in a VPC that lives in <b>one Availability Zone</b>. A subnet is <b>public or private depending on its route table</b>: a public subnet has a route <code>0.0.0.0/0 → internet gateway</code>.</p>
${H.h('Route tables')}
${H.tbl(['Route table', 'Destination', 'Target'], [
  ['Default (main) — private subnet', '10.0.0.0/16', 'local'],
  ['Custom — public subnet', '10.0.0.0/16<br>0.0.0.0/0', 'local<br>IG-id (internet gateway)']
])}
<p>Every route table has a <b>local</b> route so all subnets in the VPC can talk to each other.</p>
${H.h('Auto-assign public IP')}
${H.ul([
  'Only instances in a <b>default VPC</b> get a public IP automatically.',
  'In custom VPCs, override the default at launch, or <b>modify the subnet’s auto-assign IP setting</b>.',
  'Unlike Elastic IPs, public IPs are not static.'
])}
${H.h('Elastic network interfaces (ENIs)')}
<p>An ENI is a virtual network interface (NIC) attached to an instance. Each instance has a <b>primary ENI that cannot be detached</b>; you can attach additional ENIs (the maximum number depends on the instance type). Use cases: network and security appliances, connecting to an <b>AWS PrivateLink</b> service.</p>
${H.h('Default VPC')}
<p>CIDR <b>172.31.0.0/16</b> with a public /20 subnet in each AZ and a route to an internet gateway.</p>
${H.h('DNS options')}
${H.ul(['Amazon-provided DNS server (Amazon Route 53 Resolver)', 'Your own DNS server', 'Amazon Route 53 private hosted zones'])}
${H.ar('• الـ <b>Subnet</b> تكون داخل <b>AZ واحدة</b>، وتصير <b>عامة</b> إذا جدول التوجيه فيه <code>0.0.0.0/0 → Internet gateway</code>، وغير كذا تكون <b>خاصة</b>.<br>• كل جدول توجيه فيه مسار <b>local</b> للتواصل داخل الـ VPC.<br>• الـ <b>ENI</b> كرت شبكة افتراضي، والأساسي ما ينفك.<br>• الـ <b>Default VPC</b> نطاقها 172.31.0.0/16.')}
${H.tip('Subnets are classified as public or private <b>based on their associated route tables</b>.')}
`
    },
    {
      id: 'nat',
      title: 'Connectivity options and NAT',
      body: `
${H.tbl(['If you need to…', 'Consider'], [
  ['Connect a private subnet to the internet', '<b>NAT gateway</b> or NAT instance'],
  ['Connect a VPC to another VPC', '<b>VPC peering</b>'],
  ['Connect a VPC to an external network', '<b>AWS Site-to-Site VPN</b>, <b>AWS Direct Connect + VPN</b>, <b>AWS VPN CloudHub</b>'],
  ['Connect a VPC to AWS services without leaving the AWS network', '<b>AWS PrivateLink</b> (interface endpoint), <b>VPC gateway endpoint</b>'],
  ['Connect a VPC to many VPCs and external networks', '<b>AWS Transit Gateway</b>']
])}
${H.h('Network address translation (NAT)')}
<p>Challenge: an instance in a <b>private subnet</b> needs the internet (e.g., software updates), but the connection is blocked. Solution: NAT.</p>
${H.h('NAT gateway characteristics')}
${H.ul(['AWS managed service', 'Built-in redundancy <b>within an Availability Zone</b>', 'Requires an <b>Elastic IP address</b>', 'Supports TCP, UDP and ICMP'])}
${H.steps(['Specify the <b>public subnet</b> where the gateway will reside and an <b>Elastic IP address</b>.', 'Update the <b>route tables of private subnets</b>: <code>0.0.0.0/0 → NAT-gateway-id</code>.'])}
${H.ex('<b>Module 7 scenario:</b> A military UGV application in a private subnet needs a NAT gateway. What must be specified/updated? ✅ <b>Specify a public subnet</b>, ✅ <b>specify an Elastic IP address</b>, ✅ <b>update the route table</b>.', 'Exam scenario — سيناريو امتحان')}
${H.ar('السيرفر في <span class="en">Private subnet</span> ما يقدر يطلع للإنترنت. الحل <b>NAT gateway</b>: خدمة مُدارة، نحطها في <b>Subnet عامة</b>، تحتاج <b>Elastic IP</b>، وبعدين نعدّل جدول توجيه الـ Subnet الخاصة: <code>0.0.0.0/0 ← NAT gateway</code>. الـ NAT يسمح بالخروج للإنترنت لكن ما يسمح للإنترنت يبدأ اتصال بالسيرفر.')}
`
    },
    {
      id: 'peering',
      title: 'VPC peering',
      body: `
<p>A <b>VPC peering</b> connection routes traffic privately between two VPCs (same or different accounts/Regions). Each VPC’s route table needs an entry pointing the other VPC’s CIDR to the peering connection (<code>pcx-…</code>).</p>
${H.h('Creating a peering connection')}
${H.steps([
  'Owner of the <b>requester</b> VPC sends a connection request.',
  'Owner of the <b>accepter</b> VPC accepts the request.',
  'Both owners add <b>route table entries</b> in both VPCs.',
  'If necessary, adjust <b>security group rules</b>.',
  'If necessary, enable <b>DNS hostname resolution</b>.'
])}
${H.code(`aws ec2 create-vpc-peering-connection --vpc-id vpc-1a2b3c4d --peer-vpc-id vpc-11122233`)}
<p>It can also be defined in CloudFormation as <code>AWS::EC2::VPCPeeringConnection</code> (JSON or YAML).</p>
<p>States: <b>Initiating-request → Pending-acceptance → Provisioning → Active</b>.</p>
${H.h('Limitations')}
${H.ul([
  '<b>No overlapping</b> IP address ranges.',
  '<b>No transitive peering</b>, edge routing, or internet gateway access (A↔B and B↔C does NOT give A↔C).',
  'No NAT routing between VPCs.',
  'No DNS lookup resolution of private IP addresses (by default).',
  'Supports cross-referencing security groups across Regions.'
])}
${H.ar('الـ <b>VPC peering</b> يربط شبكتين مباشرة. الخطوات: طلب ← قبول ← إضافة مسارات في جداول التوجيه للطرفين ← تعديل الـ Security groups. القيود المهمة: <b>لازم النطاقات ما تتداخل</b>، و<b>ما فيه ربط متعدي (No transitive)</b>: لو A مربوطة بـ B و B مربوطة بـ C، فـ A ما توصل لـ C.')}
`
    },
    {
      id: 'vpn-endpoints',
      title: 'VPN, Direct Connect, endpoints and Transit Gateway',
      body: `
${H.tbl(['Option', 'Description'], [
  ['<b>AWS Site-to-Site VPN</b>', 'Encrypted connection over the internet between a <b>customer gateway</b> (your data center) and a <b>virtual private gateway (VGW)</b> on the VPC. Route: <code>192.168.10.0/24 → VGW-id</code>.'],
  ['<b>AWS Direct Connect + VPN</b>', 'Dedicated private Ethernet (WAN) connection from your data center to an AWS Direct Connect location, with a VPN over it.'],
  ['<b>AWS VPN CloudHub</b>', 'Connect multiple customer sites (e.g., New York, Los Angeles, Miami — each with its own ASN) to one VPN gateway; sites can talk to each other too (hub-and-spoke).'],
  ['<b>Interface endpoint (AWS PrivateLink)</b>', 'An ENI in your subnet that privately connects to AWS services, Marketplace services or services in another VPC (behind an NLB).'],
  ['<b>Gateway endpoint</b>', 'A route-table target for <b>Amazon S3</b> and <b>Amazon DynamoDB</b> only; uses service <b>prefix lists</b> (<code>pl-…</code> → <code>vpce-…</code>) and an access policy.'],
  ['<b>AWS Transit Gateway</b>', 'A single gateway connecting <b>thousands of VPCs and on-premises networks</b>; attaches to VPCs and VPNs and supports route propagation.']
])}
${H.ar('• <b>Site-to-Site VPN</b>: اتصال مشفّر عبر الإنترنت بين الشركة والـ VPC.<br>• <b>Direct Connect</b>: خط خاص مباشر لـ AWS (أسرع وأثبت).<br>• <b>VPN CloudHub</b>: يربط عدة فروع ببعض وبالـ VPC.<br>• <b>VPC endpoints</b>: توصل لخدمات AWS بدون ما تطلع للإنترنت — <span class="en">Gateway endpoint</span> لـ <b>S3 و DynamoDB فقط</b>، و <span class="en">Interface endpoint (PrivateLink)</span> لباقي الخدمات.<br>• <b>Transit Gateway</b>: محور مركزي يربط آلاف الشبكات.')}
${H.tip('Gateway endpoints exist only for <b>S3 and DynamoDB</b>. Too many peering connections to manage → <b>Transit Gateway</b>.')}
`
    },
    {
      id: 'security',
      title: 'Layered network defense: security groups vs NACLs',
      body: `
${H.h('Layered defense (outside → in)')}
${H.steps(['VPC route tables', 'Subnet network ACLs (inbound/outbound)', 'EC2 / ENI security groups', 'Third-party host-based protection (OS level)'])}
${H.tbl(['', 'Security group', 'Network ACL'], [
  ['Level', 'Elastic network interface / instance', 'Subnet'],
  ['State', '<b>Stateful</b> — responses automatically allowed', '<b>Stateless</b> — responses must be explicitly allowed'],
  ['Rules', 'Allow rules only', 'Allow <b>and deny</b> rules, numbered, evaluated in order'],
  ['Default', 'Deny all inbound, allow all outbound', 'Default NACL allows all inbound and outbound'],
  ['Typically managed by', 'Application developers', 'Network/security admins (secondary defense)']
])}
${H.ex('mompopcafe security group inbound: HTTP TCP 80, SSH TCP 22, MYSQL/Aurora TCP 3306 (all from 0.0.0.0/0 in the example — too open for production!). Outbound: all traffic to 0.0.0.0/0.')}
${H.h('Bastion host')}
${H.ul([
  'Provides <b>public-subnet-to-private-subnet</b> access — a jump point into the private subnet.',
  '<b>Do not store private keys</b> on it. For Linux use <b>SSH agent forwarding</b>; for Windows decrypt the password in the EC2 console and add the instance to a domain.',
  'Linux: bastion SG allows SSH 22 only from your corporate range (e.g., 17.5.0.0/16); the private instance SG allows SSH 22 only from the bastion’s security group.',
  'Windows: a <b>Remote Desktop Gateway</b> accepts HTTPS <b>443</b> from clients and forwards RDP <b>3389</b> to private instances.'
])}
${H.ar('طبقات الحماية: جداول التوجيه ← <b>NACL</b> على مستوى الـ Subnet ← <b>Security group</b> على مستوى السيرفر ← حماية داخل نظام التشغيل.<br>الفرق المهم: <b>Security group = Stateful</b> (الرد يرجع تلقائي، سماح فقط) و <b>NACL = Stateless</b> (لازم تسمح للرد صراحة، فيها سماح ومنع بترتيب أرقام).<br>الـ <b>Bastion host</b> سيرفر في الـ Subnet العامة نستخدمه كبوابة للدخول على السيرفرات الخاصة، وما نحفظ عليه المفاتيح.')}
${H.tip('Security groups are <b>stateful</b> (ENI level); NACLs are <b>stateless</b> (subnet level). Only NACLs can <b>deny</b>.')}
`
    },
    {
      id: 'troubleshooting',
      title: 'Troubleshooting VPC networks',
      body: `
${H.h('Common checks (always)')}
${H.steps([
  'Verify the instance is <b>running</b> and passed both <b>System Status</b> and <b>Instance Status</b> checks.',
  'Verify the <b>security groups</b> allow the required protocols and ports.',
  'Verify the <b>network ACLs</b> on the subnet allow the traffic (both directions!).',
  'Verify the <b>route table</b> has destination rules pointing to the right targets.'
])}
${H.tbl(['Problem', 'Extra checks'], [
  ['Can’t connect from the internet', 'Correct public IP/DNS? Instance has a public or Elastic IP? Internet gateway attached to the VPC? Route <code>0.0.0.0/0 → IGW</code> in the subnet’s route table?'],
  ['Can’t SSH', 'Port 22 open in the SG; correct user name and private key.'],
  ['NAT not working', 'Route table has a route to the NAT gateway/instance. NAT instance: <b>Source/Dest check disabled</b>, restart it, check its inbound SG rules.'],
  ['Can’t reach a peered VPC', 'Peering request approved? SG allows the other VPC’s CIDR (or its SG ID)? NACLs not blocking external traffic?']
])}
<p><b>VPC Flow Logs</b> capture IP traffic information (accepted/rejected) and can be delivered to S3 or CloudWatch Logs for analysis — used in Activity 7.</p>
${H.ar('عند أي مشكلة شبكة اسأل بالترتيب: هل السيرفر شغال وفحوصاته سليمة؟ هل الـ <span class="en">Security group</span> يسمح؟ هل الـ <span class="en">NACL</span> يسمح بالاتجاهين؟ هل جدول التوجيه صحيح؟ وبعدها الفحوصات الخاصة: IP عام، Internet gateway، المفتاح واسم المستخدم، Source/Dest check للـ NAT، وقبول الـ Peering. و <b>VPC Flow Logs</b> تسجل الحركة المقبولة والمرفوضة.')}
${H.ex('Activity 7 (Mom & Pop): after VPC changes, customers can’t reach the website and SSH is misconfigured. Sophie configures the CLI on the CLI host, enables <b>VPC Flow Logs</b>, troubleshoots access, and downloads/analyzes the flow logs from S3.', 'Project — Activity 7')}
`
    }
  ],

  terms: [
    ['Amazon VPC', 'Logically isolated virtual network in the AWS Cloud.', 'شبكة افتراضية معزولة.'],
    ['CIDR', 'Classless Inter-Domain Routing notation x.x.x.x/n; n = network prefix length.', 'طريقة كتابة نطاقات IP.'],
    ['RFC 1918', 'Private IP ranges: 10.0.0.0/8, 172.16.0.0/12, 192.168.0.0/16.', 'نطاقات IP الخاصة.'],
    ['Subnet', 'IP range within a VPC located in one AZ; public or private based on its route table.', 'جزء من الشبكة داخل AZ واحدة.'],
    ['Route table', 'Rules (destination → target) that direct traffic; includes a local route.', 'جدول يحدد مسار الحركة.'],
    ['Internet gateway', 'VPC component that allows communication with the internet.', 'بوابة الإنترنت للـ VPC.'],
    ['NAT gateway', 'Managed service letting private-subnet instances reach the internet; needs EIP and public subnet.', 'يسمح للسيرفرات الخاصة بالخروج للإنترنت.'],
    ['Elastic network interface', 'Virtual NIC attached to an instance; primary ENI cannot be detached.', 'كرت شبكة افتراضي.'],
    ['VPC peering', 'Private connection between two VPCs; no overlapping CIDRs, no transitive peering.', 'ربط شبكتين VPC.'],
    ['Virtual private gateway', 'AWS side of a Site-to-Site VPN connection.', 'بوابة VPN من جهة AWS.'],
    ['Customer gateway', 'Your side (data center) of a VPN connection.', 'بوابة VPN من جهة الشركة.'],
    ['AWS Direct Connect', 'Dedicated private network connection from your premises to AWS.', 'خط اتصال خاص ومباشر.'],
    ['AWS VPN CloudHub', 'Connects multiple remote sites through one VPN gateway (hub and spoke).', 'ربط عدة فروع عبر VPN.'],
    ['Gateway endpoint', 'Route-table target giving private access to S3 and DynamoDB.', 'وصول خاص لـ S3 و DynamoDB.'],
    ['Interface endpoint (PrivateLink)', 'ENI giving private access to AWS or partner services.', 'وصول خاص للخدمات عبر ENI.'],
    ['AWS Transit Gateway', 'Hub that connects thousands of VPCs and on-premises networks.', 'محور يربط آلاف الشبكات.'],
    ['Security group', 'Stateful firewall at the ENI/instance level; allow rules only.', 'جدار حماية للسيرفر (Stateful).'],
    ['Network ACL', 'Stateless firewall at the subnet level; allow and deny rules.', 'جدار حماية للـ Subnet (Stateless).'],
    ['Bastion host', 'Jump server in a public subnet used to reach private instances.', 'سيرفر بوابة للوصول للسيرفرات الخاصة.'],
    ['VPC Flow Logs', 'Capture information about IP traffic to and from network interfaces.', 'سجلات حركة الشبكة.']
  ],

  summary: [
    'A VPC is a logically isolated network; use RFC 1918, non-overlapping CIDR blocks between /16 and /28.',
    'AWS reserves 5 IP addresses in every subnet.',
    'Subnets live in one AZ; public vs private is determined by the route table (0.0.0.0/0 → IGW).',
    'NAT gateways (in a public subnet, with an EIP) let private instances reach the internet.',
    'VPC peering: no overlapping CIDRs, no transitive peering. Transit Gateway scales to thousands of VPCs.',
    'External connectivity: Site-to-Site VPN, Direct Connect + VPN, VPN CloudHub. Endpoints: gateway (S3, DynamoDB) and interface (PrivateLink).',
    'Defense layers: route tables, NACLs (stateless, subnet), security groups (stateful, ENI), host protection; bastion hosts for admin access.',
    'Troubleshoot: instance status → SGs → NACLs → route tables, then scenario-specific checks; use VPC Flow Logs.'
  ],
  summaryAr: 'الخلاصة: الـ <span class="en">VPC</span> شبكة معزولة بنطاق /16 إلى /28، والـ Subnet تكون عامة أو خاصة حسب جدول التوجيه. <span class="en">NAT gateway</span> للخروج من الشبكة الخاصة، و <span class="en">Peering</span> بدون تداخل وبدون تعدي، و <span class="en">VPN/Direct Connect</span> للشركة، و <span class="en">Endpoints</span> للخدمات بدون إنترنت. الحماية: <span class="en">NACL</span> (stateless) و <span class="en">Security group</span> (stateful). وحل المشاكل يبدأ بحالة السيرفر ثم SG ثم NACL ثم جدول التوجيه.',
  keyPoints: [
    'VPC CIDR size: <b>/16 to /28</b>; <b>5 reserved</b> IPs per subnet.',
    'Public subnet = route <b>0.0.0.0/0 → internet gateway</b>.',
    'NAT gateway needs a <b>public subnet + Elastic IP</b>, then update private route tables.',
    'Peering: <b>no overlapping CIDRs, no transitive peering</b>.',
    'Security groups = <b>stateful</b> (ENI); NACLs = <b>stateless</b> (subnet), can deny.',
    'Gateway endpoints only for <b>S3 and DynamoDB</b>.',
    'NAT instance → disable <b>Source/Dest check</b>.'
  ],

  mcq: [
    { q: 'What is the allowed CIDR block size range for an Amazon VPC?', o: ['/8 to /16', '/16 to /28', '/24 to /32', '/0 to /32'], a: 1, e: 'In a VPC you can define networks between /16 and /28.' },
    { q: 'How many IP addresses does AWS reserve in each subnet?', o: ['2', '3', '5', '10'], a: 2, e: 'Network address, router (.1), DNS (.2), future use (.3), and broadcast (last).' },
    { q: 'How many addresses are in a /24 block?', o: ['16', '32', '256', '65,536'], a: 2, e: '2^(32−24) = 256 addresses.' },
    { q: 'What makes a subnet "public"?', o: ['It has a NAT gateway inside', 'Its route table has a route 0.0.0.0/0 to an internet gateway', 'All instances have private IPs', 'It uses a /16 CIDR'], a: 1, e: 'Subnets are public or private based on their route table.' },
    { q: 'Which is required when creating a NAT gateway?', o: ['A private subnet and a key pair', 'A public subnet and an Elastic IP address', 'A VPN connection', 'A bastion host'], a: 1, e: 'Specify the public subnet and an Elastic IP, then update the private route tables.' },
    { q: 'VPC A is peered with B, and B is peered with C. Can A reach C through B?', o: ['Yes, automatically', 'Only with a NAT gateway', 'No — transitive peering is not supported', 'Only in the same Region'], a: 2, e: 'VPC peering does not support transitive routing.' },
    { q: 'Which statement about security groups and NACLs is correct?', o: ['Security groups are stateless; NACLs are stateful', 'Security groups are stateful; NACLs are stateless', 'Both are stateful', 'Both are stateless'], a: 1, e: 'Security groups (ENI level) are stateful; NACLs (subnet level) are stateless.' },
    { q: 'You must explicitly DENY traffic from a specific IP range to a subnet. What do you use?', o: ['Security group', 'Network ACL', 'Route table', 'Internet gateway'], a: 1, e: 'Only NACLs support deny rules; security groups only allow.' },
    { q: 'Which services can use a VPC gateway endpoint?', o: ['EC2 and RDS', 'S3 and DynamoDB', 'Lambda and SNS', 'All AWS services'], a: 1, e: 'Gateway endpoints are only for Amazon S3 and DynamoDB; other services use interface endpoints (PrivateLink).' },
    { q: 'A company needs to connect thousands of VPCs and on-premises networks through one hub. Which service?', o: ['VPC peering', 'AWS Transit Gateway', 'NAT gateway', 'Internet gateway'], a: 1, e: 'Transit Gateway connects thousands of VPCs and on-premises networks.' },
    { q: 'Which connects multiple branch offices to each other and to a VPC using one VPN gateway?', o: ['AWS VPN CloudHub', 'VPC peering', 'Gateway endpoint', 'Elastic IP'], a: 0, e: 'VPN CloudHub provides hub-and-spoke connectivity between multiple sites.' },
    { q: 'A NAT instance is not forwarding traffic. Which setting should you check?', o: ['Termination protection', 'Source/destination check is disabled', 'Detailed monitoring', 'Hibernation'], a: 1, e: 'NAT instances need the Source/Dest check disabled.' },
    { q: 'What is the CIDR of the default VPC?', o: ['10.0.0.0/16', '192.168.0.0/16', '172.31.0.0/16', '172.16.0.0/12'], a: 2, e: 'The default VPC uses 172.31.0.0/16 with a public subnet in each AZ.' },
    { q: 'What is the best practice for accessing a private Linux instance through a bastion host?', o: ['Store the private key on the bastion', 'Use SSH agent forwarding', 'Open port 22 to 0.0.0.0/0 on the private instance', 'Use the root password'], a: 1, e: 'Do not store private keys on the bastion; use SSH agent forwarding.' }
  ],

  tf: [
    { q: 'The primary elastic network interface of an instance can be detached.', a: false, e: 'The primary ENI cannot be detached; additional ENIs can.' },
    { q: 'Instances in a custom VPC automatically receive public IP addresses.', a: false, e: 'Only the default VPC auto-assigns public IPs; for custom VPCs change the setting.' },
    { q: 'The default network ACL allows all inbound and outbound traffic.', a: true, e: 'The default NACL allows all traffic; custom NACLs deny all by default.' },
    { q: 'Security groups by default deny all inbound and allow all outbound traffic.', a: true, e: 'That is the default security group behavior.' },
    { q: 'VPC peering is possible between VPCs with overlapping CIDR blocks.', a: false, e: 'Overlapping IP ranges are not allowed.' },
    { q: 'A NAT gateway has built-in redundancy within an Availability Zone.', a: true, e: 'For multi-AZ redundancy, create a NAT gateway per AZ.' },
    { q: 'The maximum number of ENIs on an instance depends on the instance type.', a: true, e: 'The slide answer: it depends on the instance class/type.' },
    { q: 'NACLs are applied at the elastic network interface level.', a: false, e: 'NACLs apply at the subnet level; security groups at the ENI level.' }
  ],

  practice: [
    { q: 'What address range does 10.50.1.0/27 cover and how many addresses?', a: '10.50.1.0 – 10.50.1.31, 32 addresses (2^5).' },
    { q: 'List the reserved addresses in 10.0.0.0/24.', a: '10.0.0.0 network, .1 VPC router, .2 DNS, .3 future use, .255 broadcast.' },
    { q: 'Give the steps to let a private EC2 instance download updates from the internet.', a: 'Create a NAT gateway in a public subnet with an Elastic IP; add <code>0.0.0.0/0 → NAT gateway</code> to the private subnet’s route table; make sure SGs/NACLs allow the traffic.' },
    { q: 'Compare security groups and network ACLs (level, state, rules, defaults).', a: 'SG: ENI level, stateful, allow only, default deny inbound/allow outbound. NACL: subnet level, stateless, allow & deny numbered rules, default NACL allows all.' },
    { q: 'You cannot reach your web server from the internet. List what you check.', a: 'Instance running & status checks; SG allows port 80/443; NACL allows inbound and return traffic; correct public IP/DNS; instance has a public/Elastic IP; IGW attached; route 0.0.0.0/0 → IGW.' },
    { q: 'What are the five steps to create a VPC peering connection?', a: 'Requester sends request; accepter accepts; both add route entries; adjust security groups; enable DNS hostname resolution if needed.' }
  ]
});
