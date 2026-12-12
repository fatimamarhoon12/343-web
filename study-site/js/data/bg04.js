/* Beginner layer — Module 4: Computing (Scaling and Name Resolution) */
BEGINNER[4] = {
  story: '<p>Your website has 100 visitors in the morning and 10,000 during a sale in the evening. One server will crash at 10,000 — but 20 servers all day would waste money. The answer is to <b>grow and shrink automatically</b>.</p><p>This chapter builds that system in three pieces, from the user inward: <b>Route 53</b> turns the website name (www.cafe.com) into an address; the <b>Load Balancer</b> shares visitors across many servers; and <b>Auto Scaling</b> adds servers when it gets busy and removes them when it gets quiet, and also replaces broken ones.</p>',
  storyAr: 'موقعك يجيه 100 زائر الصبح و 10,000 وقت التخفيضات في الليل. سيرفر واحد بيطيح مع الـ 10,000 — بس 20 سيرفر طول اليوم تضييع فلوس. الحل إن النظام <b>يكبر ويصغر تلقائياً</b>.<br>هذا الفصل يبني هالنظام من ثلاث قطع، من المستخدم لين الداخل: <b>Route 53</b> يحوّل اسم الموقع (www.cafe.com) إلى عنوان، و<b>Load Balancer</b> يوزّع الزوار على سيرفرات كثيرة، و<b>Auto Scaling</b> يضيف سيرفرات لما يزحم ويشيلها لما يهدى، ويبدّل الخربانة بعد.',
  words: [
    ['Scale out / scale in', 'Add more servers / remove servers (horizontal scaling).', 'إضافة سيرفرات / إزالة سيرفرات (توسّع أفقي).'],
    ['Scale up / down', 'Make one server bigger / smaller (vertical scaling).', 'تكبير أو تصغير نفس السيرفر (توسّع عمودي).'],
    ['Load balancer', 'Receives all visitors and spreads them across healthy servers.', 'يستقبل كل الزوار ويوزعهم على السيرفرات السليمة.'],
    ['Health check', 'A regular test (“are you OK?”) sent to each server.', 'فحص دوري («إنت بخير؟») يُرسل لكل سيرفر.'],
    ['Auto Scaling group', 'A group of identical servers whose number changes automatically between a min and a max.', 'مجموعة سيرفرات متشابهة عددها يتغير تلقائياً بين حد أدنى وحد أعلى.'],
    ['CloudWatch alarm', 'A watcher that fires when a number (like CPU %) crosses a limit.', 'مراقب ينطلق لما رقم (مثل نسبة المعالج) يتعدى حد معيّن.'],
    ['DNS', 'The internet’s phone book: turns names (cafe.com) into IP addresses.', 'دليل تلفونات الإنترنت: يحوّل الأسماء (cafe.com) إلى عناوين IP.'],
    ['High availability', 'The system keeps working even if one part (or one AZ) fails.', 'النظام يظل شغّال حتى لو جزء منه (أو AZ كاملة) خرب.']
  ],
  lessons: {
    'scaling-overview': {
      en: 'Buying physical servers for your busiest day means they sit <b>idle</b> most of the year; buying for a normal day means you <b>crash</b> on the busy day. In AWS you avoid both: <b>scale out</b> (add instances) when traffic grows, <b>scale in</b> (remove them) when it drops, and automatically replace unhealthy ones. The standard design is: <b>Route 53</b> (DNS) → <b>Elastic Load Balancer</b> → <b>Auto Scaling group</b> of EC2 instances.',
      like: 'a supermarket that opens more cash registers when the queue gets long and closes them when it’s quiet.',
      keep: 'Route 53 → ELB → Auto Scaling group. Scale out = more instances; scale in = fewer.',
      ar: 'إذا اشتريت سيرفرات حقيقية على قد أزحم يوم، بتظل <b>فاضية</b> أغلب السنة؛ وإذا اشتريت على قد اليوم العادي، <b>بتطيح</b> في يوم الزحمة. في AWS تتجنب الاثنين: <b>Scale out</b> (تضيف سيرفرات) لما يزيد الضغط، <b>Scale in</b> (تشيلها) لما يقل، وتبدّل الخربانة تلقائياً. التصميم المعروف: <b>Route 53</b> ← <b>Elastic Load Balancer</b> ← <b>Auto Scaling group</b> من سيرفرات EC2.<br><b>تخيّلها كذا:</b> سوبرماركت يفتح كاشيرات زيادة لما الطابور يطول ويسكّرها لما يهدى.',
      keepAr: 'Route 53 ← ELB ← Auto Scaling group. Scale out = سيرفرات أكثر، Scale in = أقل.'
    },
    'elb-types': {
      en: 'A <b>load balancer</b> is the single front door for your app. It receives every request and sends it to one of your healthy servers, so no single server is overloaded and a broken server is skipped. AWS has 3 types: <b>ALB</b> (Application, Layer 7) understands web requests (HTTP/HTTPS) and can route by URL path or host name; <b>NLB</b> (Network, Layer 4) handles raw TCP/UDP extremely fast and can have a static IP; <b>CLB</b> (Classic) is the old generation.',
      like: 'a restaurant host at the entrance: they see which tables (servers) are free and seat each guest there. An ALB host also reads your order (“family section” → this area); an NLB host just moves people very fast.',
      keep: 'HTTP/HTTPS + path-based routing → ALB (Layer 7). TCP/UDP, extreme performance, static IP → NLB (Layer 4). Old → CLB.',
      ar: 'الـ <b>Load balancer</b> هو الباب الأمامي الوحيد لتطبيقك. يستقبل كل طلب ويرسله لواحد من السيرفرات السليمة، فما فيه سيرفر ينضغط لحاله، والسيرفر الخربان ما يوصله شي. AWS عندها 3 أنواع: <b>ALB</b> (طبقة 7) يفهم طلبات الويب (HTTP و HTTPS) ويقدر يوجّه حسب الرابط أو اسم الموقع، <b>NLB</b> (طبقة 4) يتعامل مع TCP و UDP بسرعة عالية جداً وممكن ياخذ IP ثابت، و<b>CLB</b> الجيل القديم.<br><b>تخيّلها كذا:</b> موظف الاستقبال في المطعم: يشوف أي طاولة (سيرفر) فاضية ويقعّد الزبون عليها. موظف الـ ALB يقرأ طلبك بعد («قسم العوائل» ← هالمكان)، وموظف الـ NLB بس يوزّع الناس بسرعة.',
      keepAr: 'HTTP/HTTPS وتوجيه حسب الرابط ← ALB. TCP/UDP وسرعة عالية و IP ثابت ← NLB. القديم ← CLB.'
    },
    'elb-components': {
      en: 'A load balancer has 3 parts. A <b>listener</b> waits on a port and protocol (e.g. HTTP port 80). The listener has <b>rules</b> (“if the path is /orders…”). Each rule forwards traffic to a <b>target group</b> — a list of servers that do one job. Each target group runs <b>health checks</b> on its servers and only sends traffic to the healthy ones. When you build it, the load balancer should be in subnets from <b>at least two different AZs</b>.',
      like: 'a post office: the listener is the counter window, the rules are the sorting desk (“letters for Riffa go in this bag”), and target groups are the delivery vans for each area — a van that breaks down gets no new letters.',
      keep: 'Listener (port + protocol) → rules (condition + priority) → target group → healthy targets. Health checks are set per target group.',
      ar: 'الـ Load balancer له 3 أجزاء. الـ <b>Listener</b> ينتظر على بورت وبروتوكول (مثل HTTP بورت 80). الـ listener عنده <b>Rules</b> («إذا الرابط /orders…»). كل rule يرسل الطلبات لـ <b>Target group</b> — قائمة سيرفرات تسوي نفس الشغلة. وكل target group يسوي <b>Health checks</b> على سيرفراته ويرسل بس للسليمة. ولما تبنيه، لازم يكون في subnets من <b>AZ اثنين على الأقل</b>.<br><b>تخيّلها كذا:</b> مكتب البريد: الـ listener هو الشباك، الـ rules هي طاولة الفرز («رسايل الرفاع في هالكيس»)، والـ target groups هي سيارات التوصيل لكل منطقة — السيارة الخربانة ما تاخذ رسايل جديدة.',
      keepAr: 'Listener ← Rules ← Target group ← السيرفرات السليمة. الـ Health check يتضبط لكل target group.'
    },
    asg: {
      en: 'Auto Scaling is built from 3 pieces that answer 3 questions. <b>Launch template/configuration = WHAT</b> to launch (AMI, instance type, security group, key, user data). <b>Auto Scaling group = WHERE and HOW MANY</b> (which subnets/AZs, and the minimum, desired and maximum number of instances). <b>Scaling policy = WHEN</b> to add or remove (e.g. when a CloudWatch alarm says CPU is high). It also checks health and <b>replaces</b> broken instances. With min = max = desired = 1 you get a self-healing single server.',
      like: 'a football team: the launch template is the player profile you hire, the group is the squad size (at least 11, at most 23), and the scaling policy is the coach deciding when to bring in substitutes.',
      keep: 'Launch template = what · ASG = where + how many (min/desired/max) · Scaling policy = when.',
      ar: 'الـ Auto Scaling مبني من 3 قطع تجاوب على 3 أسئلة. <b>Launch template = شنو</b> نشغّل (AMI و instance type و security group و key و user data). <b>Auto Scaling group = وين وكم</b> (أي subnets و AZs، والعدد الأدنى والمطلوب والأعلى). <b>Scaling policy = متى</b> نضيف أو نشيل (مثلاً لما CloudWatch alarm يقول المعالج عالي). وبعد يفحص الصحة و<b>يبدّل</b> السيرفرات الخربانة. ولو min = max = desired = 1 يصير عندك سيرفر واحد يصلّح نفسه.<br><b>تخيّلها كذا:</b> فريق كرة: الـ launch template مواصفات اللاعب اللي توظفه، الـ group هو عدد الفريق (11 على الأقل و 23 بالكثير)، والـ policy هو المدرب اللي يقرر متى يدخّل بدلاء.',
      keepAr: 'Launch template = شنو · ASG = وين وكم (min/desired/max) · Scaling policy = متى.'
    },
    termination: {
      en: 'When Auto Scaling <b>removes</b> an instance, which one goes? First it picks the <b>AZ with the most instances</b> (to stay balanced), then it follows the <b>termination policy</b>: e.g. the oldest instance, the newest, the one with the oldest launch configuration, or the one closest to its next billing hour. <b>Lifecycle hooks</b> let you <b>pause</b> an instance when it is being added (to install software) or removed (to copy its logs first).',
      like: 'a company cutting staff: first the branch with the most staff, then by a rule (e.g. the oldest contract). A lifecycle hook is the “last day” to hand over your files before you leave.',
      keep: 'Scale-in: balance AZs first, then the termination policy. Lifecycle hook = pause to do work during launch or terminate.',
      ar: 'لما الـ Auto Scaling <b>يشيل</b> سيرفر، أي واحد يروح؟ أول شي يختار <b>الـ AZ اللي فيها أكثر سيرفرات</b> (عشان يظل متوازن)، وبعدين يمشي على <b>Termination policy</b>: مثلاً الأقدم، أو الأحدث، أو اللي عنده أقدم launch configuration، أو الأقرب لساعة الدفع الجاية. والـ <b>Lifecycle hooks</b> تخليك <b>توقف</b> السيرفر شوي وهو ينضاف (تنزّل برامج) أو وهو ينشال (تنسخ الـ logs قبل).<br><b>تخيّلها كذا:</b> شركة تقلل موظفين: أول شي الفرع اللي فيه أكثر موظفين، وبعدين حسب قاعدة (مثل أقدم عقد). والـ lifecycle hook هو «آخر يوم» تسلّم فيه ملفاتك قبل ما تطلع.',
      keepAr: 'وقت الـ scale in: يوازن الـ AZs أول، بعدين الـ termination policy. Lifecycle hook = وقفة عشان تسوي شغل.'
    },
    'scaling-types': {
      en: 'There are 3 ways to decide <b>when</b> to scale. <b>Scheduled</b>: at fixed times you already know (e.g. every Friday at 6 PM). <b>Dynamic</b>: reacting to live numbers — <i>target tracking</i> keeps a metric at a target like a thermostat (CPU = 50%); <i>step scaling</i> adds more servers for a bigger spike; <i>simple scaling</i> does one fixed change per alarm. <b>Predictive</b>: machine learning looks at past days and adds servers <b>before</b> the rush. To avoid <b>thrashing</b> (adding and removing servers back and forth), use a <b>cooldown</b> (simple scaling) or a <b>warmup</b> time (step scaling).',
      like: 'target tracking is the air conditioner: you set 22°C and it turns itself up or down to stay there.',
      keep: 'Known times → scheduled. Keep a metric at a value → target tracking. Learn from history → predictive. Cooldown ↔ simple scaling; warmup ↔ step scaling.',
      ar: 'فيه 3 طرق نقرر فيها <b>متى</b> نوسّع. <b>Scheduled</b>: في أوقات ثابتة نعرفها (مثل كل جمعة الساعة 6 المغرب). <b>Dynamic</b>: يتفاعل مع الأرقام المباشرة — <i>Target tracking</i> يخلي الرقم ثابت على هدف مثل المكيّف (المعالج = 50%)، <i>Step scaling</i> يضيف سيرفرات أكثر لما الارتفاع أكبر، <i>Simple scaling</i> تغيير واحد ثابت لكل alarm. <b>Predictive</b>: تعلّم آلي يشوف الأيام اللي فاتت ويضيف سيرفرات <b>قبل</b> الزحمة. وعشان نتجنب <b>Thrashing</b> (نضيف ونشيل رايح جاي)، نستخدم <b>Cooldown</b> (مع simple) أو وقت <b>Warmup</b> (مع step).<br><b>تخيّلها كذا:</b> الـ target tracking هو المكيّف: تحط 22 درجة وهو يرفع وينزّل لحاله عشان يظل عليها.',
      keepAr: 'أوقات معروفة ← Scheduled. رقم ثابت ← Target tracking. من التاريخ ← Predictive. Cooldown مع simple، و Warmup مع step.'
    },
    challenge: {
      en: 'This lesson is a worked example of <b>step scaling</b> — go through it row by row. The idea: each CPU range has its own action (e.g. 60–80% → add 1; 80–100% → add 2; 20–40% → remove 1; below 20% → remove 2; 40–60% → do nothing). The tricky part is the <b>warmup</b>: a new instance that is still warming up is <b>counted as already added</b>, so Auto Scaling does not launch it twice.',
      like: 'you asked for 2 extra waiters and 1 is already on the way — so you only call 1 more, not 2.',
      keep: 'During warmup, instances already launching count toward the step — only the difference is added.',
      ar: 'هذا الدرس مثال محلول على <b>Step scaling</b> — امشِ عليه سطر سطر. الفكرة: كل نطاق للمعالج له إجراء (60–80% ← أضف 1، 80–100% ← أضف 2، 20–40% ← شيل 1، تحت 20% ← شيل 2، 40–60% ← لا تسوي شي). النقطة الصعبة هي الـ <b>Warmup</b>: السيرفر الجديد اللي لسه يسخّن <b>ينحسب كأنه انضاف</b>، فـ Auto Scaling ما يضيفه مرتين.<br><b>تخيّلها كذا:</b> طلبت 2 جرسونات زيادة وواحد بالطريق — فتطلب واحد بس زيادة، مو اثنين.',
      keepAr: 'وقت الـ warmup السيرفرات اللي جاية تنحسب — ينضاف الفرق بس.'
    },
    route53: {
      en: '<b>Route 53</b> is AWS’s <b>DNS</b> service: it turns names like <code>www.cafe.com</code> into the address of your load balancer or server. It also decides <b>which</b> answer to give using a <b>routing policy</b>: <b>Simple</b> (one answer), <b>Weighted</b> (split by %, e.g. 90/10 to test a new version), <b>Latency</b> (the fastest Region for the user), <b>Failover</b> (main site, and a backup if the main is unhealthy), <b>Geolocation</b> (by the user’s country), <b>Geoproximity</b> (by physical distance, with a bias) and <b>Multivalue</b> (several healthy answers).',
      like: 'a phone book that is smart: when you look up “Café”, it gives you the branch nearest to you, or the backup branch if the main one is closed.',
      keep: 'Blue/green or % split → Weighted. Backup site → Failover. Fastest → Latency. By country → Geolocation. By distance → Geoproximity.',
      ar: '<b>Route 53</b> هي خدمة <b>DNS</b> في AWS: تحوّل الأسماء مثل <code>www.cafe.com</code> لعنوان الـ load balancer أو السيرفر. وبعد تقرر <b>أي</b> جواب تعطي باستخدام <b>Routing policy</b>: <b>Simple</b> (جواب واحد)، <b>Weighted</b> (تقسيم بالنسبة، مثل 90/10 عشان تجرب نسخة جديدة)، <b>Latency</b> (أسرع Region للمستخدم)، <b>Failover</b> (الموقع الأساسي، والاحتياطي إذا الأساسي خربان)، <b>Geolocation</b> (حسب دولة المستخدم)، <b>Geoproximity</b> (حسب المسافة مع bias)، و<b>Multivalue</b> (أكثر من جواب سليم).<br><b>تخيّلها كذا:</b> دليل تلفونات ذكي: لما تدوّر «المقهى» يعطيك أقرب فرع لك، أو الفرع الاحتياطي إذا الأساسي مسكّر.',
      keepAr: 'تقسيم بالنسبة ← Weighted. موقع احتياطي ← Failover. الأسرع ← Latency. حسب الدولة ← Geolocation. حسب المسافة ← Geoproximity.'
    }
  }
};
