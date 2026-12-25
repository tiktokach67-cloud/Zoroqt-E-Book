/* ==========================================================================
   Zoroqt E-Book — Software Engineering & History Student Catalog
   12 curated textbooks: 5 Software Engineering + 7 History (incl. Khmer History & Stories)
   ========================================================================== */

window.DEFAULT_BOOKS = [
  /* ========================================================================
     SOFTWARE ENGINEERING E-BOOKS (5)
     ======================================================================== */
  {
    id: 'se-clean-architecture',
    title: 'Clean Software Architecture & Design Patterns',
    author: 'Dr. Marcus Lin',
    subject: 'Software Engineering',
    level: 'SE 301 · Architecture',
    coverGradient: 'linear-gradient(145deg, #1E3A8A 0%, #2563EB 55%, #0EA5E9 100%)',
    synopsis: 'Design maintainable, testable software systems using SOLID principles, hexagonal architecture, and battle-tested design patterns.',
    chapters: [
      {
        title: 'SOLID Principles in Everyday Code',
        readTime: '6 min read',
        summary: 'Five practical guidelines that keep modules small, cohesive, and safe to extend as requirements evolve.',
        content: `
          <p>Most software does not fail on day one—it slows down six months later when adding one small feature breaks three unrelated screens. The <strong>SOLID</strong> principles give software engineers a shared checklist for keeping coupling low and cohesion high.</p>
          <ul>
            <li><strong>S — Single Responsibility Principle:</strong> A module or class should have one clear reason to change (e.g., separate invoice calculation from PDF export and email delivery).</li>
            <li><strong>O — Open/Closed Principle:</strong> Software entities should be open for extension but closed for modification—add a new payment gateway by implementing an interface rather than editing a giant <code>if/else</code> chain.</li>
            <li><strong>L — Liskov Substitution Principle:</strong> Subtypes must honor the behavioral contract of their base type without surprising callers.</li>
            <li><strong>I — Interface Segregation Principle:</strong> Prefer small, role-focused interfaces over bloated "god interfaces" forcing classes to implement unused methods.</li>
            <li><strong>D — Dependency Inversion Principle:</strong> High-level business rules should depend on abstractions, not concrete database drivers or HTTP libraries.</li>
          </ul>
          <pre><code>// Dependency Inversion: OrderService depends on an abstract PaymentGateway
class OrderService {
  constructor(paymentGateway, orderRepo) {
    this.paymentGateway = paymentGateway;
    this.orderRepo = orderRepo;
  }

  async checkout(order) {
    await this.paymentGateway.charge(order.total);
    return this.orderRepo.save(order);
  }
}</code></pre>
          <div class="key-concept">
            <span class="key-concept-title">Engineering Rule of Thumb</span>
            Apply SOLID to isolate volatility. When a requirement changes frequently (pricing rules, third-party APIs, UI layouts), put a clean boundary around it so the rest of your codebase never notices.
          </div>
        `,
        quiz: {
          question: 'Which SOLID principle recommends that high-level business logic depend on abstractions rather than concrete database or network implementations?',
          options: [
            'Single Responsibility Principle',
            'Liskov Substitution Principle',
            'Dependency Inversion Principle',
            'Interface Segregation Principle'
          ],
          correctIndex: 2,
          explanation: 'Dependency Inversion decouples core business policies from low-level infrastructure details via interfaces/abstractions.'
        }
      },
      {
        title: 'Layered, Hexagonal & Clean Architecture',
        readTime: '6 min read',
        summary: 'Organizing applications so business logic lives at the center, independent of frameworks and databases.',
        content: `
          <p>In a classic <strong>three-tier layered architecture</strong> (Presentation → Business Logic → Data Access), teams often accidentally let SQL queries or UI framework objects leak into core business rules. Once that happens, switching databases or writing fast unit tests becomes painful.</p>
          <p><strong>Hexagonal Architecture (Ports &amp; Adapters)</strong> and <strong>Clean Architecture</strong> invert the dependency arrow: the domain model and use cases sit at the center with <em>zero</em> framework imports. External tools—REST controllers, PostgreSQL repositories, Stripe SDKs—plug in from the outside as replaceable adapters.</p>
          <div class="key-concept">
            <span class="key-concept-title">The Dependency Rule</span>
            Source-code dependencies must always point <strong>inward</strong> toward higher-level policies. An adapter may import a domain entity, but a domain entity must never import an Express router or ORM model.
          </div>
          <p>This boundary gives student and industry teams a massive superpower: you can test 100% of your core domain rules in milliseconds using lightweight in-memory fakes before touching a live database.</p>
        `,
        quiz: {
          question: 'In Hexagonal (Ports & Adapters) Architecture, which direction should source-code dependencies point?',
          options: [
            'From domain entities outward to web frameworks',
            'From outer adapters inward toward core domain logic and ports',
            'Circularly between controllers and database drivers',
            'Directly from HTML templates to SQL tables'
          ],
          correctIndex: 1,
          explanation: 'Outer adapters depend inward on core domain logic and ports, keeping business rules independent of frameworks.'
        }
      },
      {
        title: 'Creational & Structural Design Patterns',
        readTime: '5 min read',
        summary: 'Factory, Builder, Adapter, and Decorator patterns for flexible object construction and composition.',
        content: `
          <p>Design patterns are reusable solutions to recurring structural problems—not rigid templates to force everywhere. Knowing when to reach for one saves hundreds of lines of brittle glue code.</p>
          <ul>
            <li><strong>Factory Method:</strong> Encapsulates object creation so callers ask for a <code>NotificationSender</code> without hardcoding <code>EmailSender</code> vs. <code>SmsSender</code>.</li>
            <li><strong>Builder:</strong> Constructs complex objects with many optional configuration parameters step by step without unreadable 9-argument constructors.</li>
            <li><strong>Adapter:</strong> Translates one interface into another—ideal for wrapping a legacy or third-party SDK behind your app's clean port.</li>
            <li><strong>Decorator:</strong> Layers extra behavior (logging, caching, retry logic) around an object dynamically without exploding into dozens of subclasses.</li>
          </ul>
          <blockquote>"Favor object composition over class inheritance—composition lets you swap behaviors at runtime instead of locking them at compile time."</blockquote>
        `,
        quiz: {
          question: 'Which design pattern is best suited for wrapping a third-party library whose method signatures do not match your application’s expected interface?',
          options: ['Singleton', 'Adapter', 'Iterator', 'Prototype'],
          correctIndex: 1,
          explanation: 'The Adapter pattern converts an incompatible interface into the interface your client code expects.'
        }
      },
      {
        title: 'Behavioral Patterns & Event-Driven Decoupling',
        readTime: '5 min read',
        summary: 'Strategy, Observer, and Command patterns for clean runtime behavior swaps and reactive workflows.',
        content: `
          <p><strong>Behavioral patterns</strong> govern how objects collaborate and distribute responsibilities cleanly.</p>
          <p>The <strong>Strategy pattern</strong> turns interchangeable algorithms (such as discount rules, sorting comparators, or compression codecs) into pluggable objects sharing one interface. Instead of branching on flags everywhere, pass the chosen strategy.</p>
          <p>The <strong>Observer (Pub/Sub) pattern</strong> lets a subject announce an event—like <code>OrderPlaced</code>—while independent subscribers (inventory, analytics, receipt emails) react without the order service knowing any of them exist.</p>
          <pre><code>// Strategy Pattern for shipping calculation
const shippingStrategies = {
  standard: (weight) => 4 + weight * 1.2,
  express:  (weight) => 12 + weight * 2.5,
  pickup:   () => 0
};

function quoteShipping(mode, weight) {
  return shippingStrategies[mode](weight);
}</code></pre>
        `,
        quiz: {
          question: 'Which pattern lets multiple independent modules react to an event (like UserSignedUp) without the publisher needing direct references to each subscriber?',
          options: ['Builder', 'Observer (Pub/Sub)', 'Facade', 'Flyweight'],
          correctIndex: 1,
          explanation: 'Observer / Pub-Sub decouples event publishers from subscribers so new listeners can be added without modifying the publisher.'
        }
      }
    ]
  },

  {
    id: 'se-algorithms',
    title: 'Foundations of Algorithms & Data Structures',
    author: 'Dr. Elena Rostova',
    subject: 'Software Engineering',
    level: 'SE 102 · Core CS',
    coverGradient: 'linear-gradient(145deg, #312E81 0%, #4F46E5 55%, #6366F1 100%)',
    synopsis: 'Master time complexity, arrays, hash tables, trees, graphs, and divide-and-conquer strategies with clear intuition and code.',
    chapters: [
      {
        title: 'Thinking in Big-O & Growth Rates',
        readTime: '5 min read',
        summary: 'Why engineers measure performance by how work scales with input size rather than wall-clock seconds on one machine.',
        content: `
          <p>Sorting ten student records finishes instantaneously with almost any method. Sorting 500,000 database records decides whether an API responds in milliseconds or times out under load.</p>
          <p><strong>Asymptotic analysis</strong> compares algorithms independently of hardware by asking: <em>how does step count grow as input size n grows large?</em></p>
          <div class="key-concept">
            <span class="key-concept-title">Key Concept · Big-O Notation</span>
            We write <code>T(n) = O(f(n))</code> when worst-case runtime grows no faster than a constant multiple of <code>f(n)</code> for large <code>n</code>. Constants and lower-order terms are dropped.
          </div>
          <ul>
            <li><strong>O(1):</strong> Direct array index lookup or hash table average lookup.</li>
            <li><strong>O(log n):</strong> Binary search halves the search space on every step.</li>
            <li><strong>O(n):</strong> Single linear pass over a collection.</li>
            <li><strong>O(n log n):</strong> Efficient comparison sorts such as Merge Sort and Timsort.</li>
            <li><strong>O(n²):</strong> Nested pair comparisons—quickly becomes a bottleneck at scale.</li>
          </ul>
          <pre><code>function binarySearch(sortedArr, target) {
  let low = 0, high = sortedArr.length - 1;
  while (low &lt;= high) {
    const mid = Math.floor((low + high) / 2);
    if (sortedArr[mid] === target) return mid;
    if (sortedArr[mid] &lt; target) low = mid + 1;
    else high = mid - 1;
  }
  return -1;
}</code></pre>
        `,
        quiz: {
          question: 'If an algorithm performs 3n² + 40n + 120 operations for input size n, what is its Big-O time complexity?',
          options: ['O(n)', 'O(n log n)', 'O(n²)', 'O(3n² + 40n)'],
          correctIndex: 2,
          explanation: 'Big-O drops constant multipliers (3) and lower-order terms (40n + 120), leaving O(n²).'
        }
      },
      {
        title: 'Arrays, Linked Lists & Hash Tables',
        readTime: '6 min read',
        summary: 'Choosing the right memory layout turns sluggish linear scans into instant constant-time lookups.',
        content: `
          <p>Every data structure encodes a trade-off between reading, inserting, deleting, and searching.</p>
          <p>An <strong>array</strong> stores elements in contiguous memory, making indexed access <code>O(1)</code> and super CPU-cache friendly, while inserting at the front requires shifting elements in <code>O(n)</code>. A <strong>linked list</strong> inserts or removes at known node pointers in <code>O(1)</code>, at the expense of <code>O(n)</code> indexed traversal.</p>
          <div class="key-concept">
            <span class="key-concept-title">Hash Tables · Average O(1) Lookup</span>
            A hash function maps a key directly to an array bucket index. Collisions are resolved via chaining or open addressing, and resizing keeps the load factor low so lookups remain <code>O(1)</code> on average.
          </div>
        `,
        quiz: {
          question: 'Why does accessing arr[1000] take O(1) time in a standard array?',
          options: [
            'Arrays sort themselves automatically',
            'Contiguous memory lets the CPU compute base + index × element_size directly',
            'Arrays run binary search for every index access',
            'Linked pointers jump directly to index 1000'
          ],
          correctIndex: 1,
          explanation: 'Contiguous memory layout enables direct arithmetic address calculation in constant time.'
        }
      },
      {
        title: 'Trees, Recursion & Divide-and-Conquer',
        readTime: '6 min read',
        summary: 'Hierarchical structures, balanced search trees, and recursive problem decomposition.',
        content: `
          <p>Trees model file systems, DOM trees, AST compilers, and database B-Trees. In a <strong>Binary Search Tree (BST)</strong>, left children hold smaller keys and right children hold larger keys—giving <code>O(log n)</code> lookup when the tree stays balanced (as in AVL or Red-Black trees).</p>
          <p><strong>Divide-and-Conquer</strong> algorithms split a problem into smaller subproblems, solve them recursively, and combine the results:</p>
          <pre><code>function mergeSort(arr) {
  if (arr.length &lt;= 1) return arr;
  const mid = Math.floor(arr.length / 2);
  return merge(mergeSort(arr.slice(0, mid)), mergeSort(arr.slice(mid)));
}</code></pre>
        `,
        quiz: {
          question: 'What happens to search performance in an unbalanced BST if already-sorted keys are inserted in order?',
          options: [
            'It stays O(1)',
            'It improves to O(log log n)',
            'It degrades to O(n) because the tree skews into a single chain',
            'It rejects duplicate levels'
          ],
          correctIndex: 2,
          explanation: 'Sorted insertions into an unbalanced BST create a height-n chain, degrading search to O(n).'
        }
      },
      {
        title: 'Graphs, BFS & Shortest Paths',
        readTime: '5 min read',
        summary: 'Modeling road maps, dependency graphs, and service meshes using BFS, DFS, and Dijkstra’s algorithm.',
        content: `
          <p>A graph <code>G = (V, E)</code> models relationships—package dependencies, transit routes, and social networks.</p>
          <p><strong>Breadth-First Search (BFS)</strong> uses a queue to explore layer by layer, guaranteeing the shortest path in unweighted graphs. <strong>Depth-First Search (DFS)</strong> uses a stack/recursion and excels at cycle detection and topological sorting of build dependencies.</p>
          <div class="key-concept">
            <span class="key-concept-title">Dijkstra’s Algorithm</span>
            For weighted graphs with non-negative edge costs, Dijkstra’s algorithm uses a min-priority queue to expand the closest unvisited node next, finding optimal shortest paths efficiently.
          </div>
        `,
        quiz: {
          question: 'Which graph traversal finds the shortest path (fewest edges) in an unweighted graph?',
          options: ['Depth-First Search (DFS)', 'Breadth-First Search (BFS)', 'Post-order traversal', 'Bubble Sort'],
          correctIndex: 1,
          explanation: 'BFS visits vertices in order of edge distance from the source, guaranteeing the shortest unweighted path.'
        }
      }
    ]
  },

  {
    id: 'se-system-design',
    title: 'System Design & Distributed Backend Engineering',
    author: 'Prof. Devon Patel',
    subject: 'Software Engineering',
    level: 'SE 402 · Systems',
    coverGradient: 'linear-gradient(145deg, #0F766E 0%, #0D9488 55%, #06B6D4 100%)',
    synopsis: 'Learn how real-world backends scale from a single server to millions of concurrent users with caching, sharding, and queues.',
    chapters: [
      {
        title: 'Scaling From One Server to Millions of Users',
        readTime: '6 min read',
        summary: 'Vertical vs. horizontal scaling, stateless application servers, and eliminating single points of failure.',
        content: `
          <p>Every high-traffic platform starts simple: one web server talking to one database. As traffic grows, engineers face two scaling paths:</p>
          <ul>
            <li><strong>Vertical Scaling (Scale Up):</strong> Buy a bigger machine with more CPU cores and RAM. Easy at first, but hits a hard hardware ceiling and leaves a single point of failure.</li>
            <li><strong>Horizontal Scaling (Scale Out):</strong> Run many identical server instances behind a load balancer. Resilient and virtually unbounded, provided servers remain <strong>stateless</strong>.</li>
          </ul>
          <div class="key-concept">
            <span class="key-concept-title">Why Stateless Servers Matter</span>
            Never store user login sessions solely in one web server’s local RAM. Move shared session state to a centralized store like Redis or signed tokens so <em>any</em> backend server can handle <em>any</em> user request interchangeably.
          </div>
        `,
        quiz: {
          question: 'Why must horizontally scaled web servers behind a load balancer be kept stateless?',
          options: [
            'So servers do not need network interfaces',
            'So any server instance can handle any incoming request and instances can be added or replaced freely',
            'So databases are no longer needed',
            'To prevent HTTPS encryption'
          ],
          correctIndex: 1,
          explanation: 'Stateless servers allow load balancers to route requests to any healthy instance and enable seamless auto-scaling.'
        }
      },
      {
        title: 'Caching, CDNs & Load Balancing',
        readTime: '6 min read',
        summary: 'Cutting response latency from hundreds of milliseconds to single-digit milliseconds using layered caches.',
        content: `
          <p>Reading from RAM is orders of magnitude faster than querying a disk-backed database across a network. A <strong>Cache-Aside</strong> strategy checks an in-memory cache (like Redis) first; on a cache miss, it fetches from the database, stores the result with a Time-To-Live (TTL), and returns it.</p>
          <p>For static assets (images, CSS, JS bundles, videos), a <strong>Content Delivery Network (CDN)</strong> caches files at edge servers geographically close to users, dramatically reducing round-trip latency and offloading origin servers.</p>
          <p>Meanwhile, <strong>Load Balancers</strong> (Layer 4 TCP or Layer 7 HTTP) distribute requests using strategies like round-robin, least connections, or consistent hashing, while running health checks to remove failing nodes automatically.</p>
        `,
        quiz: {
          question: 'In a Cache-Aside pattern, what happens immediately after a cache miss?',
          options: [
            'The server returns a 404 error',
            'The app reads from the database, writes the value into the cache with a TTL, and returns it',
            'The cache permanently shuts down',
            'The database deletes the record'
          ],
          correctIndex: 1,
          explanation: 'On a cache miss, Cache-Aside fetches fresh data from the primary database and populates the cache for future requests.'
        }
      },
      {
        title: 'Relational vs. NoSQL Databases & Sharding',
        readTime: '6 min read',
        summary: 'ACID transactions, read replicas, indexing, and partitioning massive datasets across machines.',
        content: `
          <p><strong>Relational databases (SQL)</strong> like PostgreSQL and MySQL shine when data has structured relationships and requires strict <strong>ACID</strong> guarantees (Atomicity, Consistency, Isolation, Durability)—such as banking ledgers or course enrollments.</p>
          <p><strong>NoSQL stores</strong> (document, key-value, wide-column, graph) trade strict joins for flexible schemas and effortless horizontal partitioning when write throughput or schema variety dominates.</p>
          <div class="key-concept">
            <span class="key-concept-title">Read Replicas vs. Sharding</span>
            When read traffic overwhelms one database, add <strong>read replicas</strong> (asynchronous copies handling SELECT queries). When <em>write</em> volume or total dataset size exceeds one machine, use <strong>sharding</strong> to split rows across multiple independent database nodes by a shard key (such as <code>user_id</code>).
          </div>
        `,
        quiz: {
          question: 'When a single database server can no longer handle high write throughput or fit all data on one machine, which technique splits rows across multiple independent nodes?',
          options: ['CSS minification', 'Database sharding (horizontal partitioning)', 'DNS prefetching', 'Long polling'],
          correctIndex: 1,
          explanation: 'Sharding distributes data and write load horizontally across multiple database instances using a partition key.'
        }
      },
      {
        title: 'Message Queues, CAP Theorem & Fault Tolerance',
        readTime: '5 min read',
        summary: 'Handling traffic spikes asynchronously and understanding distributed consistency trade-offs.',
        content: `
          <p>Sending welcome emails, transcoding uploaded videos, or generating PDF reports should never block an HTTP request. Placing jobs onto a <strong>message queue</strong> (RabbitMQ, Kafka, SQS) decouples producers from background workers, absorbs traffic spikes smoothly, and enables safe retries.</p>
          <div class="formula-box">CAP Theorem: During a Network Partition (P), choose Consistency (C) or Availability (A)</div>
          <p>Because network partitions are unavoidable in distributed systems, engineers consciously choose per feature: a bank balance transfer favors <strong>Consistency (CP)</strong>, whereas a social media like counter favors <strong>Availability (AP)</strong> with eventual consistency.</p>
        `,
        quiz: {
          question: 'According to the CAP theorem, when a network partition occurs between distributed database nodes, what trade-off must a system choose between?',
          options: [
            'Speed and Security',
            'Consistency and Availability',
            'Memory and Disk',
            'SQL and JSON'
          ],
          correctIndex: 1,
          explanation: 'During a network partition (P), a distributed system must either reject some requests to preserve Consistency (C) or serve potentially stale data to maintain Availability (A).'
        }
      }
    ]
  },

  {
    id: 'se-devops-testing',
    title: 'Software Testing, Git & DevOps Workflows',
    author: 'Dr. Hannah Brooks',
    subject: 'Software Engineering',
    level: 'SE 205 · Practices',
    coverGradient: 'linear-gradient(145deg, #065F46 0%, #059669 55%, #10B981 100%)',
    synopsis: 'Ship software confidently with clean Git collaboration, automated test pyramids, CI/CD pipelines, and production observability.',
    chapters: [
      {
        title: 'Git Branching, Merging & Code Reviews',
        readTime: '5 min read',
        summary: 'Collaborating safely on shared repositories with feature branches, small pull requests, and clear commit histories.',
        content: `
          <p>Modern software engineering is a team sport, and <strong>Git</strong> is the playing field. Keeping the <code>main</code> branch always deployable through short-lived feature branches prevents broken builds from blocking teammates.</p>
          <pre><code>git checkout -b feat/bookmark-sync
git add app.js
git commit -m "Add localStorage sync for reader bookmarks"
git push -u origin feat/bookmark-sync</code></pre>
          <div class="key-concept">
            <span class="key-concept-title">Effective Code Reviews</span>
            Keep Pull Requests focused and small (ideally under 300 changed lines). Critique the <em>code</em>, not the person: verify edge cases, clarity, security, and test coverage while offering concrete suggestions.
          </div>
        `,
        quiz: {
          question: 'Why do engineering teams prefer small, focused Pull Requests over massive 2,000-line changes?',
          options: [
            'Git forbids commits over 500 lines',
            'Small PRs are faster to review thoroughly, easier to revert, and carry lower bug risk',
            'Small PRs skip automated testing',
            'Large PRs cannot be merged into main'
          ],
          correctIndex: 1,
          explanation: 'Smaller PRs keep review quality high, catch defects earlier, and minimize merge conflicts and rollback risk.'
        }
      },
      {
        title: 'The Testing Pyramid: Unit, Integration & E2E',
        readTime: '6 min read',
        summary: 'Balancing fast unit tests, realistic integration tests, and targeted end-to-end tests for reliable releases.',
        content: `
          <p>Not all automated tests cost the same to write or run. The <strong>Testing Pyramid</strong> guides how teams invest test effort:</p>
          <ol>
            <li><strong>Unit Tests (Base — Many, Milliseconds):</strong> Verify pure functions and isolated business logic with zero network or database calls.</li>
            <li><strong>Integration Tests (Middle — Moderate):</strong> Verify that modules work together properly—such as an API route writing to a real test database.</li>
            <li><strong>End-to-End Tests (Top — Few, Critical Flows):</strong> Drive a real browser through mission-critical user journeys like signup, checkout, or opening an e-book.</li>
          </ol>
          <p>Aim to test <strong>observable behavior</strong> rather than brittle internal implementation details, so refactoring clean code doesn't break healthy tests.</p>
        `,
        quiz: {
          question: 'Which layer sits at the wide base of the classic Testing Pyramid because its tests are fastest and cheapest to run?',
          options: ['Manual QA testing', 'End-to-End UI tests', 'Unit tests', 'Load stress tests'],
          correctIndex: 2,
          explanation: 'Unit tests run in milliseconds in isolation, making them ideal for broad, rapid feedback on every save.'
        }
      },
      {
        title: 'CI/CD Pipelines & Automated Quality Gates',
        readTime: '5 min read',
        summary: 'Turning every push into an automated build, lint, test, and zero-downtime deployment workflow.',
        content: `
          <p><strong>Continuous Integration (CI)</strong> automatically runs linters, type checks, security scanners, and test suites on every pull request so bugs are caught minutes after being written—not weeks later before release.</p>
          <p><strong>Continuous Delivery / Deployment (CD)</strong> automates packaging and shipping verified builds to staging and production using safe rollout techniques like <strong>blue-green deployments</strong> or <strong>canary releases</strong> (routing 5% of traffic to the new version first before rolling out to 100%).</p>
        `,
        quiz: {
          question: 'What is the purpose of a canary deployment?',
          options: [
            'Deploying untested code directly to 100% of users',
            'Releasing a new version to a small subset of traffic first to catch issues before full rollout',
            'Deleting old database backups',
            'Disabling logging in production'
          ],
          correctIndex: 1,
          explanation: 'Canary rollouts limit blast radius by exposing a small percentage of traffic to the new release and monitoring health metrics.'
        }
      },
      {
        title: 'Containers, Observability & Incident Response',
        readTime: '5 min read',
        summary: 'Packaging reproducible builds with Docker and debugging production with logs, metrics, and traces.',
        content: `
          <p><strong>Containers (Docker)</strong> bundle an application with its exact runtime, libraries, and OS dependencies into a portable image—ending the infamous <em>"it works on my machine"</em> problem.</p>
          <div class="key-concept">
            <span class="key-concept-title">The Three Pillars of Observability</span>
            <strong>Logs</strong> record discrete events with context; <strong>Metrics</strong> track numeric trends over time (error rate, p95 latency, CPU); <strong>Distributed Traces</strong> follow a single request across multiple microservices to pinpoint bottlenecks.
          </div>
          <p>When an outage happens, great engineering teams run <strong>blameless postmortems</strong>: focus on strengthening systems, alerts, and safeguards rather than blaming individuals.</p>
        `,
        quiz: {
          question: 'What are the three classic pillars of production observability?',
          options: [
            'HTML, CSS, and JavaScript',
            'Logs, Metrics, and Traces',
            'Git, Docker, and Kubernetes',
            'Unit, Integration, and E2E'
          ],
          correctIndex: 1,
          explanation: 'Logs, metrics, and distributed traces work together to give engineers deep visibility into live system behavior.'
        }
      }
    ]
  },

  {
    id: 'se-web-apis',
    title: 'Web Engineering & RESTful API Design',
    author: 'Prof. Sofia Nguyen',
    subject: 'Software Engineering',
    level: 'SE 210 · Web Dev',
    coverGradient: 'linear-gradient(145deg, #1E293B 0%, #334155 55%, #0284C7 100%)',
    synopsis: 'Build fast, secure modern web applications from HTTP and REST design to authentication, OWASP defense, and Web Vitals.',
    chapters: [
      {
        title: 'How HTTP, DNS & TLS Power the Web',
        readTime: '5 min read',
        summary: 'Tracing what happens in the 100 milliseconds after a user types a URL and hits Enter.',
        content: `
          <p>When a browser opens <code>https://zoroqt.edu/books</code>, a finely choreographed protocol stack springs into action:</p>
          <ol>
            <li><strong>DNS Lookup:</strong> Translates the human-readable domain name into a server IP address.</li>
            <li><strong>TCP + TLS Handshake:</strong> Establishes a reliable connection and negotiates encryption keys so data cannot be eavesdropped or tampered with in transit.</li>
            <li><strong>HTTP Request &amp; Response:</strong> The browser sends a method, path, and headers (e.g., <code>GET /books</code>); the server responds with a status code (<code>200 OK</code>), headers, and body payload.</li>
          </ol>
          <p>HTTP/2 and HTTP/3 further speed up pages by multiplexing many requests over a single connection and eliminating head-of-line blocking.</p>
        `,
        quiz: {
          question: 'Which protocol is responsible for encrypting data in transit between a browser and an HTTPS web server?',
          options: ['DNS', 'TLS (Transport Layer Security)', 'FTP', 'ARP'],
          correctIndex: 1,
          explanation: 'TLS encrypts HTTP traffic (forming HTTPS) and verifies the server’s identity using digital certificates.'
        }
      },
      {
        title: 'Designing Clean RESTful APIs & Status Codes',
        readTime: '6 min read',
        summary: 'Modeling intuitive resource URLs, idempotent HTTP verbs, pagination, and helpful error responses.',
        content: `
          <p>A well-designed REST API feels predictable on first read. Name endpoints with plural <strong>nouns</strong> representing resources, and let standard <strong>HTTP verbs</strong> express actions:</p>
          <ul>
            <li><code>GET /api/books</code> — Retrieve a list (safe &amp; idempotent).</li>
            <li><code>POST /api/books</code> — Create a new resource (returns <code>201 Created</code>).</li>
            <li><code>PUT /api/books/42</code> — Replace resource 42 (idempotent).</li>
            <li><code>PATCH /api/books/42</code> — Partially update fields.</li>
            <li><code>DELETE /api/books/42</code> — Remove resource 42 (returns <code>204 No Content</code>).</li>
          </ul>
          <div class="key-concept">
            <span class="key-concept-title">Know Your Status Code Families</span>
            <strong>2xx</strong> Success · <strong>3xx</strong> Redirection · <strong>4xx</strong> Client Error (<code>400</code> Bad Request, <code>401</code> Unauthorized, <code>403</code> Forbidden, <code>404</code> Not Found, <code>429</code> Too Many Requests) · <strong>5xx</strong> Server Error.
          </div>
        `,
        quiz: {
          question: 'Which HTTP status code is most appropriate when an authenticated user tries to access an admin-only endpoint they lack permission for?',
          options: ['200 OK', '403 Forbidden', '404 Not Found', '502 Bad Gateway'],
          correctIndex: 1,
          explanation: '401 means unauthenticated (identity unknown), whereas 403 Forbidden means identity is known but lacks permission.'
        }
      },
      {
        title: 'Authentication, Sessions & Web Security',
        readTime: '6 min read',
        summary: 'Protecting users against XSS, CSRF, SQL Injection, and broken authentication vulnerabilities.',
        content: `
          <p>Security is not a final polish step—it is a core software engineering requirement. Four threats account for a huge share of real-world web breaches:</p>
          <ul>
            <li><strong>SQL Injection:</strong> Attackers slip SQL syntax into user inputs. <em>Defense:</em> Always use parameterized queries / prepared statements—never concatenate user input into SQL strings.</li>
            <li><strong>Cross-Site Scripting (XSS):</strong> Malicious JavaScript executes inside another user's browser. <em>Defense:</em> Escape untrusted HTML output, sanitize rich text, and enforce a Content Security Policy (CSP).</li>
            <li><strong>CSRF:</strong> A malicious site tricks a logged-in browser into submitting a state-changing request. <em>Defense:</em> Use <code>SameSite</code> cookies and anti-CSRF tokens.</li>
            <li><strong>Password Storage:</strong> Never store plaintext or plain SHA-256 hashes; hash passwords with slow, salted algorithms like <strong>Argon2id</strong> or <strong>bcrypt</strong>.</li>
          </ul>
        `,
        quiz: {
          question: 'What is the primary defense against SQL Injection attacks?',
          options: [
            'Hiding the SQL table names in CSS',
            'Using parameterized queries (prepared statements) instead of string concatenation',
            'Encoding URLs in Base64',
            'Using GET requests instead of POST'
          ],
          correctIndex: 1,
          explanation: 'Parameterized queries strictly separate SQL code structure from user-supplied data values, preventing injection.'
        }
      },
      {
        title: 'Frontend Performance & Core Web Vitals',
        readTime: '5 min read',
        summary: 'Measuring and optimizing LCP, INP, and CLS so web apps feel crisp on every student device.',
        content: `
          <p>Fast sites respect users' time, batteries, and mobile networks. Modern web engineering tracks three <strong>Core Web Vitals</strong>:</p>
          <ul>
            <li><strong>LCP (Largest Contentful Paint):</strong> How quickly the main content becomes visible (target ≤ 2.5s).</li>
            <li><strong>INP (Interaction to Next Paint):</strong> How responsively the UI reacts to clicks and keypresses (target ≤ 200ms).</li>
            <li><strong>CLS (Cumulative Layout Shift):</strong> Visual stability—preventing buttons and text from jumping as images or fonts load (target ≤ 0.1).</li>
          </ul>
          <p>Practical wins include compressing and lazy-loading off-screen images, reserving explicit image aspect ratios, minimizing unused JavaScript bundles, and caching assets smartly.</p>
        `,
        quiz: {
          question: 'Which Core Web Vital measures unexpected jumping of page elements while a website finishes loading?',
          options: ['LCP', 'CLS (Cumulative Layout Shift)', 'DNS', 'TLS'],
          correctIndex: 1,
          explanation: 'CLS quantifies unexpected layout shifts; setting explicit dimensions on images and embeds keeps CLS near zero.'
        }
      }
    ]
  },

  /* ========================================================================
     HISTORY E-BOOKS (7)
     ======================================================================== */
  {
    id: 'hist-khmer-empire',
    title: 'The Khmer Empire & Cambodian History',
    author: 'Prof. Sokha Chann',
    subject: 'History',
    level: 'HIST 220 · Khmer History',
    coverGradient: 'linear-gradient(145deg, #92400E 0%, #B45309 48%, #991B1B 100%)',
    synopsis: 'Trace Cambodia’s journey from Funan and the founding of Angkor in 802 CE to Angkor Wat, Jayavarman VII, and modern independence.',
    chapters: [
      {
        title: 'Funan, Chenla & The Dawn of Khmer Civilization',
        readTime: '6 min read',
        summary: 'Maritime trade in the Mekong Delta, early Khmer kingdoms, and Jayavarman II unifying the realm in 802 CE.',
        content: `
          <p>Long before the towers of Angkor rose above the northern plains, early Khmer-speaking communities built thriving settlements along the fertile Mekong River and Tonle Sap basin. Between the 1st and 6th centuries CE, the maritime kingdom known in Chinese chronicles as <strong>Funan</strong> linked overland Southeast Asia with sea merchants from India, China, and the Roman Mediterranean through bustling ports such as <strong>Oc Eo</strong>.</p>
          <p>Through peaceful commerce and diplomacy, Funan and its successor inland polities known as <strong>Chenla</strong> (6th–8th centuries) blended indigenous Khmer beliefs and craftsmanship with Sanskrit scholarship, Hindu cosmology, and Buddhist philosophy—forging a distinctly Khmer architectural and artistic identity.</p>
          <div class="key-concept">
            <span class="key-concept-title">802 CE · Birth of the Khmer Empire</span>
            In <strong>802 CE</strong>, King <strong>Jayavarman II</strong> ascended sacred <strong>Phnom Kulen</strong> (Mahendraparvata), declared Khmer independence from outside overlordship, and proclaimed himself <em>Chakravartin</em> (Universal Monarch)—inaugurating the six-century Angkorian Empire.
          </div>
          <p>Early Khmer inscriptions carved in both Sanskrit and Old Khmer on temple doorframes remain priceless historical records, revealing rice farming schedules, temple foundations, and legal grants from over a thousand years ago.</p>
        `,
        quiz: {
          question: 'Which historical event at Phnom Kulen in 802 CE traditionally marks the founding of the Khmer Empire?',
          options: [
            'The signing of the 1953 independence treaty',
            'King Jayavarman II unifying Khmer realms and declaring independence as Universal Monarch',
            'The arrival of European steamships',
            'The founding of the Silk Road'
          ],
          correctIndex: 1,
          explanation: 'In 802 CE on Phnom Kulen, Jayavarman II united the Khmer principalities and established the Angkorian Empire.'
        }
      },
      {
        title: 'The Golden Age of Angkor & Angkor Wat',
        readTime: '6 min read',
        summary: 'Masterful hydraulic engineering, the vast metropolis of Yasodharapura, and Suryavarman II’s masterpiece Angkor Wat.',
        content: `
          <p>At its height between the 11th and 13th centuries, <strong>Angkor</strong> was the largest pre-industrial urban complex on Earth, spanning hundreds of square kilometers. Its prosperity rested on extraordinary <strong>hydraulic engineering</strong>: massive rectangular reservoirs called <strong>barays</strong> (such as the 8-kilometer West Baray), dikes, and canals captured monsoon rains and distributed water during the dry season, enabling multiple rice harvests every year.</p>
          <p>In the early 12th century, King <strong>Suryavarman II</strong> (r. 1113–c. 1150) commissioned <strong>Angkor Wat</strong>—the world's largest religious monument. Surrounded by a wide moat symbolizing the cosmic ocean, its five lotus-bud towers represent Mount Meru, center of the universe.</p>
          <div class="key-concept">
            <span class="key-concept-title">Bas-Reliefs in Stone</span>
            Originally dedicated to Vishnu before gradually transforming into a revered Theravada Buddhist sanctuary, Angkor Wat’s outer galleries feature over 600 meters of finely carved sandstone bas-reliefs depicting the <em>Churning of the Ocean of Milk</em>, epic battles from the <em>Ramayana</em> and <em>Mahabharata</em>, and King Suryavarman II’s own royal army.
          </div>
          <p>Unlike most Angkorian temples facing east, Angkor Wat famously faces <strong>west</strong>, capturing golden afternoon light across its sandstone causeway and reflecting ponds.</p>
        `,
        quiz: {
          question: 'What engineering system enabled Angkor to support a massive urban population and harvest rice multiple times per year?',
          options: [
            'Coal-fired steam pumps',
            'A vast hydraulic network of reservoirs (barays), canals, and embankments managing monsoon water',
            'Underground oil pipelines',
            'Ocean desalination plants'
          ],
          correctIndex: 1,
          explanation: 'Angkor’s barays and canal networks stored monsoon rainwater and regulated irrigation year-round.'
        }
      },
      {
        title: 'Jayavarman VII, Angkor Thom & Daily Life',
        readTime: '6 min read',
        summary: 'The rebuilding of Angkor Thom, the smiling towers of Bayon, royal hospitals, and Zhou Daguan’s eyewitness chronicle.',
        content: `
          <p>After a devastating naval raid by Champa sacked Angkor in 1177, Prince <strong>Jayavarman VII</strong> rallied Khmer forces, restored peace, and ascended the throne in 1181 as a devout Mahayana Buddhist ruler. He embarked on the most ambitious public building program in Khmer history.</p>
          <ul>
            <li><strong>Angkor Thom &amp; Bayon:</strong> A walled royal capital anchored by the Bayon temple, famous for over 200 tranquil stone faces gazing toward the four cardinal directions.</li>
            <li><strong>Ta Prohm &amp; Preah Khan:</strong> Monumental monastery-universities dedicated to his mother and father.</li>
            <li><strong>Public Welfare Network:</strong> Stone inscriptions record <strong>102 public hospitals</strong> (<em>arogyasala</em>) open to citizens of all classes, plus <strong>121 rest houses</strong> (<em>dharmasala</em>) along raised stone highways connecting distant provinces.</li>
          </ul>
          <blockquote>"The sufferings of the subjects are the sufferings of the king, more than his own." — Inscription of Jayavarman VII</blockquote>
          <p>Nearly a century later, in 1296–1297, Chinese diplomat <strong>Zhou Daguan</strong> lived in Angkor for a year and wrote <em>A Record of Cambodia</em>—an invaluable eyewitness account describing bustling morning markets run largely by Khmer women, gilded palace processions, stilt houses, and vibrant seasonal festivals.</p>
        `,
        quiz: {
          question: 'Which Angkorian king built Angkor Thom, the Bayon temple, and over 100 public hospitals across the empire?',
          options: ['Jayavarman II', 'Suryavarman II', 'Jayavarman VII', 'King Ang Duong'],
          correctIndex: 2,
          explanation: 'Jayavarman VII (r. 1181–c. 1218) constructed Angkor Thom, Bayon, Ta Prohm, Preah Khan, and a wide network of public hospitals and rest houses.'
        }
      },
      {
        title: 'Post-Angkor Era, Chaktomuk & Modern Cambodia',
        readTime: '5 min read',
        summary: 'Shifting capitals along the Mekong, Independence Day in 1953, and the resilience of Cambodian culture.',
        content: `
          <p>During the 14th and 15th centuries, severe monsoon climate swings strained Angkor’s vast canal network while growing maritime trade drew commerce toward the southern rivers. Following regional conflicts in 1431, the Khmer royal court shifted south to <strong>Chaktomuk</strong> (modern <strong>Phnom Penh</strong>, where four rivers meet), and later to <strong>Longvek</strong> and <strong>Oudong</strong>.</p>
          <p>Even as the political center moved south, Angkor Wat was never truly "lost" or forgotten—Buddhist monks continuously cared for the sanctuary, and royal pilgrims visited across the centuries.</p>
          <p>In 1863, Cambodia became a French protectorate. Nearly a century later, through King <strong>Norodom Sihanouk’s</strong> Royal Crusade for Independence, Cambodia achieved full independence on <strong>November 9, 1953</strong>, ushering in the celebrated <em>Sangkum Reastr Niyum</em> era of modern architecture, universities, and arts. After enduring the immense tragedy of the late 1970s, Cambodians rebuilt their schools, classical dance, music, and scholarly traditions—preserving a proud heritage rooted in over two millennia of history.</p>
        `,
        quiz: {
          question: 'Why did the Khmer royal court move its capital southward toward Phnom Penh (Chaktomuk) and Longvek in the 15th century?',
          options: [
            'To escape volcanic eruptions',
            'Because shifting climate strained Angkor’s waterworks and southern river junctions offered direct access to maritime trade',
            'Because Angkor Wat collapsed completely',
            'To build railroads to Europe'
          ],
          correctIndex: 1,
          explanation: 'Ecological stress on Angkor’s irrigation system, regional conflicts, and booming maritime river trade encouraged the move to the Four Faces (Chaktomuk) river junction.'
        }
      }
    ]
  },

  {
    id: 'hist-khmer-stories',
    title: 'Khmer Legends, Folktales & Story History',
    author: 'Prof. Bopha Meas',
    subject: 'History',
    level: 'HIST 225 · Khmer Heritage',
    coverGradient: 'linear-gradient(145deg, #065F46 0%, #0F766E 50%, #B45309 100%)',
    synopsis: 'Discover the foundational legends, epics, and classic folk stories that shaped Khmer identity: Preah Thong & Neang Neak, Reamker, Tum Teav, and Thonh Chey.',
    chapters: [
      {
        title: 'Preah Thong & Neang Neak — The Founding Legend',
        readTime: '5 min read',
        summary: 'The beloved origin story of Nokor Kok Thlok and how its symbolism still lives in every traditional Khmer wedding.',
        content: `
          <p>Every nation carries a founding story that reveals how its people understand their origins. In Cambodian tradition, the story of <strong>Preah Thong and Neang Neak</strong> tells how the first Khmer kingdom—<em>Nokor Kok Thlok</em>—was born from the union of sea and land.</p>
          <p>According to legend, an exiled prince named <strong>Preah Thong</strong> (associated in early inscriptions with the Brahmin Kaundinya) sailed across the sea to an island crowned by a great <em>thlok</em> tree. Under the moonlight, he encountered <strong>Neang Neak</strong> (Soma), the radiant princess of the underwater Naga kingdom, strolling along the shore with her attendants.</p>
          <p>Preah Thong fell deeply in love and asked to marry her. Neang Neak led him down to her father's subterranean palace—where Preah Thong held firmly to the hem of her silk garment so he could travel safely beneath the waves. Impressed by the prince's courage, the Naga King blessed their union and drank the surrounding floodwaters, revealing a wide, fertile land for the couple to rule together.</p>
          <div class="key-concept">
            <span class="key-concept-title">Living History in Khmer Culture</span>
            Today, during traditional Cambodian weddings, the ceremony <em>Preah Thong Taong Sbai Neang Neak</em>—where the groom holds the edge of the bride's golden silk sash (<em>sbai</em>) as she leads him into the wedding chamber—honors this founding legend and reflects the historical respect for women and matrilineal heritage in Khmer society.
          </div>
        `,
        quiz: {
          question: 'How is the legend of Preah Thong and Neang Neak still reenacted in modern Cambodian life?',
          options: [
            'During river boat races only',
            'In traditional Khmer wedding ceremonies when the groom holds the bride’s silk sash (sbai) as she leads the way',
            'Only in university math classes',
            'As a harvest tax ritual'
          ],
          correctIndex: 1,
          explanation: 'The wedding ritual Preah Thong Taong Sbai Neang Neak directly recalls Preah Thong holding Neang Neak’s garment to journey to the Naga kingdom.'
        }
      },
      {
        title: 'The Reamker — Cambodia’s Epic of Duty & Devotion',
        readTime: '6 min read',
        summary: 'How the Khmer adaptation of the Ramayana blended heroic storytelling with Buddhist ethics, temple art, and dance.',
        content: `
          <p>The <strong>Reamker</strong> ("Glory of Rama") is Cambodia’s grand national epic poem. While sharing its ancient narrative roots with India’s <em>Ramayana</em>, Khmer poets, sculptors, and dancers reimagined the story over centuries with distinctly Cambodian philosophy—infusing it with Buddhist lessons on karma, compassion, impermanence, and righteous leadership.</p>
          <p>The epic follows noble Prince <strong>Preah Ream</strong>, his devoted wife <strong>Neang Seda</strong>, and his loyal brother <strong>Preah Leak</strong> through fourteen years of forest exile. When the ten-headed demon king <strong>Krong Reap</strong> abducts Neang Seda to his island fortress of Langka, Preah Ream allies with the monkey general <strong>Hanuman</strong>—celebrated in Khmer lore for both unstoppable bravery and playful charm—to build a stone causeway across the sea and restore moral order.</p>
          <h2>Where the Reamker Lives</h2>
          <ul>
            <li><strong>Temple Galleries:</strong> Immortalized in sandstone along Angkor Wat’s western gallery.</li>
            <li><strong>Royal Palace Murals:</strong> Painted across the 642-meter cloister surrounding the Silver Pagoda in Phnom Penh.</li>
            <li><strong>Performing Arts:</strong> Brought to life through <em>Lakhon Khol</em> (classical masked dance), Royal Ballet, and <em>Sbek Thom</em> (grand leather shadow puppetry).</li>
          </ul>
        `,
        quiz: {
          question: 'Which beloved Khmer epic is depicted in Angkor Wat’s bas-reliefs, the Silver Pagoda murals, and Lakhon Khol masked dance?',
          options: ['The Iliad', 'The Reamker', 'Beowulf', 'The Tale of Genji'],
          correctIndex: 1,
          explanation: 'The Reamker is Cambodia’s signature epic poem, central to Khmer literature, temple sculpture, painting, and classical dance.'
        }
      },
      {
        title: 'Tum Teav — Love, Loyalty & Longvek Society',
        readTime: '5 min read',
        summary: 'Cambodia’s most renowned classical tragedy and what it teaches historians about post-Angkorian life and ethics.',
        content: `
          <p>Set during the 16th-century <strong>Longvek</strong> period and passed down orally before being composed in refined poetic verse by Venerable <strong>Preah Botumthera Som</strong> in 1915, <strong>Tum Teav</strong> is often called Cambodia’s <em>Romeo and Juliet</em>—yet its moral heart is uniquely Khmer.</p>
          <p><strong>Tum</strong> is a talented young monk renowned for his soulful traditional singing, while <strong>Teav</strong> is a bright, graceful young woman from Tbong Khmum. After hearing Tum’s voice, they fall deeply in love. Tum leaves the monastery with his master's blessing to court Teav honorably, and even King Reamea becomes moved by their devotion.</p>
          <p>Tragedy unfolds when Teav’s ambitious mother and the powerful provincial governor <strong>Archoen</strong> conspire to force Teav into marrying the governor’s son, defying both Teav’s wishes and the king's decree. Beyond its heartbreak, historians treasure <em>Tum Teav</em> as a vivid portrait of post-Angkorian Cambodian villages, temple education, music, royal justice, and the timeless tension between personal conscience and rigid social hierarchy.</p>
        `,
        quiz: {
          question: 'During which historical era of Cambodia is the classical literary story Tum Teav set?',
          options: [
            'The Funan period',
            'The post-Angkorian Longvek era',
            'The 21st-century digital era',
            'The Roman Republic'
          ],
          correctIndex: 1,
          explanation: 'Tum Teav is set during Cambodia’s post-Angkorian Longvek period and reflects the social customs of that time.'
        }
      },
      {
        title: 'Thonh Chey & Judge Rabbit — Wit Over Power',
        readTime: '5 min read',
        summary: 'How popular Khmer folktales used sharp humor and wordplay to celebrate cleverness, fairness, and everyday wisdom.',
        content: `
          <p>Not all Khmer story history belongs to kings and palaces. Across rural villages, generations of grandparents and monks shared witty oral folktales around evening lamps—teaching children how sharp thinking can outmatch brute strength or unfair authority.</p>
          <h2>Thonh Chey (The Clever Commoner)</h2>
          <p>Born to a humble family, <strong>Thonh Chey</strong> rises to serve in the royal court through sheer linguistic brilliance. Whenever a proud nobleman or king tries to trap him with an impossible order or riddle, Thonh Chey interprets their words literally or turns their logic upside down—reminding listeners that wisdom is not owned by wealth or rank.</p>
          <h2>Judge Rabbit (Sophea Tonsay)</h2>
          <p>In Cambodia’s beloved animal fables, the small <strong>Judge Rabbit</strong> mediates disputes between crocodiles, tigers, elephants, and greedy humans. Using calm questioning and clever psychology rather than physical force, Judge Rabbit exposes dishonesty and defends the weak—showing why storytelling has always been one of Cambodia’s finest classrooms for ethics and critical thinking.</p>
          <blockquote>"A clever tongue and a fair heart can untie knots that a sword can only break."</blockquote>
        `,
        quiz: {
          question: 'What central theme unites the popular Khmer folk characters Thonh Chey and Judge Rabbit (Sophea Tonsay)?',
          options: [
            'Conquering empires with massive armies',
            'Using wit, logic, humor, and fairness to overcome arrogance and injustice',
            'Building space rockets',
            'Avoiding all conversation with others'
          ],
          correctIndex: 1,
          explanation: 'Both Thonh Chey and Judge Rabbit celebrate sharp reasoning, linguistic wit, and moral fairness over brute power.'
        }
      }
    ]
  },

  {
    id: 'hist-ancient',
    title: 'Ancient Civilizations: Mesopotamia, Egypt & Greece',
    author: 'Prof. Miriam Al-Mansoor',
    subject: 'History',
    level: 'HIST 101 · Ancient World',
    coverGradient: 'linear-gradient(145deg, #78350F 0%, #B45309 55%, #D97706 100%)',
    synopsis: 'Journey from the first cuneiform tablets of Sumer and the pyramids of the Nile to Athenian democracy and Hellenistic science.',
    chapters: [
      {
        title: 'River Valleys, Writing & The First Cities',
        readTime: '5 min read',
        summary: 'How irrigation agriculture along the Tigris and Euphrates sparked urban life, law codes, and recorded history.',
        content: `
          <p>Around 3500 BCE, farming communities between the Tigris and Euphrates rivers—<strong>Mesopotamia</strong> ("land between rivers")—built irrigation canals that generated reliable grain surpluses. Surpluses freed specialists to become artisans, merchants, priests, and scribes, giving rise to the world's first cities such as <strong>Uruk</strong> and <strong>Ur</strong>.</p>
          <p>Managing temple granaries and trade contracts required record-keeping, inspiring Sumerian <strong>cuneiform</strong>—wedge-shaped marks pressed into wet clay tablets. Writing marks the boundary between prehistory and recorded history.</p>
          <div class="key-concept">
            <span class="key-concept-title">Hammurabi’s Code (c. 1750 BCE)</span>
            Carved onto a tall basalt stele in Babylon, King Hammurabi’s 282 laws established the enduring principle that laws should be publicly written and enforced by the state—even though penalties still varied sharply by social class.
          </div>
        `,
        quiz: {
          question: 'What practical need originally drove the invention of cuneiform writing in ancient Sumer?',
          options: [
            'Writing fictional novels',
            'Recording grain accounts, temple inventories, and trade transactions',
            'Printing daily newspapers',
            'Sending telegraph signals'
          ],
          correctIndex: 1,
          explanation: 'Early cuneiform began as an accounting system to track agricultural surpluses, taxes, and commercial exchanges.'
        }
      },
      {
        title: 'Egypt of the Pharaohs & Monumental Statecraft',
        readTime: '5 min read',
        summary: 'Predictable Nile floods, unified kingship, hieroglyphs, and three millennia of cultural continuity.',
        content: `
          <p>While Mesopotamian rivers flooded unpredictably, Egypt's <strong>Nile River</strong> rose on a remarkably regular annual cycle, depositing fertile black silt along its banks. Protected by deserts on both flanks, Upper and Lower Egypt unified around 3100 BCE under a single ruler—the <strong>pharaoh</strong>.</p>
          <p>Egyptian ideology centered on <strong>Ma’at</strong>—cosmic order, truth, and harmony. During the Old Kingdom, massive administrative coordination built the Great Pyramids of Giza, not merely as royal tombs but as enduring symbols of state unity. Later, New Kingdom rulers like Hatshepsut and Ramesses II expanded trade networks across the eastern Mediterranean and Nubia.</p>
        `,
        quiz: {
          question: 'How did the geography of the Nile Valley shape ancient Egyptian civilization differently from Mesopotamia?',
          options: [
            'Egypt had no agriculture',
            'Predictable annual floods and protective deserts fostered long-term political unity and stability',
            'Egypt was constantly invaded from every direction every decade',
            'The Nile flowed dry for centuries at a time'
          ],
          correctIndex: 1,
          explanation: 'Regular Nile floods and natural desert barriers helped Egypt maintain centralized kingdoms for millennia.'
        }
      },
      {
        title: 'Classical Greece: Polis, Democracy & Philosophy',
        readTime: '6 min read',
        summary: 'Independent city-states, Athenian civic participation, and the birth of systematic inquiry.',
        content: `
          <p>Mountainous terrain and scattered islands divided ancient Greece into hundreds of independent city-states, each called a <strong>polis</strong>. The two most famous rivals represented opposite political experiments: <strong>Sparta</strong> forged a disciplined military oligarchy, while <strong>Athens</strong> developed direct democracy—where adult male citizens debated and voted directly in the Assembly (though women, enslaved people, and resident foreigners were excluded).</p>
          <p>Fifth- and fourth-century Athens also witnessed an extraordinary burst of drama, architecture, historical writing (Herodotus and Thucydides), and philosophy through <strong>Socrates, Plato, and Aristotle</strong>, who insisted that nature and ethics could be investigated through human reason.</p>
        `,
        quiz: {
          question: 'How did classical Athenian democracy differ from most modern national democracies?',
          options: [
            'Athens used direct citizen voting in the Assembly rather than electing a parliament of full-time representatives',
            'Everyone including women and enslaved people voted in Athens',
            'Athens had a hereditary emperor',
            'Citizens voted online'
          ],
          correctIndex: 0,
          explanation: 'Athenian democracy was a direct democracy for eligible male citizens who voted personally in the Assembly.'
        }
      },
      {
        title: 'Alexander’s Empire & The Hellenistic World',
        readTime: '5 min read',
        summary: 'How Alexander of Macedon blended Greek, Persian, Egyptian, and Indian worlds across three continents.',
        content: `
          <p>In just eleven years (334–323 BCE), <strong>Alexander the Great</strong> conquered the vast Persian Empire, reaching Egypt and the Indus Valley. Although his empire fractured into successor kingdoms upon his early death at age 32, it inaugurated the <strong>Hellenistic Age</strong>.</p>
          <p>Cities like <strong>Alexandria in Egypt</strong> became cosmopolitan hubs of scholarship. At its famous Library, Euclid systematized geometry, Eratosthenes calculated the Earth's circumference with remarkable accuracy, and Greek blended with Near Eastern traditions in art, astronomy, and trade.</p>
        `,
        quiz: {
          question: 'What was the lasting cultural legacy of Alexander the Great’s conquests?',
          options: [
            'The immediate end of trade across the Mediterranean',
            'The Hellenistic fusion of Greek, Egyptian, Persian, and Asian learning centered in cities like Alexandria',
            'The abandonment of written language',
            'The unification of the Americas'
          ],
          correctIndex: 1,
          explanation: 'The Hellenistic era spread Greek language and blended scholarly and artistic traditions across Eurasia and North Africa.'
        }
      }
    ]
  },

  {
    id: 'hist-rome-silkroad',
    title: 'The Roman Republic, Empire & Silk Road',
    author: 'Prof. Julian Moretti',
    subject: 'History',
    level: 'HIST 104 · Classical Era',
    coverGradient: 'linear-gradient(145deg, #7F1D1D 0%, #B91C1C 55%, #DC2626 100%)',
    synopsis: 'Follow Rome’s evolution from Italian republic to Mediterranean empire alongside the overland Silk Road linking Rome to Han China.',
    chapters: [
      {
        title: 'From Republic to Empire: Law & Citizenship',
        readTime: '6 min read',
        summary: 'Checks and balances in the Roman Republic, expansion across the Mediterranean, and the rise of Augustus.',
        content: `
          <p>After expelling their last king in 509 BCE, Romans built a <strong>Republic</strong> designed to prevent one-man rule: two annually elected <strong>consuls</strong> could veto each other, the Senate advised on policy, and Tribunes protected the rights of ordinary citizens (plebeians). Roman civil law—beginning with the <em>Twelve Tables</em>—introduced legal principles like innocent until proven guilty that echo in modern courts.</p>
          <p>Yet victorious expansion across the Mediterranean flooded Rome with wealth and enslaved labor, widening inequality and empowering ambitious generals loyal to their armies rather than the Senate. Following civil wars and Julius Caesar's assassination in 44 BCE, <strong>Augustus</strong> became Rome's first emperor in 27 BCE while carefully preserving republican titles.</p>
        `,
        quiz: {
          question: 'Why did the Roman Republic elect two consuls each year rather than a single lifelong executive?',
          options: [
            'Because Rome had two separate capital cities',
            'To check executive power through shared authority, mutual veto, and one-year term limits',
            'Because consuls were prohibited from commanding armies',
            'To mirror the Egyptian pharaoh system'
          ],
          correctIndex: 1,
          explanation: 'Dual consuls with one-year terms and mutual veto power were created specifically to prevent a return to monarchy.'
        }
      },
      {
        title: 'Pax Romana, Roads & Imperial Engineering',
        readTime: '5 min read',
        summary: 'Two centuries of relative stability bound together by concrete, aqueducts, and 80,000 kilometers of paved highways.',
        content: `
          <p>From 27 BCE to 180 CE, the <strong>Pax Romana</strong> ("Roman Peace") linked roughly 60 million people from Britain to Mesopotamia under common coinage, standardized weights, and imperial law. Rome excelled at practical engineering: waterproof volcanic concrete, multi-tiered <strong>aqueducts</strong> delivering fresh water to cities, and durable stone roads built primarily for legions that also turbocharged commerce.</p>
          <blockquote>"Rome did not conquer merely with legions; it endured by extending citizenship to provincial elites and giving conquered cities a stake in the empire’s prosperity."</blockquote>
        `,
        quiz: {
          question: 'Which engineering innovation enabled Roman cities to grow large populations with public baths, fountains, and sanitation?',
          options: ['Steam locomotives', 'Gravity-fed stone aqueducts', 'Suspension steel bridges', 'Wind turbines'],
          correctIndex: 1,
          explanation: 'Roman aqueducts transported clean water over tens of kilometers using precisely graded arches and channels.'
        }
      },
      {
        title: 'The Silk Road: Trade, Faith & Cultural Exchange',
        readTime: '5 min read',
        summary: 'Relay caravans bridging Han China, Central Asia, Persia, India, and the Roman Mediterranean.',
        content: `
          <p>The <strong>Silk Road</strong> was not a single paved road, but a sprawling web of oasis towns and caravan trails connecting Chang'an in Han China through Samarkand and Persia to Mediterranean ports. Few merchants traveled the entire route; goods changed hands in relays.</p>
          <div class="key-concept">
            <span class="key-concept-title">More Than Luxury Goods</span>
            Silk, porcelain, and paper flowed west while glassware, horses, gold, and grapes moved east. Just as importantly, the routes carried <strong>ideas and faiths</strong>—Buddhism traveled from India into Central and East Asia, while astronomical tables, agricultural crops, and tragically epidemic diseases crossed continents together.
          </div>
        `,
        quiz: {
          question: 'Besides luxury commodities like silk and spices, what major non-material transformations traveled along the Silk Road?',
          options: [
            'Nothing else moved along the routes',
            'Religions (like Buddhism), technologies (like papermaking), scientific ideas, and epidemic diseases',
            'Only military treaties',
            'Modern industrial machinery'
          ],
          correctIndex: 1,
          explanation: 'Silk Road networks acted as cultural highways transmitting faiths, inventions, languages, and pathogens across Eurasia.'
        }
      },
      {
        title: 'Crisis, Transformation & The Fall of the West',
        readTime: '5 min read',
        summary: 'Why the Western Roman Empire fractured in 476 CE while the Eastern Byzantine Empire thrived for another millennium.',
        content: `
          <p>By the third and fourth centuries, Rome faced simultaneous pressures: civil wars over imperial succession, currency debasement and inflation, demographic decline from plagues, and massive migrations of Germanic and steppe peoples along the Rhine and Danube frontiers.</p>
          <p>Emperor Constantine founded a prosperous eastern capital at <strong>Constantinople</strong> (330 CE) and legalized Christianity. When the last Western Roman emperor was deposed in <strong>476 CE</strong>, Western Europe fragmented into successor kingdoms—yet the wealthier Eastern Roman (<strong>Byzantine</strong>) Empire endured until 1453, preserving Roman law and classical Greek manuscripts.</p>
        `,
        quiz: {
          question: 'What happened to the Eastern half of the Roman Empire after the Western Roman Empire collapsed in 476 CE?',
          options: [
            'It vanished the exact same year',
            'It continued for nearly 1,000 more years as the Byzantine Empire centered in Constantinople',
            'It merged immediately with Han China',
            'It abandoned cities completely'
          ],
          correctIndex: 1,
          explanation: 'Centered in wealthy Constantinople, the Eastern Roman (Byzantine) Empire survived until 1453.'
        }
      }
    ]
  },

  {
    id: 'hist-medieval-renaissance',
    title: 'Medieval Worlds, Renaissance & Exploration',
    author: 'Dr. Eleanor Vance',
    subject: 'History',
    level: 'HIST 201 · 500–1600 CE',
    coverGradient: 'linear-gradient(145deg, #581C87 0%, #7E22CE 55%, #A855F7 100%)',
    synopsis: 'Explore the Islamic Golden Age, medieval universities, Gutenberg’s printing press, Renaissance humanism, and global voyages.',
    chapters: [
      {
        title: 'Feudal Europe, Guilds & The First Universities',
        readTime: '5 min read',
        summary: 'Looking past the "Dark Ages" myth to see watermills, merchant guilds, and the birth of Bologna, Paris, and Oxford.',
        content: `
          <p>Early medieval Europe was decentralized: local lords granted land (fiefs) in exchange for military service, while peasants worked manorial estates. Yet after 1000 CE, heavy iron plows, horse collars, and three-field crop rotation boosted food output and sparked urban revival.</p>
          <p>Growing towns organized artisan <strong>guilds</strong> and founded self-governing corporations of scholars and students—the world's first European <strong>universities</strong> at Bologna (1088), Paris, and Oxford—giving us academic degrees, lectures, and structured curricula still used today.</p>
        `,
        quiz: {
          question: 'Which medieval European institution introduced structured degrees and academic faculties that survive in higher education today?',
          options: ['Feudal manors', 'The medieval university (such as Bologna, Paris, and Oxford)', 'Gladiator arenas', 'Pirate fleets'],
          correctIndex: 1,
          explanation: 'Medieval universities established formal faculties, disputation, and bachelor/master/doctoral degrees.'
        }
      },
      {
        title: 'The Islamic Golden Age & House of Wisdom',
        readTime: '6 min read',
        summary: 'How scholars in Baghdad, Cairo, and Córdoba revolutionized algebra, optics, medicine, and astronomy.',
        content: `
          <p>Between the 8th and 13th centuries, the Abbasid Caliphate and Islamic Spain (Al-Andalus) fostered a dazzling intellectual synthesis. At Baghdad's <strong>House of Wisdom (Bayt al-Hikma)</strong>, Muslim, Christian, and Jewish scholars translated Greek, Persian, and Indian treatises into Arabic—and built far beyond them.</p>
          <ul>
            <li><strong>Al-Khwarizmi</strong> wrote the foundational treatise on <strong>algebra</strong> (<em>al-jabr</em>) and popularized Hindu-Arabic numerals; his Latinized name even gave us the word <strong>algorithm</strong>!</li>
            <li><strong>Ibn al-Haytham</strong> pioneered controlled experiments in optics, laying foundations for the modern scientific method.</li>
            <li><strong>Ibn Sina (Avicenna)</strong> authored the <em>Canon of Medicine</em>, used as a standard medical textbook across Europe and the Middle East for centuries.</li>
          </ul>
        `,
        quiz: {
          question: 'The modern computer science term "algorithm" derives from the name of which Islamic Golden Age mathematician?',
          options: ['Aristotle', 'Muhammad ibn Musa al-Khwarizmi', 'Julius Caesar', 'Johannes Gutenberg'],
          correctIndex: 1,
          explanation: '"Algorithm" comes from the Latinized rendering (Algorismi) of Al-Khwarizmi, whose works introduced decimal calculation and algebra.'
        }
      },
      {
        title: 'The Renaissance & The Printing Press Revolution',
        readTime: '5 min read',
        summary: 'Humanist scholarship in Italian city-states multiplied across Europe by Johannes Gutenberg’s movable type.',
        content: `
          <p>Beginning in wealthy Italian trading cities like Florence and Venice in the 14th–15th centuries, the <strong>Renaissance</strong> ("rebirth") revived classical literature, linear perspective in art, and <strong>humanism</strong>—the belief that studying history, rhetoric, and human experience cultivates capable citizens.</p>
          <div class="key-concept">
            <span class="key-concept-title">Gutenberg’s Printing Press (c. 1440)</span>
            Before movable metal type, copying a single book by hand took months and cost a small fortune. Within fifty years of Gutenberg’s press in Mainz, millions of printed books circulated across Europe—accelerating literacy, scientific peer review, and the Protestant Reformation.
          </div>
        `,
        quiz: {
          question: 'How did Johannes Gutenberg’s movable-type printing press transform 15th- and 16th-century Europe?',
          options: [
            'It made books far more expensive',
            'It slashed book costs, expanded literacy, and allowed scientific and religious ideas to spread rapidly',
            'It restricted reading exclusively to monasteries',
            'It replaced all spoken languages with Latin'
          ],
          correctIndex: 1,
          explanation: 'Mass printing democratized access to texts, standardizing knowledge and accelerating intellectual change across Europe.'
        }
      },
      {
        title: 'Maritime Voyages & The Columbian Exchange',
        readTime: '5 min read',
        summary: 'Oceanic navigation uniting the Eastern and Western Hemispheres with profound ecological and human consequences.',
        content: `
          <p>Equipped with magnetic compasses, astrolabes, lateen sails, and caravel ships, Iberian mariners sought direct sea routes to Asian spice markets—leading Vasco da Gama around Africa to India (1498) and Christopher Columbus across the Atlantic to the Caribbean (1492).</p>
          <p>The resulting <strong>Columbian Exchange</strong> permanently transformed global ecology: American crops like potatoes, maize, and tomatoes revolutionized diets across Europe, Asia, and Africa, while Eurasian livestock reshaped the Americas. Tragically, Old World pathogens decimated Indigenous American populations, and colonial plantation economies expanded the brutal transatlantic slave trade.</p>
        `,
        quiz: {
          question: 'Which staple crops originated in the Americas and transformed food production in Europe, Asia, and Africa during the Columbian Exchange?',
          options: [
            'Wheat and barley',
            'Potatoes, maize (corn), and tomatoes',
            'Rice and tea',
            'Olives and grapes'
          ],
          correctIndex: 1,
          explanation: 'Potatoes, maize, cassava, and tomatoes were domesticated in the Americas and became global dietary staples after 1492.'
        }
      }
    ]
  },

  {
    id: 'hist-modern',
    title: 'Modern World History: 1750–2000',
    author: 'Prof. Clara Lindholm',
    subject: 'History',
    level: 'HIST 210 · Modern Era',
    coverGradient: 'linear-gradient(145deg, #831843 0%, #BE185D 55%, #E11D48 100%)',
    synopsis: 'Trace how steam engines, constitutional revolutions, global conflicts, decolonization, and globalization built the modern world.',
    chapters: [
      {
        title: 'The Industrial Revolution',
        readTime: '5 min read',
        summary: 'How coal, steam power, and mechanized factories transformed work, cities, and global trade.',
        content: `
          <p>For millennia, economies ran on muscle, wind, water, and wood. Beginning in late-18th-century Britain, the <strong>Industrial Revolution</strong> harnessed coal-fired steam engines, multiplying human productive power dramatically.</p>
          <p>Mechanized textile mills shifted work from rural cottages into urban factories, while railroads and steamships shrank travel times from weeks to days. Rapid urbanization generated both immense industrial output and harsh factory conditions—sparking labor unions, public sanitation, and compulsory public education.</p>
        `,
        quiz: {
          question: 'Which energy transition powered the first wave of the Industrial Revolution in Britain?',
          options: [
            'Solar panels and wind farms',
            'Coal-fired steam engines replacing solely human, animal, and water power',
            'Nuclear reactors',
            'Geothermal plants'
          ],
          correctIndex: 1,
          explanation: 'Accessible coal reserves and improved steam engines drove early British mechanization and rail transport.'
        }
      },
      {
        title: 'Enlightenment & The Age of Revolutions',
        readTime: '5 min read',
        summary: 'Popular sovereignty, natural rights, and constitutionalism sweeping across the Atlantic world.',
        content: `
          <p>Enlightenment thinkers such as John Locke, Montesquieu, and Jean-Jacques Rousseau challenged divine-right monarchy, arguing that government legitimacy rests on the <strong>consent of the governed</strong> and separation of powers.</p>
          <p>Between 1775 and 1825, these ideas fueled interconnected Atlantic revolutions: the American Revolution forged a constitutional republic; the French Revolution dismantled feudal estates; the Haitian Revolution led by Toussaint Louverture became history's first successful antislavery republic; and independence movements liberated much of Latin America.</p>
        `,
        quiz: {
          question: 'Which Atlantic revolution created the world’s first independent republic led by formerly enslaved people?',
          options: ['The American Revolution', 'The Haitian Revolution', 'The Glorious Revolution', 'The Meiji Restoration'],
          correctIndex: 1,
          explanation: 'Haiti won independence from France in 1804 after a successful revolution led by enslaved people.'
        }
      },
      {
        title: 'Global Conflicts & Decolonization',
        readTime: '6 min read',
        summary: 'From the two World Wars and the Cold War to independence across Asia and Africa.',
        content: `
          <p>Two industrial World Wars (1914–1918 and 1939–1945) redrew global power, shattered European imperial dominance, and led to the founding of the <strong>United Nations</strong>. Immediately afterward, the ideological <strong>Cold War</strong> divided much of the globe between the United States and the Soviet Union.</p>
          <p>Simultaneously, <strong>decolonization</strong> reshaped world maps: between 1945 and 1975, dozens of nations across Asia and Africa—including India, Indonesia, Vietnam, Ghana, and Algeria—achieved independence and charted new paths in economic development and diplomacy.</p>
        `,
        quiz: {
          question: 'What was a defining geopolitical transformation across Asia and Africa between 1945 and 1975?',
          options: [
            'Rapid expansion of new European colonies',
            'Widespread decolonization and the emergence of dozens of independent nation-states',
            'Dissolution of the United Nations',
            'Complete end of international commerce'
          ],
          correctIndex: 1,
          explanation: 'Anti-colonial movements and weakened imperial powers led to rapid decolonization across Asia and Africa.'
        }
      },
      {
        title: 'Globalization & The Digital Era',
        readTime: '5 min read',
        summary: 'Container ships, microchips, and global networks connecting billions of learners and economies.',
        content: `
          <p>Two quieter late-20th-century breakthroughs reshaped everyday life: <strong>standardized shipping containers</strong> slashed global freight costs, while <strong>microprocessors</strong> brought computing power from government basements onto desks and into pockets.</p>
          <p>Following the end of the Cold War in 1991 and the opening of the World Wide Web, science, trade, and education became globally instantaneous—bringing both extraordinary access to knowledge and new challenges around climate, privacy, and equity.</p>
        `,
        quiz: {
          question: 'Which physical logistics innovation dramatically lowered global ocean shipping costs in the late 20th century?',
          options: ['Wooden galleons', 'Standardized intermodal shipping containers', 'Cargo airships', 'Canal barges'],
          correctIndex: 1,
          explanation: 'Intermodal containers allowed seamless crane transfer between ships, trains, and trucks, revolutionizing global trade.'
        }
      }
    ]
  },

  {
    id: 'hist-computing',
    title: 'History of Computing & The Information Age',
    author: 'Dr. Kenji Sato',
    subject: 'History',
    level: 'HIST 305 · Tech History',
    coverGradient: 'linear-gradient(145deg, #3730A3 0%, #6D28D9 55%, #2563EB 100%)',
    synopsis: 'Where History meets Software Engineering: from Ada Lovelace and Alan Turing to transistors, Unix, and the World Wide Web.',
    chapters: [
      {
        title: 'Babbage, Lovelace & Mechanical Calculation',
        readTime: '5 min read',
        summary: 'How 19th-century gear-driven engines inspired the very first vision of general-purpose programming.',
        content: `
          <p>Before "computer" meant an electronic box, it was a job title for human mathematicians computing navigation and astronomy tables by hand. Frustrated by human transcription errors, English inventor <strong>Charles Babbage</strong> designed the mechanical <em>Difference Engine</em> and later the programmable <strong>Analytical Engine</strong>—complete with a "mill" (CPU), "store" (memory), and punched cards borrowed from Jacquard silk looms.</p>
          <div class="key-concept">
            <span class="key-concept-title">Ada Lovelace’s Breakthrough Insight (1843)</span>
            In her famous published notes on the Analytical Engine, mathematician <strong>Ada Lovelace</strong> wrote a step-by-step algorithm to compute Bernoulli numbers—and foresaw that a general-purpose machine could manipulate symbols beyond numbers, including music and graphics.
          </div>
        `,
        quiz: {
          question: 'What visionary idea made Ada Lovelace’s 1843 notes on the Analytical Engine historically groundbreaking?',
          options: [
            'She invented the silicon microchip',
            'She published an algorithm for the machine and recognized it could process general symbols beyond arithmetic',
            'She built the first web browser',
            'She designed the first Wi-Fi router'
          ],
          correctIndex: 1,
          explanation: 'Ada Lovelace saw that programmable engines could operate on any symbolic representation, earning recognition as a pioneer of programming.'
        }
      },
      {
        title: 'Alan Turing, Codebreaking & Electronic Computers',
        readTime: '6 min read',
        summary: 'Universal Turing machines, Bletchley Park, ENIAC, and the stored-program architecture.',
        content: `
          <p>In 1936, British mathematician <strong>Alan Turing</strong> published a landmark paper defining the abstract <strong>Universal Turing Machine</strong>—proving mathematically that a single machine reading instructions from tape could execute <em>any</em> computable algorithm. During World War II, Turing and his colleagues at Bletchley Park built electromechanical codebreaking machines that helped crack the Enigma cipher.</p>
          <p>In 1945, American engineers completed <strong>ENIAC</strong>, a room-sized electronic computer using nearly 18,000 vacuum tubes. Soon after, the <strong>stored-program (von Neumann) architecture</strong> allowed instructions and data to live together in electronic memory—eliminating the need to physically rewire cables for each new program.</p>
        `,
        quiz: {
          question: 'What key breakthrough did the stored-program (von Neumann) architecture introduce?',
          options: [
            'Storing program instructions in memory alongside data instead of physically rewiring the computer',
            'Replacing binary numbers with Roman numerals',
            'Eliminating electricity from computing',
            'Connecting monitors via Bluetooth'
          ],
          correctIndex: 0,
          explanation: 'Storing instructions in memory made computers rapidly reprogrammable in software rather than hardware switches.'
        }
      },
      {
        title: 'Transistors, Unix & Personal Computers',
        readTime: '5 min read',
        summary: 'How Bell Labs’ transistor, integrated circuits, and Unix turned room-sized mainframes into personal tools.',
        content: `
          <p>Vacuum tubes were bulky, hot, and burned out constantly. In 1947 at Bell Labs, John Bardeen, Walter Brattain, and William Shockley invented the solid-state <strong>transistor</strong>. Combining millions of microscopic transistors onto silicon <strong>integrated circuits</strong> unleashed <strong>Moore's Law</strong>—doubling transistor density roughly every two years.</p>
          <p>On the software front, Ken Thompson and Dennis Ritchie created <strong>Unix</strong> and the <strong>C programming language</strong> in the early 1970s, introducing portable operating systems and composable command-line tools. By the late 1970s and 1980s, microprocessors enabled affordable personal computers from Apple, IBM, and others to enter homes and classrooms.</p>
        `,
        quiz: {
          question: 'Which 1947 invention at Bell Labs replaced fragile vacuum tubes and enabled modern silicon microchips?',
          options: ['The telegraph', 'The transistor', 'The steam turbine', 'The punched card'],
          correctIndex: 1,
          explanation: 'The solid-state transistor was smaller, cooler, faster, and vastly more reliable than vacuum tubes.'
        }
      },
      {
        title: 'ARPANET to the World Wide Web',
        readTime: '5 min read',
        summary: 'Packet switching, TCP/IP, Tim Berners-Lee’s hypertext, and the rise of open-source software.',
        content: `
          <p>In 1969, researchers linked four university computers via <strong>ARPANET</strong> using <strong>packet switching</strong>—breaking messages into small independent packets able to route around broken links. In the 1970s, Vint Cerf and Bob Kahn designed <strong>TCP/IP</strong>, the universal protocol suite that allowed disparate networks to merge into the global <strong>Internet</strong>.</p>
          <p>In 1989 at CERN, British software engineer <strong>Tim Berners-Lee</strong> invented the <strong>World Wide Web</strong>—combining URLs, HTTP, and HTML—and gave the technology away royalty-free. Paired with the open-source movement (Linux, Git, and community libraries), the Web transformed how humanity writes software, shares history, and learns together.</p>
        `,
        quiz: {
          question: 'Who invented the World Wide Web (URLs, HTTP, and HTML) at CERN in 1989?',
          options: ['Charles Babbage', 'Tim Berners-Lee', 'Johannes Gutenberg', 'Grace Hopper'],
          correctIndex: 1,
          explanation: 'Tim Berners-Lee created the Web’s core standards—HTML, HTTP, and URLs—at CERN in 1989.'
        }
      }
    ]
  }
];
