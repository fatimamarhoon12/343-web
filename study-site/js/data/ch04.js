/* Module 4: Computing (Scaling and Name Resolution) */
CHAPTERS.push({
  id: 4,
  short: 'Scaling & Name Resolution',
  title: 'Computing (Scaling and Name Resolution)',
  titleAr: 'التوسّع التلقائي وتحليل الأسماء (ELB · Auto Scaling · Route 53)',
  icon: '⚖️',
  color: '#10b981',
  objectives: [
    'Describe Elastic Load Balancing (ELB) features and differentiate the load balancer types.',
    'Describe Amazon EC2 Auto Scaling and launch configurations/templates.',
    'Use EC2 Auto Scaling policies and avoid thrashing.',
    'Describe Amazon Route 53 features and routing options.',
    'Configure failover routing.'
  ],
  overview: 'Buying hardware for peak demand creates waste. This module shows how three services work together to scale on demand: Elastic Load Balancing spreads traffic, EC2 Auto Scaling adds or removes instances, and Amazon Route 53 resolves names and routes users across Regions.',
  overviewAr: 'شراء أجهزة تكفي وقت الذروة يعني هدر في باقي الوقت. في هذا الفصل نتعلم ثلاث خدمات تشتغل مع بعض: <span class="en">ELB</span> يوزع الطلبات، <span class="en">Auto Scaling</span> يزيد وينقص السيرفرات حسب الحاجة، و <span class="en">Route 53</span> يحوّل أسماء النطاقات لعناوين ويوجّه المستخدمين.',

  sections: [
    {
      id: 'scaling-overview',
      title: 'Scaling on demand: why and how',
      body: `
<p>Buying hardware to meet short-term demand creates waste: hardware is <b>idle during off-peak periods</b> and <b>constrained during peaks</b>. In AWS you can:</p>
${H.cards([
  ['Scale out', 'Add instances during spikes.'],
  ['Scale in', 'Remove instances during off-peak.'],
  ['Self-heal', 'Replace unhealthy instances.'],
  ['Save', 'Pay only for what you use.']
])}
<p>The components: <b>Amazon Route 53</b> (DNS) → <b>Elastic Load Balancing</b> → an <b>Auto Scaling group</b> of instances.</p>
${H.ar('بدل ما نشتري أجهزة كثيرة تبقى فاضية أغلب الوقت، نخلي <span class="en">AWS</span> تزيد السيرفرات وقت الضغط <span class="en">(Scale out)</span> وتنقصها وقت الهدوء <span class="en">(Scale in)</span> وتستبدل السيرفرات المعطلة، وندفع فقط على اللي نستخدمه.')}
`
    },
    {
      id: 'elb-types',
      title: 'Elastic Load Balancing and the 3 load balancer types',
      body: `
<p><b>Elastic Load Balancing (ELB)</b> is a managed load balancing service that distributes incoming application traffic across multiple <b>EC2 instances, containers, and IP addresses</b>.</p>
${H.h('ELB features')}
${H.ul(['High availability (HA)', 'Health checks', 'Security features', 'Transport Layer Security (TLS) termination', 'Layer 4 or Layer 7 load balancing', 'Operational monitoring'])}
${H.tbl(['Type', 'Layer', 'Traffic', 'Key points'], [
  ['<b>Application Load Balancer (ALB)</b>', 'Layer 7 (application)', 'HTTP, HTTPS', 'Advanced routing of HTTP/HTTPS (path/host-based); supports WebSocket and HTTP/2; flexible application management.'],
  ['<b>Network Load Balancer (NLB)</b>', 'Layer 4 (connection)', 'TCP, UDP', '<b>Extreme performance</b>; supports <b>static IP address</b>.'],
  ['<b>Classic Load Balancer (CLB)</b>', 'Both request & connection level', 'HTTP, HTTPS, TCP', '<b>Previous generation</b>; for applications on the EC2-Classic network.']
])}
${H.ar('الـ <span class="en">ELB</span> يوزع الطلبات على عدة سيرفرات ويتأكد إنها سليمة <span class="en">(Health checks)</span>. أنواعه:<br>• <b>ALB</b>: الطبقة 7، لـ <span class="en">HTTP/HTTPS</span>، يقدر يوجّه حسب المسار مثل <code>/orders</code> و <code>/images</code>.<br>• <b>NLB</b>: الطبقة 4، لـ <span class="en">TCP/UDP</span>، أداء عالي جداً و <span class="en">IP</span> ثابت.<br>• <b>CLB</b>: الجيل القديم.')}
${H.ex('<b>Module 4 scenario:</b> A floral warehouse with an online ordering system needs to grow while meeting compliance. Which load balancer gives the most benefit? ✅ <b>Application Load Balancer</b> — advanced HTTP/HTTPS routing for the web ordering system. (Classic is previous generation; “Elastic” is the service name, not a type.)', 'Exam scenario — سيناريو امتحان')}
`
    },
    {
      id: 'elb-components',
      title: 'Listeners, rules, target groups and health checks',
      body: `
${H.h('Listeners')}
${H.ul([
  'A process that defines the <b>port and protocol</b> the load balancer listens on.',
  'Each load balancer needs <b>at least one listener</b>; up to <b>50 listeners</b> per load balancer.',
  '<b>Routing rules</b> are defined on listeners. Each rule specifies a <b>target group, condition, and priority</b>.'
])}
${H.h('Target groups')}
${H.ul([
  'A group of registered targets — <b>EC2 instances</b> or <b>ECS container instances</b>.',
  'A single target can be registered with <b>multiple target groups</b>.',
  '<b>Health checks</b> are configured per target group.'
])}
${H.ex('<code>www.example.com</code> uses one ALB across Availability Zones A and B. Rules send <code>/orders</code> to the Orders target group, <code>/images</code> to the Images group and <code>/registration</code> to the Reg group.')}
${H.h('Create an ALB with the AWS CLI')}
${H.code(`# 1. Load balancer — two subnets from DIFFERENT Availability Zones
aws elbv2 create-load-balancer --name my-load-balancer \\
  --subnets subnet-12345678 subnet-23456789 --security-groups sg-12345678

# 2. Target group — in the VPC where the instances run
aws elbv2 create-target-group --name my-targets --protocol HTTP --port 80 --vpc-id vpc-12345678

# 3. Register instances
aws elbv2 register-targets --target-group-arn targetgroup-arn --targets Id=i-12345678 Id=i-23456789

# 4. Listener with a default rule that forwards to the target group
aws elbv2 create-listener --load-balancer-arn loadbalancer-arn --protocol HTTP --port 80 \\
  --default-actions Type=forward,TargetGroupArn=targetgroup-arn

# 5. (Optional) verify target health
aws elbv2 describe-target-health --target-group-arn targetgroup-arn`)}
${H.ar('• <b>Listener</b>: يحدد المنفذ والبروتوكول (مثلاً HTTP:80). لازم واحد على الأقل وحتى 50.<br>• <b>Rule</b>: قاعدة فيها شرط وأولوية ومجموعة هدف.<br>• <b>Target group</b>: مجموعة السيرفرات اللي تستقبل الطلبات، ولها <span class="en">Health check</span>.<br>خطوات الإنشاء: <span class="en">Load balancer</span> (بـ subnet في AZ مختلفة) ← <span class="en">Target group</span> ← تسجيل السيرفرات ← <span class="en">Listener</span> ← فحص الصحة.')}
`
    },
    {
      id: 'asg',
      title: 'Amazon EC2 Auto Scaling: the three parts',
      body: `
<p><b>EC2 Auto Scaling</b> automatically launches or terminates instances based on <b>health status checks</b>, <b>user-defined policies driven by Amazon CloudWatch</b>, <b>schedules</b>, other criteria (programmatically), or <b>manually</b> using <code>set-desired-capacity</code>. Scale out to meet demand, scale in to reduce costs.</p>
${H.tbl(['Part', 'What it defines'], [
  ['<b>Launch configuration / launch template</b>', '<i>What</i> to launch: AMI, instance type, security group, key pair, storage, IAM role, user data. Only one active launch configuration at a time.'],
  ['<b>Auto Scaling group</b>', '<i>Where</i> and <i>how many</i>: a logical group of instances that scales between <b>minimum, desired (optional) and maximum</b>; optional ELB integration; health checks keep the group size; instances balanced across AZs.'],
  ['<b>Scaling policy</b>', '<i>When</i> and <i>how much</i>: triggered by CloudWatch alarms, health check failure, schedule, or manually. Adjustment types: <b>ChangeInCapacity</b> (+/-#), <b>ExactCapacity</b> (#), <b>ChangeInPercent</b> (+/-%). Cooldown period (simple scaling) and warmup period (step scaling).']
])}
${H.h('Instance health')}
${H.ul([
  'Auto Scaling maintains a health state and <b>terminates instances marked unhealthy</b> (then replaces them).',
  'Uses <b>EC2 instance status checks</b> by default; behind a load balancer you can also use <b>ELB health checks</b>.',
  'External scripts can trigger recycling: <code>aws autoscaling set-instance-health</code>.'
])}
${H.h('Steady-state group')}
<p>Set <b>min = max = desired = 1</b>. The instance is recreated automatically if it becomes unhealthy or the AZ fails (there is still some downtime while it recycles). Use case: a steady-state <b>NAT server in each AZ</b>.</p>
${H.ar('الـ <span class="en">Auto Scaling</span> له 3 أجزاء:<br>1. <b>Launch template/configuration</b>: "وش أشغّل؟" (AMI، النوع، المفتاح، الـ Security group، User data...).<br>2. <b>Auto Scaling group</b>: "كم وفين؟" (أقل عدد، العدد المطلوب، أكبر عدد، وتوزيع على الـ AZs).<br>3. <b>Scaling policy</b>: "متى وكم؟" (حسب إنذارات CloudWatch، أو جدول، أو يدوي).<br>ولو تبغى سيرفر واحد دائماً شغال ويرجع لو تعطل: خلي <span class="en">min = max = desired = 1</span>.')}
`
    },
    {
      id: 'termination',
      title: 'Termination policies',
      body: `
<p>The termination policy decides <b>which instance is terminated when scaling in</b>. First, Auto Scaling picks the <b>Availability Zone with the largest number of instances</b>; multiple policies are evaluated in the order listed.</p>
${H.tbl(['Policy', 'Description'], [
  ['<b>OldestInstance</b>', 'Selects the longest-running instance.'],
  ['<b>NewestInstance</b>', 'Selects the shortest-running instance.'],
  ['<b>OldestLaunchConfiguration</b>', 'Terminates the instance with the oldest launch configuration (part of the default).'],
  ['<b>ClosestToNextInstanceHour</b>', 'Terminates the instance closest to the next billable hour (part of the default).']
])}
${H.h('Lifecycle hooks')}
<p>Lifecycle hooks pause an instance during scale-out or scale-in so you can act on it:</p>
${H.tbl(['Event', 'Auto Scaling action', 'Your action (hook)', 'Then'], [
  ['Scale out', 'Launch the instance, send notification', 'Act on the instance (e.g., install software)', 'Add it to the group'],
  ['Scale in', 'Remove the instance from the group, send notification', 'Act on the instance (e.g., retrieve logs)', 'Terminate it']
])}
${H.ar('عند تقليل السيرفرات، أول شي يختار الـ <span class="en">AZ</span> اللي فيها أكثر عدد سيرفرات، وبعدين يطبق السياسة (الأقدم، الأحدث، أقدم إعدادات، أو الأقرب لساعة الفوترة القادمة).<br>الـ <b>Lifecycle hooks</b> تخلينا نسوي شي قبل ما يدخل السيرفر الخدمة (تثبيت برامج) أو قبل ما ينحذف (سحب الـ logs).')}
`
    },
    {
      id: 'scaling-types',
      title: 'Scheduled, dynamic and predictive scaling',
      body: `
${H.tbl(['Type', 'How it works', 'Use when'], [
  ['<b>Scheduled</b>', 'Scale at specific times.', 'Predictable load changes (e.g., weekly traffic pattern).'],
  ['<b>Dynamic — Target tracking</b>', 'Keep a metric at a target value (like a thermostat), e.g., average CPU = 50%.', 'Simple, hands-off scaling.'],
  ['<b>Dynamic — Step scaling</b>', 'Scaling adjustments vary with the <b>size of the alarm breach</b>; uses instance warmup.', 'Different responses for small vs big spikes.'],
  ['<b>Dynamic — Simple scaling</b>', 'A <b>single</b> scaling adjustment per alarm; uses a cooldown period.', 'Basic cases.'],
  ['<b>Predictive</b>', 'Machine learning <b>forecasts load</b> and <b>schedules minimum capacity</b> in advance. Needs ≥1 day of history; forecasts the next 48 h, re-evaluated every 24 h.', 'Applications with periodic spikes; combine with dynamic target tracking.']
])}
${H.h('Avoid thrashing')}
<p><b>Thrashing</b> = instances being added and removed in quick succession. Avoid it with:</p>
${H.ul([
  '<b>Alarm sustain period</b> — e.g., CPU &gt; 90% <i>for 10 minutes</i>.',
  '<b>Cooldown period</b> — after scaling, suspend further scaling for a while (e.g., 5 minutes). Used for <b>simple scaling</b>.',
  '<b>Instance warmup period</b> — seconds a new instance needs to warm up before it counts toward metrics (e.g., 5 minutes). Used for <b>step scaling</b>.'
])}
${H.ar('أنواع التوسّع:<br>• <b>Scheduled</b>: حسب الوقت (نعرف إن الضغط كل يوم أحد مثلاً).<br>• <b>Target tracking</b>: مثل المكيّف — تحدد قيمة (CPU = 50%) وهو يضبط.<br>• <b>Step</b>: يزيد أكثر كل ما كان الارتفاع أكبر.<br>• <b>Simple</b>: تعديل واحد لكل إنذار.<br>• <b>Predictive</b>: يتنبأ بالضغط بالذكاء الاصطناعي ويجهز السيرفرات مقدماً.<br>عشان نتجنب الـ <b>Thrashing</b> (زيادة ونقص بسرعة) نستخدم مدة استمرار للإنذار، و <span class="en">Cooldown</span> للـ Simple، و <span class="en">Warmup</span> للـ Step.')}
${H.tip('<b>Cooldown → simple scaling</b>. <b>Warmup → step scaling</b>. This pairing is a common exam question.')}
`
    },
    {
      id: 'challenge',
      title: 'Auto Scaling prediction challenge (worked example)',
      body: `
<p>Step scaling alarms (start with <b>10 instances</b>, warmup = 5 minutes, min 5 / max 20). Each condition lasts more than 2 minutes:</p>
${H.ul([
  'Scale-in: remove <b>1</b> when 20% &lt; CPU &lt; 40% · remove <b>2</b> when 0% &lt; CPU &lt; 20%',
  'Scale-out: add <b>1</b> when 60% &lt; CPU &lt; 80% · add <b>2</b> when 80% &lt; CPU &lt; 100%'
])}
${H.tbl(['#', 'Condition', 'Result', 'Why'], [
  ['1', 'CPU 63–70%', '<b>+1</b> (→ 11)', 'Add-one alarm. New instance does not count until its 5-min warmup ends.'],
  ['2', 'Still 60–80%, 2 min later', '<b>+0</b>', 'Alarm fires again but the instance is still warming up, so nothing new is added.'],
  ['3', 'CPU 85% (&lt; 5 min after #1)', '<b>+1</b> (→ 12)', 'Add-two policy triggers; one instance is already warming up, so only <b>one</b> more is launched.'],
  ['4', 'CPU ~53%', '<b>0</b>', 'Between 40% and 60% → no alarm.'],
  ['5', 'CPU steady 32%', '<b>−1</b> (→ 11)', 'Remove-one alarm.'],
  ['6', 'CPU ~17%', '<b>−2</b> (→ 9)', 'Remove-two alarm.']
])}
${H.ar('الفكرة المهمة: <b>السيرفر اللي في فترة الـ Warmup يُحسب ضمن الزيادة</b>، فلو جا إنذار ثاني أثناء التسخين ما يضيف سيرفر جديد. ولو جا إنذار أكبر (+2) وواحد يتسخن أصلاً، يضيف <b>الفرق فقط (+1)</b>.')}
`
    },
    {
      id: 'route53',
      title: 'Amazon Route 53 and routing policies',
      body: `
<p><b>Amazon Route 53</b> is a scalable <b>Domain Name System (DNS)</b> web service. It can <b>register or transfer domain names</b>, <b>resolve domain names to IP addresses</b>, route requests based on latency, health checks, weights, etc., distribute traffic across Regions, and support high availability and lower latency. It can route to AWS resources in different Regions and to on-premises resources.</p>
${H.h('Associating a DNS name with a load balancer')}
${H.ul([
  'AWS assigns a default hostname, e.g. <code>web-app.us-west-2.elb.amazonaws.com</code>.',
  'Use your own name with an <b>alias resource record set</b> (or a CNAME record): <code>example.com ALIAS web-app.us-west-2.elb.amazonaws.com</code>.'
])}
${H.h('The seven routing policies')}
${H.tbl(['Policy', 'Routes traffic based on…'], [
  ['<b>Simple</b>', 'A single resource (one record).'],
  ['<b>Weighted</b>', 'Assigned weights/percentages — e.g., <b>blue/green deployment</b> shifting 100/0 → 95/5 → 0/100.'],
  ['<b>Latency</b> (LBR)', 'The Region with the <b>fastest response</b> (lowest latency) for the user.'],
  ['<b>Failover</b>', 'Health checks: send traffic to the primary; if unhealthy, to the secondary (active-passive).'],
  ['<b>Geolocation</b>', 'The <b>location of the DNS query</b> (country/continent of the user).'],
  ['<b>Geoproximity</b>', 'The physical location of users and resources (AWS Region or latitude/longitude), with optional bias — traffic flow.'],
  ['<b>Multivalue answer</b>', 'Returns several healthy records chosen at random.']
])}
${H.ex('Blue/green deployment: Route 53 <b>weighted routing</b> sends 100% to the existing (blue) system, then 95/5, and eventually 0/100 to the new (green) system — gradually and with easy rollback.')}
${H.h('Testing scalability')}
<p>Find problems early by simulating traffic with load testing tools such as <b>The Grinder</b>, <b>Apache JMeter</b>, and <b>Bees with Machine Guns</b> (EC2-specific).</p>
${H.ar('الـ <span class="en">Route 53</span> هو خدمة <span class="en">DNS</span>: يسجّل النطاقات ويحوّل الاسم لعنوان IP ويوجّه المستخدمين. السياسات السبع: <b>Simple</b> (مورد واحد)، <b>Weighted</b> (نِسب، مفيد للـ blue/green)، <b>Latency</b> (الأسرع)، <b>Failover</b> (أساسي واحتياطي حسب الـ Health check)، <b>Geolocation</b> (حسب بلد المستخدم)، <b>Geoproximity</b> (حسب المسافة الفعلية)، <b>Multivalue</b> (عدة إجابات سليمة).')}
${H.ex('Mom & Pop opens a second store in Virginia and wants global website presence. To route users to the closest location they <b>create a Route 53 hosted zone</b>, <b>create a record set</b>, and use a <b>geolocation routing policy</b>. The slides’ answer to “route based on the physical location of the client user” is <b>geoproximity</b>. Activity 4 configures <b>failover routing</b>.', 'Project — Activity 4')}
`
    }
  ],

  terms: [
    ['Elastic Load Balancing (ELB)', 'Managed service that distributes traffic across EC2 instances, containers and IP addresses.', 'خدمة توزيع الأحمال على عدة سيرفرات.'],
    ['Application Load Balancer', 'Layer 7 load balancer for HTTP/HTTPS with advanced (path/host) routing, WebSocket and HTTP/2.', 'موزع أحمال للطبقة 7 (HTTP).'],
    ['Network Load Balancer', 'Layer 4 load balancer for TCP/UDP with extreme performance and static IP.', 'موزع أحمال للطبقة 4 بأداء عالي.'],
    ['Classic Load Balancer', 'Previous-generation load balancer for EC2-Classic (HTTP, HTTPS, TCP).', 'الجيل القديم من موزعات الأحمال.'],
    ['Listener', 'Process that checks for connection requests on a protocol and port; at least 1, up to 50.', 'يستقبل الطلبات على منفذ وبروتوكول.'],
    ['Target group', 'Group of registered targets (EC2 / ECS) that receive traffic; has health checks.', 'مجموعة السيرفرات المستهدفة.'],
    ['Health check', 'Test that determines whether a target is healthy and should receive traffic.', 'فحص سلامة السيرفر.'],
    ['Launch template', 'Defines what to launch (AMI, type, key pair, SG, storage, IAM role, user data).', 'قالب إعدادات الإطلاق.'],
    ['Auto Scaling group', 'Logical group of instances scaled between min, desired and max across AZs.', 'مجموعة سيرفرات تتوسع تلقائياً.'],
    ['Scaling policy', 'Parameters for a scaling action — when and by how much.', 'سياسة تحدد متى وكم نزيد أو ننقص.'],
    ['Target tracking scaling', 'Keeps a metric at a target value (like a thermostat).', 'يحافظ على قيمة مستهدفة.'],
    ['Step scaling', 'Adjustments depend on the size of the alarm breach; uses warmup.', 'زيادات متدرجة حسب حجم الارتفاع.'],
    ['Simple scaling', 'One adjustment per alarm; uses cooldown.', 'تعديل واحد لكل إنذار.'],
    ['Predictive scaling', 'ML forecasts load and schedules minimum capacity ahead of time.', 'توسع تنبؤي بالذكاء الاصطناعي.'],
    ['Cooldown period', 'Time after a scaling activity during which further scaling is suspended (simple scaling).', 'فترة انتظار بعد التوسع.'],
    ['Warmup period', 'Time a new instance needs before it counts toward metrics (step scaling).', 'فترة تسخين السيرفر الجديد.'],
    ['Thrashing', 'Adding and removing instances in rapid succession.', 'زيادة ونقص متكرر وسريع.'],
    ['Termination policy', 'Rules deciding which instance to terminate on scale-in.', 'سياسة اختيار السيرفر المحذوف.'],
    ['Lifecycle hook', 'Pauses an instance during launch/termination so you can act on it.', 'إيقاف مؤقت لتنفيذ مهام عند الإضافة أو الحذف.'],
    ['Amazon Route 53', 'Scalable DNS service: domain registration, name resolution and routing policies.', 'خدمة DNS لتسجيل وتوجيه النطاقات.'],
    ['Alias record', 'Route 53 record that maps a name to an AWS resource such as an ELB or S3 website.', 'سجل يربط الاسم بمورد AWS.'],
    ['Blue/green deployment', 'Shifting traffic gradually from the old (blue) to the new (green) environment, e.g. with weighted routing.', 'نقل الحركة تدريجياً من القديم للجديد.']
  ],

  summary: [
    'Scaling on demand avoids idle hardware and constrained peaks; you pay only for what you use.',
    'ELB distributes traffic; types: ALB (Layer 7, HTTP/HTTPS), NLB (Layer 4, TCP/UDP, static IP), CLB (previous generation).',
    'Listeners (1–50) check for requests and forward them via rules (target group, condition, priority) to target groups with health checks.',
    'EC2 Auto Scaling = launch configuration/template + Auto Scaling group (min/desired/max) + scaling policies.',
    'Scaling can be scheduled, dynamic (target tracking, step, simple), or predictive.',
    'Avoid thrashing with sustained alarms, cooldowns (simple) and warmup (step).',
    'Termination policies pick the AZ with most instances first; lifecycle hooks let you act on instances during scale events.',
    'Route 53: DNS, domain registration, 7 routing policies (simple, weighted, latency, failover, geolocation, geoproximity, multivalue).'
  ],
  summaryAr: 'الخلاصة: <span class="en">ELB</span> يوزع الحمل (ALB للطبقة 7، NLB للطبقة 4، CLB قديم). <span class="en">Auto Scaling</span> فيه 3 أجزاء (قالب الإطلاق، المجموعة، السياسة) وأنواع توسع مجدول وديناميكي وتنبؤي، ونتجنب الـ <span class="en">Thrashing</span> بالـ <span class="en">Cooldown</span> والـ <span class="en">Warmup</span>. و <span class="en">Route 53</span> خدمة DNS فيها 7 سياسات توجيه.',
  keyPoints: [
    'ALB = Layer 7 (HTTP/HTTPS, path routing); NLB = Layer 4 (TCP/UDP, static IP, extreme performance).',
    'create-load-balancer needs <b>two subnets in different AZs</b>.',
    'Auto Scaling parts: <b>launch template + ASG + scaling policy</b>.',
    'Steady-state group: min = max = desired = 1.',
    'Cooldown ↔ simple scaling; warmup ↔ step scaling.',
    'Weighted routing → blue/green; latency routing → fastest Region; failover → active/passive with health checks.',
    'Geolocation = where the DNS query comes from; geoproximity = physical location of users and resources.'
  ],

  mcq: [
    { q: 'Which load balancer operates at Layer 7 and routes HTTP/HTTPS traffic based on the URL path?', o: ['Network Load Balancer', 'Application Load Balancer', 'Classic Load Balancer', 'Gateway VPC endpoint'], a: 1, e: 'ALB operates at the application layer (Layer 7) with advanced HTTP/HTTPS routing.' },
    { q: 'Which load balancer is best for extreme performance with TCP/UDP traffic and a static IP?', o: ['Application Load Balancer', 'Classic Load Balancer', 'Network Load Balancer', 'Route 53'], a: 2, e: 'NLB works at Layer 4 (connection level), supports TCP/UDP and static IP addresses.' },
    { q: 'What is the maximum number of listeners on a load balancer?', o: ['1', '10', '50', 'Unlimited'], a: 2, e: 'Each load balancer needs at least one listener and can have up to 50.' },
    { q: 'Which are the three parts of EC2 Auto Scaling?', o: ['AMI, snapshot, volume', 'Launch configuration/template, Auto Scaling group, scaling policy', 'Listener, rule, target group', 'VPC, subnet, route table'], a: 1, e: 'Auto Scaling consists of a launch configuration/template (what), the group (where/how many) and scaling policies (when/how much).' },
    { q: 'Which scaling policy keeps a metric such as average CPU at a target value, like a thermostat?', o: ['Simple scaling', 'Step scaling', 'Target tracking scaling', 'Scheduled scaling'], a: 2, e: 'Target tracking adjusts capacity to keep the chosen metric at the target value.' },
    { q: 'The cooldown period is used with which type of scaling policy?', o: ['Simple scaling', 'Step scaling', 'Target tracking', 'Predictive scaling'], a: 0, e: 'Cooldown is used for simple scaling; step scaling uses instance warmup.' },
    { q: 'You want exactly one NAT instance per AZ that is automatically replaced if it fails. How do you configure the Auto Scaling group?', o: ['min 0, max 1, desired 0', 'min 1, max 1, desired 1', 'min 1, max 10, desired 5', 'min 2, max 2, desired 1'], a: 1, e: 'A steady-state group uses the same min, max and desired values (1).' },
    { q: 'When scaling in, what does Auto Scaling consider FIRST by default?', o: ['The newest instance', 'The AZ with the largest number of instances', 'The instance with the highest CPU', 'A random instance'], a: 1, e: 'The termination policy first selects the AZ with the most instances, then applies the policies in order.' },
    { q: 'Which Route 53 routing policy is used for a blue/green deployment that gradually shifts traffic?', o: ['Simple', 'Weighted', 'Geolocation', 'Multivalue answer'], a: 1, e: 'Weighted routing assigns percentages, e.g., 95/5 then 0/100, to move traffic from blue to green.' },
    { q: 'Which routing policy sends users to the AWS Region with the fastest response?', o: ['Latency-based routing', 'Failover routing', 'Simple routing', 'Weighted routing'], a: 0, e: 'Latency-based routing (LBR) routes users to the Region with the lowest latency.' },
    { q: 'Which routing policy uses health checks to send traffic to a secondary resource when the primary is unhealthy?', o: ['Geoproximity', 'Failover', 'Weighted', 'Latency'], a: 1, e: 'Failover routing is active-passive based on health checks.' },
    { q: 'A floral warehouse with an online ordering web system needs a load balancer. Which provides the most benefit?', o: ['Application', 'Classic', 'Elastic', 'None of the above'], a: 0, e: 'An Application Load Balancer best serves HTTP/HTTPS web applications; Classic is previous generation, and "Elastic" is the service, not a type.' },
    { q: 'At 10 instances, the +1 alarm fired and an instance is warming up (5-minute warmup). CPU now hits 85%, triggering the +2 step. How many NEW instances launch?', o: ['0', '1', '2', '3'], a: 1, e: 'The warming instance counts toward the adjustment, so only the difference (1) is launched.' },
    { q: 'When creating an ALB with the CLI, what must you specify for subnets?', o: ['One public subnet', 'Two subnets in the same AZ', 'Two subnets from different Availability Zones', 'All subnets in the Region'], a: 2, e: 'You must specify two subnets that are not in the same Availability Zone.' }
  ],

  tf: [
    { q: 'The Classic Load Balancer is the previous-generation load balancer.', a: true, e: 'CLB is previous generation, mainly for EC2-Classic.' },
    { q: 'A single target can be registered with multiple target groups.', a: true, e: 'Targets can have multiple target group registrations.' },
    { q: 'EC2 Auto Scaling uses ELB health checks by default.', a: false, e: 'By default it uses EC2 status checks; ELB checks can be enabled when behind a load balancer.' },
    { q: 'Predictive scaling uses machine learning to forecast load and schedule minimum capacity.', a: true, e: 'It forecasts the next 48 hours using historical data.' },
    { q: 'Geolocation routing routes traffic based on the location the DNS query comes from.', a: true, e: 'Geolocation uses the DNS query location; geoproximity uses physical location of users/resources.' },
    { q: 'Route 53 can only route traffic to resources inside AWS.', a: false, e: 'Route 53 can route to AWS resources in different Regions and to on-premises resources.' },
    { q: 'Thrashing happens when instances are added and removed in quick succession.', a: true, e: 'Use sustained alarms, cooldowns and warmups to avoid it.' },
    { q: 'Lifecycle hooks let you retrieve logs from an instance before it is terminated during scale-in.', a: true, e: 'On scale-in, the hook lets you act on the instance (e.g., retrieve logs) before termination.' }
  ],

  practice: [
    { q: 'Compare ALB, NLB and CLB in one sentence each.', a: '<b>ALB</b>: Layer 7, HTTP/HTTPS, advanced path/host routing, WebSocket & HTTP/2. <b>NLB</b>: Layer 4, TCP/UDP, extreme performance, static IP. <b>CLB</b>: previous generation for EC2-Classic, HTTP/HTTPS/TCP.' },
    { q: 'List the five CLI steps to create an Application Load Balancer.', a: '1) <code>create-load-balancer</code> (2 subnets in different AZs). 2) <code>create-target-group</code> (VPC). 3) <code>register-targets</code>. 4) <code>create-listener</code> with default forward action. 5) <code>describe-target-health</code> (optional).' },
    { q: 'What information goes in a launch template?', a: 'AMI, instance type, security group, key pair, storage, IAM role (instance profile) and user data.' },
    { q: 'Explain three techniques to avoid thrashing.', a: '1) Alarm sustain period (e.g., CPU &gt; 90% for 10 minutes). 2) Cooldown period after a simple scaling action (e.g., 5 minutes). 3) Instance warmup for step scaling so new instances aren’t counted until ready.' },
    { q: 'Describe the 7 Route 53 routing policies.', a: 'Simple (one resource), Weighted (percentages), Latency (fastest Region), Failover (primary/secondary with health checks), Geolocation (query location), Geoproximity (physical location/bias), Multivalue answer (multiple healthy records).' },
    { q: 'How would you route Mom & Pop Café customers to the closest store website?', a: 'Create a Route 53 hosted zone, create record sets, and use a geolocation (or geoproximity) routing policy.' }
  ]
});
