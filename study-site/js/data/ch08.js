/* Module 8: Storage and Archiving */
CHAPTERS.push({
  id: 8,
  short: 'Storage and Archiving',
  title: 'Storage and Archiving',
  titleAr: 'التخزين والأرشفة (EBS · EFS · S3 · Glacier)',
  icon: '💾',
  color: '#ca8a04',
  objectives: [
    'Differentiate the AWS data storage options and explain their purpose and benefits.',
    'Create and manage Amazon EBS snapshots.',
    'Store, retrieve and archive Amazon S3 objects.',
    'Identify AWS data transfer and migration services.'
  ],
  overview: 'AWS offers block, file, object and hybrid storage. This module covers Amazon EBS (volumes, snapshots, lifecycle policies), instance store, Amazon EFS, Amazon S3 (classes, versioning, security, events, CLI), Amazon S3 Glacier, AWS Storage Gateway, and data transfer services (Transfer for SFTP, DataSync, Snowball).',
  overviewAr: 'AWS تقدم أنواع تخزين مختلفة: كتلي <span class="en">(Block)</span>، ملفات <span class="en">(File)</span>، كائنات <span class="en">(Object)</span>، وهجين. نتعلم <span class="en">EBS</span> واللقطات، و <span class="en">Instance store</span>، و <span class="en">EFS</span>، و <span class="en">S3</span> بكل ميزاته، و <span class="en">Glacier</span> للأرشفة، و <span class="en">Storage Gateway</span>، وخدمات نقل البيانات.',

  sections: [
    {
      id: 'overview',
      title: 'Cloud storage overview',
      body: `
${H.tbl(['Category', 'Services'], [
  ['<b>Block storage</b>', 'Amazon Elastic Block Store (EBS), Instance Store'],
  ['<b>File storage</b>', 'Amazon Elastic File System (EFS), Amazon FSx for Windows File Server, Amazon FSx for Lustre'],
  ['<b>Object storage</b>', 'Amazon S3, Amazon S3 Glacier'],
  ['<b>Hybrid cloud storage</b>', 'AWS Storage Gateway'],
  ['<b>Data transfer & migration</b>', 'AWS Snowball, AWS DataSync, AWS Transfer for SFTP']
])}
${H.tbl(['If you need…', 'Consider'], [
  ['Persistent block storage for EC2 — databases and applications', '<b>Amazon EBS</b>'],
  ['Scalable, durable storage accessible from anywhere — user content, active archive, serverless, big data, backup & recovery', '<b>Amazon S3</b>'],
  ['Secure, durable, extremely low-cost archiving and long-term backup', '<b>Amazon S3 Glacier</b>'],
  ['Simple, scalable NFS file system for Linux workloads (AWS + on-premises)', '<b>Amazon EFS</b>'],
  ['Hybrid storage augmenting on-premises with cloud storage — DR, tiering, migration', '<b>AWS Storage Gateway</b>']
])}
${H.ar('• <b>Block</b> (مثل هارديسك): <span class="en">EBS</span> و <span class="en">Instance store</span>.<br>• <b>File</b> (مجلد مشترك): <span class="en">EFS</span> و <span class="en">FSx</span>.<br>• <b>Object</b> (ملفات بمفاتيح عبر الإنترنت): <span class="en">S3</span> و <span class="en">Glacier</span>.<br>• <b>Hybrid</b>: <span class="en">Storage Gateway</span> يربط الشركة بالسحابة.')}
`
    },
    {
      id: 'ebs',
      title: 'Amazon EBS volumes',
      body: `
<p>EBS volumes are <b>network-attached, persistent block storage</b>; they support <b>boot and data volumes</b>. A volume exists in <b>one Availability Zone</b> and attaches to instances in that AZ.</p>
${H.tbl(['Family', 'Volume type'], [
  ['SSD', 'Provisioned IOPS SSD (<b>io1</b>) · General Purpose SSD (<b>gp2</b>)'],
  ['HDD', 'Throughput Optimized HDD (<b>st1</b>) · Cold HDD (<b>sc1</b>)']
])}
${H.code(`aws ec2 create-volume --size 80 --availability-zone us-east-1a --volume-type gp2
aws ec2 describe-volumes --volume-ids vol-0e5e5193f8d093d5f
aws ec2 attach-volume --volume-id vol-12345678 --instance-id i-abc1234 --device /dev/sdf`)}
${H.h('EBS-optimized instances')}
${H.ul([
  'Provide a <b>dedicated network connection</b> to EBS, increasing EBS I/O performance.',
  'Enabled by default on EBS-optimized instance types; must be enabled manually on other supporting types.',
  'Extra performance on <b>Nitro System</b> based instance types.'
])}
${H.ar('الـ <span class="en">EBS</span> قرص دائم متصل بالسيرفر عبر الشبكة، ويكون داخل <b>AZ واحدة</b>. ننشئه بـ <code>create-volume</code> مع تحديد الـ <span class="en">AZ</span>، ونربطه بـ <code>attach-volume</code> مع تحديد <code>--device</code>. السيرفرات <span class="en">EBS-optimized</span> لها اتصال مخصص بالأقراص فأداءها أعلى.')}
`
    },
    {
      id: 'snapshots',
      title: 'EBS snapshots and Data Lifecycle Manager',
      body: `
<p>EBS snapshots are <b>incremental</b> backups stored in <b>Amazon S3</b> (managed by AWS — not directly accessible).</p>
${H.ex('Snapshot 1 saves blocks A B C. Then D E F are added → Snapshot 2 stores only D E F (volume = ABCDEF). Then A,B change to G,H → Snapshot 3 stores only G H (volume = GHCDEF).', 'Incremental snapshots')}
${H.h('Create, copy, restore')}
${H.code(`# Create (returns asynchronously)
aws ec2 create-snapshot --volume-id vol-1234567890abcdef0 --description "This is my root volume snapshot"

# Copy to another Region (data in transit is encrypted; new snapshot gets a new ID)
aws ec2 copy-snapshot --region us-east-1 --source-region us-west-2 \\
  --source-snapshot-id snap-1234567890abcdef0 --description "This is my copied snapshot"
aws ec2 describe-snapshots --snapshot-ids snap-0b3c2a7c2a7e4eec6 --region us-east-1

# Restore = create a new volume from the snapshot
aws ec2 create-volume --size 80 --availability-zone us-east-1a --volume-type gp2 \\
  --snapshot-id snap-1234567890abcdef0
aws ec2 describe-volume-status --volume-ids vol-0c108c43c627cb26d`)}
${H.ul([
  'Consider <b>stopping the instance or unmounting the volume</b> first for completeness — strongly recommended for root volumes, critical for databases and RAID.',
  'Restored volumes have a <b>first-access penalty</b>; read all blocks first in production.'
])}
${H.h('Amazon Data Lifecycle Manager (DLM)')}
<p>Automates the <b>creation, retention and deletion</b> of snapshots. A lifecycle policy defines <b>resource type</b>, <b>target tag</b> (DLM uses tags to find volumes) and <b>schedule</b>.</p>
${H.code(`aws dlm create-default-role
aws dlm create-lifecycle-policy --description "My backup policy" --state ENABLED \\
  --execution-role-arn arn:aws:iam::197757065544:role/AWSDataLifecycleManagerDefaultRole \\
  --policy-details file://policyDetails.json`)}
${H.ar('الـ <b>Snapshot</b> نسخة احتياطية <b>تراكمية</b> (تحفظ التغييرات فقط) ومخزنة في <span class="en">S3</span>. يُفضّل إيقاف السيرفر قبلها خاصة لقواعد البيانات. نقدر ننسخها لـ Region ثانية، ونرجعها بإنشاء قرص جديد منها. و <b>DLM</b> يأتمت إنشاء وحذف اللقطات حسب جدول و <span class="en">Tags</span>.')}
`
    },
    {
      id: 'instance-store-efs',
      title: 'Instance store and Amazon EFS',
      body: `
${H.h('Instance store')}
${H.ul([
  '<b>Non-persistent</b> block-level storage physically attached to the host; <b>fast</b>.',
  'Reclaimed when the instance is terminated; included at no extra cost with certain instance types.',
  'Use cases: <b>buffers, cache, scratch data</b>.',
  'Number, size and type (HDD/SSD) vary by instance type; <b>NVMe</b> gives higher I/O.',
  'Must be <b>mounted</b>: auto-mounted by EC2Launch on Windows, typically mounted manually on Linux.'
])}
${H.h('Amazon Elastic File System (EFS)')}
${H.ul([
  'Fully managed <b>file system storage for Linux-based workloads</b>, shared by many instances.',
  'Supports <b>NFS v4.0 and v4.1</b>; compatible with all Linux AMIs; <b>petabyte-scale</b>.',
  'Instances connect through a <b>mount target</b> (network interface) in each AZ’s subnet.',
  'Use cases: enterprise apps, dev/test, web serving & content management, media workflows, big data analytics, home directories, database backups.'
])}
${H.tbl(['Performance modes', 'Throughput modes', 'Storage classes'], [
  ['General Purpose · Max I/O', 'Bursting · Provisioned', 'Standard · Infrequent Access']
])}
${H.ar('• <b>Instance store</b>: سريع جداً لكن <b>مؤقت</b> — للكاش والبيانات المؤقتة فقط.<br>• <b>EFS</b>: نظام ملفات <span class="en">NFS</span> مشترك لعدة سيرفرات <b>لينكس</b> في نفس الوقت، يكبر تلقائياً لحد البيتابايت.')}
`
    },
    {
      id: 's3',
      title: 'Amazon S3: characteristics, versioning and storage classes',
      body: `
<p>Amazon S3 is <b>object storage</b> — fast, durable, highly available, <b>key-based</b> access to objects. It is <b>not a file system</b>. Buckets are <b>Regional</b>.</p>
${H.cards([
  ['Access anywhere', 'Inside and outside AWS'],
  ['Durability', '99.999999999% (11 nines)'],
  ['Availability', '99.99%'],
  ['Capacity', 'Unlimited data'],
  ['Object size', 'Up to 5 TB per object']
])}
${H.h('Versioning')}
${H.tbl(['Action', 'Versioning enabled', 'Disabled / suspended'], [
  ['Upload object with same key', 'New object with a different version ID; both retrievable', 'Overwrites; previous object lost'],
  ['Delete', 'Adds a <b>delete marker</b>; object still retrievable by version ID', 'Object deleted permanently']
])}
${H.h('Storage classes')}
${H.tbl(['Use', 'Class'], [
  ['General purpose', 'S3 Standard'],
  ['Infrequent access', 'S3 Standard-IA · S3 One Zone-IA'],
  ['Unknown/changing access', 'S3 Intelligent-Tiering — moves objects between frequent and infrequent tiers automatically, no performance impact'],
  ['Archive', 'S3 Glacier · S3 Glacier Deep Archive']
])}
${H.ar('<span class="en">S3</span> تخزين كائنات (مو نظام ملفات) متاح من أي مكان، متانة 11 تسعات، توافر 99.99%، بدون حد للحجم، وأقصى حجم للملف <b>5 TB</b>. الـ <b>Versioning</b> يحمي من الحذف أو الكتابة فوق الملف بالغلط. وفيه فئات تخزين حسب كثرة الاستخدام، و <span class="en">Intelligent-Tiering</span> ينقل الملفات تلقائياً للفئة الأوفر.')}
`
    },
    {
      id: 's3-features',
      title: 'S3 security, Object Lock, events, and the CLI',
      body: `
${H.h('Block Public Access')}
<p>New buckets/objects are private by default. Block Public Access settings <b>override</b> bucket policies and ACLs:</p>
${H.ul(['Block new public ACLs and uploading public objects', 'Remove public access granted through public ACLs', 'Block new public bucket policies', 'Block public and cross-account access to buckets with public policies'])}
${H.h('Object Lock')}
<p>Store objects using a <b>write once, read many (WORM)</b> model; enable at <b>bucket creation</b>. Manage retention with a <b>retention period</b> or <b>legal hold</b>; two retention modes: <b>Governance</b> and <b>Compliance</b>.</p>
${H.h('Event notifications')}
<p>Notify when an object is <b>added, deleted or overwritten</b> — to <b>Amazon SQS queues, Amazon SNS topics, or AWS Lambda functions</b>.</p>
${H.h('More features')}
${H.tbl(['Feature', 'Purpose'], [
  ['Object lifecycle management', 'Rules to transition objects to cheaper classes and expire (delete) them.'],
  ['Presigned URL', 'Share a private object with someone without AWS credentials.'],
  ['CORS', 'Allow a static website bucket to be used by other origins.']
])}
${H.h('CLI')}
${H.code(`aws s3 ls                                     # list buckets
aws s3 mb s3://mybucket                       # make bucket
aws s3 cp file.txt s3://mybucket/myprefix/file.txt
aws s3 sync s3://mybucket/myprefix/ .         # sync to current local directory
aws s3 rm s3://mybucket/myprefix/file.txt
aws s3 cp file.txt s3://mybucket/myprefix/file.txt --storage-class INTELLIGENT_TIERING

# s3api = direct access to the S3 APIs (operations not in "aws s3")
aws s3api create-multipart-upload | put-object-acl | put-bucket-policy | list-object-versions`)}
${H.ar('• <b>Block Public Access</b>: يمنع أي وصول عام حتى لو فيه سياسة تسمح.<br>• <b>Object Lock</b>: كتابة مرة وقراءة كثير <span class="en">(WORM)</span> — يتفعّل عند إنشاء الـ bucket.<br>• <b>Event notifications</b>: عند إضافة/حذف ملف نرسل إشعار لـ SQS أو SNS أو Lambda.<br>• <b>Presigned URL</b>: رابط مؤقت لمشاركة ملف خاص.<br>• <b>Lifecycle</b>: ننقل الملفات القديمة لفئة أرخص أو نحذفها تلقائياً.')}
${H.ex('Activity 8: Natalia suggests S3 to share files with an external media partner (mediacouser). Benefits: share access, configure different levels of access security, <b>create event notifications</b> (SNS topic), and store lots of data reliably.', 'Project — Activity 8')}
`
    },
    {
      id: 'glacier',
      title: 'Amazon S3 Glacier',
      body: `
<p>Extremely low-cost storage for <b>data archiving and long-term backup</b>; retrieval is by request. Archive data via the API/CLI or with <b>S3 lifecycle rules</b>.</p>
${H.ul([
  '<b>Archive</b> = basic unit of data (document, video, image…).',
  '<b>Vault</b> = a collection of archives.',
  'To retrieve: initiate a <b>job</b>, choose archive retrieval, optionally a date or byte range, then poll or receive an <b>SNS notification</b>.'
])}
${H.tbl(['Retrieval option', 'Time'], [
  ['<b>Expedited</b>', '1–5 minutes'],
  ['<b>Standard</b>', '3–5 hours'],
  ['<b>Bulk</b>', '5–12 hours']
])}
${H.ar('<span class="en">Glacier</span> للأرشفة طويلة المدى بسعر رخيص جداً. البيانات تتخزن كـ <b>Archive</b> داخل <b>Vault</b>. الاسترجاع مو فوري: <b>Expedited</b> 1-5 دقائق، <b>Standard</b> 3-5 ساعات، <b>Bulk</b> 5-12 ساعة.')}
`
    },
    {
      id: 'gateway-transfer',
      title: 'AWS Storage Gateway and data transfer services',
      body: `
<p><b>AWS Storage Gateway</b> is a hybrid cloud storage solution that lets on-premises applications access data in the AWS Cloud. It sits on-premises and links to AWS over HTTPS.</p>
${H.tbl(['Gateway type', 'On-premises protocol', 'Stores data in'], [
  ['<b>File gateway</b>', 'NFS and/or SMB', 'Amazon S3 (can archive to S3 Glacier)'],
  ['<b>Volume gateway</b>', 'iSCSI', 'Amazon S3, as EBS snapshots for backup'],
  ['<b>Tape gateway</b>', 'iSCSI (virtual tape library)', 'Virtual tapes in S3; archived tapes in S3 Glacier']
])}
${H.h('Data transfer and migration')}
${H.tbl(['Service', 'Key points'], [
  ['<b>AWS Transfer for SFTP</b>', 'Managed, highly available SFTP server to send data to/from <b>Amazon S3</b>; keep existing workflows.'],
  ['<b>AWS DataSync</b>', 'Managed sync between on-premises and AWS (EFS or S3) using a <b>DataSync Agent</b> (NFS), over internet or Direct Connect, encrypted with TLS; efficient and fast.'],
  ['<b>AWS Snowball</b>', 'Physical secure appliance (50/80 TB) shipped to you; strong end-to-end encryption; for very large datasets.']
])}
${H.ex('<b>Module 8 scenario:</b> A power company processes data in real time with Amazon Kinesis Data Firehose (with an intermediate/backup S3 bucket). Where should the transformed records go? ✅ <b>Amazon Elasticsearch Service</b> and ✅ <b>Amazon Redshift cluster</b>.', 'Exam scenario — سيناريو امتحان')}
${H.ar('<span class="en">Storage Gateway</span> جهاز/برنامج في الشركة يربطها بالسحابة: <b>File</b> (NFS/SMB ← S3)، <b>Volume</b> (iSCSI ← لقطات EBS)، <b>Tape</b> (أشرطة افتراضية ← S3 و Glacier).<br>لنقل البيانات: <b>SFTP</b> لنقل ملفات لـ S3، <b>DataSync</b> للمزامنة السريعة، و <b>Snowball</b> جهاز فعلي ينشحن لكميات ضخمة.')}
`
    }
  ],

  terms: [
    ['Amazon EBS', 'Network-attached persistent block storage in one AZ (io1, gp2, st1, sc1).', 'تخزين كتلي دائم داخل AZ.'],
    ['EBS snapshot', 'Incremental point-in-time backup of a volume stored in S3.', 'نسخة احتياطية تراكمية.'],
    ['EBS-optimized instance', 'Instance with a dedicated network connection to EBS.', 'اتصال مخصص بأقراص EBS.'],
    ['Amazon DLM', 'Data Lifecycle Manager — automates snapshot creation, retention, deletion using tags and schedules.', 'أتمتة اللقطات.'],
    ['Instance store', 'Fast, temporary block storage on the host; lost on stop/terminate.', 'تخزين مؤقت سريع.'],
    ['Amazon EFS', 'Managed, shared NFS file system for Linux, petabyte-scale.', 'نظام ملفات مشترك لينكس.'],
    ['Mount target', 'Network interface in a subnet through which instances access EFS.', 'نقطة الاتصال بـ EFS.'],
    ['Amazon S3', 'Regional object storage: 11 nines durability, 99.99% availability, 5 TB max object.', 'تخزين كائنات.'],
    ['Versioning', 'Keeps multiple versions; deletes add a delete marker.', 'حفظ نسخ متعددة من الملف.'],
    ['S3 Intelligent-Tiering', 'Automatically moves objects between frequent/infrequent tiers.', 'نقل تلقائي للفئة الأوفر.'],
    ['Block Public Access', 'Settings that override policies/ACLs to prevent public access.', 'منع الوصول العام.'],
    ['Object Lock', 'WORM protection with retention periods/legal hold; governance or compliance mode.', 'منع التعديل والحذف.'],
    ['Presigned URL', 'Temporary URL to share a private object.', 'رابط مؤقت لملف خاص.'],
    ['Lifecycle policy', 'Rules that transition objects to other classes or expire them.', 'قواعد نقل وحذف الملفات.'],
    ['s3api', 'CLI command giving direct access to S3 APIs.', 'أوامر API مباشرة لـ S3.'],
    ['Amazon S3 Glacier', 'Low-cost archive storage; archives in vaults; Expedited/Standard/Bulk retrieval.', 'أرشفة منخفضة التكلفة.'],
    ['AWS Storage Gateway', 'Hybrid storage: file, volume and tape gateways.', 'تخزين هجين.'],
    ['AWS DataSync', 'Managed data sync between on-premises and AWS using an agent.', 'مزامنة البيانات.'],
    ['AWS Snowball', 'Physical encrypted appliance (50/80 TB) for large data transfers.', 'جهاز لنقل كميات ضخمة.'],
    ['AWS Transfer for SFTP', 'Managed SFTP server for S3.', 'خادم SFTP مُدار.']
  ],

  summary: [
    'Storage types: block (EBS, instance store), file (EFS, FSx), object (S3, Glacier), hybrid (Storage Gateway).',
    'EBS volumes are persistent, network-attached and AZ-scoped; snapshots are incremental and stored in S3.',
    'Create/copy/restore snapshots with the CLI; automate with Data Lifecycle Manager.',
    'Instance store is fast but temporary — for buffers, cache, scratch data.',
    'EFS is a shared NFS file system for Linux workloads.',
    'S3: 11 nines durability, 99.99% availability, 5 TB objects, versioning, storage classes, Block Public Access, Object Lock, events, lifecycle.',
    'Glacier: archives in vaults; retrieval Expedited 1–5 min, Standard 3–5 h, Bulk 5–12 h.',
    'Storage Gateway (file, volume, tape); transfer with SFTP, DataSync, Snowball.'
  ],
  summaryAr: 'الخلاصة: <span class="en">EBS</span> قرص دائم في AZ ولقطاته تراكمية في S3، و <span class="en">Instance store</span> مؤقت، و <span class="en">EFS</span> ملفات مشتركة للينكس، و <span class="en">S3</span> تخزين كائنات متين جداً مع Versioning وفئات تخزين، و <span class="en">Glacier</span> للأرشفة باسترجاع بطيء، و <span class="en">Storage Gateway</span> للهجين، و <span class="en">Snowball/DataSync/SFTP</span> لنقل البيانات.',
  keyPoints: [
    'EBS snapshots are <b>incremental</b> and stored in <b>S3</b>.',
    'S3: <b>11 nines</b> durability, <b>99.99%</b> availability, <b>5 TB</b> max object.',
    'Versioning: delete adds a <b>delete marker</b>.',
    'Glacier retrieval: Expedited 1–5 min · Standard 3–5 h · Bulk 5–12 h.',
    'EFS = NFS for <b>Linux</b>, shared across instances.',
    'S3 events → SQS, SNS, Lambda.',
    'Storage Gateway types: file (NFS/SMB), volume (iSCSI), tape (iSCSI VTL).'
  ],

  mcq: [
    { q: 'Where are Amazon EBS snapshots stored?', o: ['On the instance store', 'In Amazon S3', 'In Amazon EFS', 'In Amazon Glacier only'], a: 1, e: 'Snapshots are stored in S3, managed by AWS, and are incremental.' },
    { q: 'Which statement about EBS snapshots is correct?', o: ['Each snapshot is a full copy', 'They are incremental', 'They cannot be copied to another Region', 'They are stored on the volume'], a: 1, e: 'Only changed blocks are saved after the first snapshot.' },
    { q: 'What is the maximum size of a single S3 object?', o: ['5 GB', '160 GB', '5 TB', 'Unlimited'], a: 2, e: 'Objects can be up to 5 TB; total storage is unlimited.' },
    { q: 'S3 is designed for what durability?', o: ['99.9%', '99.99%', '99.999999999%', '100%'], a: 2, e: '11 nines durability; 99.99% availability.' },
    { q: 'With versioning enabled, what happens when you delete an object?', o: ['It is permanently deleted', 'A delete marker is added and older versions remain', 'The bucket is suspended', 'The object moves to Glacier'], a: 1, e: 'Deleting adds a delete marker; the object is retrievable by version ID.' },
    { q: 'Which service provides a shared NFS file system for many Linux instances?', o: ['Amazon EBS', 'Amazon EFS', 'Instance store', 'Amazon S3'], a: 1, e: 'EFS supports NFS v4.0/4.1 and can be mounted by many instances.' },
    { q: 'Which Glacier retrieval option takes 1–5 minutes?', o: ['Bulk', 'Standard', 'Expedited', 'Deep'], a: 2, e: 'Expedited 1–5 min, Standard 3–5 h, Bulk 5–12 h.' },
    { q: 'Which service automates creation, retention and deletion of EBS snapshots?', o: ['AWS Backup Gateway', 'Amazon Data Lifecycle Manager', 'AWS DataSync', 'S3 lifecycle rules'], a: 1, e: 'DLM uses lifecycle policies with resource type, target tags and schedule.' },
    { q: 'S3 event notifications can be sent directly to which targets?', o: ['SQS, SNS and Lambda', 'EC2, RDS and EBS', 'CloudFront only', 'Email only'], a: 0, e: 'S3 notifies SQS queues, SNS topics and Lambda functions.' },
    { q: 'Which Storage Gateway type uses NFS/SMB and stores files as S3 objects?', o: ['File gateway', 'Volume gateway', 'Tape gateway', 'Transit gateway'], a: 0, e: 'File gateway: NFS/SMB → S3.' },
    { q: 'You need to move 70 TB from a data center with limited bandwidth. Which service?', o: ['AWS Transfer for SFTP', 'AWS Snowball', 'Amazon EFS', 'S3 Intelligent-Tiering'], a: 1, e: 'Snowball is a physical encrypted appliance (50/80 TB) shipped to you.' },
    { q: 'Which storage is best for temporary buffers and cache data?', o: ['Instance store', 'S3 Glacier', 'EBS st1', 'Amazon EFS'], a: 0, e: 'Instance store is fast, non-persistent storage for buffers, cache and scratch data.' },
    { q: 'How do you share a private S3 object with someone who has no AWS credentials?', o: ['Make the bucket public', 'Generate a presigned URL', 'Enable CORS', 'Enable versioning'], a: 1, e: 'Presigned URLs grant temporary access to a private object.' },
    { q: 'Which feature stores S3 objects in a write-once-read-many model?', o: ['Versioning', 'Object Lock', 'Intelligent-Tiering', 'Transfer Acceleration'], a: 1, e: 'Object Lock provides WORM with retention or legal hold.' }
  ],

  tf: [
    { q: 'An EBS volume can be attached to an instance in a different Availability Zone.', a: false, e: 'Volumes exist in one AZ; use a snapshot to recreate it in another AZ.' },
    { q: 'Amazon S3 is a file system.', a: false, e: 'S3 is object storage, not a file system.' },
    { q: 'Copying a snapshot creates a new snapshot with a different ID.', a: true, e: 'Copied snapshots get a new ID; data in transit is encrypted.' },
    { q: 'Object Lock can be enabled at any time on an existing bucket (per the course).', a: false, e: 'The course says enable it at bucket creation.' },
    { q: 'Volumes restored from snapshots may have a first-access penalty.', a: true, e: 'Read all blocks first in production to avoid it.' },
    { q: 'Instance store must be mounted before use.', a: true, e: 'Auto-mounted on Windows by EC2Launch; usually manually on Linux.' },
    { q: 'A Glacier vault is a collection of archives.', a: true, e: 'Archive = unit of data; vault = collection of archives.' },
    { q: 'Tape gateway stores archived tapes in S3 Glacier.', a: true, e: 'Virtual tapes in S3, archived tapes in Glacier.' }
  ],

  practice: [
    { q: 'Explain how incremental snapshots work using blocks A–H.', a: 'Snapshot 1 saves ABC. After DEF are added, snapshot 2 stores only DEF. After A,B change to G,H, snapshot 3 stores only GH. Each snapshot can still restore the full volume.' },
    { q: 'Write the CLI to create an 80 GB gp2 volume in us-east-1a and attach it as /dev/sdf.', a: '<code>aws ec2 create-volume --size 80 --availability-zone us-east-1a --volume-type gp2</code> then <code>aws ec2 attach-volume --volume-id vol-… --instance-id i-… --device /dev/sdf</code>' },
    { q: 'Compare EBS, instance store and EFS.', a: 'EBS: persistent block, one instance, one AZ. Instance store: fast temporary block on host. EFS: shared NFS file system, many Linux instances across AZs.' },
    { q: 'List the S3 storage classes by access pattern.', a: 'Standard (general), Standard-IA and One Zone-IA (infrequent), Intelligent-Tiering (unknown), Glacier and Glacier Deep Archive (archive).' },
    { q: 'Name the three Storage Gateway types and protocols.', a: 'File (NFS/SMB → S3), Volume (iSCSI → S3/EBS snapshots), Tape (iSCSI VTL → S3/Glacier).' },
    { q: 'What two benefits of S3 for sharing files does Activity 8 highlight?', a: 'Configure different levels of access security, and create event notifications.' }
  ]
});
