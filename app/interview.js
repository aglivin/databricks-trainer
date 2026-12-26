window.INTERVIEW_BLOCKS = [
 {
  "id": "platform",
  "t": {
   "ru": "Архитектура платформы",
   "en": "Platform architecture",
   "de": "Plattformarchitektur"
  }
 },
 {
  "id": "spark",
  "t": {
   "ru": "Spark: устройство и тюнинг",
   "en": "Spark internals and tuning",
   "de": "Spark: Aufbau und Tuning"
  }
 },
 {
  "id": "delta",
  "t": {
   "ru": "Delta Lake и таблицы",
   "en": "Delta Lake and tables",
   "de": "Delta Lake und Tabellen"
  }
 },
 {
  "id": "ingest",
  "t": {
   "ru": "Загрузка данных",
   "en": "Ingestion",
   "de": "Datenaufnahme"
  }
 },
 {
  "id": "streaming",
  "t": {
   "ru": "Streaming",
   "en": "Streaming",
   "de": "Streaming"
  }
 },
 {
  "id": "pipelines",
  "t": {
   "ru": "Lakeflow pipelines и jobs",
   "en": "Lakeflow pipelines and jobs",
   "de": "Lakeflow Pipelines und Jobs"
  }
 },
 {
  "id": "unity",
  "t": {
   "ru": "Unity Catalog и governance",
   "en": "Unity Catalog and governance",
   "de": "Unity Catalog und Governance"
  }
 },
 {
  "id": "network",
  "t": {
   "ru": "Сеть и безопасность",
   "en": "Networking and security",
   "de": "Netzwerk und Sicherheit"
  }
 },
 {
  "id": "sql",
  "t": {
   "ru": "SQL warehouses и BI",
   "en": "SQL warehouses and BI",
   "de": "SQL Warehouses und BI"
  }
 },
 {
  "id": "cicd",
  "t": {
   "ru": "CI/CD и bundles",
   "en": "CI/CD and bundles",
   "de": "CI/CD und Bundles"
  }
 },
 {
  "id": "cost",
  "t": {
   "ru": "Стоимость",
   "en": "Cost",
   "de": "Kosten"
  }
 },
 {
  "id": "genai",
  "t": {
   "ru": "GenAI и агенты",
   "en": "GenAI and agents",
   "de": "GenAI und Agenten"
  }
 },
 {
  "id": "ml",
  "t": {
   "ru": "Machine learning",
   "en": "Machine learning",
   "de": "Machine Learning"
  }
 },
 {
  "id": "design",
  "t": {
   "ru": "Архитектурные кейсы",
   "en": "Architecture design cases",
   "de": "Architektur-Cases"
  }
 },
 {
  "id": "migration",
  "t": {
   "ru": "Миграция",
   "en": "Migration",
   "de": "Migration"
  }
 },
 {
  "id": "customer",
  "t": {
   "ru": "Клиент и поведенческие вопросы",
   "en": "Customer and behavioural questions",
   "de": "Kunde und Verhaltensfragen"
  }
 },
 {
  "id": "coding",
  "t": {
   "ru": "Задачи SQL и PySpark",
   "en": "SQL and PySpark tasks",
   "de": "SQL- und PySpark-Aufgaben"
  }
 }
];
window.INTERVIEW = [
 {
  "id": "planes",
  "block": "platform",
  "level": 1,
  "q": {
   "ru": "Объясни архитектуру Databricks. Где лежат данные и где идёт compute?",
   "en": "Walk me through the Databricks architecture. Where does the data live and where does compute run?",
   "de": "Erklär die Databricks-Architektur. Wo liegen die Daten und wo läuft Compute?"
  },
  "short": {
   "ru": "Я делю платформу на три части. Control plane живёт в аккаунте Databricks: это web-приложение и backend-сервисы. Compute plane обрабатывает данные. Classic compute работает в облачном аккаунте клиента, в его сети. Serverless compute работает в аккаунте Databricks, в том же регионе, что и workspace. Третья часть — storage. Обычно данные лежат в cloud storage клиента. Есть и default storage, которым управляет Databricks. Для security-команды главный вопрос один: какой compute читает данные и по какому сетевому пути. С него я и начинаю.",
   "en": "I split it into three parts. The control plane sits in the Databricks account: the web app and the backend services. The compute plane does the actual processing. Classic compute runs in the customer's own cloud account and network; serverless runs in the Databricks account, in the same region as the workspace. The third part is storage. Usually the data sits in the customer's cloud storage, but there is also default storage that Databricks manages. For a security team, it really comes down to one question: which compute reads the data, and over which network path. That's where I start.",
   "de": "Ich teile die Plattform in drei Teile. Die Control Plane liegt im Databricks-Account: Web-App und Backend-Dienste. Die Compute Plane verarbeitet die Daten. Classic Compute läuft im Cloud-Account des Kunden, in dessen eigenem Netz. Serverless läuft im Databricks-Account, in derselben Region wie der Workspace. Der dritte Teil ist Storage. Meist liegen die Daten im Cloud Storage des Kunden, es gibt aber auch Default Storage, den Databricks verwaltet. Für ein Security-Team zählt am Ende eine Frage: Welcher Compute liest die Daten, und über welchen Netzwerkweg? Damit fange ich an."
  },
  "deep": {
   "ru": "Есть три сетевых соединения: пользователь → платформа, control plane ↔ classic compute, serverless → ресурсы клиента. Каждое защищают отдельно. Workspace storage хранит не таблицы бизнеса, а служебные данные: результаты запросов, результаты jobs, ревизии notebooks, логи. Поэтому часть производных данных есть и вне таблиц. У serverless есть сетевая граница на уровне workspace.",
   "en": "There are three network connections: users to the platform, control plane to classic compute, and serverless to customer resources. Each one is secured separately. Workspace storage holds system data rather than business tables: query results, job results, notebook revisions, logs. So derived data does exist outside your tables. Serverless has a network boundary around each workspace.",
   "de": "Es gibt drei Netzwerkverbindungen: Nutzer zur Plattform, Control Plane zu Classic Compute und Serverless zu den Ressourcen des Kunden. Jede wird separat abgesichert. Der Workspace Storage enthält Systemdaten statt Business-Tabellen: Query-Ergebnisse, Job-Ergebnisse, Notebook-Revisionen, Logs. Abgeleitete Daten liegen also auch außerhalb der Tabellen. Serverless hat eine Netzwerkgrenze pro Workspace."
  },
  "code": null,
  "traps": [
   {
    "ru": "Сказать «данные никогда не покидают аккаунт клиента». Для serverless это неверно: обработка идёт в аккаунте Databricks.",
    "en": "Saying \"data never leaves the customer account\". With serverless, processing happens in the Databricks account.",
    "de": "Zu sagen: „Daten verlassen den Kunden-Account nie.“ Bei Serverless läuft die Verarbeitung im Databricks-Account."
   },
   {
    "ru": "Забыть про workspace storage с результатами запросов.",
    "en": "Forgetting workspace storage, which holds query results.",
    "de": "Den Workspace Storage mit den Query-Ergebnissen zu vergessen."
   }
  ],
  "follow": [
   {
    "q": {
     "ru": "Клиент запрещает обработку вне своего аккаунта. Что делать?",
     "en": "The customer forbids processing outside their account. What now?",
     "de": "Der Kunde verbietet Verarbeitung außerhalb seines Accounts. Und jetzt?"
    },
    "a": {
     "ru": "Сначала уточняю, это закон или внутренняя политика. Если запрет твёрдый, беру classic compute в сети клиента. Честно говорю цену: дольше старт, больше администрирования, часть функций требует serverless.",
     "en": "First I check whether it is a legal rule or an internal policy. If it is firm, I use classic compute in the customer's network. I'm open about the price: slower starts, more administration, and some features need serverless.",
     "de": "Zuerst kläre ich, ob das Gesetz oder interne Policy ist. Wenn es fix ist, nehme ich Classic Compute im Netz des Kunden. Den Preis nenne ich offen: längerer Start, mehr Administration, und manche Funktionen brauchen Serverless."
    }
   }
  ],
  "lesson": "srvstream",
  "sources": [
   "https://docs.databricks.com/aws/en/getting-started/high-level-architecture",
   "https://docs.databricks.com/aws/en/security/network/"
  ]
 },
 {
  "id": "serverless-classic",
  "block": "platform",
  "level": 2,
  "q": {
   "ru": "Когда ты выбираешь serverless, а когда classic compute?",
   "en": "When do you choose serverless and when classic compute?",
   "de": "Wann nimmst du Serverless, wann Classic Compute?"
  },
  "short": {
   "ru": "Мой default — serverless. Платформа сама подбирает размер, масштаб и версии, а команда занимается данными. Classic я беру по конкретной причине. Например, код использует RDD или R. Или нужны init scripts и свои библиотеки на кластере. Или нужен бесконечный streaming в обычном job. Или сеть клиента требует compute внутри его аккаунта. Есть и обратная сторона: в serverless меньше ручек и нет Spark UI, вместо него query profile. Поэтому я сначала проверяю список ограничений на реальном коде, а потом обещаю сроки.",
   "en": "My default is serverless. The platform handles sizing, scaling and versions, and the team gets to work on data. I go classic when there's a concrete reason: the code uses RDDs or R, it needs init scripts or cluster libraries, it's an infinite stream in a plain job, or the network rules want compute inside the customer's account. There is a downside: serverless gives you fewer knobs, and there's no Spark UI, you get the query profile instead. So I run the limitations list against the real code before I promise any dates.",
   "de": "Mein Default ist Serverless. Die Plattform kümmert sich um Größe, Skalierung und Versionen, das Team um die Daten. Classic nehme ich bei einem konkreten Grund: Der Code nutzt RDDs oder R, er braucht Init Scripts oder Cluster Libraries, es ist ein endloser Stream in einem normalen Job, oder Compute muss im Account des Kunden laufen. Die Kehrseite: Serverless hat weniger Stellschrauben und keine Spark UI, sondern das Query Profile. Deshalb prüfe ich die Liste der Einschränkungen am echten Code, bevor ich Termine zusage."
  },
  "deep": {
   "ru": "Serverless jobs имеют два режима. Performance-optimized — default, старт быстрый. Standard стартует за 4–6 минут и тратит меньше DBU, он подходит для ночных jobs. В notebooks и jobs работают только <code>AvailableNow</code> и <code>Once</code>. Для непрерывного потока берут pipeline в continuous mode. Максимум для запуска — 7 дней. Python UDF живёт в sandbox на 1 GiB. Pools на serverless не нужны, а на classic за idle-машины платят облачному провайдеру, но не DBU.",
   "en": "Serverless jobs have two modes. Performance-optimized is the default and starts fast. Standard mode takes 4–6 minutes to start and burns fewer DBUs, so it suits nightly jobs. Notebooks and jobs only support <code>AvailableNow</code> and <code>Once</code>; for a continuous stream you use a pipeline in continuous mode. A run can last up to 7 days. Python UDFs live in a 1 GiB sandbox. Pools don't apply to serverless; on classic, idle pool machines cost cloud provider money but no DBUs.",
   "de": "Serverless Jobs haben zwei Modi. Performance-optimized ist Default und startet schnell. Der Standard-Modus braucht 4–6 Minuten zum Start und weniger DBUs, passt also für Nachtjobs. In Notebooks und Jobs gehen nur <code>AvailableNow</code> und <code>Once</code>; für einen Dauerstrom nimmt man eine Pipeline im Continuous Mode. Ein Lauf darf maximal 7 Tage dauern. Python UDFs laufen in einer Sandbox mit 1 GiB. Pools gibt es bei Serverless nicht; bei Classic kosten Idle-Maschinen Geld beim Cloud-Anbieter, aber keine DBUs."
  },
  "code": null,
  "traps": [
   {
    "ru": "Говорить «serverless всегда дешевле». Это зависит от загрузки и режима, это надо измерить.",
    "en": "Claiming serverless is always cheaper. It depends on utilisation and mode, so measure it.",
    "de": "Zu behaupten, Serverless sei immer günstiger. Das hängt von Auslastung und Modus ab, also messen."
   },
   {
    "ru": "Обещать перенос без проверки RDD, init scripts и streaming triggers.",
    "en": "Promising a move without checking RDDs, init scripts and streaming triggers.",
    "de": "Einen Umzug zuzusagen, ohne RDDs, Init Scripts und Streaming-Trigger zu prüfen."
   }
  ],
  "follow": [
   {
    "q": {
     "ru": "Как доказать, что serverless выгоднее?",
     "en": "How do you prove serverless pays off?",
     "de": "Wie belegst du, dass sich Serverless lohnt?"
    },
    "a": {
     "ru": "Беру 3–5 типичных jobs и гоняю их неделю в обоих вариантах. Сравниваю полную цену: DBU, машины, простой и время инженеров. Решение принимаю по цифрам, для каждого класса нагрузки отдельно.",
     "en": "I take three to five typical jobs and run both variants for a week. I compare the full cost: DBUs, machines, idle time and engineer hours. Then I decide per workload class, based on the numbers.",
     "de": "Ich nehme drei bis fünf typische Jobs und lasse beide Varianten eine Woche laufen. Verglichen werden die Gesamtkosten: DBUs, Maschinen, Leerlauf und Arbeitszeit. Entschieden wird je Workload-Klasse nach Zahlen."
    }
   }
  ],
  "lesson": "srvstream",
  "sources": [
   "https://docs.databricks.com/aws/en/compute/serverless/limitations",
   "https://docs.databricks.com/aws/en/jobs/run-serverless-jobs",
   "https://docs.databricks.com/aws/en/compute/cluster-config-best-practices",
   "https://docs.databricks.com/aws/en/compute/pool-index"
  ]
 },
 {
  "id": "access-modes",
  "block": "platform",
  "level": 2,
  "q": {
   "ru": "Чем отличаются standard и dedicated access mode?",
   "en": "What is the difference between standard and dedicated access mode?",
   "de": "Was ist der Unterschied zwischen Standard und Dedicated Access Mode?"
  },
  "short": {
   "ru": "Standard — это общий кластер с изоляцией пользователей. Каждый видит только то, что разрешил Unity Catalog, даже если код запускают рядом. Databricks рекомендует его для большинства задач. Dedicated отдан одному пользователю или одной группе. Его я беру, когда код требует прямого доступа к машине: RDD, R, ML runtime, GPU. Цена dedicated простая: кластеров становится больше, они чаще простаивают. Поэтому правило такое: standard по умолчанию, dedicated — по письменной причине.",
   "en": "Standard is a shared cluster with user isolation. Everyone sees only what Unity Catalog allows, even when their code runs side by side. Databricks recommends it for most workloads. Dedicated belongs to one user or one group. I use it when the code needs direct access to the machine: RDDs, R, the ML runtime, GPUs. The price of dedicated is simple: you end up with more clusters, and they sit idle more often. So my rule is standard by default, dedicated only with a written reason.",
   "de": "Standard ist ein geteilter Cluster mit Isolation zwischen den Nutzern. Jeder sieht nur, was Unity Catalog erlaubt, auch wenn der Code nebeneinander läuft. Databricks empfiehlt ihn für die meisten Workloads. Dedicated gehört einer Person oder einer Gruppe. Das nehme ich, wenn der Code direkten Zugriff auf die Maschine braucht: RDDs, R, ML Runtime, GPUs. Der Preis ist einfach: mehr Cluster, mehr Leerlauf. Meine Regel: Standard als Default, Dedicated nur mit schriftlicher Begründung."
  },
  "deep": {
   "ru": "Изоляцию делает Lakeguard: код пользователя отделён от Spark engine и от других пользователей. Поэтому на standard нет API, которые обходят engine, например RDD. Row filters и column masks на dedicated работают с DBR 15.4 LTS и требуют serverless в workspace: фильтрацию выполняет отдельный serverless compute. Старые имена — shared и single user, их ещё встречают в коде.",
   "en": "Lakeguard does the isolation: user code is separated from the Spark engine and from other users. That's why standard mode blocks APIs that bypass the engine, such as RDDs. Row filters and column masks on dedicated compute work from DBR 15.4 LTS and need serverless enabled in the workspace, because separate serverless compute does the filtering. The old names, shared and single user, still show up in code.",
   "de": "Die Isolation übernimmt Lakeguard: Nutzercode ist von der Spark Engine und von anderen Nutzern getrennt. Darum fehlen im Standard Mode APIs, die an der Engine vorbeigehen, etwa RDDs. Row Filters und Column Masks funktionieren auf Dedicated ab DBR 15.4 LTS und brauchen aktiviertes Serverless im Workspace, weil separater Serverless Compute die Filterung übernimmt. Die alten Namen Shared und Single User tauchen im Code noch auf."
  },
  "code": null,
  "traps": [
   {
    "ru": "Выбрать dedicated «чтобы всё работало» и потерять общий контроль над расходами.",
    "en": "Picking dedicated \"so everything just works\" and losing control of cost.",
    "de": "Dedicated zu nehmen, „damit alles läuft“, und dabei die Kosten aus der Hand zu geben."
   }
  ],
  "follow": [
   {
    "q": {
     "ru": "Команда говорит: на standard наш код падает. Твой шаг?",
     "en": "The team says their code fails on standard. What do you do?",
     "de": "Das Team sagt: Auf Standard bricht unser Code ab. Was machst du?"
    },
    "a": {
     "ru": "Смотрю, какой именно вызов падает. Часто это старый RDD-код, его можно переписать на DataFrame API. Если нельзя, даю dedicated только этому job.",
     "en": "I look at which call fails. Often it's old RDD code that can be rewritten with the DataFrame API. If it can't, that one job gets dedicated compute.",
     "de": "Ich schaue, welcher Aufruf scheitert. Oft ist es alter RDD-Code, den man auf die DataFrame API umschreiben kann. Wenn nicht, bekommt nur dieser Job Dedicated Compute."
    }
   }
  ],
  "lesson": "rdd",
  "sources": [
   "https://docs.databricks.com/aws/en/compute/standard-overview",
   "https://docs.databricks.com/aws/en/compute/standard-limitations",
   "https://docs.databricks.com/aws/en/compute/dedicated-limitations"
  ]
 },
 {
  "id": "workspaces-regions",
  "block": "platform",
  "level": 2,
  "q": {
   "ru": "Сколько нужно workspaces и metastores? Как быть с двумя регионами?",
   "en": "How many workspaces and metastores do you need? What about two regions?",
   "de": "Wie viele Workspaces und Metastores braucht man? Und bei zwei Regionen?"
  },
  "short": {
   "ru": "Metastore один на регион, это правило платформы. Workspace — это место для работы людей и jobs, а не граница данных. Границу данных я строю через catalogs. Маленькой команде хватает двух workspaces: dev и prod. Когда команда растёт, добавляю staging. Каталог prod привязываю только к prod workspace. Для второго региона будет второй metastore, и общие таблицы я отдаю через OpenSharing. Лишние workspaces дорого поддерживать, поэтому каждый новый должен иметь ясную причину.",
   "en": "It's one metastore per region; that's how the platform works. A workspace is a place where people and jobs work, not the data boundary. I draw the data boundary with catalogs. A small team is fine with two workspaces, dev and prod, and I add staging as the team grows. The prod catalog is bound to the prod workspace only. A second region gets its own metastore, and I share common tables through OpenSharing. Every extra workspace is something you have to maintain, so each one needs a clear reason.",
   "de": "Pro Region gibt es einen Metastore, das gibt die Plattform vor. Ein Workspace ist der Arbeitsort für Leute und Jobs, nicht die Datengrenze. Die Datengrenze ziehe ich über Catalogs. Einem kleinen Team reichen zwei Workspaces, Dev und Prod. Wächst das Team, kommt Staging dazu. Der Prod-Catalog ist nur an den Prod-Workspace gebunden. Eine zweite Region bekommt einen eigenen Metastore, gemeinsame Tabellen teile ich über OpenSharing. Jeder zusätzliche Workspace macht Arbeit, also braucht jeder einen klaren Grund."
  },
  "deep": {
   "ru": "Catalog по умолчанию виден всем workspaces, которые подключены к metastore. Binding закрывает его, и он сильнее, чем <code>GRANT</code>: пользователь с правами не откроет каталог из чужого workspace. Можно дать режим read-only. Привязать можно также external locations и credentials. Документация советует два workspaces для команд до 5 инженеров, три — для больших, физическую изоляцию — для регулируемых отраслей.",
   "en": "By default a catalog is visible from every workspace attached to the metastore. Binding closes that, and it overrides <code>GRANT</code>: a user with privileges still can't open the catalog from the wrong workspace. You can also bind it read-only, and you can bind external locations and credentials too. The docs suggest two workspaces for teams of up to five engineers, three for larger ones, and physical isolation for regulated industries.",
   "de": "Standardmäßig ist ein Catalog in allen Workspaces am Metastore sichtbar. Binding schränkt das ein und steht über <code>GRANT</code>: Auch mit Rechten lässt sich der Catalog nicht aus dem falschen Workspace öffnen. Read-only geht ebenfalls, und auch External Locations und Credentials lassen sich binden. Die Doku empfiehlt zwei Workspaces für Teams bis fünf Engineers, drei für größere und physische Isolation für regulierte Branchen."
  },
  "code": null,
  "traps": [
   {
    "ru": "Регистрировать одну external table в двух metastores. Метаданные разойдутся.",
    "en": "Registering the same external table in two metastores. The metadata will drift apart.",
    "de": "Dieselbe External Table in zwei Metastores zu registrieren. Die Metadaten laufen auseinander."
   },
   {
    "ru": "Делать workspace на каждую команду без причины.",
    "en": "Creating a workspace per team without a reason.",
    "de": "Ohne Grund pro Team einen Workspace anzulegen."
   }
  ],
  "follow": [
   {
    "q": {
     "ru": "Разработчику нужны prod-данные для теста. Как?",
     "en": "A developer needs prod data for a test. How?",
     "de": "Eine Entwicklerin braucht Prod-Daten für einen Test. Wie?"
    },
    "a": {
     "ru": "Привязываю prod-каталог к dev workspace в режиме read-only и даю права на нужную схему. PII закрываю масками. Писать в prod из dev нельзя.",
     "en": "I bind the prod catalog to the dev workspace as read-only and grant access to the schema they need. PII stays masked. Nobody writes to prod from dev.",
     "de": "Ich binde den Prod-Catalog read-only an den Dev-Workspace und gebe Rechte auf das nötige Schema. PII bleibt maskiert. Aus Dev schreibt niemand nach Prod."
    }
   }
  ],
  "lesson": "regions",
  "sources": [
   "https://docs.databricks.com/aws/en/data-governance/unity-catalog/best-practices",
   "https://docs.databricks.com/aws/en/data-governance/unity-catalog/access-control/workspace-catalog-binding",
   "https://docs.databricks.com/aws/en/opensharing/",
   "https://docs.databricks.com/aws/en/developers/best-practices"
  ]
 },
 {
  "id": "job-stage-task",
  "block": "spark",
  "level": 1,
  "q": {
   "ru": "Что происходит, когда Spark выполняет запрос? Объясни job, stage, task и shuffle.",
   "en": "What happens when Spark runs a query? Explain job, stage, task and shuffle.",
   "de": "Was passiert, wenn Spark eine Query ausführt? Erklär Job, Stage, Task und Shuffle."
  },
  "short": {
   "ru": "Driver строит план и ничего не считает, пока нет action. Action, например запись таблицы, запускает job. Spark делит job на stages. Граница stage — это shuffle, то есть момент, когда строки с одним ключом должны попасть в одно место. Внутри stage идут tasks: один task обрабатывает один partition на одном core. Shuffle — самая дорогая часть: это диск, сериализация и сеть. Поэтому в тюнинге я задаю два вопроса. Можно ли читать меньше данных? Можно ли убрать или уменьшить shuffle?",
   "en": "The driver builds a plan and computes nothing until there's an action. An action, say writing a table, kicks off a job. Spark splits the job into stages, and the boundary between stages is a shuffle, the point where rows with the same key have to end up in the same place. Inside a stage you have tasks: one task processes one partition on one core. The shuffle is the expensive bit, because it hits disk, serialisation and network. So when I tune, I ask two questions: can we read less data, and can we remove or shrink a shuffle?",
   "de": "Der Driver baut einen Plan und rechnet erst, wenn eine Action kommt. Eine Action, zum Beispiel das Schreiben einer Tabelle, startet einen Job. Spark teilt den Job in Stages. Die Grenze zwischen Stages ist ein Shuffle: Zeilen mit demselben Schlüssel müssen an denselben Ort. In einer Stage laufen Tasks, und ein Task verarbeitet eine Partition auf einem Core. Der Shuffle ist der teure Teil, weil er Platte, Serialisierung und Netzwerk braucht. Beim Tuning frage ich deshalb zweierlei: Können wir weniger lesen? Und können wir einen Shuffle vermeiden oder verkleinern?"
  },
  "deep": {
   "ru": "Narrow-операции (<code>filter</code>, <code>select</code>) остаются в одном stage. Wide-операции (<code>groupBy</code>, обычный <code>join</code>, <code>distinct</code>) дают shuffle. Число cores задаёт максимум параллельных tasks. Если partitions меньше, чем cores, часть кластера простаивает. Stage заканчивается вместе с самым медленным task, поэтому один перекошенный partition держит всех. В Spark UI я иду так: jobs timeline → самый долгий stage → skew или spill → I/O.",
   "en": "Narrow operations (<code>filter</code>, <code>select</code>) stay in one stage. Wide ones (<code>groupBy</code>, a regular <code>join</code>, <code>distinct</code>) cause a shuffle. The number of cores caps parallel tasks; if you have fewer partitions than cores, part of the cluster sits idle. A stage finishes with its slowest task, so one skewed partition holds everyone up. In the Spark UI I go from the jobs timeline to the longest stage, then check skew or spill, then I/O.",
   "de": "Narrow-Operationen (<code>filter</code>, <code>select</code>) bleiben in einer Stage. Wide-Operationen (<code>groupBy</code>, normaler <code>join</code>, <code>distinct</code>) lösen einen Shuffle aus. Die Zahl der Cores begrenzt die parallelen Tasks; bei weniger Partitionen als Cores steht ein Teil des Clusters still. Eine Stage endet mit ihrem langsamsten Task, darum hält eine schiefe Partition alle auf. In der Spark UI gehe ich so vor: Jobs Timeline, längste Stage, dann Skew oder Spill, dann I/O."
  },
  "code": null,
  "traps": [
   {
    "ru": "Сказать «больше машин — быстрее». При skew или одном task новые машины не помогут.",
    "en": "Saying \"more machines means faster\". With skew or a single task, extra machines do nothing.",
    "de": "„Mehr Maschinen, also schneller“ zu sagen. Bei Skew oder nur einem Task helfen sie nicht."
   }
  ],
  "follow": [
   {
    "q": {
     "ru": "Зачем нужна lazy evaluation?",
     "en": "Why is evaluation lazy?",
     "de": "Warum wertet Spark lazy aus?"
    },
    "a": {
     "ru": "Spark видит весь план до запуска. Поэтому он переносит фильтры ближе к чтению, читает только нужные колонки и выбирает тип join.",
     "en": "Spark sees the whole plan before it runs. So it can push filters down to the read, load only the columns it needs, and choose the join type.",
     "de": "Spark sieht den ganzen Plan vor dem Start. So kann es Filter zum Lesen vorziehen, nur nötige Spalten laden und den Join-Typ wählen."
    }
   }
  ],
  "lesson": "jvm",
  "sources": [
   "https://spark.apache.org/docs/latest/cluster-overview.html",
   "https://spark.apache.org/docs/latest/rdd-programming-guide.html",
   "https://docs.databricks.com/aws/en/optimizations/spark-ui-guide/"
  ]
 },
 {
  "id": "skew",
  "block": "spark",
  "level": 2,
  "q": {
   "ru": "Join идёт час, 199 из 200 tasks закончились за минуту. Что происходит и что ты делаешь?",
   "en": "A join runs for an hour and 199 of 200 tasks finished in a minute. What is going on and what do you do?",
   "de": "Ein Join läuft eine Stunde, 199 von 200 Tasks waren nach einer Minute fertig. Was ist los und was machst du?"
  },
  "short": {
   "ru": "Это data skew: один ключ держит большую часть строк, и один task тянет их все. Сначала я подтверждаю это. На странице stage сравниваю max и 75-й перцентиль времени. Потом смотрю, какой ключ виноват. Часто это <code>NULL</code> или технический код вроде «неизвестный клиент». Такие строки я убираю до join или считаю отдельно. Если вторая таблица маленькая, делаю broadcast, и shuffle исчезает. Adaptive Query Execution умеет делить перекошенные partitions сам, но у него есть пороги. Salting оставляю на конец, потому что он усложняет код.",
   "en": "That's data skew: one key holds most of the rows and a single task is dragging all of them. First I confirm it. On the stage page I compare the max task time with the 75th percentile, then I look at which key is to blame. Quite often it's <code>NULL</code> or a technical code like \"unknown customer\". I filter those rows out before the join or handle them separately. If the other table is small, I broadcast it and the shuffle is gone. Adaptive Query Execution can split skewed partitions on its own, but it has thresholds. Salting comes last, because it makes the code harder to read.",
   "de": "Das ist Data Skew: Ein Schlüssel hält den Großteil der Zeilen, und ein Task schleppt sie alle. Zuerst bestätige ich das. Auf der Stage-Seite vergleiche ich das Maximum mit dem 75. Perzentil, dann suche ich den Schlüssel. Oft ist es <code>NULL</code> oder ein technischer Code wie „unbekannter Kunde“. Solche Zeilen filtere ich vor dem Join oder rechne sie getrennt. Ist die andere Tabelle klein, mache ich einen Broadcast, dann entfällt der Shuffle. Adaptive Query Execution teilt schiefe Partitionen selbst, hat aber Schwellenwerte. Salting kommt zuletzt, weil es den Code komplizierter macht."
  },
  "deep": {
   "ru": "AQE считает partition перекошенным, если он больше 256 MB <b>и</b> больше медианы в 5 раз. Оба условия обязательны. Есть и ограничения по типу join: для LEFT OUTER он делит только левую сторону, для RIGHT OUTER только правую, для FULL OUTER не делит. Aggregation он не лечит. В streaming AQE для этого не работает. Salting добавляет к ключу случайный номер, а вторую таблицу размножает на все номера, поэтому множитель держу маленьким.",
   "en": "AQE treats a partition as skewed only if it's larger than 256 MB <b>and</b> more than five times the median. Both conditions must hold. Join type matters too: for LEFT OUTER it only splits the left side, for RIGHT OUTER only the right, and for FULL OUTER nothing. It doesn't fix skewed aggregations, and it isn't used for streaming. Salting adds a random number to the key and replicates the other table for every number, so I keep the factor small.",
   "de": "AQE hält eine Partition nur dann für schief, wenn sie größer als 256 MB <b>und</b> mehr als fünfmal so groß wie der Median ist. Beides muss zutreffen. Auch der Join-Typ zählt: Bei LEFT OUTER wird nur die linke Seite geteilt, bei RIGHT OUTER nur die rechte, bei FULL OUTER nichts. Schiefe Aggregationen löst AQE nicht, und im Streaming greift es nicht. Salting hängt eine Zufallszahl an den Schlüssel und vervielfacht die andere Tabelle, darum halte ich den Faktor klein."
  },
  "code": "from pyspark.sql import functions as F\n\nsalted_facts = facts.withColumn(\"salt\", (F.rand() * 16).cast(\"int\"))\nsalted_dim = dim.crossJoin(spark.range(16).select(F.col(\"id\").cast(\"int\").alias(\"salt\")))\nresult = salted_facts.join(salted_dim, [\"customer_id\", \"salt\"]).drop(\"salt\")",
  "traps": [
   {
    "ru": "Сразу увеличить кластер. Один task всё равно работает на одном core.",
    "en": "Scaling the cluster first. One task still runs on one core.",
    "de": "Zuerst den Cluster zu vergrößern. Ein Task läuft trotzdem auf einem Core."
   },
   {
    "ru": "Предложить salting первым шагом, не посмотрев на ключ.",
    "en": "Offering salting as step one without looking at the key.",
    "de": "Salting als ersten Schritt zu nennen, ohne den Schlüssel anzusehen."
   }
  ],
  "follow": [
   {
    "q": {
     "ru": "Почему AQE не помог?",
     "en": "Why didn't AQE help?",
     "de": "Warum hat AQE nicht geholfen?"
    },
    "a": {
     "ru": "Обычно partition не дошёл до порога, или перекошена не та сторона outer join, или это aggregation. Проверяю план и тип join, потом снижаю порог или меняю запрос.",
     "en": "Usually the partition is below the threshold, the skew is on the wrong side of an outer join, or it's an aggregation. I check the plan and join type, then lower the threshold or change the query.",
     "de": "Meist liegt die Partition unter dem Schwellenwert, der Skew sitzt auf der falschen Seite eines Outer Joins, oder es ist eine Aggregation. Ich prüfe Plan und Join-Typ, dann senke ich den Schwellenwert oder ändere die Query."
    }
   }
  ],
  "lesson": "joins",
  "sources": [
   "https://docs.databricks.com/aws/en/optimizations/aqe",
   "https://docs.databricks.com/aws/en/optimizations/spark-ui-guide/long-spark-stage-page",
   "https://docs.databricks.com/aws/en/transform/optimize-joins"
  ]
 },
 {
  "id": "joins",
  "block": "spark",
  "level": 2,
  "q": {
   "ru": "Какие стратегии join есть в Spark? Когда broadcast опасен?",
   "en": "Which join strategies does Spark have? When is broadcast dangerous?",
   "de": "Welche Join-Strategien hat Spark? Wann ist Broadcast gefährlich?"
  },
  "short": {
   "ru": "Главных две. Broadcast hash join отправляет маленькую таблицу на все executors, и shuffle не нужен. Это лучший вариант для факта с маленькой dimension. Sort-merge join перемещает и сортирует обе стороны по ключу. Он медленнее, зато работает для двух больших таблиц. Ещё есть shuffle hash join, без сортировки. Broadcast опасен, когда таблица только кажется маленькой. Она едет через driver и лежит в памяти каждого executor. Если она вырастет, job упадёт ночью. Поэтому hint я ставлю только там, где размер ограничен по смыслу.",
   "en": "Two matter most. A broadcast hash join ships the small table to every executor, so there's no shuffle. That's ideal for a fact table and a small dimension. A sort-merge join shuffles and sorts both sides on the key. It's slower, but it copes with two big tables. There's also a shuffle hash join, which skips the sort. Broadcast gets dangerous when a table only looks small: it passes through the driver and sits in memory on every executor. If it grows, the job dies one night. So I only hint it where the size is naturally bounded.",
   "de": "Zwei sind entscheidend. Ein Broadcast Hash Join schickt die kleine Tabelle an alle Executors, damit entfällt der Shuffle. Das ist ideal für eine Faktentabelle mit kleiner Dimension. Ein Sort-Merge Join verteilt und sortiert beide Seiten nach dem Schlüssel. Er ist langsamer, kommt aber mit zwei großen Tabellen klar. Dazu gibt es den Shuffle Hash Join ohne Sortierung. Gefährlich wird Broadcast, wenn eine Tabelle nur klein aussieht: Sie geht durch den Driver und liegt im Speicher jedes Executors. Wächst sie, stirbt der Job irgendwann nachts. Den Hint setze ich nur, wo die Größe fachlich begrenzt ist."
  },
  "deep": {
   "ru": "В open-source Spark порог broadcast — 10 MB по оценке до запуска. AQE на Databricks может поменять sort-merge на broadcast во время работы, если реальный размер меньше 30 MB. Но планировать broadcast заранее дешевле: shuffle тогда не начинается. AQE не меняет порядок joins, для этого нужна статистика. Для LEFT OUTER нельзя сделать broadcast левой стороны. Photon меняет sort-merge join на hash join.",
   "en": "In open-source Spark the broadcast threshold is 10 MB, based on estimates before the run. On Databricks, AQE can switch a sort-merge join to broadcast at runtime when the real size is under 30 MB. Planning it upfront is still cheaper, because the shuffle never starts. AQE doesn't reorder joins; that needs statistics. You can't broadcast the left side of a LEFT OUTER join. Photon replaces sort-merge joins with hash joins.",
   "de": "In Open-Source-Spark liegt die Broadcast-Schwelle bei 10 MB, geschätzt vor dem Lauf. Auf Databricks kann AQE zur Laufzeit von Sort-Merge auf Broadcast wechseln, wenn die echte Größe unter 30 MB liegt. Früh geplant ist trotzdem günstiger, weil der Shuffle gar nicht startet. AQE ändert die Join-Reihenfolge nicht, dafür braucht es Statistiken. Bei LEFT OUTER lässt sich die linke Seite nicht broadcasten. Photon ersetzt Sort-Merge Joins durch Hash Joins."
  },
  "code": "SELECT /*+ BROADCAST(d) */ f.order_id, d.region\nFROM sales.fact_orders f\nJOIN sales.dim_store d ON f.store_id = d.store_id",
  "traps": [
   {
    "ru": "Забыть про driver: большой broadcast сначала собирается на нём.",
    "en": "Forgetting the driver: a large broadcast is collected there first.",
    "de": "Den Driver zu vergessen: Ein großer Broadcast wird zuerst dort gesammelt."
   },
   {
    "ru": "Не заметить exploding join: дубли ключа умножают строки.",
    "en": "Missing an exploding join, where duplicate keys multiply rows.",
    "de": "Einen explodierenden Join zu übersehen: Doppelte Schlüssel vervielfachen Zeilen."
   }
  ],
  "follow": [
   {
    "q": {
     "ru": "Обе таблицы большие, join каждый день. Что ещё можно сделать?",
     "en": "Both tables are large and you join them daily. What else can you do?",
     "de": "Beide Tabellen sind groß, der Join läuft täglich. Was geht noch?"
    },
    "a": {
     "ru": "Фильтрую и агрегирую до join. Обрабатываю только изменения за день. Кластеризую таблицы по ключу фильтра. Если join одинаковый для всех, сохраняю результат один раз.",
     "en": "I filter and aggregate before the join, process only the day's changes, and cluster the tables on the filter key. If everyone needs the same join, I store the result once.",
     "de": "Ich filtere und aggregiere vor dem Join, verarbeite nur die Änderungen des Tages und clustere nach dem Filterschlüssel. Brauchen alle denselben Join, speichere ich das Ergebnis einmal."
    }
   }
  ],
  "lesson": "joins",
  "sources": [
   "https://docs.databricks.com/aws/en/optimizations/aqe",
   "https://spark.apache.org/docs/latest/sql-performance-tuning.html",
   "https://docs.databricks.com/aws/en/compute/photon",
   "https://docs.databricks.com/aws/en/transform/join"
  ]
 },
 {
  "id": "oom",
  "block": "spark",
  "level": 2,
  "q": {
   "ru": "Job падает с OutOfMemory. Как отличить driver от executor и что делать?",
   "en": "A job fails with OutOfMemory. How do you tell driver from executor, and what do you do?",
   "de": "Ein Job bricht mit OutOfMemory ab. Wie unterscheidest du Driver und Executor, und was tust du?"
  },
  "short": {
   "ru": "Сначала смотрю, кто умер. Если driver, причина обычно в коде: <code>collect()</code>, <code>toPandas()</code> или слишком большой broadcast. Больше памяти здесь только прячет ошибку. Я пишу результат в таблицу и беру в driver маленькую выборку. Если умирает executor, один task получил слишком много данных. Причины: мало shuffle partitions, skew, тяжёлый UDF или window без <code>PARTITION BY</code>. Чтобы проверить гипотезу, беру машины с двойной памятью на core. Если помогло, это память, и дальше я решаю, чинить код или платить.",
   "en": "First I check who died. If it's the driver, the cause is usually in the code: a <code>collect()</code>, a <code>toPandas()</code>, or a broadcast that's too big. More memory just hides that. I write the result to a table and bring back only a small sample. If it's an executor, one task got too much data. Typical reasons are too few shuffle partitions, skew, a heavy UDF, or a window without <code>PARTITION BY</code>. To test the theory, I double the memory per core. If that helps, it really is memory, and then I decide whether to fix the code or pay for it.",
   "de": "Zuerst schaue ich, wer gestorben ist. Beim Driver liegt es meist am Code: <code>collect()</code>, <code>toPandas()</code> oder ein zu großer Broadcast. Mehr Speicher versteckt das nur. Ich schreibe das Ergebnis in eine Tabelle und hole nur eine kleine Stichprobe. Stirbt ein Executor, hat ein Task zu viele Daten bekommen. Typische Gründe: zu wenige Shuffle Partitions, Skew, eine schwere UDF oder ein Window ohne <code>PARTITION BY</code>. Zum Test verdopple ich den Speicher pro Core. Hilft das, ist es wirklich der Speicher, und dann entscheide ich: Code reparieren oder bezahlen."
  },
  "deep": {
   "ru": "Важно отношение памяти к cores, а не общая память кластера. Пример из документации: было 4 cores и 16 GB, стало 4 cores и 32 GB, то есть 8 GB на core вместо 4. <b>Spill</b> — это не падение: Spark не хватило execution memory, и он пишет на диск. Job идёт, но медленно. Быстрые меры: <code>spark.sql.shuffle.partitions = auto</code>, меньше колонок, меньше длинных строк. У driver есть предел <code>spark.driver.maxResultSize</code>, в Spark по умолчанию 1 GB. Поднимать его — плохой первый шаг.",
   "en": "What counts is memory per core, not the cluster total. The docs example goes from 4 cores with 16 GB to 4 cores with 32 GB, so 8 GB per core instead of 4. <b>Spill</b> isn't a crash: Spark ran short of execution memory and writes to disk, so the job survives but crawls. Quick wins are <code>spark.sql.shuffle.partitions = auto</code>, fewer columns and fewer long strings. The driver also has a cap, <code>spark.driver.maxResultSize</code>, 1 GB by default in Spark. Raising it is a poor first move.",
   "de": "Entscheidend ist der Speicher pro Core, nicht die Summe im Cluster. Beispiel aus der Doku: von 4 Cores mit 16 GB auf 4 Cores mit 32 GB, also 8 statt 4 GB pro Core. <b>Spill</b> ist kein Absturz: Spark fehlt Execution Memory, es schreibt auf Platte, der Job läuft weiter, aber zäh. Schnell helfen <code>spark.sql.shuffle.partitions = auto</code>, weniger Spalten und weniger lange Strings. Der Driver hat zudem ein Limit, <code>spark.driver.maxResultSize</code>, in Spark standardmäßig 1 GB. Es hochzusetzen ist ein schlechter erster Schritt."
  },
  "code": null,
  "traps": [
   {
    "ru": "Сразу добавить памяти, не спросив, кто упал.",
    "en": "Adding memory without asking which process died.",
    "de": "Sofort mehr Speicher zu geben, ohne zu fragen, wer gestorben ist."
   }
  ],
  "follow": [
   {
    "q": {
     "ru": "Executors пропадают, но ошибок памяти нет. Что это?",
     "en": "Executors disappear but there are no memory errors. What is it?",
     "de": "Executors verschwinden, aber ohne Speicherfehler. Was ist das?"
    },
    "a": {
     "ru": "Проверяю event log кластера. Возможно, провайдер забрал spot-машины или autoscaling убрал узлы. Тогда лечу не память, а тип машин.",
     "en": "I check the cluster event log. The provider may have reclaimed spot machines, or autoscaling removed nodes. Then the fix is the machine type, not memory.",
     "de": "Ich prüfe das Event Log des Clusters. Vielleicht hat der Anbieter Spot-Maschinen zurückgeholt oder Autoscaling hat Knoten entfernt. Dann ändere ich den Maschinentyp, nicht den Speicher."
    }
   }
  ],
  "lesson": "jvm",
  "sources": [
   "https://docs.databricks.com/aws/en/optimizations/spark-ui-guide/spark-memory-issues",
   "https://spark.apache.org/docs/latest/configuration.html",
   "https://docs.databricks.com/aws/en/optimizations/spark-ui-guide/long-spark-stage-page"
  ]
 },
 {
  "id": "repartition",
  "block": "spark",
  "level": 1,
  "q": {
   "ru": "В чём разница между repartition и coalesce? Когда они нужны?",
   "en": "What is the difference between repartition and coalesce? When do you need them?",
   "de": "Was ist der Unterschied zwischen repartition und coalesce? Wann braucht man sie?"
  },
  "short": {
   "ru": "<code>repartition</code> делает полный shuffle и раскладывает строки ровно. Он может и увеличить, и уменьшить число partitions. <code>coalesce</code> только склеивает соседние partitions, без shuffle. Он дешевле, но куски могут выйти неровными. Есть ловушка: <code>coalesce(1)</code> перед записью может загнать весь предыдущий расчёт на один узел. Сегодня я редко ставлю их руками. AQE сам склеивает мелкие shuffle partitions, а размер файлов в таблице держит <code>OPTIMIZE</code>. Руками — только если профиль показал причину.",
   "en": "<code>repartition</code> does a full shuffle and spreads rows evenly, and it can go up or down. <code>coalesce</code> just glues neighbouring partitions together without a shuffle. It's cheaper, but the pieces can come out uneven. There's a trap: <code>coalesce(1)</code> before a write can push all of the upstream work onto one node. These days I rarely set either by hand. AQE merges small shuffle partitions, and <code>OPTIMIZE</code> looks after file sizes in the table. I only step in when a profile gives me a reason.",
   "de": "<code>repartition</code> macht einen vollen Shuffle und verteilt die Zeilen gleichmäßig, nach oben wie nach unten. <code>coalesce</code> klebt nur benachbarte Partitionen zusammen, ohne Shuffle. Das ist billiger, aber die Stücke können ungleich werden. Die Falle: <code>coalesce(1)</code> vor dem Schreiben kann die ganze vorherige Arbeit auf einen Knoten drücken. Heute setze ich beides selten von Hand. AQE fasst kleine Shuffle Partitions zusammen, und <code>OPTIMIZE</code> kümmert sich um die Dateigrößen. Ich greife nur ein, wenn das Profil einen Grund zeigt."
  },
  "deep": {
   "ru": "<code>coalesce</code> — narrow dependency: 1000 partitions превращаются в 100, и каждый новый забирает 10 старых. Больше partitions он не сделает. Если нужен один файл, но расчёт тяжёлый, <code>repartition(1)</code> лучше: сначала параллельная работа, потом один shuffle. AQE целится примерно в 64 MB на partition после shuffle. Для managed tables predictive optimization запускает <code>OPTIMIZE</code> сам.",
   "en": "<code>coalesce</code> is a narrow dependency: going from 1000 to 100, each new partition claims 10 old ones. It can't increase the count. If you need a single file but the work is heavy, <code>repartition(1)</code> is the better choice: the work stays parallel, then you pay for one shuffle. AQE aims for about 64 MB per partition after a shuffle. On managed tables, predictive optimization runs <code>OPTIMIZE</code> for you.",
   "de": "<code>coalesce</code> ist eine Narrow Dependency: Von 1000 auf 100 übernimmt jede neue Partition zehn alte. Erhöhen kann es die Zahl nicht. Braucht man eine einzige Datei bei schwerer Rechnung, ist <code>repartition(1)</code> besser: Die Arbeit bleibt parallel, danach kommt ein Shuffle. AQE zielt nach dem Shuffle auf etwa 64 MB pro Partition. Bei Managed Tables startet Predictive Optimization das <code>OPTIMIZE</code> selbst."
  },
  "code": null,
  "traps": [
   {
    "ru": "Лечить мелкие файлы через <code>repartition</code> в каждом job вместо обслуживания таблицы.",
    "en": "Fighting small files with <code>repartition</code> in every job instead of maintaining the table.",
    "de": "Kleine Dateien in jedem Job mit <code>repartition</code> zu bekämpfen, statt die Tabelle zu pflegen."
   }
  ],
  "follow": [
   {
    "q": {
     "ru": "Сколько shuffle partitions ты ставишь?",
     "en": "How many shuffle partitions do you set?",
     "de": "Wie viele Shuffle Partitions stellst du ein?"
    },
    "a": {
     "ru": "Обычно <code>auto</code>. Фиксированные 200 — это старый default, он редко подходит и маленьким, и большим данным.",
     "en": "Usually <code>auto</code>. A fixed 200 is the old default, and it rarely fits both small and large data.",
     "de": "Meistens <code>auto</code>. Fixe 200 sind der alte Default und passen selten für kleine und große Daten zugleich."
    }
   }
  ],
  "lesson": "jvm",
  "sources": [
   "https://spark.apache.org/docs/latest/api/python/reference/pyspark.sql/api/pyspark.sql.DataFrame.coalesce.html",
   "https://docs.databricks.com/aws/en/optimizations/aqe",
   "https://docs.databricks.com/aws/en/tables/operations/optimize",
   "https://docs.databricks.com/aws/en/optimizations/predictive-optimization"
  ]
 },
 {
  "id": "udf",
  "block": "spark",
  "level": 1,
  "q": {
   "ru": "Почему Python UDF медленный и что предложить вместо него?",
   "en": "Why is a Python UDF slow and what do you suggest instead?",
   "de": "Warum ist eine Python UDF langsam, und was schlägst du stattdessen vor?"
  },
  "short": {
   "ru": "Обычный Python UDF гоняет данные между Spark и отдельным процессом Python, и функция вызывается на каждую строку. К тому же optimizer не видит, что внутри, и не может ничего упростить. Поэтому порядок у меня такой. Сначала встроенные функции: их больше, чем кажется, и они закрывают почти всё. Если логика действительно своя, беру pandas UDF: он работает пачками через Arrow. Обычный UDF оставляю для редких случаев на малых данных. На code review это частая находка: люди пишут UDF для того, что делает одна SQL-функция.",
   "en": "A plain Python UDF moves data back and forth between Spark and a separate Python process, and the function is called for every row. On top of that, the optimizer can't see inside, so it can't simplify anything. So I go in this order. Built-in functions first; there are more of them than people think, and they cover almost everything. If the logic really is custom, a pandas UDF, which works in batches through Arrow. A plain UDF is for rare cases on small data. I see this a lot in code review: someone wrote a UDF for something a single SQL function already does.",
   "de": "Eine normale Python UDF schiebt Daten zwischen Spark und einem eigenen Python-Prozess hin und her, und die Funktion läuft für jede Zeile einzeln. Außerdem sieht der Optimizer nicht hinein und kann nichts vereinfachen. Darum gehe ich so vor: zuerst eingebaute Funktionen, davon gibt es mehr, als viele denken, und sie decken fast alles ab. Ist die Logik wirklich speziell, eine Pandas UDF, die über Arrow in Batches arbeitet. Die normale UDF bleibt für seltene Fälle mit wenig Daten. Im Code Review sehe ich das oft: eine UDF für etwas, das eine einzige SQL-Funktion schon kann."
  },
  "deep": {
   "ru": "По документации pandas UDF может быть до 100 раз быстрее построчного UDF. Это верхняя граница, а не обещание. С Spark 4.2 (DBR 19) обычный UDF тоже передаёт данные через Arrow по умолчанию, но функция всё равно работает по строке. Для ML-модели беру iterator-вариант: модель загружается один раз на partition, а не на каждую пачку. Осторожно с группами: UDF вида Series → scalar грузит всю группу в память. Photon не выполняет UDF, такая часть плана уходит на обычный Spark.",
   "en": "The docs say a pandas UDF can be up to 100 times faster than a row-at-a-time UDF. That's a ceiling, not a promise. Since Spark 4.2 (DBR 19) a plain UDF also moves data through Arrow by default, but the function still works one row at a time. For an ML model I use the iterator variant, so the model loads once rather than for every batch. Be careful with groups: a Series-to-scalar UDF loads the whole group into memory. Photon doesn't run UDFs, so that part of the plan falls back to regular Spark.",
   "de": "Laut Doku kann eine Pandas UDF bis zu 100-mal schneller sein als eine zeilenweise UDF. Das ist die Obergrenze, kein Versprechen. Seit Spark 4.2 (DBR 19) überträgt auch die normale UDF ihre Daten standardmäßig über Arrow, die Funktion arbeitet aber weiter zeilenweise. Für ein ML-Modell nehme ich die Iterator-Variante, damit das Modell nur einmal geladen wird und nicht für jeden Batch. Vorsicht bei Gruppen: Eine Series-to-Scalar-UDF lädt die ganze Gruppe in den Speicher. Photon führt keine UDFs aus, dieser Teil des Plans läuft dann über normales Spark."
  },
  "code": "import pandas as pd\nfrom pyspark.sql.functions import pandas_udf\n\n@pandas_udf(\"double\")\ndef net_price(gross: pd.Series, rate: pd.Series) -> pd.Series:\n    return gross / (1 + rate)",
  "traps": [
   {
    "ru": "Сказать «Python медленный». PySpark DataFrame API работает в engine, медленный только UDF.",
    "en": "Saying \"Python is slow\". The PySpark DataFrame API runs in the engine; only the UDF is slow.",
    "de": "„Python ist langsam“ zu sagen. Die PySpark DataFrame API läuft in der Engine, langsam ist nur die UDF."
   }
  ],
  "follow": [
   {
    "q": {
     "ru": "Нужна одна и та же логика в SQL и Python. Где её держать?",
     "en": "You need the same logic in SQL and Python. Where do you keep it?",
     "de": "Dieselbe Logik wird in SQL und Python gebraucht. Wohin damit?"
    },
    "a": {
     "ru": "В функции Unity Catalog. У неё одно имя, права и lineage, и её вызывают из любого языка.",
     "en": "In a Unity Catalog function. It has one name, permissions and lineage, and you can call it from either language.",
     "de": "In eine Unity-Catalog-Funktion. Sie hat einen Namen, Rechte und Lineage und lässt sich aus beiden Sprachen aufrufen."
    }
   }
  ],
  "lesson": "udfs",
  "sources": [
   "https://docs.databricks.com/aws/en/udf/",
   "https://docs.databricks.com/aws/en/udf/pandas",
   "https://spark.apache.org/docs/latest/api/python/tutorial/sql/arrow_pandas.html",
   "https://docs.databricks.com/aws/en/compute/photon"
  ]
 },
 {
  "id": "photon-cache",
  "block": "spark",
  "level": 2,
  "q": {
   "ru": "Что даёт Photon и когда кэширование вредит?",
   "en": "What does Photon give you, and when does caching hurt?",
   "de": "Was bringt Photon, und wann schadet Caching?"
  },
  "short": {
   "ru": "Photon — это vectorized engine на C++, он ускоряет SQL и DataFrame-код без изменений. Больше всего выигрывают большие scans, joins и aggregations. Коротким запросам и коду на UDF он почти не помогает. На classic у него другая ставка DBU, поэтому я сравниваю цену job, а не только время. Про кэш: <code>cache()</code> занимает память, которая нужна для joins. Он полезен, если один DataFrame читают несколько раз. Если его читают один раз, это чистая потеря. Чаще хватает disk cache, он работает сам.",
   "en": "Photon is a vectorised engine written in C++; it speeds up SQL and DataFrame code without changes. Big scans, joins and aggregations gain the most. Very short queries and UDF-heavy code gain almost nothing. On classic it has a different DBU rate, so I compare the cost of the job, not just the runtime. As for caching: <code>cache()</code> takes memory that joins need. It pays off if the same DataFrame is read several times. If it's read once, it's pure waste. Most of the time the disk cache is enough, and it works on its own.",
   "de": "Photon ist eine vektorisierte Engine in C++, sie beschleunigt SQL- und DataFrame-Code ohne Änderungen. Am meisten profitieren große Scans, Joins und Aggregationen. Sehr kurze Queries und Code mit vielen UDFs gewinnen kaum. Auf Classic gilt eine andere DBU-Rate, also vergleiche ich die Kosten des Jobs, nicht nur die Laufzeit. Zum Cache: <code>cache()</code> nimmt Speicher weg, den Joins brauchen. Das lohnt sich, wenn derselbe DataFrame mehrmals gelesen wird. Bei einmaligem Lesen ist es Verschwendung. Meist reicht der Disk Cache, der arbeitet von selbst."
  },
  "deep": {
   "ru": "На serverless и SQL warehouses Photon уже включён. По документации он не ускоряет запросы короче двух секунд, а в streaming поддерживает только stateless-часть. Что он не умеет, выполняет обычный Spark, это видно в плане. Disk cache хранит копии файлов на локальном диске узла и пропадает вместе с узлом. Serverless не поддерживает <code>CACHE TABLE</code>, поэтому такой код надо убрать до переноса.",
   "en": "Photon is already on in serverless and SQL warehouses. The docs say it doesn't help queries under two seconds, and for streaming it only covers stateless work. Anything it can't do falls back to Spark, which you can see in the plan. The disk cache keeps copies of files on the node's local disk and goes away with the node. Serverless doesn't support <code>CACHE TABLE</code>, so that code has to go before you migrate.",
   "de": "Auf Serverless und SQL Warehouses ist Photon schon aktiv. Laut Doku hilft es nicht bei Queries unter zwei Sekunden, und im Streaming deckt es nur stateless Teile ab. Was es nicht kann, übernimmt Spark; das sieht man im Plan. Der Disk Cache hält Dateikopien auf der lokalen Platte des Knotens und verschwindet mit ihm. Serverless unterstützt <code>CACHE TABLE</code> nicht, solcher Code muss vor dem Umzug raus."
  },
  "code": null,
  "traps": [
   {
    "ru": "Ставить <code>cache()</code> после каждого шага «для скорости».",
    "en": "Adding <code>cache()</code> after every step \"for speed\".",
    "de": "Nach jedem Schritt <code>cache()</code> zu setzen, „damit es schneller wird“."
   }
  ],
  "follow": [
   {
    "q": {
     "ru": "Photon включили, job стал быстрее на 20 %, но дороже. Что скажешь клиенту?",
     "en": "With Photon on, the job is 20% faster but more expensive. What do you tell the customer?",
     "de": "Mit Photon ist der Job 20 % schneller, aber teurer. Was sagst du dem Kunden?"
    },
    "a": {
     "ru": "Что для этого job он не окупился. Если 20 % времени ничего не решают для бизнеса, выключаю. Оставляю там, где экономия времени снижает общий счёт.",
     "en": "That it didn't pay off for this job. If 20% faster means nothing to the business, I switch it off. I keep it where the time saved lowers the total bill.",
     "de": "Dass es sich für diesen Job nicht rechnet. Wenn 20 % dem Business nichts bringen, schalte ich es ab. Ich lasse es dort an, wo die gesparte Zeit die Gesamtrechnung senkt."
    }
   }
  ],
  "lesson": "cache",
  "sources": [
   "https://docs.databricks.com/aws/en/compute/photon",
   "https://docs.databricks.com/aws/en/optimizations/disk-cache",
   "https://docs.databricks.com/aws/en/compute/serverless/limitations",
   "https://docs.databricks.com/aws/en/sql/user/queries/query-caching"
  ]
 },
 {
  "id": "delta-log",
  "block": "delta",
  "level": 1,
  "q": {
   "ru": "Как Delta Lake даёт ACID на обычных файлах? Что такое time travel?",
   "en": "How does Delta Lake give you ACID on plain files? What is time travel?",
   "de": "Wie schafft Delta Lake ACID auf einfachen Dateien? Was ist Time Travel?"
  },
  "short": {
   "ru": "Таблица Delta — это файлы Parquet плюс transaction log. Лог говорит, какие файлы входят в текущую версию. Запись сначала кладёт новые файлы, потом делает commit в лог. Если job упал до commit, читатели ничего не увидят. Читатель всегда получает целую версию таблицы. Старые файлы не исчезают сразу, поэтому можно прочитать прошлую версию или вернуть её через <code>RESTORE</code>. Но это не backup. <code>VACUUM</code> удалит старые файлы, и по умолчанию надёжно рассчитывать можно на семь дней.",
   "en": "A Delta table is Parquet files plus a transaction log. The log says which files make up the current version. A write puts down the new files first, then commits to the log. If the job dies before the commit, readers see nothing. A reader always gets one complete version of the table. Old files don't vanish straight away, so you can read an earlier version or bring it back with <code>RESTORE</code>. It isn't a backup, though. <code>VACUUM</code> removes old files, and by default you can count on seven days.",
   "de": "Eine Delta-Tabelle besteht aus Parquet-Dateien und einem Transaction Log. Das Log sagt, welche Dateien zur aktuellen Version gehören. Ein Schreibvorgang legt zuerst neue Dateien ab und macht dann den Commit im Log. Stirbt der Job vorher, sehen Leser nichts davon. Wer liest, bekommt immer eine vollständige Version. Alte Dateien verschwinden nicht sofort, darum kann man eine frühere Version lesen oder mit <code>RESTORE</code> zurückholen. Ein Backup ist das aber nicht. <code>VACUUM</code> löscht alte Dateien, und standardmäßig kann man mit sieben Tagen rechnen."
  },
  "deep": {
   "ru": "Параллельные записи работают через optimistic concurrency: прочитал версию, записал файлы, перед commit проверил конфликты. Data files после удаления из таблицы хранятся 7 дней (<code>delta.deletedFileRetentionDuration</code>), история в логе — 30 дней. Для time travel нужны и лог, и файлы. Запрос к версии старше срока хранения файлов блокируется, даже если файлы ещё лежат: для managed tables с DBR 12.2 LTS, для остальных с DBR 18. Для долгого хранения нужны копии, например deep clone, и отдельный план восстановления.",
   "en": "Concurrent writes use optimistic concurrency: read a version, write files, check for conflicts before the commit. Removed data files are kept for 7 days (<code>delta.deletedFileRetentionDuration</code>), history in the log for 30 days. Time travel needs both. A query past the file retention window is blocked even if the files still happen to exist: from DBR 12.2 LTS for managed tables, from DBR 18 for the rest. For long retention you need copies, a deep clone for example, and a proper recovery plan.",
   "de": "Paralleles Schreiben läuft über Optimistic Concurrency: Version lesen, Dateien schreiben, vor dem Commit auf Konflikte prüfen. Entfernte Dateien bleiben 7 Tage (<code>delta.deletedFileRetentionDuration</code>), die Historie im Log 30 Tage. Time Travel braucht beides. Eine Abfrage jenseits der Aufbewahrungsfrist wird blockiert, auch wenn die Dateien noch da sind: bei Managed Tables ab DBR 12.2 LTS, sonst ab DBR 18. Für lange Aufbewahrung braucht man Kopien, etwa einen Deep Clone, und einen echten Wiederherstellungsplan."
  },
  "code": "DESCRIBE HISTORY sales.orders;\nSELECT * FROM sales.orders VERSION AS OF 412;\nRESTORE TABLE sales.orders TO VERSION AS OF 412;",
  "traps": [
   {
    "ru": "Назвать time travel заменой backup.",
    "en": "Calling time travel a replacement for backup.",
    "de": "Time Travel als Ersatz für ein Backup zu verkaufen."
   },
   {
    "ru": "Путать 30 дней лога и 7 дней файлов.",
    "en": "Mixing up 30 days of log and 7 days of files.",
    "de": "30 Tage Log und 7 Tage Dateien zu verwechseln."
   }
  ],
  "follow": [
   {
    "q": {
     "ru": "Можно ли атомарно обновить две таблицы?",
     "en": "Can you update two tables atomically?",
     "de": "Kann man zwei Tabellen atomar ändern?"
    },
    "a": {
     "ru": "Да, для managed tables с включёнными catalog commits: <code>BEGIN ATOMIC … END</code>. Без них каждая таблица — отдельная транзакция.",
     "en": "Yes, for managed tables with catalog commits enabled, using <code>BEGIN ATOMIC … END</code>. Without them, each table is its own transaction.",
     "de": "Ja, bei Managed Tables mit aktivierten Catalog Commits über <code>BEGIN ATOMIC … END</code>. Ohne sie ist jede Tabelle eine eigene Transaktion."
    }
   }
  ],
  "lesson": "acid",
  "sources": [
   "https://docs.delta.io/latest/concurrency-control.html",
   "https://docs.delta.io/latest/delta-intro.html",
   "https://docs.databricks.com/aws/en/tables/history",
   "https://docs.databricks.com/aws/en/tables/operations/vacuum"
  ]
 },
 {
  "id": "managed-external",
  "block": "delta",
  "level": 1,
  "q": {
   "ru": "Managed или external table? Что произойдёт при DROP?",
   "en": "Managed or external table? What happens on DROP?",
   "de": "Managed oder External Table? Was passiert bei DROP?"
  },
  "short": {
   "ru": "По умолчанию managed. Файлами управляет Unity Catalog, и только для таких таблиц работают автоматическое обслуживание, автоматическая кластеризация и транзакции на несколько таблиц. При <code>DROP</code> managed table можно вернуть через <code>UNDROP</code>, по умолчанию семь дней, потом файлы удаляются. External table хранит в каталоге только метаданные, и файлы после <code>DROP</code> остаются. Её я беру, когда другой инструмент обязан ходить прямо к файлам, или формат не Delta. Аргумент «external спасает от lock-in» слабый: managed tables тоже могут лежать в хранилище клиента и открыты через API.",
   "en": "Managed by default. Unity Catalog looks after the files, and only those tables get automatic maintenance, automatic clustering and multi-table transactions. If someone drops a managed table, you can <code>UNDROP</code> it, seven days by default, and then the files are deleted. An external table keeps only metadata in the catalog, so the files survive a <code>DROP</code>. I use external when another tool has to go straight to the files, or when the format isn't Delta. The \"external avoids lock-in\" argument is weak: managed tables can sit in the customer's storage too, and they're open through APIs.",
   "de": "Managed ist mein Default. Unity Catalog verwaltet die Dateien, und nur dort gibt es automatische Wartung, automatisches Clustering und Transaktionen über mehrere Tabellen. Nach einem <code>DROP</code> lässt sich die Tabelle mit <code>UNDROP</code> zurückholen, standardmäßig sieben Tage, dann werden die Dateien gelöscht. Bei External liegen nur Metadaten im Katalog, die Dateien überleben den <code>DROP</code>. Das nehme ich, wenn ein anderes Tool direkt an die Dateien muss oder das Format nicht Delta ist. Das Argument „External verhindert Lock-in“ ist schwach: Auch Managed Tables können im Storage des Kunden liegen und sind über APIs offen."
  },
  "deep": {
   "ru": "Внешние движки читают managed tables через Unity REST API (Delta) и Iceberg REST Catalog. Доступ к файлам они получают по временным credentials. Запись в Delta извне требует catalog commits. Прямой доступ по пути к managed tables не поддерживается. На external table права Unity Catalog не действуют для тех, кто читает файлы напрямую: это дыра в governance. Перевести можно через <code>ALTER TABLE … SET MANAGED</code>, команда копирует данные и поддерживает rollback.",
   "en": "External engines read managed tables through the Unity REST API (Delta) and the Iceberg REST Catalog, using temporary credentials. External Delta writes need catalog commits. Path-based access to managed tables isn't supported. For external tables, Unity Catalog privileges don't apply to anyone reading the files directly, which is a governance hole. You convert with <code>ALTER TABLE … SET MANAGED</code>; it copies the data and supports rollback.",
   "de": "Externe Engines lesen Managed Tables über die Unity REST API (Delta) und den Iceberg REST Catalog, mit temporären Credentials. Externes Schreiben in Delta braucht Catalog Commits. Pfadzugriff auf Managed Tables wird nicht unterstützt. Bei External Tables gelten die Rechte aus Unity Catalog nicht für jemanden, der direkt die Dateien liest: eine Lücke in der Governance. Umstellen geht mit <code>ALTER TABLE … SET MANAGED</code>; der Befehl kopiert die Daten und erlaubt einen Rollback."
  },
  "code": "ALTER TABLE sales.orders_ext SET MANAGED;",
  "traps": [
   {
    "ru": "Сказать, что managed table удаляет файлы сразу.",
    "en": "Saying a dropped managed table deletes its files immediately.",
    "de": "Zu sagen, dass DROP bei Managed Tables sofort löscht."
   },
   {
    "ru": "Открыть людям прямой доступ к bucket рядом с Unity Catalog.",
    "en": "Giving people direct bucket access alongside Unity Catalog.",
    "de": "Neben Unity Catalog direkten Zugriff auf den Storage zu erlauben."
   }
  ],
  "follow": [
   {
    "q": {
     "ru": "У клиента 2000 external tables. Переводить все?",
     "en": "The customer has 2,000 external tables. Convert them all?",
     "de": "Der Kunde hat 2000 External Tables. Alle umstellen?"
    },
    "a": {
     "ru": "Нет. Сначала те, где больше всего запросов и нет внешних читателей по пути. Остальные — по мере работы с ними.",
     "en": "No. Start with the most queried ones that nobody reads by path. The rest get converted when a team touches them anyway.",
     "de": "Nein. Zuerst die meistgenutzten, die niemand über den Pfad liest. Der Rest folgt, wenn ein Team sie ohnehin anfasst."
    }
   }
  ],
  "lesson": "undrop",
  "sources": [
   "https://docs.databricks.com/aws/en/tables/managed",
   "https://docs.databricks.com/aws/en/tables/external",
   "https://docs.databricks.com/aws/en/tables/convert-to-managed",
   "https://docs.databricks.com/aws/en/external-access"
  ]
 },
 {
  "id": "layout",
  "block": "delta",
  "level": 2,
  "q": {
   "ru": "Партиции, ZORDER или liquid clustering? Как выбираешь?",
   "en": "Partitions, ZORDER or liquid clustering? How do you choose?",
   "de": "Partitionen, ZORDER oder Liquid Clustering? Wie entscheidest du?"
  },
  "short": {
   "ru": "Для новой таблицы — liquid clustering. Цель любого layout одна: запрос должен открыть меньше файлов. Партиции жёстко привязаны к папкам. Выбрал не ту колонку — получил тысячи мелких файлов и переписываешь таблицу. Ключи liquid clustering можно сменить командой <code>ALTER TABLE</code>. Я беру одну-две колонки, по которым чаще всего фильтруют. Если команда не знает, какие, ставлю <code>CLUSTER BY AUTO</code>, и платформа выбирает по реальным запросам. Старую таблицу с партициями не трогаю, пока она работает быстро.",
   "en": "For a new table, liquid clustering. Every layout has the same goal: a query should open fewer files. Partitions are tied to folders. Pick the wrong column and you get thousands of tiny files and a table rewrite. With liquid clustering you change the keys with an <code>ALTER TABLE</code>. I take the one or two columns people filter on most. If the team doesn't know which, I use <code>CLUSTER BY AUTO</code> and the platform picks from real queries. An old partitioned table that's fast enough, I leave alone.",
   "de": "Für eine neue Tabelle Liquid Clustering. Jedes Layout hat dasselbe Ziel: Eine Query soll weniger Dateien öffnen. Partitionen hängen an Ordnern. Mit der falschen Spalte hat man tausende Minidateien und schreibt die Tabelle neu. Bei Liquid Clustering ändert man die Schlüssel mit <code>ALTER TABLE</code>. Ich nehme die ein, zwei Spalten, nach denen am häufigsten gefiltert wird. Weiß das Team es nicht, nehme ich <code>CLUSTER BY AUTO</code>, dann wählt die Plattform anhand echter Queries. Eine alte partitionierte Tabelle, die schnell genug ist, lasse ich in Ruhe."
  },
  "deep": {
   "ru": "Механизм — data skipping: Delta хранит min, max и число NULL по файлам, и запрос пропускает файлы, где нужного значения быть не может. Ключей можно до четырёх, но для таблиц меньше 10 TB лишние ключи ухудшают фильтр по одной колонке. По ключу должна быть статистика, по умолчанию её собирают для первых 32 колонок; на managed tables predictive optimization добавляет колонки из частых фильтров. Liquid clustering не совмещается с партициями и <code>ZORDER</code>. После смены ключей старые данные переписывает <code>OPTIMIZE … FULL</code>. <code>AUTO</code> требует predictive optimization, то есть managed table.",
   "en": "The mechanism is data skipping: Delta keeps min, max and null counts per file, and a query skips files that can't contain the value. You can have up to four keys, but on tables under 10 TB extra keys make single-column filters worse. A key needs statistics, collected for the first 32 columns by default; on managed tables predictive optimization adds columns that queries filter on often. Liquid clustering can't be combined with partitions or <code>ZORDER</code>. After you change keys, <code>OPTIMIZE … FULL</code> rewrites the old data. <code>AUTO</code> needs predictive optimization, so a managed table.",
   "de": "Der Mechanismus heißt Data Skipping: Delta speichert pro Datei Min, Max und Null-Anzahl, und die Query überspringt Dateien, die den Wert nicht enthalten können. Bis zu vier Schlüssel sind erlaubt, bei Tabellen unter 10 TB verschlechtern zusätzliche Schlüssel aber Filter auf eine Spalte. Ein Schlüssel braucht Statistiken, standardmäßig gibt es sie für die ersten 32 Spalten; bei Managed Tables ergänzt Predictive Optimization häufig gefilterte Spalten. Mit Partitionen oder <code>ZORDER</code> lässt sich Liquid Clustering nicht kombinieren. Nach einem Schlüsselwechsel schreibt <code>OPTIMIZE … FULL</code> die alten Daten um. <code>AUTO</code> braucht Predictive Optimization, also eine Managed Table."
  },
  "code": "CREATE TABLE sales.orders (\n  order_id BIGINT, customer_id BIGINT, order_date DATE, amount DECIMAL(18,2)\n) CLUSTER BY (order_date, customer_id);\n\nALTER TABLE sales.orders CLUSTER BY AUTO;",
  "traps": [
   {
    "ru": "Взять ключ с функцией в фильтре: <code>WHERE year(d) = 2026</code> может не дать хорошего пропуска файлов. Проверь в query profile.",
    "en": "Assuming skipping works for any predicate. Check pruned files in the query profile.",
    "de": "Davon auszugehen, dass Skipping bei jedem Prädikat greift. Im Query Profile die übersprungenen Dateien prüfen."
   },
   {
    "ru": "Добавить четыре ключа «на всякий случай».",
    "en": "Adding four keys \"just in case\".",
    "de": "Vorsorglich vier Schlüssel zu setzen."
   }
  ],
  "follow": [
   {
    "q": {
     "ru": "Как перевести старую таблицу с партициями?",
     "en": "How do you convert an old partitioned table?",
     "de": "Wie stellst du eine alte partitionierte Tabelle um?"
    },
    "a": {
     "ru": "С DBR 18.1 есть <code>ALTER TABLE … REPLACE PARTITIONED BY WITH CLUSTER BY</code>. На старых версиях создаю новую таблицу и копирую данные. В обоих случаях сначала меряю запросы до и после на копии.",
     "en": "From DBR 18.1 there is <code>ALTER TABLE … REPLACE PARTITIONED BY WITH CLUSTER BY</code>. On older runtimes I build a new table and copy the data. Either way, I measure queries before and after on a copy first.",
     "de": "Ab DBR 18.1 gibt es <code>ALTER TABLE … REPLACE PARTITIONED BY WITH CLUSTER BY</code>. Auf älteren Versionen lege ich eine neue Tabelle an und kopiere. In beiden Fällen messe ich die Queries zuerst an einer Kopie."
    }
   }
  ],
  "lesson": "layout",
  "sources": [
   "https://docs.databricks.com/aws/en/tables/clustering",
   "https://docs.databricks.com/aws/en/tables/data-skipping",
   "https://docs.databricks.com/aws/en/optimizations/predictive-optimization"
  ]
 },
 {
  "id": "merge-slow",
  "block": "delta",
  "level": 2,
  "q": {
   "ru": "MERGE стал медленным, таблица выросла до 2 TB. Как ускоришь?",
   "en": "MERGE got slow after the table grew to 2 TB. How do you speed it up?",
   "de": "MERGE ist langsam geworden, die Tabelle hat jetzt 2 TB. Wie beschleunigst du es?"
  },
  "short": {
   "ru": "MERGE делает две вещи: ищет совпадения и пишет изменения. Сначала смотрю, что из них медленно. Обычно медленный поиск, потому что он читает всю таблицу. Тогда я добавляю в условие фильтр, например дату за последнюю неделю, и кластеризую таблицу по ключу. Если медленная запись, проверяю deletion vectors: с ними Delta помечает строки, а не переписывает файлы. Ещё я убираю дубли из source до MERGE. Одно предупреждение: фильтр по дате верен, только если старые записи точно не меняются. Это надо спросить у бизнеса.",
   "en": "MERGE does two things: it finds matches and it writes changes. First I check which one is slow. Usually it's the search, because it scans the whole table. So I add a filter to the condition, say the last week of dates, and cluster the table on the key. If the write is slow, I check deletion vectors: with them, Delta marks rows instead of rewriting files. I also deduplicate the source before the MERGE. One caveat: the date filter is only correct if older records really never change. You have to ask the business that.",
   "de": "MERGE macht zwei Dinge: Treffer suchen und Änderungen schreiben. Zuerst schaue ich, was davon langsam ist. Meist ist es die Suche, weil sie die ganze Tabelle liest. Dann nehme ich einen Filter in die Bedingung auf, etwa die letzte Woche, und clustere nach dem Schlüssel. Ist das Schreiben langsam, prüfe ich Deletion Vectors: Damit markiert Delta Zeilen, statt Dateien neu zu schreiben. Außerdem entferne ich Duplikate vorab aus der Quelle. Ein Vorbehalt: Der Datumsfilter stimmt nur, wenn sich ältere Sätze wirklich nie ändern. Das muss man das Business fragen."
  },
  "deep": {
   "ru": "Доказательство лежит в <code>DESCRIBE HISTORY</code>. Если <code>numTargetRowsCopied</code> в сотни раз больше изменённых строк, MERGE переписывает файлы ради пары строк. <code>numTargetDeletionVectorsAdded</code> покажет, что deletion vectors работают. На таблицах с партициями MERGE и с ними может переписать файлы. Если две строки source совпали с одной строкой target, MERGE падает. Поэтому dedup — это не оптимизация, а условие корректности.",
   "en": "The evidence is in <code>DESCRIBE HISTORY</code>. If <code>numTargetRowsCopied</code> is hundreds of times the number of changed rows, MERGE is rewriting files for a handful of rows. <code>numTargetDeletionVectorsAdded</code> shows whether deletion vectors kick in. On partitioned tables, MERGE may still rewrite files. If two source rows match one target row, MERGE fails. So deduplication isn't an optimisation, it's a correctness requirement.",
   "de": "Der Beweis steht in <code>DESCRIBE HISTORY</code>. Ist <code>numTargetRowsCopied</code> hundertmal größer als die Zahl der geänderten Zeilen, schreibt MERGE ganze Dateien für ein paar Zeilen neu. <code>numTargetDeletionVectorsAdded</code> zeigt, ob Deletion Vectors greifen. Bei partitionierten Tabellen kann MERGE trotzdem Dateien neu schreiben. Treffen zwei Quellzeilen auf eine Zielzeile, bricht MERGE ab. Dedup ist also keine Optimierung, sondern eine Bedingung für Korrektheit."
  },
  "code": "MERGE INTO silver.orders t\nUSING (\n  SELECT * FROM updates\n  QUALIFY row_number() OVER (PARTITION BY order_id ORDER BY updated_at DESC) = 1\n) s\nON t.order_id = s.order_id AND t.order_date >= current_date() - INTERVAL 7 DAYS\nWHEN MATCHED AND s.updated_at > t.updated_at THEN UPDATE SET *\nWHEN NOT MATCHED THEN INSERT *",
  "traps": [
   {
    "ru": "Поставить фильтр по дате, когда старые записи меняются. MERGE не найдёт старую строку в <code>ON</code> и вставит её ещё раз: получится дубль.",
    "en": "Adding a date filter when old records do change. MERGE won't find the old row in <code>ON</code> and inserts it again, so you get a duplicate.",
    "de": "Einen Datumsfilter zu setzen, obwohl sich alte Sätze ändern. MERGE findet die alte Zeile im <code>ON</code> nicht und fügt sie erneut ein: ein Duplikat."
   }
  ],
  "follow": [
   {
    "q": {
     "ru": "Источник отдаёт изменения из базы. MERGE всё ещё лучший вариант?",
     "en": "The source delivers database changes. Is MERGE still the best option?",
     "de": "Die Quelle liefert Datenbankänderungen. Ist MERGE noch die beste Wahl?"
    },
    "a": {
     "ru": "Часто нет. <code>AUTO CDC</code> в Lakeflow pipeline сам обрабатывает порядок событий, удаления и SCD Type 2. Меньше своего кода — меньше ошибок.",
     "en": "Often not. <code>AUTO CDC</code> in a Lakeflow pipeline handles event order, deletes and SCD Type 2 for you. Less custom code means fewer bugs.",
     "de": "Oft nicht. <code>AUTO CDC</code> in einer Lakeflow Pipeline kümmert sich um Reihenfolge, Löschungen und SCD Type 2. Weniger eigener Code heißt weniger Fehler."
    }
   }
  ],
  "lesson": "maint",
  "sources": [
   "https://docs.databricks.com/aws/en/delta/merge",
   "https://docs.databricks.com/aws/en/tables/features/deletion-vectors",
   "https://docs.databricks.com/aws/en/tables/clustering",
   "https://docs.databricks.com/aws/en/tables/history"
  ]
 },
 {
  "id": "concurrency",
  "block": "delta",
  "level": 3,
  "q": {
   "ru": "Два job пишут в одну таблицу и падают с ConcurrentAppendException. Почему и что делать?",
   "en": "Two jobs write to the same table and fail with ConcurrentAppendException. Why, and what do you do?",
   "de": "Zwei Jobs schreiben in dieselbe Tabelle und brechen mit ConcurrentAppendException ab. Warum, und was tust du?"
  },
  "short": {
   "ru": "Delta не ставит блокировки. Каждый job читает версию, готовит файлы и перед commit проверяет, не изменил ли кто-то то, что он читал. Если изменил, проигравший падает, и данные остаются целыми. Лечу по шагам. Смотрю, есть ли на таблице row-level concurrency: тогда конфликтуют только изменения одних и тех же строк. Потом сужаю условия, чтобы jobs трогали разные данные. И добавляю retry, но только если job идемпотентный. Если два job постоянно правят одни строки, это вопрос дизайна: пусть пишет один.",
   "en": "Delta doesn't lock. Each job reads a version, prepares files, and before it commits it checks whether someone changed what it read. If so, the loser fails and the data stays intact. I fix it step by step. I check whether the table has row-level concurrency, because then only changes to the same rows collide. Next I narrow the conditions so the jobs touch different data. And I add a retry, but only if the job is idempotent. If two jobs keep updating the same rows, that's a design problem: let one of them do the writing.",
   "de": "Delta sperrt nicht. Jeder Job liest eine Version, bereitet Dateien vor und prüft vor dem Commit, ob jemand das Gelesene geändert hat. Wenn ja, bricht der Verlierer ab, und die Daten bleiben heil. Ich gehe schrittweise vor. Hat die Tabelle Row-Level Concurrency? Dann kollidieren nur Änderungen an denselben Zeilen. Danach enge ich die Bedingungen ein, damit die Jobs verschiedene Daten anfassen. Dazu ein Retry, aber nur bei einem idempotenten Job. Ändern zwei Jobs ständig dieselben Zeilen, ist es ein Designproblem: Dann soll nur einer schreiben."
  },
  "deep": {
   "ru": "Row-level concurrency включается сама: DBR 14.3 LTS+, нет партиций, есть deletion vectors. Обычный <code>INSERT</code>, который ничего не читает, не конфликтует. Одновременный <code>UPDATE</code> одной строки конфликтует всегда. <code>ALTER TABLE</code> может свалить всех пишущих через <code>MetadataChangedException</code>, поэтому DDL делают в окно. <code>ConcurrentTransactionException</code> — другая болезнь: два stream запущены с одним checkpoint. По умолчанию isolation level — <code>WriteSerializable</code>.",
   "en": "Row-level concurrency switches on by itself: DBR 14.3 LTS or later, no partitions, deletion vectors enabled. A plain <code>INSERT</code> that reads nothing never conflicts. Updating the same row at the same time always does. An <code>ALTER TABLE</code> can fail every writer with <code>MetadataChangedException</code>, so DDL goes into a quiet window. <code>ConcurrentTransactionException</code> is a different illness: two streams share one checkpoint. The default isolation level is <code>WriteSerializable</code>.",
   "de": "Row-Level Concurrency aktiviert sich selbst: ab DBR 14.3 LTS, ohne Partitionen, mit Deletion Vectors. Ein einfaches <code>INSERT</code>, das nichts liest, kollidiert nie. Gleichzeitige Updates derselben Zeile kollidieren immer. Ein <code>ALTER TABLE</code> kann alle Schreiber mit <code>MetadataChangedException</code> abbrechen, darum gehört DDL in ein ruhiges Fenster. <code>ConcurrentTransactionException</code> ist eine andere Krankheit: Zwei Streams teilen sich einen Checkpoint. Der Default für die Isolation ist <code>WriteSerializable</code>."
  },
  "code": null,
  "traps": [
   {
    "ru": "Поставить бесконечный retry на job, который добавляет строки. Получишь дубли.",
    "en": "Putting endless retries on a job that appends rows. You get duplicates.",
    "de": "Endlose Retries auf einen Job zu setzen, der Zeilen anhängt. Das gibt Duplikate."
   }
  ],
  "follow": [
   {
    "q": {
     "ru": "Почему партиции здесь мешают?",
     "en": "Why do partitions get in the way here?",
     "de": "Warum stören Partitionen hier?"
    },
    "a": {
     "ru": "На таблице с партициями нет row-level concurrency. Там разделяют jobs по партициям, и условие с партицией должно явно стоять в MERGE.",
     "en": "Partitioned tables don't get row-level concurrency. There you separate jobs by partition, and the partition condition has to be explicit in the MERGE.",
     "de": "Partitionierte Tabellen bekommen keine Row-Level Concurrency. Dort trennt man Jobs nach Partition, und die Partitionsbedingung muss ausdrücklich im MERGE stehen."
    }
   }
  ],
  "lesson": "rlc",
  "sources": [
   "https://docs.databricks.com/aws/en/optimizations/isolation/row-level-concurrency",
   "https://docs.delta.io/latest/concurrency-control.html",
   "https://docs.databricks.com/aws/en/tables/features/deletion-vectors"
  ]
 },
 {
  "id": "small-files",
  "block": "delta",
  "level": 1,
  "q": {
   "ru": "В таблице миллион мелких файлов. Откуда они и как лечить?",
   "en": "The table has a million small files. Where do they come from and how do you fix it?",
   "de": "Die Tabelle hat eine Million kleine Dateien. Woher kommen sie, und wie löst du das?"
  },
  "short": {
   "ru": "Мелкие файлы появляются от частых маленьких записей, например stream каждые несколько секунд, или от партиций по колонке с тысячами значений. Чтение страдает: много времени уходит на открытие файлов, а не на данные. Быстрое лечение — <code>OPTIMIZE</code>, он склеивает файлы и не мешает читателям. Но главное — убрать причину: реже запускать запись, убрать лишние партиции. Для managed tables обслуживание делает predictive optimization, поэтому свои ночные jobs с <code>OPTIMIZE</code> и <code>VACUUM</code> обычно можно выключить.",
   "en": "Small files come from frequent tiny writes, like a stream firing every few seconds, or from partitioning on a column with thousands of values. Reads suffer, because the time goes into opening files rather than reading data. The quick fix is <code>OPTIMIZE</code>; it merges files and doesn't disturb readers. But the real job is removing the cause: write less often, drop pointless partitions. On managed tables, predictive optimization does the upkeep, so you can usually switch off your own nightly <code>OPTIMIZE</code> and <code>VACUUM</code> jobs.",
   "de": "Kleine Dateien entstehen durch häufige kleine Schreibvorgänge, etwa einen Stream alle paar Sekunden, oder durch Partitionen auf einer Spalte mit tausenden Werten. Das Lesen leidet, weil die Zeit ins Öffnen der Dateien geht statt in die Daten. Schnell hilft <code>OPTIMIZE</code>: Es fasst Dateien zusammen und stört Leser nicht. Wichtiger ist die Ursache: seltener schreiben, unnötige Partitionen weglassen. Bei Managed Tables übernimmt Predictive Optimization die Pflege, eigene Nachtjobs mit <code>OPTIMIZE</code> und <code>VACUUM</code> kann man meist abschalten."
  },
  "deep": {
   "ru": "Predictive optimization запускает <code>OPTIMIZE</code>, <code>VACUUM</code> и <code>ANALYZE</code> на serverless и списывает serverless jobs DBU. Она смотрит, где обслуживание окупится. <code>ZORDER</code> она не делает. <code>OPTIMIZE</code> без новых данных ничего не переписывает, он idempotent. <code>VACUUM</code> удаляет файлы, на которые таблица не ссылается, после срока хранения, по умолчанию 7 дней. Сократить срок — значит сократить time travel и рискнуть долгими запросами.",
   "en": "Predictive optimization runs <code>OPTIMIZE</code>, <code>VACUUM</code> and <code>ANALYZE</code> on serverless and bills serverless jobs DBUs. It works out where maintenance pays off. It doesn't do <code>ZORDER</code>. Running <code>OPTIMIZE</code> with no new data rewrites nothing; it's idempotent. <code>VACUUM</code> deletes files the table no longer references once retention has passed, 7 days by default. Shorten that and you shorten time travel and put long-running queries at risk.",
   "de": "Predictive Optimization startet <code>OPTIMIZE</code>, <code>VACUUM</code> und <code>ANALYZE</code> auf Serverless und rechnet Serverless-Jobs-DBUs ab. Sie prüft, wo sich Wartung lohnt. <code>ZORDER</code> macht sie nicht. <code>OPTIMIZE</code> ohne neue Daten schreibt nichts um, es ist idempotent. <code>VACUUM</code> löscht nicht mehr referenzierte Dateien nach Ablauf der Frist, standardmäßig 7 Tage. Wer die Frist kürzt, kürzt Time Travel und gefährdet lange Queries."
  },
  "code": null,
  "traps": [
   {
    "ru": "Ждать, что <code>OPTIMIZE</code> уменьшит счёт за storage. Старые файлы остаются до <code>VACUUM</code>.",
    "en": "Expecting <code>OPTIMIZE</code> to cut the storage bill. Old files stay until <code>VACUUM</code>.",
    "de": "Zu erwarten, dass <code>OPTIMIZE</code> die Storage-Rechnung senkt. Alte Dateien bleiben bis zum <code>VACUUM</code>."
   }
  ],
  "follow": [
   {
    "q": {
     "ru": "Таблица external. Что тогда?",
     "en": "The table is external. What then?",
     "de": "Und wenn die Tabelle External ist?"
    },
    "a": {
     "ru": "Predictive optimization там не работает. Либо планирую обслуживание сам, либо перевожу таблицу в managed.",
     "en": "Predictive optimization doesn't cover it. I either schedule maintenance myself or convert the table to managed.",
     "de": "Predictive Optimization greift dort nicht. Entweder plane ich die Wartung selbst, oder ich stelle auf Managed um."
    }
   }
  ],
  "lesson": "po",
  "sources": [
   "https://docs.databricks.com/aws/en/optimizations/predictive-optimization",
   "https://docs.databricks.com/aws/en/tables/operations/optimize",
   "https://docs.databricks.com/aws/en/tables/operations/vacuum"
  ]
 },
 {
  "id": "gdpr-delete",
  "block": "delta",
  "level": 3,
  "q": {
   "ru": "Клиент просит удалить свои данные по GDPR. Как удалить их на самом деле?",
   "en": "A person asks you to erase their data under GDPR. How do you really delete it?",
   "de": "Eine Person verlangt die Löschung nach DSGVO. Wie löschst du wirklich?"
  },
  "short": {
   "ru": "Одного <code>DELETE</code> мало. Он убирает строки из текущей версии, но старые файлы ещё лежат. Поэтому у меня это процесс. Есть таблица с запросами на удаление. Job по расписанию начинает с bronze, иначе данные вернутся при пересчёте, и потом проходит silver и gold. Затем <code>REORG … APPLY (PURGE)</code> переписывает файлы с помеченными строками, а <code>VACUUM</code> удаляет старые файлы после срока хранения. Ещё надо проверить источники: файлы на входе, Kafka и копии. В конце сохраняю доказательство, когда и что удалено.",
   "en": "A plain <code>DELETE</code> isn't enough. It removes rows from the current version, but the old files are still there. So I treat it as a process. There's a table of erasure requests. A scheduled job starts with bronze, otherwise the data comes back on a rebuild, and then works through silver and gold. After that, <code>REORG … APPLY (PURGE)</code> rewrites files that contain marked rows, and <code>VACUUM</code> deletes the old files once retention has passed. You also have to check the sources: landing files, Kafka, copies. At the end I keep evidence of what was deleted and when.",
   "de": "Ein <code>DELETE</code> allein reicht nicht. Es entfernt Zeilen aus der aktuellen Version, die alten Dateien liegen aber noch da. Darum ist das bei mir ein Prozess. Es gibt eine Tabelle mit Löschanträgen. Ein geplanter Job beginnt in Bronze, sonst kommen die Daten beim Neuaufbau zurück, und geht dann durch Silver und Gold. Danach schreibt <code>REORG … APPLY (PURGE)</code> Dateien mit markierten Zeilen neu, und <code>VACUUM</code> löscht alte Dateien nach Ablauf der Frist. Auch die Quellen gehören dazu: Eingangsdateien, Kafka, Kopien. Am Ende halte ich fest, was wann gelöscht wurde."
  },
  "deep": {
   "ru": "С deletion vectors <code>DELETE</code> только помечает строки, физически они остаются в файле. Отсюда шаг <code>REORG</code>. Streams, которые читают таблицу, упадут на удалении, если не включить <code>skipChangeCommits</code>. Тогда нижние слои чистят отдельно. Документация советует именно удалять, а не прятать данные: обфускацию иногда можно обратить. Срок хранения 7 дней учитывай в обещании юристам: физическое удаление происходит позже запроса.",
   "en": "With deletion vectors, <code>DELETE</code> only marks rows; physically they stay in the file. That's why you need <code>REORG</code>. Streams reading the table will fail on a delete unless you set <code>skipChangeCommits</code>, and then you clean the downstream layers separately. The docs recommend deletion over obfuscation, because obfuscation can sometimes be reversed. Mention the 7-day retention to the lawyers: physical removal happens later than the request.",
   "de": "Mit Deletion Vectors markiert <code>DELETE</code> die Zeilen nur, physisch bleiben sie in der Datei. Daher der Schritt <code>REORG</code>. Streams, die die Tabelle lesen, brechen bei einer Löschung ab, wenn <code>skipChangeCommits</code> nicht gesetzt ist; die unteren Schichten bereinigt man dann separat. Die Doku empfiehlt Löschen statt Verschleiern, weil sich Verschleierung manchmal umkehren lässt. Die 7 Tage Aufbewahrung gehören in die Zusage an die Juristen: Physisch gelöscht wird später als beantragt."
  },
  "code": "DELETE FROM bronze.customers WHERE customer_id IN (SELECT customer_id FROM ops.erasure_requests);\nREORG TABLE bronze.customers APPLY (PURGE);\nVACUUM bronze.customers;",
  "traps": [
   {
    "ru": "Удалить из gold и забыть bronze.",
    "en": "Deleting from gold and forgetting bronze.",
    "de": "In Gold zu löschen und Bronze zu vergessen."
   },
   {
    "ru": "Обещать «удалено сразу» при включённом time travel.",
    "en": "Promising \"deleted instantly\" while time travel is on.",
    "de": "„Sofort gelöscht“ zu versprechen, solange Time Travel aktiv ist."
   }
  ],
  "follow": [
   {
    "q": {
     "ru": "Таких запросов тысяча в месяц. Как снизить цену?",
     "en": "You get a thousand such requests a month. How do you keep the cost down?",
     "de": "Es kommen tausend solche Anträge im Monat. Wie hältst du die Kosten klein?"
    },
    "a": {
     "ru": "Собираю запросы и удаляю раз в неделю в рамках срока по закону. Кластеризую таблицы по ID человека. PII держу в малом числе таблиц.",
     "en": "I batch the requests and run the deletion weekly, within the legal deadline. I cluster tables on the person ID and keep PII in as few tables as possible.",
     "de": "Ich sammle die Anträge und lösche wöchentlich, innerhalb der gesetzlichen Frist. Ich clustere nach der Personen-ID und halte PII in möglichst wenigen Tabellen."
    }
   }
  ],
  "lesson": "dv",
  "sources": [
   "https://docs.databricks.com/aws/en/ldp/gdpr",
   "https://docs.databricks.com/aws/en/tables/features/deletion-vectors",
   "https://docs.databricks.com/aws/en/tables/operations/vacuum"
  ]
 },
 {
  "id": "autoloader-copy",
  "block": "ingest",
  "level": 1,
  "q": {
   "ru": "Как загружать файлы из cloud storage? Что будет, если появится новая колонка?",
   "en": "How do you load files from cloud storage? What happens when a new column shows up?",
   "de": "Wie lädst du Dateien aus dem Cloud Storage? Was passiert, wenn eine neue Spalte auftaucht?"
  },
  "short": {
   "ru": "Мой default — Auto Loader. Он помнит, какие файлы уже обработал, поэтому каждый файл попадает в Delta один раз. Он работает и как stream, и как batch по расписанию через <code>availableNow</code>. С новой колонкой есть нюанс: по умолчанию stream один раз падает, записывает новую схему и после рестарта идёт дальше. Поэтому job обязан иметь автоматический retry. Поля, которые не подошли по типу, уходят в rescued data column, а не теряются. Я ставлю на неё алерт: это первый сигнал, что поставщик что-то поменял.",
   "en": "Auto Loader is my default. It remembers which files it has processed, so each file lands in Delta exactly once. It works as a stream, or as a scheduled batch with <code>availableNow</code>. New columns have a twist: by default the stream fails once, records the new schema, and carries on after a restart. So the job needs automatic retries. Fields that don't fit the type go to the rescued data column instead of getting lost. I put an alert on that column, because it's the first sign that the supplier changed something.",
   "de": "Auto Loader ist mein Default. Er merkt sich, welche Dateien verarbeitet sind, also landet jede Datei genau einmal in Delta. Er läuft als Stream oder über <code>availableNow</code> als geplanter Batch. Bei neuen Spalten gibt es eine Besonderheit: Standardmäßig bricht der Stream einmal ab, speichert das neue Schema und läuft nach dem Neustart weiter. Der Job braucht also automatische Retries. Felder mit falschem Typ landen in der Rescued Data Column und gehen nicht verloren. Darauf setze ich einen Alert, denn das ist das erste Zeichen, dass der Lieferant etwas geändert hat."
  },
  "deep": {
   "ru": "Это режим <code>addNewColumns</code>, ошибка — <code>UnknownFieldException</code>. Если схему задал ты сам, default другой: <code>none</code>, новые колонки игнорируются. Список обработанных файлов лежит в RocksDB внутри checkpoint. Файлы Auto Loader находит двумя способами: listing папки или события о новых файлах. Для больших папок документация советует file events. Порядок файлов не гарантирован. <code>COPY INTO</code> тоже idempotent, но для SQL-пользователей Databricks сегодня рекомендует streaming tables.",
   "en": "That's the <code>addNewColumns</code> mode, and the error is <code>UnknownFieldException</code>. If you supply the schema yourself, the default is <code>none</code>, and new columns are ignored. The list of processed files lives in RocksDB inside the checkpoint. Auto Loader finds files by listing the directory or by receiving file events; for large folders the docs recommend file events. File order isn't guaranteed. <code>COPY INTO</code> is idempotent too, but for SQL users Databricks now recommends streaming tables.",
   "de": "Das ist der Modus <code>addNewColumns</code>, der Fehler heißt <code>UnknownFieldException</code>. Gibst du das Schema selbst vor, ist der Default <code>none</code>, neue Spalten werden ignoriert. Die Liste der verarbeiteten Dateien liegt in RocksDB im Checkpoint. Dateien findet Auto Loader per Directory Listing oder über File Events; für große Ordner empfiehlt die Doku File Events. Die Reihenfolge ist nicht garantiert. <code>COPY INTO</code> ist ebenfalls idempotent, für SQL-Nutzer empfiehlt Databricks heute aber Streaming Tables."
  },
  "code": "(spark.readStream.format(\"cloudFiles\")\n  .option(\"cloudFiles.format\", \"json\")\n  .option(\"cloudFiles.schemaLocation\", schema_path)\n  .option(\"cloudFiles.useManagedFileEvents\", \"true\")\n  .load(landing_path)\n  .writeStream.option(\"checkpointLocation\", checkpoint_path)\n  .option(\"mergeSchema\", \"true\")\n  .trigger(availableNow=True)\n  .toTable(\"bronze.orders\"))",
  "traps": [
   {
    "ru": "Обещать, что новая колонка пройдёт без остановки.",
    "en": "Promising that a new column passes through without a stop.",
    "de": "Zu versprechen, dass eine neue Spalte ohne Stopp durchläuft."
   },
   {
    "ru": "Удалить checkpoint, чтобы «починить» stream. Файлы загрузятся ещё раз.",
    "en": "Deleting the checkpoint to \"fix\" the stream. The files get loaded again.",
    "de": "Den Checkpoint zu löschen, um den Stream zu „reparieren“. Dann werden die Dateien erneut geladen."
   }
  ],
  "follow": [
   {
    "q": {
     "ru": "Поставщик перезаписал файл с тем же именем. Что будет?",
     "en": "The supplier overwrote a file with the same name. What happens?",
     "de": "Der Lieferant hat eine Datei unter gleichem Namen überschrieben. Was passiert?"
    },
    "a": {
     "ru": "По умолчанию Auto Loader считает его обработанным. Я договариваюсь о новых именах для исправлений. Это надёжнее, чем разрешать перезапись.",
     "en": "By default Auto Loader treats it as already processed. I agree with the supplier on new names for corrections; that's safer than allowing overwrites.",
     "de": "Standardmäßig gilt sie als verarbeitet. Ich vereinbare neue Namen für Korrekturen. Das ist sicherer, als Überschreiben zu erlauben."
    }
   }
  ],
  "lesson": "autol",
  "sources": [
   "https://docs.databricks.com/aws/en/ingestion/cloud-object-storage/auto-loader/",
   "https://docs.databricks.com/aws/en/ingestion/cloud-object-storage/auto-loader/schema",
   "https://docs.databricks.com/aws/en/ingestion/cloud-object-storage/auto-loader/file-detection-modes",
   "https://docs.databricks.com/aws/en/ingestion/cloud-object-storage/auto-loader/faq",
   "https://docs.databricks.com/aws/en/ingestion/cloud-object-storage/copy-into/"
  ]
 },
 {
  "id": "cdc-ingest",
  "block": "ingest",
  "level": 2,
  "q": {
   "ru": "Нужны данные из операционной базы. Какие есть варианты загрузки?",
   "en": "You need data from an operational database. What are the ingestion options?",
   "de": "Du brauchst Daten aus einer operativen Datenbank. Welche Wege gibt es?"
  },
  "short": {
   "ru": "Сначала спрашиваю три вещи: насколько свежие данные нужны, сколько изменений в день и нужны ли удаления. Если нужен полный поток изменений, беру managed connector из Lakeflow Connect. Он читает журнал изменений базы и сам держит схему и состояние. Если таблица маленькая и хватает раза в день, проще читать по запросу. Если данные нужны изредка для сверки, их можно не копировать, а прочитать через Lakehouse Federation. Я начинаю с самого готового варианта. Свой код пишу, только если готовый connector не подходит.",
   "en": "I ask three things first: how fresh the data has to be, how many changes there are a day, and whether deletes matter. If we need the full change stream, I go for a managed connector from Lakeflow Connect. It reads the database change log and looks after schema and state. If the table is small and once a day is enough, a simple query-based load will do. If someone only needs the data now and then for a check, we may not copy it at all and just read it through Lakehouse Federation. I start with the most managed option and only write my own code when no connector fits.",
   "de": "Zuerst frage ich drei Dinge: Wie frisch müssen die Daten sein, wie viele Änderungen gibt es am Tag, und zählen Löschungen? Für den vollen Änderungsstrom nehme ich einen Managed Connector aus Lakeflow Connect. Er liest das Änderungslog der Datenbank und kümmert sich um Schema und Zustand. Ist die Tabelle klein und einmal täglich genug, reicht ein einfacher Abruf per Query. Braucht jemand die Daten nur ab und zu zum Abgleich, muss man sie vielleicht gar nicht kopieren, sondern liest sie über Lakehouse Federation. Ich starte mit der am stärksten verwalteten Variante und schreibe eigenen Code nur, wenn kein Connector passt."
  },
  "deep": {
   "ru": "CDC connector состоит из двух частей. Gateway на classic compute работает постоянно и забирает изменения из журнала. Ingestion pipeline на serverless пишет их в таблицы. Между ними staging volume, его чистят через 30 дней. Значит, у CDC есть постоянная цена за gateway. В базе надо включить журнал изменений и выдать права: это разговор с DBA, и он часто дольше самой настройки. Federation отправляет запрос в базу, поэтому нагрузка ложится на неё.",
   "en": "A CDC connector has two parts. A gateway on classic compute runs continuously and pulls changes from the log. A serverless ingestion pipeline writes them to tables. Between them sits a staging volume that's purged after 30 days. So CDC has a constant cost for the gateway. The database needs change logging and permissions, which means talking to the DBA, and that often takes longer than the setup. Federation pushes the query down to the database, so the load lands there.",
   "de": "Ein CDC Connector hat zwei Teile. Ein Gateway auf Classic Compute läuft dauerhaft und holt Änderungen aus dem Log. Eine Serverless Ingestion Pipeline schreibt sie in Tabellen. Dazwischen liegt ein Staging Volume, das nach 30 Tagen geleert wird. CDC hat also laufende Kosten für das Gateway. In der Datenbank müssen Änderungslog und Rechte aktiviert werden, und das Gespräch mit dem DBA dauert oft länger als das Setup. Federation schickt die Query an die Datenbank, die Last liegt also dort."
  },
  "code": null,
  "traps": [
   {
    "ru": "Читать по <code>updated_at</code> и не заметить, что удаления не приходят.",
    "en": "Loading by <code>updated_at</code> and not noticing that deletes never arrive.",
    "de": "Über <code>updated_at</code> zu laden und nicht zu merken, dass Löschungen nie ankommen."
   }
  ],
  "follow": [
   {
    "q": {
     "ru": "DBA не даёт включить CDC. Что дальше?",
     "en": "The DBA won't enable CDC. What next?",
     "de": "Der DBA gibt CDC nicht frei. Wie weiter?"
    },
    "a": {
     "ru": "Спрашиваю, чего он боится: нагрузки, прав или места на диске. Если нет, беру снимки и сравниваю их через <code>AUTO CDC FROM SNAPSHOT</code>. Свежесть будет ниже, это говорю бизнесу сразу.",
     "en": "I ask what worries them: load, permissions or disk space. If it stays a no, I take snapshots and compare them with <code>AUTO CDC FROM SNAPSHOT</code>. Freshness drops, and I tell the business upfront.",
     "de": "Ich frage nach der Sorge: Last, Rechte oder Plattenplatz. Bleibt es beim Nein, nehme ich Snapshots und vergleiche sie mit <code>AUTO CDC FROM SNAPSHOT</code>. Die Aktualität sinkt, das sage ich dem Business gleich."
    }
   },
   {
    "q": {
     "ru": "JDBC-чтение большой таблицы идёт в один поток. Как ускорить?",
     "en": "A JDBC read of a big table runs in a single thread. How do you speed it up?",
     "de": "Ein JDBC-Read einer großen Tabelle läuft in einem Thread. Wie wird er schneller?"
    },
    "a": {
     "ru": "Задаю <code>partitionColumn</code>, <code>lowerBound</code>, <code>upperBound</code> и <code>numPartitions</code>. Колонку беру с индексом. Границы только делят чтение, строки они не фильтруют. Начинаю с 8 потоков: документация предупреждает, что больше 50 может перегрузить базу.",
     "en": "I set <code>partitionColumn</code>, <code>lowerBound</code>, <code>upperBound</code> and <code>numPartitions</code>, using an indexed column. The bounds only split the read; they don't filter rows. I start with about 8 threads, because the docs warn that going above 50 can overwhelm the database.",
     "de": "Ich setze <code>partitionColumn</code>, <code>lowerBound</code>, <code>upperBound</code> und <code>numPartitions</code> auf einer indizierten Spalte. Die Grenzen teilen nur das Lesen auf, sie filtern keine Zeilen. Ich starte mit etwa 8 Threads, denn laut Doku können mehr als 50 die Datenbank überlasten."
    }
   }
  ],
  "lesson": "lfc",
  "sources": [
   "https://docs.databricks.com/aws/en/ingestion/overview",
   "https://docs.databricks.com/aws/en/ingestion/lakeflow-connect/cdc-overview",
   "https://docs.databricks.com/aws/en/query-federation",
   "https://docs.databricks.com/aws/en/ingestion/lakeflow-connect/streaming-overview",
   "https://docs.databricks.com/aws/en/archive/connectors/jdbc",
   "https://docs.databricks.com/aws/en/ldp/cdc"
  ]
 },
 {
  "id": "medallion",
  "block": "ingest",
  "level": 1,
  "q": {
   "ru": "Зачем нужны bronze, silver и gold? Когда слоёв слишком много?",
   "en": "Why bronze, silver and gold? When is it too many layers?",
   "de": "Wozu Bronze, Silver und Gold? Wann sind es zu viele Schichten?"
  },
  "short": {
   "ru": "Каждый слой отвечает на свой вопрос. Bronze: что нам прислали? Там сырые данные, почти без изменений. Silver: чему можно верить? Там типы, дубли и правила качества. Gold: как бизнес это читает? Там модели для отчётов. Главная польза bronze — пересчёт. Нашли ошибку в логике — пересобрали silver без похода в источник. Но это рекомендация, а не закон. Если маленькая чистая таблица проходит три копии без изменений, один слой лишний. Слой должен иметь владельца и причину.",
   "en": "Each layer answers its own question. Bronze: what did they send us? Raw data, barely touched. Silver: what can we trust? Types, duplicates, quality rules. Gold: how does the business read it? Models for reporting. The real value of bronze is replay: if you find a logic bug, you rebuild silver without going back to the source. But it's a recommendation, not a law. If a small clean table goes through three identical copies, one layer is pointless. A layer needs an owner and a reason.",
   "de": "Jede Schicht beantwortet eine eigene Frage. Bronze: Was wurde geliefert? Rohdaten, fast unverändert. Silver: Worauf kann man sich verlassen? Typen, Duplikate, Qualitätsregeln. Gold: Wie liest das Business die Daten? Modelle fürs Reporting. Der eigentliche Wert von Bronze ist der Neuaufbau: Bei einem Logikfehler baut man Silver neu, ohne die Quelle anzufassen. Das ist aber eine Empfehlung, kein Gesetz. Läuft eine kleine saubere Tabelle durch drei identische Kopien, ist eine Schicht überflüssig. Eine Schicht braucht einen Besitzer und einen Grund."
  },
  "deep": {
   "ru": "Документация советует хранить поля в bronze как string, <code>VARIANT</code> или binary: неожиданный тип тогда не остановит загрузку. Писать из источника сразу в silver она не советует: смена схемы и битые записи будут ронять загрузку. Плохие строки в silver отправляют в quarantine, а не теряют. Для gold подходит star schema. Сильно нормализованную модель (3NF) Databricks для нового lakehouse не рекомендует: много joins и хуже пропуск файлов.",
   "en": "The docs suggest keeping bronze fields as string, <code>VARIANT</code> or binary, so an unexpected type doesn't stop the load. They advise against writing straight from the source to silver, because schema changes and corrupt records will break ingestion. Bad rows in silver go to quarantine rather than getting lost. For gold, a star schema works well. Databricks recommends against a heavily normalised model (3NF) for a new lakehouse: lots of joins and weaker file skipping.",
   "de": "Die Doku rät, Bronze-Felder als String, <code>VARIANT</code> oder Binary zu speichern, damit ein unerwarteter Typ das Laden nicht stoppt. Direkt aus der Quelle nach Silver zu schreiben, empfiehlt sie nicht: Schemaänderungen und kaputte Sätze lassen das Laden dann scheitern. Schlechte Zeilen gehen in Silver in Quarantäne, statt zu verschwinden. Für Gold passt ein Star Schema. Ein stark normalisiertes Modell (3NF) empfiehlt Databricks für ein neues Lakehouse nicht: viele Joins und schwächeres Data Skipping."
  },
  "code": null,
  "traps": [
   {
    "ru": "Пускать аналитиков в bronze, потому что «данные нужны сегодня».",
    "en": "Letting analysts into bronze because \"we need the data today\".",
    "de": "Analysten in Bronze zu lassen, weil „wir die Daten heute brauchen“."
   }
  ],
  "follow": [
   {
    "q": {
     "ru": "Где чинить ошибку источника?",
     "en": "Where do you fix a source error?",
     "de": "Wo behebst du einen Fehler aus der Quelle?"
    },
    "a": {
     "ru": "В источнике, если можно. В silver ставлю правило и quarantine, чтобы ошибка была видна. Молча исправлять в gold нельзя: два отчёта покажут разные цифры.",
     "en": "At the source, if possible. In silver I add a rule and a quarantine so the error is visible. Never patch it silently in gold, or two reports will show different numbers.",
     "de": "In der Quelle, wenn es geht. In Silver kommt eine Regel mit Quarantäne dazu, damit der Fehler sichtbar ist. Nie still in Gold flicken, sonst zeigen zwei Reports verschiedene Zahlen."
    }
   }
  ],
  "lesson": "kafka",
  "sources": [
   "https://docs.databricks.com/aws/en/lakehouse/medallion",
   "https://docs.databricks.com/aws/en/transform/data-modeling",
   "https://docs.databricks.com/aws/en/ldp/expectation-patterns"
  ]
 },
 {
  "id": "exactly-once",
  "block": "streaming",
  "level": 2,
  "q": {
   "ru": "Как streaming получает exactly-once? Что меняется с foreachBatch?",
   "en": "How does streaming get exactly-once? What changes with foreachBatch?",
   "de": "Wie erreicht Streaming Exactly-once? Was ändert sich mit foreachBatch?"
  },
  "short": {
   "ru": "Checkpoint хранит, какие данные прочитаны и какие batches завершены. Delta как sink пишет каждый batch один раз. Вместе это даёт exactly-once. С <code>foreachBatch</code> гарантия слабее: функция выполняется хотя бы один раз. Если job упал после записи, но до отметки в checkpoint, тот же batch придёт снова. Поэтому я делаю запись идемпотентной. Обычно это MERGE по ключу с проверкой времени события. Простой append без защиты там даёт дубли. На интервью я всегда добавляю: exactly-once касается записи, а не отправки писем или вызова чужого API.",
   "en": "The checkpoint keeps track of what has been read and which batches are done. Delta as a sink writes each batch once. Together that gives you exactly-once. With <code>foreachBatch</code> the guarantee is weaker: your function runs at least once. If the job dies after the write but before the checkpoint is marked, the same batch comes again. So I make the write idempotent, usually a MERGE on the key with an event-time check. A plain append with no safeguard gives you duplicates there. And I always add: exactly-once is about the write, not about sending emails or calling someone else's API.",
   "de": "Der Checkpoint merkt sich, was gelesen und welche Batches fertig sind. Delta als Sink schreibt jeden Batch einmal. Zusammen ergibt das Exactly-once. Mit <code>foreachBatch</code> ist die Garantie schwächer: Die Funktion läuft mindestens einmal. Stirbt der Job nach dem Schreiben, aber vor dem Vermerk im Checkpoint, kommt derselbe Batch noch einmal. Darum mache ich das Schreiben idempotent, meist mit einem MERGE über den Schlüssel und einer Prüfung der Event-Zeit. Ein einfaches Append ohne Schutz erzeugt dort Duplikate. Und ich sage immer dazu: Exactly-once gilt für das Schreiben, nicht für E-Mails oder Aufrufe fremder APIs."
  },
  "deep": {
   "ru": "В checkpoint лежат offsets, commits, state и metadata. Один checkpoint — один query, делить его нельзя. Некоторые изменения требуют нового checkpoint: другой source, другой topic, другая stateful-операция. План такой смены нужен заранее, иначе получишь дубли или пропуск. Внутри <code>foreachBatch</code> не глотай ошибки: пойманное исключение пометит batch готовым, и данные пропадут. Для append есть опции <code>txnAppId</code> и <code>txnVersion</code> = <code>batchId</code>: Delta пропустит повтор того же batch.",
   "en": "A checkpoint holds offsets, commits, state and metadata. One checkpoint belongs to one query; never share it. Some changes need a new checkpoint: another source, another topic, a different stateful operation. Plan that change ahead, or you'll get duplicates or gaps. Don't swallow errors inside <code>foreachBatch</code>: a caught exception marks the batch as done and the data is gone. For an append, set <code>txnAppId</code> and <code>txnVersion</code> = <code>batchId</code>: Delta then skips a repeat of the same batch.",
   "de": "Im Checkpoint liegen Offsets, Commits, State und Metadaten. Ein Checkpoint gehört zu einer Query, teilen ist tabu. Manche Änderungen brauchen einen neuen Checkpoint: andere Quelle, anderes Topic, andere Stateful-Operation. Den Wechsel plant man vorher, sonst gibt es Duplikate oder Lücken. In <code>foreachBatch</code> keine Fehler verschlucken: Eine abgefangene Exception markiert den Batch als fertig, und die Daten sind weg. Für ein Append gibt es <code>txnAppId</code> und <code>txnVersion</code> = <code>batchId</code>: Delta überspringt dann die Wiederholung desselben Batches."
  },
  "code": "from pyspark.sql import functions as F, Window\n\nnewest_first = Window.partitionBy(\"order_id\").orderBy(F.col(\"event_ts\").desc_nulls_last())\n\ndef upsert(batch_df, batch_id):\n    latest = (batch_df.withColumn(\"rn\", F.row_number().over(newest_first))\n              .where(\"rn = 1\").drop(\"rn\"))\n    latest.createOrReplaceTempView(\"updates\")\n    latest.sparkSession.sql(\"\"\"\n        MERGE INTO silver.orders t USING updates s ON t.order_id = s.order_id\n        WHEN MATCHED AND s.event_ts > t.event_ts THEN UPDATE SET *\n        WHEN NOT MATCHED THEN INSERT *\n    \"\"\")\n\n(spark.readStream.table(\"bronze.orders\").writeStream\n  .foreachBatch(upsert)\n  .option(\"checkpointLocation\", checkpoint_path)\n  .start())",
  "traps": [
   {
    "ru": "Сказать «у нас checkpoint, значит дублей нет», когда внутри <code>foreachBatch</code> стоит append.",
    "en": "Saying \"we have a checkpoint, so no duplicates\" while <code>foreachBatch</code> does an append.",
    "de": "„Wir haben einen Checkpoint, also keine Duplikate“ zu sagen, obwohl <code>foreachBatch</code> ein Append macht."
   }
  ],
  "follow": [
   {
    "q": {
     "ru": "Stream читает Delta-таблицу, где делают UPDATE. Что случится?",
     "en": "A stream reads a Delta table that gets UPDATEs. What happens?",
     "de": "Ein Stream liest eine Delta-Tabelle mit UPDATEs. Was passiert?"
    },
    "a": {
     "ru": "Он упадёт, потому что ждёт только новые строки. Либо ставлю <code>skipChangeCommits</code> и теряю изменения сознательно, либо читаю change data feed.",
     "en": "It fails, because it expects appends only. Either I set <code>skipChangeCommits</code> and knowingly ignore changes, or I read the change data feed.",
     "de": "Er bricht ab, weil er nur neue Zeilen erwartet. Entweder setze ich <code>skipChangeCommits</code> und ignoriere Änderungen bewusst, oder ich lese den Change Data Feed."
    }
   }
  ],
  "lesson": "feb",
  "sources": [
   "https://docs.databricks.com/aws/en/structured-streaming/checkpoints",
   "https://docs.databricks.com/aws/en/structured-streaming/foreach",
   "https://docs.databricks.com/aws/en/structured-streaming/delta-lake"
  ]
 },
 {
  "id": "watermark",
  "block": "streaming",
  "level": 2,
  "q": {
   "ru": "Что такое watermark? Как выбрать его размер?",
   "en": "What is a watermark? How do you choose its size?",
   "de": "Was ist eine Watermark? Wie wählst du ihre Größe?"
  },
  "short": {
   "ru": "Watermark говорит stream, сколько ждать опоздавшие события. Без него Spark хранит состояние для всех окон вечно, и однажды память кончится. Размер — это не техническое решение, а договор с бизнесом. Я смотрю реальное распределение опозданий, например 99,9-й перцентиль, и спрашиваю, что делать с остатком. Длинный watermark теряет меньше, но держит больше состояния и позже отдаёт результат. Короткий — наоборот. Поздние события я не выбрасываю молча: сырые данные лежат в bronze, и ночной batch может поправить цифры.",
   "en": "A watermark tells the stream how long to wait for late events. Without it, Spark keeps state for every window forever, and one day you run out of memory. The size isn't a technical decision, it's an agreement with the business. I look at how late events really are, say the 99.9th percentile, and ask what should happen to the rest. A long watermark loses less but keeps more state and emits results later. A short one does the opposite. I don't drop late events silently: the raw data is in bronze, and a nightly batch can correct the numbers.",
   "de": "Eine Watermark sagt dem Stream, wie lange er auf verspätete Events wartet. Ohne sie hält Spark den State für alle Fenster ewig, und irgendwann ist der Speicher voll. Die Größe ist keine technische Entscheidung, sondern eine Absprache mit dem Business. Ich schaue mir die echten Verspätungen an, etwa das 99,9. Perzentil, und frage, was mit dem Rest passieren soll. Eine lange Watermark verliert weniger, hält aber mehr State und liefert später. Eine kurze macht das Gegenteil. Späte Events werfe ich nicht still weg: Die Rohdaten liegen in Bronze, und ein nächtlicher Batch kann die Zahlen korrigieren."
  },
  "deep": {
   "ru": "Гарантия односторонняя. События внутри порога обязательно попадут в расчёт. События позже порога могут попасть, а могут и нет. В append mode окно выходит только после того, как watermark его прошёл, отсюда задержка. В complete mode состояние не чистится никогда. Для stream-stream outer join watermark обязателен с обеих сторон. Для большого состояния берут RocksDB state store.",
   "en": "The guarantee is one-sided. Events within the threshold are always processed. Events later than that may or may not be. In append mode a window comes out only after the watermark has passed it, which explains the delay. Complete mode never clears state. For stream-stream outer joins, watermarks are mandatory. For large state, use the RocksDB state store.",
   "de": "Die Garantie gilt nur in eine Richtung. Events innerhalb der Schwelle werden sicher verarbeitet. Spätere vielleicht, vielleicht auch nicht. Im Append Mode kommt ein Fenster erst heraus, wenn die Watermark vorbei ist, daher die Verzögerung. Der Complete Mode räumt den State nie auf. Für Stream-Stream Outer Joins sind Watermarks Pflicht. Für großen State nimmt man den RocksDB State Store."
  },
  "code": "(events\n  .withWatermark(\"event_ts\", \"15 minutes\")\n  .groupBy(F.window(\"event_ts\", \"5 minutes\"), \"store_id\")\n  .agg(F.sum(\"amount\").alias(\"revenue\")))",
  "traps": [
   {
    "ru": "Обещать, что всё позже watermark точно отброшено.",
    "en": "Promising that everything later than the watermark is definitely dropped.",
    "de": "Zu versprechen, dass alles nach der Watermark sicher verworfen wird."
   }
  ],
  "follow": [
   {
    "q": {
     "ru": "Телефоны присылают события через двое суток. Watermark на два дня?",
     "en": "Phones send events two days late. A two-day watermark?",
     "de": "Handys schicken Events zwei Tage später. Watermark auf zwei Tage?"
    },
    "a": {
     "ru": "Обычно нет. Для живого экрана хватает короткого watermark. Точную цифру считает batch по bronze. Так состояние маленькое, а итог правильный.",
     "en": "Usually not. A short watermark is enough for the live screen, and a batch over bronze computes the exact figure. State stays small and the final number is right.",
     "de": "Meist nicht. Für die Live-Anzeige reicht eine kurze Watermark, die exakte Zahl rechnet ein Batch über Bronze. So bleibt der State klein und das Endergebnis stimmt."
    }
   }
  ],
  "lesson": "state",
  "sources": [
   "https://docs.databricks.com/aws/en/structured-streaming/watermarks",
   "https://docs.databricks.com/aws/en/transform/join",
   "https://docs.databricks.com/aws/en/structured-streaming/production"
  ]
 },
 {
  "id": "triggers-latency",
  "block": "streaming",
  "level": 2,
  "q": {
   "ru": "Клиент говорит «нам нужен real time». Что ты отвечаешь?",
   "en": "A customer says \"we need real time\". What do you answer?",
   "de": "Ein Kunde sagt: „Wir brauchen Echtzeit.“ Was antwortest du?"
  },
  "short": {
   "ru": "Я спрашиваю, какое решение кто-то примет за эти секунды. Часто оказывается, что отчёт смотрят раз в час. Тогда хватает запуска по расписанию с <code>availableNow</code>: тот же streaming-код, но compute работает минуты, а не сутки. Если человек реагирует на экран, беру micro-batch на секунды или минуты. Если решение принимает машина, например антифрод, нужны миллисекунды, и это real-time mode. Каждый шаг вниз по задержке стоит денег и дежурств. Поэтому я показываю клиенту три варианта с ценой, и он выбирает сам.",
   "en": "I ask what decision someone will make in those seconds. Often it turns out the report is opened once an hour. Then a scheduled run with <code>availableNow</code> is enough: same streaming code, but the compute runs for minutes instead of all day. If a person reacts to a screen, I use micro-batches of seconds or minutes. If a machine decides, fraud checks for example, we need milliseconds, and that's real-time mode. Every step down in latency costs money and on-call effort. So I show the customer three options with a price on each, and they choose.",
   "de": "Ich frage, welche Entscheidung in diesen Sekunden fällt. Oft stellt sich heraus, dass der Report einmal pro Stunde geöffnet wird. Dann reicht ein geplanter Lauf mit <code>availableNow</code>: derselbe Streaming-Code, aber Compute läuft Minuten statt rund um die Uhr. Reagiert ein Mensch auf einen Bildschirm, nehme ich Micro-Batches im Sekunden- oder Minutentakt. Entscheidet eine Maschine, etwa bei Betrugsprüfung, brauchen wir Millisekunden, also Real-Time Mode. Jede Stufe weniger Latenz kostet Geld und Bereitschaftsdienst. Darum zeige ich drei Varianten mit Preis, und der Kunde wählt."
  },
  "deep": {
   "ru": "Default trigger запускает batch сразу за batch и даёт много запросов к storage, это видно в счёте. <code>Trigger.Once</code> устарел, вместо него <code>AvailableNow</code>. Real-time mode даёт задержку от 5 мс, но у него свои рамки: источники Kafka и Kinesis, только update mode, нет <code>foreachBatch</code>, Delta не может быть ни source, ни sink. Все stages работают одновременно, поэтому cores нужно не меньше, чем tasks. В serverless notebooks и jobs его нет, но он доступен в Lakeflow pipelines.",
   "en": "The default trigger runs one batch right after another and makes a lot of storage API calls, which shows up on the bill. <code>Trigger.Once</code> is deprecated in favour of <code>AvailableNow</code>. Real-time mode goes down to about 5 ms, but it has limits: Kafka and Kinesis as sources, update mode only, no <code>foreachBatch</code>, and Delta as neither source nor sink. All stages run at the same time, so you need at least as many cores as tasks. It isn't available in serverless notebooks and jobs, but it is in Lakeflow pipelines.",
   "de": "Der Default-Trigger startet Batch auf Batch und erzeugt viele Storage-API-Aufrufe, das sieht man auf der Rechnung. <code>Trigger.Once</code> ist veraltet, der Nachfolger ist <code>AvailableNow</code>. Real-Time Mode kommt auf etwa 5 ms, hat aber Grenzen: Kafka und Kinesis als Quellen, nur Update Mode, kein <code>foreachBatch</code>, Delta weder als Quelle noch als Sink. Alle Stages laufen gleichzeitig, man braucht also mindestens so viele Cores wie Tasks. In Serverless Notebooks und Jobs gibt es ihn nicht, in Lakeflow Pipelines schon."
  },
  "code": null,
  "traps": [
   {
    "ru": "Согласиться на real time без вопроса «зачем».",
    "en": "Agreeing to real time without asking why.",
    "de": "Echtzeit zuzusagen, ohne nach dem Warum zu fragen."
   },
   {
    "ru": "Обещать миллисекунды через Delta-таблицу.",
    "en": "Promising milliseconds through a Delta table.",
    "de": "Millisekunden über eine Delta-Tabelle zu versprechen."
   }
  ],
  "follow": [
   {
    "q": {
     "ru": "Почему бесконечный stream не запускается на serverless job?",
     "en": "Why won't an endless stream run on a serverless job?",
     "de": "Warum läuft ein endloser Stream nicht in einem Serverless Job?"
    },
    "a": {
     "ru": "Там разрешены только <code>AvailableNow</code> и <code>Once</code>. Нужен Lakeflow pipeline в continuous mode или classic jobs compute.",
     "en": "Only <code>AvailableNow</code> and <code>Once</code> are allowed there. You need a Lakeflow pipeline in continuous mode or classic jobs compute.",
     "de": "Dort sind nur <code>AvailableNow</code> und <code>Once</code> erlaubt. Es braucht eine Lakeflow Pipeline im Continuous Mode oder Classic Jobs Compute."
    }
   }
  ],
  "lesson": "srvstream",
  "sources": [
   "https://docs.databricks.com/aws/en/structured-streaming/triggers",
   "https://docs.databricks.com/aws/en/structured-streaming/real-time/concepts",
   "https://docs.databricks.com/aws/en/structured-streaming/production",
   "https://docs.databricks.com/aws/en/compute/serverless/limitations"
  ]
 },
 {
  "id": "stream-late",
  "block": "streaming",
  "level": 3,
  "q": {
   "ru": "Stream отстаёт на два часа и отставание растёт. Твои действия?",
   "en": "A stream is two hours behind and falling further. What do you do?",
   "de": "Ein Stream liegt zwei Stunden zurück, und es wird mehr. Was machst du?"
  },
  "short": {
   "ru": "Сначала сравниваю две цифры: сколько строк приходит в секунду и сколько мы обрабатываем. Если вход больше, отставание не закроется само. Потом ищу причину. Вырос ли поток? Замедлился ли batch? Чаще всего виноват sink, например MERGE в большую таблицу, или растущее состояние. Быстрая помощь — дать больше cores и ограничить размер batch, чтобы не было spill. Потом чиню причину. Бизнесу сразу говорю, какие цифры устарели и когда догоним. Checkpoint не удаляю: это превращает задержку в потерю или дубли.",
   "en": "First I compare two numbers: how many rows arrive per second and how many we process. If input is higher, the lag won't close on its own. Then I look for the cause. Did the volume grow? Did the batch slow down? Most often it's the sink, a MERGE into a big table for instance, or state that keeps growing. For quick relief I add cores and cap the batch size so nothing spills. Then I fix the real cause. I tell the business straight away which numbers are stale and when we'll catch up. And I don't delete the checkpoint; that turns a delay into data loss or duplicates.",
   "de": "Zuerst vergleiche ich zwei Zahlen: Wie viele Zeilen kommen pro Sekunde, und wie viele verarbeiten wir? Kommt mehr herein, schließt sich der Rückstand nicht von selbst. Dann suche ich die Ursache. Ist das Volumen gestiegen? Ist der Batch langsamer geworden? Oft ist es der Sink, etwa ein MERGE in eine große Tabelle, oder wachsender State. Als Soforthilfe gebe ich mehr Cores und begrenze die Batch-Größe, damit nichts spillt. Danach behebe ich die Ursache. Dem Business sage ich sofort, welche Zahlen veraltet sind und wann wir aufholen. Den Checkpoint lösche ich nicht, sonst wird aus Verspätung Datenverlust oder Doppelung."
  },
  "deep": {
   "ru": "Цифры видны в streaming query progress: input rate, process rate, время шагов batch, размер state. Для Auto Loader есть <code>numFilesOutstanding</code> и <code>numBytesOutstanding</code>. Документация не советует autoscaling для Structured Streaming на classic: он плохо уменьшает кластер. Для новых streams рекомендуют Lakeflow pipeline на serverless. Для большого состояния: RocksDB, changelog checkpointing, asynchronous state checkpointing. Следи за Kafka retention: если отставание больше, данные пропадут.",
   "en": "The numbers are in the streaming query progress: input rate, process rate, time per batch step, state size. Auto Loader adds <code>numFilesOutstanding</code> and <code>numBytesOutstanding</code>. The docs advise against autoscaling for Structured Streaming on classic compute, because it struggles to scale down. For new streams they recommend a serverless Lakeflow pipeline. For large state: RocksDB, changelog checkpointing, asynchronous state checkpointing. Watch the Kafka retention: if the lag exceeds it, data is gone.",
   "de": "Die Zahlen stehen im Streaming Query Progress: Input Rate, Process Rate, Zeit je Batch-Schritt, State-Größe. Auto Loader liefert zusätzlich <code>numFilesOutstanding</code> und <code>numBytesOutstanding</code>. Von Autoscaling für Structured Streaming auf Classic rät die Doku ab, weil das Verkleinern schlecht klappt. Für neue Streams empfiehlt sie eine Lakeflow Pipeline auf Serverless. Bei großem State helfen RocksDB, Changelog Checkpointing und asynchrones State Checkpointing. Die Kafka-Retention im Blick behalten: Ist der Rückstand größer, sind Daten weg."
  },
  "code": null,
  "traps": [
   {
    "ru": "Увеличить кластер и не выяснить, почему batch замедлился.",
    "en": "Scaling up without finding out why the batch slowed down.",
    "de": "Den Cluster zu vergrößern, ohne zu klären, warum der Batch langsamer wurde."
   }
  ],
  "follow": [
   {
    "q": {
     "ru": "Как узнать об этом раньше пользователя?",
     "en": "How do you find out before the users do?",
     "de": "Wie merkst du das vor den Nutzern?"
    },
    "a": {
     "ru": "Алерт на возраст самых свежих данных в gold. Он ловит любую причину, а не только падение job.",
     "en": "An alert on the age of the newest record in gold. It catches any cause, not just a failed job.",
     "de": "Ein Alert auf das Alter des neuesten Satzes in Gold. Er fängt jede Ursache ab, nicht nur einen abgebrochenen Job."
    }
   }
  ],
  "lesson": "state",
  "sources": [
   "https://docs.databricks.com/aws/en/structured-streaming/production",
   "https://docs.databricks.com/aws/en/structured-streaming/checkpoints",
   "https://docs.databricks.com/aws/en/optimizations/spark-ui-guide/long-spark-stage-page",
   "https://docs.databricks.com/aws/en/ingestion/cloud-object-storage/auto-loader/production"
  ]
 },
 {
  "id": "st-mv",
  "block": "pipelines",
  "level": 1,
  "q": {
   "ru": "Streaming table или materialized view? Как выбираешь?",
   "en": "Streaming table or materialized view? How do you choose?",
   "de": "Streaming Table oder Materialized View? Wie entscheidest du?"
  },
  "short": {
   "ru": "Вопрос простой: данные только добавляются или меняются? Streaming table читает каждую строку один раз. Она подходит для загрузки и для потока событий. Если я поменял формулу, старые строки сами не пересчитаются. Materialized view всегда показывает правильный результат запроса на момент refresh, даже если вход изменился. Она подходит для gold: joins, суммы, dimensions, которые правят задним числом. Поэтому обычная схема такая: streaming tables в bronze и silver, materialized views в gold.",
   "en": "The question is simple: is the data only appended, or does it change? A streaming table reads each row once. It fits ingestion and event streams. If I change the formula, the old rows aren't recalculated. A materialized view always gives the correct query result as of the refresh, even when the input changed. That fits gold: joins, sums, dimensions that get corrected later. So the usual pattern is streaming tables in bronze and silver, and materialized views in gold.",
   "de": "Die Frage ist einfach: Kommen Daten nur dazu, oder ändern sie sich? Eine Streaming Table liest jede Zeile einmal. Das passt für die Aufnahme und für Event-Ströme. Ändere ich die Formel, werden alte Zeilen nicht neu berechnet. Eine Materialized View liefert zum Zeitpunkt des Refresh immer das richtige Ergebnis, auch wenn sich der Input geändert hat. Das passt für Gold: Joins, Summen, Dimensionen mit späten Korrekturen. Üblich sind also Streaming Tables in Bronze und Silver und Materialized Views in Gold."
  },
  "deep": {
   "ru": "Инкрементальный refresh для MV работает только на serverless, и движок сам решает, дешевле ли он полного. На classic MV пересчитывается целиком. Не все запросы можно обновлять инкрементально, это проверяют заранее. Не ставь MV прямо на Kafka: полный пересчёт потребует старые события, а их там уже нет. Оба объекта можно создать и в SQL warehouse, без отдельного pipeline: Databricks сам управляет им.",
   "en": "Incremental refresh for an MV works on serverless only, and the engine decides whether it's cheaper than a full one. On classic, an MV is fully recomputed. Not every query can be refreshed incrementally, so check early. Don't put an MV directly on Kafka: a full recompute needs old events that are no longer there. You can also create both from a SQL warehouse without your own pipeline; Databricks manages one behind the scenes.",
   "de": "Inkrementeller Refresh geht bei MVs nur auf Serverless, und die Engine entscheidet, ob er günstiger ist als ein voller. Auf Classic wird die MV komplett neu berechnet. Nicht jede Query lässt sich inkrementell aktualisieren, das prüft man früh. Keine MV direkt auf Kafka setzen: Ein voller Neuaufbau braucht alte Events, die dort nicht mehr liegen. Beide Objekte lassen sich auch im SQL Warehouse anlegen, ohne eigene Pipeline; Databricks verwaltet sie im Hintergrund."
  },
  "code": "CREATE OR REFRESH STREAMING TABLE silver.orders\nAS SELECT * FROM STREAM(bronze.orders) WHERE order_id IS NOT NULL;\n\nCREATE OR REFRESH MATERIALIZED VIEW gold.daily_revenue\nAS SELECT order_date, SUM(amount) AS revenue FROM silver.orders GROUP BY order_date;",
  "traps": [
   {
    "ru": "Join со справочником в streaming table: старые строки не увидят исправления справочника.",
    "en": "Joining a dimension in a streaming table: old rows won't pick up later corrections to it.",
    "de": "Eine Dimension in der Streaming Table zu joinen: Alte Zeilen bekommen spätere Korrekturen nicht mit."
   }
  ],
  "follow": [
   {
    "q": {
     "ru": "MV каждый раз пересчитывается целиком. Почему?",
     "en": "The MV recomputes fully every time. Why?",
     "de": "Die MV wird jedes Mal voll neu berechnet. Warum?"
    },
    "a": {
     "ru": "Проверяю compute: на classic иначе и не бывает. Потом сам запрос: недетерминированные функции или неподдержанная операция. Причина записана в event log.",
     "en": "I check the compute first; on classic it's always full. Then the query itself, for non-deterministic functions or unsupported operations. The event log shows the reason.",
     "de": "Ich prüfe zuerst den Compute, auf Classic ist es immer voll. Dann die Query: nichtdeterministische Funktionen oder nicht unterstützte Operationen. Der Grund steht im Event Log."
    }
   }
  ],
  "lesson": "stmv",
  "sources": [
   "https://docs.databricks.com/aws/en/ldp/concepts/streaming-tables",
   "https://docs.databricks.com/aws/en/ldp/concepts/materialized-views",
   "https://docs.databricks.com/aws/en/ldp/incremental-refresh",
   "https://docs.databricks.com/aws/en/sql/mv-st"
  ]
 },
 {
  "id": "sdp-vs",
  "block": "pipelines",
  "level": 2,
  "q": {
   "ru": "Lakeflow pipelines, обычный Spark, dbt или Airflow? Что ты посоветуешь?",
   "en": "Lakeflow pipelines, plain Spark, dbt or Airflow? What would you recommend?",
   "de": "Lakeflow Pipelines, normales Spark, dbt oder Airflow? Was empfiehlst du?"
  },
  "short": {
   "ru": "Они решают разные задачи. Lakeflow pipelines и dbt описывают таблицы. Airflow и Lakeflow Jobs запускают шаги. Для загрузки, streaming и CDC беру Lakeflow pipelines: там сразу есть зависимости, качество данных и инкрементальный расчёт. Если команда сильна в SQL и уже живёт с dbt, оставляю dbt для моделей, он хорошо работает на SQL warehouse. Обычный Spark нужен для нестандартной логики. Airflow оставляю, если он управляет ещё десятком систем. Ради моды не переписываю ничего: стоимость миграции должна окупиться.",
   "en": "They solve different problems. Lakeflow pipelines and dbt define tables. Airflow and Lakeflow Jobs run steps. For ingestion, streaming and CDC I'd go with Lakeflow pipelines, because you get dependencies, data quality and incremental processing out of the box. If the team is strong in SQL and already lives in dbt, I keep dbt for the models; it runs well on a SQL warehouse. Plain Spark is for unusual logic. Airflow stays if it also drives ten other systems. I wouldn't rewrite anything for fashion; the migration has to pay for itself.",
   "de": "Die Werkzeuge lösen verschiedene Aufgaben. Lakeflow Pipelines und dbt beschreiben Tabellen. Airflow und Lakeflow Jobs starten Schritte. Für Aufnahme, Streaming und CDC nehme ich Lakeflow Pipelines: Abhängigkeiten, Datenqualität und inkrementelle Verarbeitung sind schon dabei. Ist das Team stark in SQL und nutzt dbt, bleibt dbt für die Modelle, das läuft gut auf einem SQL Warehouse. Normales Spark ist für ungewöhnliche Logik da. Airflow bleibt, wenn es noch zehn andere Systeme steuert. Der Mode wegen schreibe ich nichts um, eine Migration muss sich rechnen."
  },
  "deep": {
   "ru": "Декларативная часть есть и в open-source: Apache Spark Declarative Pipelines. Это важный ответ на вопрос о lock-in: код streaming tables и materialized views переносим. В руководстве Spark есть и Auto CDC, а вот expectations там нет: это возможность Databricks. Airflow лучше запускает готовый Databricks job через <code>DatabricksRunNowOperator</code>: определение job живёт в одном месте, и запуск виден в Jobs UI. dbt преобразует данные, но не загружает их.",
   "en": "The declarative part exists in open source too, as Apache Spark Declarative Pipelines. That's a useful answer to the lock-in question: code for streaming tables and materialized views is portable. The Spark guide now covers Auto CDC as well, but not expectations; those are a Databricks capability. With Airflow, trigger an existing Databricks job through <code>DatabricksRunNowOperator</code>: the job is defined in one place and runs show up in the Jobs UI. dbt transforms data; it doesn't load it.",
   "de": "Den deklarativen Teil gibt es auch in Open Source: Apache Spark Declarative Pipelines. Das hilft bei der Lock-in-Frage: Code für Streaming Tables und Materialized Views ist übertragbar. Der Spark-Guide beschreibt inzwischen auch Auto CDC, aber keine Expectations; die sind eine Databricks-Funktion. Mit Airflow startet man am besten einen bestehenden Databricks Job über <code>DatabricksRunNowOperator</code>: Der Job ist an einer Stelle definiert, und die Läufe stehen in der Jobs UI. dbt transformiert Daten, lädt sie aber nicht."
  },
  "code": null,
  "traps": [
   {
    "ru": "Ругать инструмент клиента. Лучше показать, где он силён и где кончается.",
    "en": "Trashing the customer's tool. Show where it's strong and where it stops.",
    "de": "Das Tool des Kunden schlechtzureden. Besser zeigen, wo es stark ist und wo es aufhört."
   }
  ],
  "follow": [
   {
    "q": {
     "ru": "Нужны ли два orchestrator?",
     "en": "Do you need two orchestrators?",
     "de": "Braucht man zwei Orchestratoren?"
    },
    "a": {
     "ru": "Иногда да. Airflow ведёт процесс между системами, Lakeflow Jobs — шаги внутри Databricks. Граница должна быть одна и записана.",
     "en": "Sometimes. Airflow runs the cross-system process, Lakeflow Jobs runs the steps inside Databricks. There should be one clear, documented boundary.",
     "de": "Manchmal ja. Airflow steuert den Prozess zwischen Systemen, Lakeflow Jobs die Schritte in Databricks. Die Grenze muss klar und dokumentiert sein."
    }
   }
  ],
  "lesson": "stmv",
  "sources": [
   "https://docs.databricks.com/aws/en/data-engineering/procedural-vs-declarative",
   "https://spark.apache.org/docs/latest/declarative-pipelines-programming-guide.html",
   "https://docs.databricks.com/aws/en/partners/prep/dbt",
   "https://docs.databricks.com/aws/en/jobs/how-to/use-airflow-with-jobs",
   "https://docs.databricks.com/aws/en/ldp/cdc"
  ]
 },
 {
  "id": "scd-cdc",
  "block": "pipelines",
  "level": 2,
  "q": {
   "ru": "CDC-события приходят не по порядку. Как построить историю SCD Type 2?",
   "en": "CDC events arrive out of order. How do you build SCD Type 2 history?",
   "de": "CDC-Events kommen in falscher Reihenfolge. Wie baust du eine SCD-Type-2-Historie?"
  },
  "short": {
   "ru": "Беру <code>AUTO CDC</code> в Lakeflow pipeline. Я задаю ключ и колонку порядка, а движок сам ставит события на место, даже если новое пришло раньше старого. Для SCD Type 2 он ведёт начало и конец каждой версии. Самое важное — выбрать правильную колонку порядка. Время загрузки не годится, нужен номер из журнала базы. Раньше такое писали руками через MERGE и window-функции. Работает, но удаления, дубли и опоздания каждый раз ломают крайние случаи. Свой код я оставляю, только если правила бизнеса не ложатся в стандарт.",
   "en": "I use <code>AUTO CDC</code> in a Lakeflow pipeline. I give it the key and a sequencing column, and the engine puts events in their place, even if a newer one arrives first. For SCD Type 2 it maintains the start and end of each version. The part that really matters is choosing the right sequencing column. Load time won't do; you want a number from the database log. People used to hand-write this with MERGE and window functions. It works, but deletes, duplicates and late events keep breaking the edge cases. I only write my own when the business rules don't fit the standard.",
   "de": "Ich nehme <code>AUTO CDC</code> in einer Lakeflow Pipeline. Ich gebe Schlüssel und Sequenzspalte an, und die Engine ordnet Events richtig ein, auch wenn ein neueres zuerst kommt. Für SCD Type 2 pflegt sie Beginn und Ende jeder Version. Entscheidend ist die richtige Sequenzspalte. Die Ladezeit taugt nicht, es braucht eine Nummer aus dem Datenbank-Log. Früher schrieb man das mit MERGE und Window-Funktionen von Hand. Das geht, aber Löschungen, Duplikate und späte Events brechen immer wieder die Randfälle. Eigenen Code behalte ich nur, wenn die Fachregeln nicht in den Standard passen."
  },
  "deep": {
   "ru": "Старое имя — <code>APPLY CHANGES</code>, в старых pipelines его ещё встретишь. Если номера совпадают, порядок задают через <code>STRUCT</code> из нескольких колонок. Если источник отдаёт только снимки, есть <code>AUTO CDC FROM SNAPSHOT</code>. Нужен serverless pipeline или edition Pro/Advanced. Первую загрузку делают отдельным flow с <code>once</code>, потом идёт поток изменений. Target не пиши другими jobs: им управляет pipeline.",
   "en": "The old name is <code>APPLY CHANGES</code>; you'll still see it in older pipelines. If sequence numbers tie, you order by a <code>STRUCT</code> of several columns. If the source only delivers snapshots, there's <code>AUTO CDC FROM SNAPSHOT</code>. You need a serverless pipeline or the Pro/Advanced edition. The initial load is a separate flow with <code>once</code>, then the change stream takes over. Don't let other jobs write to the target; the pipeline owns it.",
   "de": "Der alte Name ist <code>APPLY CHANGES</code>, in älteren Pipelines sieht man ihn noch. Bei gleichen Sequenznummern ordnet man über ein <code>STRUCT</code> aus mehreren Spalten. Liefert die Quelle nur Snapshots, gibt es <code>AUTO CDC FROM SNAPSHOT</code>. Nötig ist eine Serverless Pipeline oder die Edition Pro/Advanced. Der Initial Load läuft als eigener Flow mit <code>once</code>, danach übernimmt der Änderungsstrom. Andere Jobs sollten nicht ins Ziel schreiben, es gehört der Pipeline."
  },
  "code": "from pyspark import pipelines as dp\nfrom pyspark.sql.functions import col, expr\n\ndp.create_streaming_table(\"customers_history\")\n\ndp.create_auto_cdc_flow(\n    target=\"customers_history\",\n    source=\"customers_cdc\",\n    keys=[\"customer_id\"],\n    sequence_by=col(\"sequence_num\"),\n    apply_as_deletes=expr(\"operation = 'DELETE'\"),\n    except_column_list=[\"operation\", \"sequence_num\"],\n    stored_as_scd_type=2,\n)",
  "traps": [
   {
    "ru": "Взять <code>sequence_by</code> = время загрузки.",
    "en": "Using load time as <code>sequence_by</code>.",
    "de": "Die Ladezeit als <code>sequence_by</code> zu nehmen."
   },
   {
    "ru": "Сделать full refresh, когда источник уже удалил старые события. История пропадёт.",
    "en": "Running a full refresh when the source no longer has the old events. The history is lost.",
    "de": "Einen Full Refresh zu starten, obwohl die Quelle alte Events nicht mehr hat. Die Historie ist weg."
   }
  ],
  "follow": [
   {
    "q": {
     "ru": "Как защитить bronze от full refresh?",
     "en": "How do you protect bronze from a full refresh?",
     "de": "Wie schützt du Bronze vor einem Full Refresh?"
    },
    "a": {
     "ru": "Ставлю на таблицу <code>pipelines.reset.allowed = false</code>. Silver и gold после этого можно пересобирать спокойно.",
     "en": "I set <code>pipelines.reset.allowed = false</code> on the table. After that, silver and gold can be rebuilt safely.",
     "de": "Ich setze auf der Tabelle <code>pipelines.reset.allowed = false</code>. Silver und Gold lassen sich dann gefahrlos neu aufbauen."
    }
   }
  ],
  "lesson": "stmv",
  "sources": [
   "https://docs.databricks.com/aws/en/ldp/cdc",
   "https://docs.databricks.com/aws/en/ldp/database-replication",
   "https://docs.databricks.com/aws/en/ldp/updates",
   "https://docs.databricks.com/aws/en/ldp/expectations"
  ]
 },
 {
  "id": "job-repair",
  "block": "pipelines",
  "level": 2,
  "q": {
   "ru": "Job из 12 tasks упал в 3 часа ночи на седьмом. Как ты реагируешь?",
   "en": "A 12-task job failed at 3 a.m. on task seven. How do you react?",
   "de": "Ein Job mit 12 Tasks ist um drei Uhr nachts bei Task sieben abgebrochen. Wie reagierst du?"
  },
  "short": {
   "ru": "Сначала смотрю, на что это влияет: какой отчёт утром будет без данных. Потом читаю ошибку и отвечаю на вопрос: это временный сбой, данные или код? Временный сбой — запускаю repair, он повторит только упавшие tasks и зависимые от них. Если виноваты данные, отделяю плохие строки и иду дальше. Если код, откатываю последнее изменение. До утра пишу бизнесу короткое сообщение: что устарело и когда будет готово. А после ищу, почему об этом сказал job, а не алерт заранее.",
   "en": "First I look at the impact: which report will be missing data in the morning? Then I read the error and work out whether it's a glitch, the data or the code. For a glitch, I run a repair, which reruns only the failed tasks and the ones that depend on them. If it's the data, I set the bad rows aside and move on. If it's the code, I roll back the last change. Before people start work, I send a short message: what's stale and when it'll be ready. Afterwards I ask why we didn't get an earlier warning.",
   "de": "Zuerst schaue ich auf die Wirkung: Welchem Report fehlen morgens Daten? Dann lese ich den Fehler und kläre: vorübergehende Störung, Daten oder Code? Bei einer Störung starte ich einen Repair, der nur fehlgeschlagene und davon abhängige Tasks wiederholt. Liegt es an den Daten, stelle ich die schlechten Zeilen beiseite und mache weiter. Liegt es am Code, rolle ich die letzte Änderung zurück. Vor Arbeitsbeginn schicke ich eine kurze Nachricht: was veraltet ist und wann es fertig wird. Danach frage ich, warum es keine frühere Warnung gab."
  },
  "deep": {
   "ru": "Repair берёт текущие настройки job, а не те, что были ночью. Он безопасен, только если task идемпотентный: <code>MERGE</code> или overwrite партии, а не слепой append. Одну итерацию For each отдельно починить нельзя. Serverless jobs по умолчанию сами повторяют упавшие tasks, поэтому неидемпотентный task может выполниться дважды. Это отключают в retry policy. Отдельный cleanup task с условием <code>run-if</code> сработает даже после ошибки.",
   "en": "A repair uses the current job settings, not last night's. It's only safe if the task is idempotent: a <code>MERGE</code> or an overwrite of a slice, not a blind append. You can't repair a single For each iteration. Serverless jobs retry failed tasks by default, so a non-idempotent task may run twice; you can turn that off in the retry policy. A cleanup task with a <code>run-if</code> condition still runs after a failure.",
   "de": "Ein Repair nutzt die aktuellen Job-Einstellungen, nicht die der Nacht. Sicher ist er nur bei idempotenten Tasks: <code>MERGE</code> oder Überschreiben eines Abschnitts, kein blindes Append. Eine einzelne For-each-Iteration lässt sich nicht reparieren. Serverless Jobs wiederholen fehlgeschlagene Tasks standardmäßig, ein nicht idempotenter Task kann also zweimal laufen; das schaltet man in der Retry Policy ab. Ein Cleanup-Task mit <code>run-if</code>-Bedingung läuft auch nach einem Fehler."
  },
  "code": null,
  "traps": [
   {
    "ru": "Перезапустить весь job и получить дубли.",
    "en": "Rerunning the whole job and creating duplicates.",
    "de": "Den ganzen Job neu zu starten und Duplikate zu erzeugen."
   },
   {
    "ru": "Молчать до утра.",
    "en": "Staying silent until morning.",
    "de": "Bis zum Morgen zu schweigen."
   }
  ],
  "follow": [
   {
    "q": {
     "ru": "Плохие строки роняют pipeline каждую неделю. Что меняешь?",
     "en": "Bad rows break the pipeline every week. What do you change?",
     "de": "Schlechte Zeilen brechen die Pipeline jede Woche ab. Was änderst du?"
    },
    "a": {
     "ru": "Ставлю expectations с тремя уровнями: предупредить, отбросить, остановить. Останавливаю только там, где неверная цифра хуже её отсутствия. Остальное идёт в quarantine с владельцем.",
     "en": "I set expectations at three levels: warn, drop, fail. I only fail where a wrong number is worse than no number. Everything else goes to a quarantine table that has an owner.",
     "de": "Ich setze Expectations auf drei Stufen: warnen, verwerfen, abbrechen. Abbruch nur dort, wo eine falsche Zahl schlimmer ist als keine. Der Rest geht in eine Quarantänetabelle mit Verantwortlichem."
    }
   }
  ],
  "lesson": "jobsflow",
  "sources": [
   "https://docs.databricks.com/aws/en/jobs/repair-job-failures",
   "https://docs.databricks.com/aws/en/jobs/run-if",
   "https://docs.databricks.com/aws/en/jobs/configure-task",
   "https://docs.databricks.com/aws/en/ldp/expectations",
   "https://docs.databricks.com/aws/en/jobs/monitor"
  ]
 },
 {
  "id": "yesterday-20min",
  "block": "spark",
  "level": 2,
  "q": {
   "ru": "Вчера job шёл 20 минут, сегодня два часа. Код не меняли. С чего начнёшь?",
   "en": "Yesterday the job took 20 minutes, today it takes two hours. Nobody changed the code. Where do you start?",
   "de": "Gestern lief der Job 20 Minuten, heute zwei Stunden. Am Code hat niemand etwas geändert. Wo fängst du an?"
  },
  "short": {
   "ru": "Раз код тот же, изменилось что-то вокруг: данные, layout таблицы, compute или соседи. Я сравниваю хороший и плохой запуск рядом. Сначала объём: сколько строк и файлов прочитали вчера и сегодня. Потом самый долгий stage: один медленный task говорит о skew, много медленных — о spill или чтении. Потом compute: сколько машин реально было, не забрали ли spot. Одна гипотеза — одна проверка. Я не меняю пять настроек сразу, иначе не узнаю, что помогло. После починки ставлю алерт на длительность.",
   "en": "If the code is the same, something around it changed: the data, the table layout, the compute, or the neighbours. I put the good run and the bad run side by side. Volume first: how many rows and files did we read yesterday and today? Then the longest stage: one slow task points to skew, many slow tasks point to spill or reading. Then the compute: how many machines did we really get, and were spot nodes taken away? One theory, one check. I don't change five settings at once, or I'll never know what helped. Once it's fixed, I set an alert on run duration.",
   "de": "Ist der Code gleich, hat sich etwas drumherum geändert: Daten, Tabellen-Layout, Compute oder Nachbarn. Ich lege den guten und den schlechten Lauf nebeneinander. Zuerst das Volumen: Wie viele Zeilen und Dateien wurden gestern und heute gelesen? Dann die längste Stage: Ein langsamer Task spricht für Skew, viele langsame für Spill oder Lesen. Dann Compute: Wie viele Maschinen waren wirklich da, wurden Spot-Knoten abgezogen? Eine Vermutung, eine Prüfung. Ich ändere nicht fünf Einstellungen auf einmal, sonst weiß ich nie, was geholfen hat. Danach setze ich einen Alert auf die Laufzeit."
  },
  "deep": {
   "ru": "Что проверить: <code>DESCRIBE HISTORY</code> показывает большие записи и изменения таблицы, новые мелкие файлы, пропущенный <code>OPTIMIZE</code>. Дубли в справочнике превращают join в exploding join: строк на выходе в разы больше, чем на входе. Рост таблицы мог переступить порог broadcast, и план сменился на shuffle. На serverless и SQL warehouse вместо Spark UI смотри query profile.",
   "en": "What to check: <code>DESCRIBE HISTORY</code> shows big writes and table changes, new small files, a missed <code>OPTIMIZE</code>. Duplicates in a dimension turn a join into an exploding join, with many more rows out than in. A table may have grown past the broadcast threshold, so the plan switched to a shuffle. On serverless and SQL warehouses you use the query profile instead of the Spark UI.",
   "de": "Zu prüfen: <code>DESCRIBE HISTORY</code> zeigt große Schreibvorgänge und Tabellenänderungen, neue kleine Dateien, ein ausgelassenes <code>OPTIMIZE</code>. Doppelte Schlüssel in einer Dimension lassen den Join explodieren, dann kommen viel mehr Zeilen heraus als hinein. Eine Tabelle kann über die Broadcast-Schwelle gewachsen sein, und der Plan wechselt auf Shuffle. Auf Serverless und SQL Warehouses nimmt man statt der Spark UI das Query Profile."
  },
  "code": null,
  "traps": [
   {
    "ru": "Сразу увеличить кластер и закрыть ticket.",
    "en": "Scaling the cluster and closing the ticket.",
    "de": "Den Cluster zu vergrößern und das Ticket zu schließen."
   }
  ],
  "follow": [
   {
    "q": {
     "ru": "Строк столько же, файлов в 50 раз больше. Что это?",
     "en": "Same number of rows, 50 times more files. What is it?",
     "de": "Gleich viele Zeilen, aber 50-mal so viele Dateien. Was ist das?"
    },
    "a": {
     "ru": "Кто-то стал писать мелкими порциями. Сейчас запускаю <code>OPTIMIZE</code>, потом нахожу job, который так пишет, и меняю его интервал.",
     "en": "Someone started writing in tiny batches. I run <code>OPTIMIZE</code> now, then find the job that does it and change its interval.",
     "de": "Jemand schreibt plötzlich in kleinen Portionen. Ich starte jetzt <code>OPTIMIZE</code>, suche dann den Job und ändere sein Intervall."
    }
   }
  ],
  "lesson": "prof",
  "sources": [
   "https://docs.databricks.com/aws/en/optimizations/spark-ui-guide/",
   "https://docs.databricks.com/aws/en/optimizations/spark-ui-guide/long-spark-stage-page",
   "https://docs.databricks.com/aws/en/tables/history",
   "https://docs.databricks.com/aws/en/sql/user/queries/query-profile"
  ]
 },
 {
  "id": "sql-dedup",
  "block": "coding",
  "level": 1,
  "q": {
   "ru": "Задача: оставь последнюю версию каждого заказа.",
   "en": "Task: keep only the latest version of each order.",
   "de": "Aufgabe: Behalte von jeder Bestellung nur die neueste Version."
  },
  "short": {
   "ru": "Я сначала уточняю, что такое дубль: полностью одинаковая строка или новая версия того же заказа. Здесь это версия. Поэтому нумерую строки внутри каждого <code>order_id</code> от новых к старым и беру первую. Важная деталь — вторая колонка сортировки. Если у двух строк одинаковое время, без неё результат будет случайным: сегодня одна строка, завтра другая. В Databricks фильтр по window-функции пишут прямо в <code>QUALIFY</code>, без подзапроса. Потом проверяю себя: число строк равно числу разных <code>order_id</code>.",
   "en": "First I clarify what counts as a duplicate: an identical row, or a newer version of the same order. Here it's a version. So I number the rows inside each <code>order_id</code>, newest first, and take the first one. The detail that matters is the second sort column. If two rows share the same timestamp, the result is random without it: one row today, the other tomorrow. On Databricks you can filter a window function directly in <code>QUALIFY</code>, no subquery needed. Then I check myself: the row count must equal the number of distinct <code>order_id</code> values.",
   "de": "Zuerst kläre ich, was ein Duplikat ist: eine identische Zeile oder eine neuere Version derselben Bestellung. Hier ist es eine Version. Also nummeriere ich die Zeilen je <code>order_id</code> von neu nach alt und nehme die erste. Entscheidend ist die zweite Sortierspalte. Haben zwei Zeilen denselben Zeitstempel, ist das Ergebnis ohne sie zufällig: heute die eine, morgen die andere. In Databricks filtert man die Window-Funktion direkt in <code>QUALIFY</code>, ohne Subquery. Danach prüfe ich mich selbst: Die Zeilenzahl muss der Zahl verschiedener <code>order_id</code> entsprechen."
  },
  "deep": {
   "ru": "Краевые случаи. <b>NULL в ключе:</b> все такие строки попадут в одну группу, и останется одна. Поэтому я убираю их отдельно и считаю. <b>NULL в updated_at:</b> <code>NULLS LAST</code> отправляет их в конец. <b>Удаления:</b> если последняя версия — DELETE, заказ надо убрать после dedup, а не до. В PySpark есть <code>dropDuplicates([\"order_id\"])</code>, но там нельзя выбрать, какая строка останется. Он годится только для полностью одинаковых строк.",
   "en": "Edge cases. <b>NULL keys:</b> they all fall into one group and only one survives, so I filter them out separately and count them. <b>NULL in updated_at:</b> <code>NULLS LAST</code> pushes them to the end. <b>Deletes:</b> if the latest version is a DELETE, remove the order after deduplication, not before. PySpark has <code>dropDuplicates([\"order_id\"])</code>, but you can't choose which row survives, so it only suits fully identical rows.",
   "de": "Randfälle. <b>NULL im Schlüssel:</b> Alle landen in einer Gruppe, und nur eine Zeile bleibt. Darum filtere ich sie separat und zähle sie. <b>NULL in updated_at:</b> <code>NULLS LAST</code> schiebt sie ans Ende. <b>Löschungen:</b> Ist die neueste Version ein DELETE, entfernt man die Bestellung nach dem Dedup, nicht davor. PySpark hat <code>dropDuplicates([\"order_id\"])</code>, dort lässt sich aber nicht wählen, welche Zeile bleibt. Das passt nur für völlig identische Zeilen."
  },
  "code": "SELECT *\nFROM bronze.orders\nWHERE order_id IS NOT NULL\nQUALIFY row_number() OVER (\n  PARTITION BY order_id\n  ORDER BY updated_at DESC NULLS LAST, ingest_id DESC\n) = 1",
  "traps": [
   {
    "ru": "Взять <code>SELECT DISTINCT</code>: версии отличаются, и дубли останутся.",
    "en": "Using <code>SELECT DISTINCT</code>: the versions differ, so the duplicates stay.",
    "de": "<code>SELECT DISTINCT</code> zu nehmen: Die Versionen unterscheiden sich, die Duplikate bleiben."
   },
   {
    "ru": "Сортировать только по времени и не заметить одинаковые значения.",
    "en": "Sorting by time only and missing ties.",
    "de": "Nur nach Zeit zu sortieren und Gleichstände zu übersehen."
   }
  ],
  "follow": [
   {
    "q": {
     "ru": "Почему не <code>GROUP BY</code> с <code>max(updated_at)</code>?",
     "en": "Why not <code>GROUP BY</code> with <code>max(updated_at)</code>?",
     "de": "Warum nicht <code>GROUP BY</code> mit <code>max(updated_at)</code>?"
    },
    "a": {
     "ru": "Он вернёт время, но не остальные колонки. Нужен join назад, а при одинаковом времени join снова даст дубли.",
     "en": "It gives you the timestamp but not the other columns. You'd have to join back, and with ties that join brings duplicates again.",
     "de": "Das liefert die Zeit, aber nicht die übrigen Spalten. Man müsste zurückjoinen, und bei gleicher Zeit entstehen wieder Duplikate."
    }
   }
  ],
  "lesson": null,
  "sources": [
   "https://docs.databricks.com/aws/en/sql/language-manual/functions/row_number",
   "https://docs.databricks.com/aws/en/sql/language-manual/sql-ref-syntax-qry-select-qualify",
   "https://docs.databricks.com/aws/en/sql/language-manual/sql-ref-null-semantics"
  ]
 },
 {
  "id": "sql-topn",
  "block": "coding",
  "level": 1,
  "q": {
   "ru": "Задача: топ-3 товара по выручке в каждой категории.",
   "en": "Task: top 3 products by revenue in each category.",
   "de": "Aufgabe: die drei umsatzstärksten Produkte je Kategorie."
  },
  "short": {
   "ru": "Сначала спрашиваю, что делать при равной выручке. От этого зависит функция. <code>row_number</code> всегда даёт ровно три строки, но при равенстве выбирает случайно. <code>dense_rank</code> даёт три лучших значения, и строк может быть больше трёх. <code>rank</code> после равенства пропускает место. Дальше два шага: считаю сумму по товару, потом ранжирую внутри категории. Говорю интервьюеру вслух, какой вариант выбрал и почему. Для витрины на сайте нужно ровно три карточки, значит <code>row_number</code> с понятным вторым ключом.",
   "en": "First I ask what should happen when revenue ties, because that decides the function. <code>row_number</code> always gives exactly three rows, but picks at random on a tie. <code>dense_rank</code> gives the three best values, so you may get more than three rows. <code>rank</code> skips a place after a tie. Then it's two steps: sum revenue per product, and rank inside the category. I say out loud which one I chose and why. For three cards on a web page you need exactly three, so <code>row_number</code> with a sensible tie-breaker.",
   "de": "Zuerst frage ich, was bei gleichem Umsatz passieren soll, denn davon hängt die Funktion ab. <code>row_number</code> liefert immer genau drei Zeilen, wählt bei Gleichstand aber zufällig. <code>dense_rank</code> liefert die drei besten Werte, also eventuell mehr als drei Zeilen. <code>rank</code> überspringt nach einem Gleichstand einen Platz. Dann zwei Schritte: Umsatz je Produkt summieren und innerhalb der Kategorie ordnen. Ich sage laut, welche Variante ich nehme und warum. Für drei Kacheln auf einer Webseite braucht man genau drei, also <code>row_number</code> mit sinnvollem zweiten Schlüssel."
  },
  "deep": {
   "ru": "Пример: выручка 100, 90, 90, 80. <code>row_number</code>: 1, 2, 3, 4. <code>rank</code>: 1, 2, 2, 4. <code>dense_rank</code>: 1, 2, 2, 3. То есть топ-3 вернёт 3, 3 и 4 строки. <b>Краевые случаи:</b> в категории меньше трёх товаров — вернётся сколько есть. Возвраты с минусом меняют порядок, спроси, учитывать ли их. <code>category IS NULL</code> образует свою группу. <code>ORDER BY … LIMIT 3</code> даёт топ-3 на всю таблицу, а не на категорию.",
   "en": "Example with revenue 100, 90, 90, 80. <code>row_number</code>: 1, 2, 3, 4. <code>rank</code>: 1, 2, 2, 4. <code>dense_rank</code>: 1, 2, 2, 3. So a top 3 returns 3, 3 and 4 rows. <b>Edge cases:</b> a category with fewer than three products returns what it has. Refunds with negative amounts change the order, so ask whether to include them. <code>category IS NULL</code> becomes its own group. <code>ORDER BY … LIMIT 3</code> gives three rows for the whole table, not per category.",
   "de": "Beispiel mit Umsatz 100, 90, 90, 80. <code>row_number</code>: 1, 2, 3, 4. <code>rank</code>: 1, 2, 2, 4. <code>dense_rank</code>: 1, 2, 2, 3. Eine Top 3 liefert also 3, 3 und 4 Zeilen. <b>Randfälle:</b> Eine Kategorie mit weniger als drei Produkten liefert, was da ist. Retouren mit Minusbeträgen ändern die Reihenfolge, also nachfragen. <code>category IS NULL</code> bildet eine eigene Gruppe. <code>ORDER BY … LIMIT 3</code> gibt drei Zeilen für die ganze Tabelle, nicht je Kategorie."
  },
  "code": "SELECT category, product_id, revenue,\n       dense_rank() OVER (PARTITION BY category ORDER BY revenue DESC) AS place\nFROM (\n  SELECT category, product_id, SUM(amount) AS revenue\n  FROM gold.sales\n  GROUP BY category, product_id\n)\nQUALIFY place <= 3",
  "traps": [
   {
    "ru": "Написать <code>dense_rank</code> и сказать «ровно три строки».",
    "en": "Writing <code>dense_rank</code> and saying \"exactly three rows\".",
    "de": "<code>dense_rank</code> zu schreiben und „genau drei Zeilen“ zu sagen."
   }
  ],
  "follow": [
   {
    "q": {
     "ru": "Добавь долю товара в выручке категории.",
     "en": "Add each product's share of the category revenue.",
     "de": "Ergänze den Anteil des Produkts am Kategorieumsatz."
    },
    "a": {
     "ru": "Делю на <code>SUM(revenue) OVER (PARTITION BY category)</code>. Окно считается до <code>QUALIFY</code>, поэтому доля берётся от всей категории, а не от трёх строк.",
     "en": "I divide by <code>SUM(revenue) OVER (PARTITION BY category)</code>. Windows are computed before <code>QUALIFY</code> filters, so the share is of the whole category, not of three rows.",
     "de": "Ich teile durch <code>SUM(revenue) OVER (PARTITION BY category)</code>. Das Window wird vor dem Filter in <code>QUALIFY</code> berechnet, der Anteil bezieht sich also auf die ganze Kategorie, nicht auf drei Zeilen."
    }
   }
  ],
  "lesson": null,
  "sources": [
   "https://docs.databricks.com/aws/en/sql/language-manual/functions/row_number",
   "https://docs.databricks.com/aws/en/sql/language-manual/functions/dense_rank",
   "https://docs.databricks.com/aws/en/sql/language-manual/sql-ref-syntax-qry-select-qualify",
   "https://docs.databricks.com/aws/en/sql/language-manual/sql-ref-window-functions"
  ]
 },
 {
  "id": "sql-antijoin",
  "block": "coding",
  "level": 2,
  "q": {
   "ru": "Задача: найди клиентов без заказов. Почему NOT IN вернул пустой результат?",
   "en": "Task: find customers with no orders. Why did NOT IN return nothing?",
   "de": "Aufgabe: Finde Kunden ohne Bestellung. Warum liefert NOT IN nichts?"
  },
  "short": {
   "ru": "Я беру <code>LEFT ANTI JOIN</code>: он оставляет строки слева, для которых нет пары справа. А <code>NOT IN</code> здесь ловушка. Если в списке заказов есть хотя бы один <code>NULL</code> в <code>customer_id</code>, SQL не может сказать «точно не в списке». Ответ получается UNKNOWN, и фильтр отбрасывает все строки. Запрос не падает, он просто молча возвращает пусто. Поэтому это опасная ошибка. <code>NOT EXISTS</code> работает правильно, он тоже подходит. В коде я пишу anti join: намерение видно сразу.",
   "en": "I use a <code>LEFT ANTI JOIN</code>: it keeps the left rows that have no match on the right. <code>NOT IN</code> is the trap here. If the list of orders contains even one <code>NULL</code> in <code>customer_id</code>, SQL can't say \"definitely not in the list\". The answer becomes UNKNOWN, and the filter drops every row. The query doesn't fail; it just quietly returns nothing, which is what makes it dangerous. <code>NOT EXISTS</code> behaves correctly, so that's fine too. I write the anti join because the intent is obvious at a glance.",
   "de": "Ich nehme einen <code>LEFT ANTI JOIN</code>: Er behält linke Zeilen ohne Treffer auf der rechten Seite. <code>NOT IN</code> ist hier die Falle. Enthält die Bestellliste auch nur ein <code>NULL</code> in <code>customer_id</code>, kann SQL nicht sagen: „sicher nicht in der Liste“. Das Ergebnis ist UNKNOWN, und der Filter wirft alle Zeilen weg. Die Query bricht nicht ab, sie liefert still nichts, und genau das macht den Fehler gefährlich. <code>NOT EXISTS</code> verhält sich richtig und geht auch. Ich schreibe den Anti Join, weil man die Absicht sofort sieht."
  },
  "deep": {
   "ru": "Что с <code>NULL</code> слева? Обычное равенство с <code>NULL</code> никогда не истинно. Поэтому клиент с <code>customer_id IS NULL</code> останется в результате anti join. Реши, нужен ли он. Если <code>NULL</code> должен совпадать с <code>NULL</code>, есть оператор <code>&lt;=&gt;</code>. Вариант <code>LEFT JOIN … WHERE o.customer_id IS NULL</code> даёт тот же ответ, но легко испортить: фильтр по правой таблице надо держать в <code>ON</code>, а не в <code>WHERE</code>. В PySpark: <code>customers.join(orders, \"customer_id\", \"left_anti\")</code>. Проверка: клиенты с заказами плюс без заказов равны всем клиентам.",
   "en": "What about <code>NULL</code> on the left? Plain equality with <code>NULL</code> is never true, so a customer with <code>customer_id IS NULL</code> stays in the anti join result. Decide whether you want it. If <code>NULL</code> should match <code>NULL</code>, there's the <code>&lt;=&gt;</code> operator. <code>LEFT JOIN … WHERE o.customer_id IS NULL</code> gives the same answer but is easy to break: filters on the right table belong in <code>ON</code>, not <code>WHERE</code>. In PySpark: <code>customers.join(orders, \"customer_id\", \"left_anti\")</code>. Check: customers with orders plus customers without must equal all customers.",
   "de": "Und <code>NULL</code> links? Einfache Gleichheit mit <code>NULL</code> ist nie wahr, ein Kunde mit <code>customer_id IS NULL</code> bleibt also im Ergebnis. Entscheide, ob du ihn willst. Soll <code>NULL</code> auf <code>NULL</code> passen, gibt es den Operator <code>&lt;=&gt;</code>. <code>LEFT JOIN … WHERE o.customer_id IS NULL</code> liefert dasselbe, geht aber leicht kaputt: Filter auf die rechte Tabelle gehören ins <code>ON</code>, nicht ins <code>WHERE</code>. In PySpark: <code>customers.join(orders, \"customer_id\", \"left_anti\")</code>. Probe: Kunden mit und ohne Bestellung ergeben zusammen alle Kunden."
  },
  "code": "SELECT c.customer_id, c.name\nFROM silver.customers c\nLEFT ANTI JOIN silver.orders o\n  ON c.customer_id = o.customer_id",
  "traps": [
   {
    "ru": "Проверить запрос на чистых данных без <code>NULL</code> и пропустить ошибку.",
    "en": "Testing on clean data without <code>NULL</code> and missing the bug.",
    "de": "Mit sauberen Daten ohne <code>NULL</code> zu testen und den Fehler zu übersehen."
   }
  ],
  "follow": [
   {
    "q": {
     "ru": "Теперь нужны клиенты без заказов за последние 90 дней.",
     "en": "Now find customers with no orders in the last 90 days.",
     "de": "Jetzt: Kunden ohne Bestellung in den letzten 90 Tagen."
    },
    "a": {
     "ru": "Условие по дате ставлю в <code>ON</code> anti join. Тогда старые заказы не считаются парой, и клиент попадает в результат.",
     "en": "I put the date condition in the anti join's <code>ON</code> clause. Older orders then don't count as a match, and the customer shows up.",
     "de": "Die Datumsbedingung kommt ins <code>ON</code> des Anti Joins. Ältere Bestellungen zählen dann nicht als Treffer, und der Kunde erscheint."
    }
   }
  ],
  "lesson": "joins",
  "sources": [
   "https://docs.databricks.com/aws/en/sql/language-manual/sql-ref-null-semantics",
   "https://docs.databricks.com/aws/en/sql/language-manual/sql-ref-syntax-qry-select-join",
   "https://spark.apache.org/docs/latest/sql-ref-null-semantics.html"
  ]
 },
 {
  "id": "sql-sessions",
  "block": "coding",
  "level": 3,
  "q": {
   "ru": "Задача: собери события пользователя в сессии. Новая сессия начинается после 30 минут тишины.",
   "en": "Task: group user events into sessions. A new session starts after 30 minutes of silence.",
   "de": "Aufgabe: Fasse Nutzer-Events zu Sessions zusammen. Nach 30 Minuten Stille beginnt eine neue."
  },
  "short": {
   "ru": "Это классический приём из двух шагов. Шаг первый: для каждого события смотрю на предыдущее через <code>lag</code>. Если пауза больше 30 минут или предыдущего нет, ставлю единицу: здесь началась новая сессия. Шаг второй: накопительная сумма этих единиц даёт номер сессии. Потом обычный <code>GROUP BY</code>. Сразу уточняю границу: ровно 30 минут — это та же сессия или новая? У меня та же. Для простого случая в Databricks есть готовая функция <code>session_window</code>, но на интервью я показываю оба пути.",
   "en": "It's a classic two-step trick. Step one: for each event I look at the previous one with <code>lag</code>. If the gap is more than 30 minutes, or there is no previous event, I write a one: a new session starts here. Step two: a running total of those ones gives the session number. After that it's a plain <code>GROUP BY</code>. I also clarify the boundary: is exactly 30 minutes the same session or a new one? In my version it's the same. For simple cases Databricks has a built-in <code>session_window</code> function, but in an interview I'd show both ways.",
   "de": "Das ist ein klassischer Trick in zwei Schritten. Erstens schaue ich bei jedem Event mit <code>lag</code> auf das vorherige. Ist die Pause länger als 30 Minuten oder gibt es keinen Vorgänger, setze ich eine Eins: Hier beginnt eine neue Session. Zweitens ergibt die laufende Summe dieser Einsen die Session-Nummer. Danach folgt ein normales <code>GROUP BY</code>. Ich kläre auch die Grenze: Sind genau 30 Minuten dieselbe Session oder eine neue? Bei mir dieselbe. Für einfache Fälle hat Databricks die Funktion <code>session_window</code>, im Interview zeige ich beide Wege."
  },
  "deep": {
   "ru": "<b>Первое событие:</b> <code>lag</code> даёт <code>NULL</code>, условие не истинно, срабатывает <code>ELSE 1</code>. Это сделано намеренно. <b>Одинаковое время:</b> без <code>event_id</code> в сортировке порядок случайный. <b>ROWS</b> указан явно: default <code>RANGE</code> суммирует все строки с одинаковым ключом сортировки сразу. <b>Инкрементальная загрузка:</b> сессия может перейти через полночь, поэтому читай с запасом назад и перезаписывай хвост. <b>Нагрузка:</b> один бот с миллионом событий даёт skew, потому что окно пользователя считает один task.",
   "en": "<b>First event:</b> <code>lag</code> returns <code>NULL</code>, the condition isn't true, and <code>ELSE 1</code> kicks in. That's deliberate. <b>Equal timestamps:</b> without <code>event_id</code> in the sort, the order is random. <b>ROWS</b> is explicit, because the default <code>RANGE</code> adds up all rows with the same sort key at once. <b>Incremental loads:</b> a session can cross midnight, so read some overlap and rewrite the tail. <b>Load:</b> one bot with a million events causes skew, because a single task computes that user's window.",
   "de": "<b>Erstes Event:</b> <code>lag</code> liefert <code>NULL</code>, die Bedingung ist nicht wahr, <code>ELSE 1</code> greift. Das ist Absicht. <b>Gleiche Zeitstempel:</b> Ohne <code>event_id</code> in der Sortierung ist die Reihenfolge zufällig. <b>ROWS</b> steht ausdrücklich da, weil der Default <code>RANGE</code> alle Zeilen mit gleichem Sortierschlüssel auf einmal summiert. <b>Inkrementell:</b> Eine Session kann über Mitternacht gehen, also mit Überlappung lesen und das Ende neu schreiben. <b>Last:</b> Ein Bot mit einer Million Events erzeugt Skew, weil ein Task das Window dieses Nutzers rechnet."
  },
  "code": "WITH marked AS (\n  SELECT user_id, event_id, event_ts,\n         CASE\n           WHEN lag(event_ts) OVER (PARTITION BY user_id ORDER BY event_ts, event_id)\n                >= event_ts - INTERVAL 30 MINUTES THEN 0\n           ELSE 1\n         END AS is_new\n  FROM silver.events\n),\nnumbered AS (\n  SELECT *,\n         SUM(is_new) OVER (\n           PARTITION BY user_id ORDER BY event_ts, event_id\n           ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW\n         ) AS session_no\n  FROM marked\n)\nSELECT user_id, session_no,\n       MIN(event_ts) AS started_at,\n       MAX(event_ts) AS ended_at,\n       COUNT(*) AS events\nFROM numbered\nGROUP BY user_id, session_no",
  "traps": [
   {
    "ru": "Сгруппировать по календарным получасам. Это не сессии, а фиксированные окна.",
    "en": "Grouping by calendar half-hours. Those are fixed windows, not sessions.",
    "de": "Nach festen halben Stunden zu gruppieren. Das sind feste Fenster, keine Sessions."
   }
  ],
  "follow": [
   {
    "q": {
     "ru": "Как сделать это в streaming?",
     "en": "How would you do this in streaming?",
     "de": "Wie geht das im Streaming?"
    },
    "a": {
     "ru": "<code>session_window</code> с watermark. Без watermark состояние сессий растёт без конца.",
     "en": "<code>session_window</code> with a watermark. Without one, session state keeps growing forever.",
     "de": "<code>session_window</code> mit Watermark. Ohne sie wächst der Session-State endlos."
    }
   }
  ],
  "lesson": "state",
  "sources": [
   "https://docs.databricks.com/aws/en/sql/language-manual/functions/lag",
   "https://docs.databricks.com/aws/en/sql/language-manual/sql-ref-window-functions",
   "https://docs.databricks.com/aws/en/sql/language-manual/functions/session_window"
  ]
 },
 {
  "id": "pyspark-json",
  "block": "coding",
  "level": 2,
  "q": {
   "ru": "Задача: разверни вложенный JSON с заказами в строки по товарам.",
   "en": "Task: flatten nested order JSON into one row per item.",
   "de": "Aufgabe: Löse verschachteltes Bestell-JSON in eine Zeile pro Artikel auf."
  },
  "short": {
   "ru": "Сначала спрашиваю про зерно результата: одна строка на товар в заказе. Потом задаю схему явно, а не прошу Spark угадать. Так код быстрее и не меняется вместе с данными. Дальше разбираю JSON через <code>from_json</code> и разворачиваю массив. Здесь есть ловушка: <code>explode</code> молча теряет заказы с пустым массивом. Поэтому беру <code>explode_outer</code>, он оставляет такой заказ с пустым товаром. Битые записи отделяю в quarantine. UDF с <code>json.loads</code> не пишу: встроенная функция быстрее и видна optimizer.",
   "en": "First I ask about the grain of the result: one row per item in an order. Then I give an explicit schema rather than letting Spark guess, so the code is faster and doesn't shift with the data. I parse with <code>from_json</code> and unfold the array. There's a trap here: <code>explode</code> silently drops orders with an empty array. So I use <code>explode_outer</code>, which keeps the order with an empty item. Broken records go to quarantine. I don't write a UDF with <code>json.loads</code>; the built-in is faster, and the optimizer can see it.",
   "de": "Zuerst frage ich nach der Granularität: eine Zeile pro Artikel einer Bestellung. Dann gebe ich ein festes Schema vor, statt Spark raten zu lassen. Der Code ist schneller und ändert sich nicht mit den Daten. Ich parse mit <code>from_json</code> und löse das Array auf. Hier lauert eine Falle: <code>explode</code> verliert still Bestellungen mit leerem Array. Darum nehme ich <code>explode_outer</code>, das die Bestellung mit leerem Artikel behält. Kaputte Sätze gehen in Quarantäne. Eine UDF mit <code>json.loads</code> schreibe ich nicht, die eingebaute Funktion ist schneller und für den Optimizer sichtbar."
  },
  "deep": {
   "ru": "<b>Битый JSON</b> не роняет job: поля становятся <code>NULL</code>. Поэтому нужна явная проверка ключа, иначе потери не видны. <b>Умножение строк:</b> после explode сумма заказа повторится в каждой строке. Не складывай её на этом уровне. <b>Два массива:</b> два explode подряд дают произведение строк. <b>Схема часто меняется:</b> храни сырое поле как <code>VARIANT</code>, его документация советует вместо JSON-строки. Но <code>VARIANT</code> нельзя брать в <code>GROUP BY</code> или в clustering key, поля сначала извлекают. Имена полей чувствительны к регистру.",
   "en": "<b>Broken JSON</b> doesn't fail the job; the fields just turn <code>NULL</code>. So you need an explicit key check, or the loss stays invisible. <b>Row multiplication:</b> after the explode, an order total repeats on every line, so don't sum it at this level. <b>Two arrays:</b> two explodes in a row give you the product of the rows. <b>Frequent schema changes:</b> keep the raw field as <code>VARIANT</code>, which the docs recommend over JSON strings. You can't use <code>VARIANT</code> in <code>GROUP BY</code> or as a clustering key, so extract fields first. Its field names are case-sensitive.",
   "de": "<b>Kaputtes JSON</b> bricht den Job nicht ab, die Felder werden <code>NULL</code>. Ohne ausdrückliche Prüfung des Schlüssels bleibt der Verlust unsichtbar. <b>Zeilenvervielfachung:</b> Nach dem Explode steht die Bestellsumme in jeder Zeile, also hier nicht summieren. <b>Zwei Arrays:</b> Zwei Explodes hintereinander ergeben das Produkt der Zeilen. <b>Häufige Schemaänderungen:</b> Das Rohfeld als <code>VARIANT</code> speichern, das empfiehlt die Doku statt JSON-Strings. <code>VARIANT</code> geht nicht in <code>GROUP BY</code> oder als Clustering Key, Felder also zuerst extrahieren. Feldnamen sind dort case-sensitiv."
  },
  "code": "from pyspark.sql import functions as F\n\nschema = \"\"\"\n  order_id BIGINT,\n  customer STRUCT<id: BIGINT, city: STRING>,\n  items ARRAY<STRUCT<sku: STRING, qty: INT>>\n\"\"\"\n\nparsed = spark.table(\"bronze.orders_raw\").withColumn(\"o\", F.from_json(\"raw\", schema))\n\nbad = parsed.where(F.col(\"o.order_id\").isNull())\ngood = parsed.where(F.col(\"o.order_id\").isNotNull())\n\nlines = (\n    good.select(\n        F.col(\"o.order_id\").alias(\"order_id\"),\n        F.col(\"o.customer.city\").alias(\"city\"),\n        F.explode_outer(\"o.items\").alias(\"item\"),\n    )\n    .select(\"order_id\", \"city\", \"item.sku\", \"item.qty\")\n)",
  "traps": [
   {
    "ru": "Взять <code>explode</code> и потерять заказы без товаров.",
    "en": "Using <code>explode</code> and losing orders without items.",
    "de": "<code>explode</code> zu nehmen und Bestellungen ohne Artikel zu verlieren."
   }
  ],
  "follow": [
   {
    "q": {
     "ru": "Как проверить, что ничего не потерялось?",
     "en": "How do you check nothing got lost?",
     "de": "Wie prüfst du, dass nichts verloren ging?"
    },
    "a": {
     "ru": "Число разных заказов в <code>lines</code> плюс строки в <code>bad</code> должно сойтись с входом, если <code>order_id</code> на входе уникален.",
     "en": "Distinct orders in <code>lines</code> plus the rows in <code>bad</code> must match the input, provided <code>order_id</code> is unique there.",
     "de": "Verschiedene Bestellungen in <code>lines</code> plus Zeilen in <code>bad</code> müssen den Input ergeben, sofern <code>order_id</code> dort eindeutig ist."
    }
   }
  ],
  "lesson": "variant",
  "sources": [
   "https://docs.databricks.com/aws/en/sql/language-manual/functions/from_json",
   "https://docs.databricks.com/aws/en/sql/language-manual/functions/explode_outer",
   "https://docs.databricks.com/aws/en/semi-structured/variant",
   "https://docs.databricks.com/aws/en/semi-structured/json"
  ]
 },
 {
  "id": "pyspark-skew",
  "block": "coding",
  "level": 3,
  "q": {
   "ru": "Задача: join двух больших таблиц тормозит из-за нескольких тяжёлых ключей. Перепиши его.",
   "en": "Task: a join of two large tables is slow because of a few heavy keys. Rewrite it.",
   "de": "Aufgabe: Ein Join zweier großer Tabellen ist wegen weniger schwerer Schlüssel langsam. Schreib ihn um."
  },
  "short": {
   "ru": "Сначала доказываю, что проблема в ключах: считаю строки по ключу и смотрю на первые пять. Потом делю работу на две части. Для тяжёлых ключей справа всего несколько строк, поэтому их можно отправить через broadcast, без shuffle. Остальные ключи распределены ровно, и обычный join справится. В конце склеиваю. Мне это нравится больше, чем salting: код читается, и вторая таблица не размножается. Но сначала я проверяю, не справится ли AQE сам. Лишний код — это тоже цена.",
   "en": "First I prove the keys are the problem: I count rows per key and look at the top five. Then I split the work. For the heavy keys there are only a few rows on the right, so they can be broadcast, with no shuffle. The other keys are spread evenly, and a normal join copes. At the end I put the two halves together. I prefer this to salting because it reads well and doesn't replicate the other table. But before any of that, I check whether AQE already handles it. Extra code has a cost too.",
   "de": "Zuerst belege ich, dass es an den Schlüsseln liegt: Ich zähle Zeilen je Schlüssel und schaue auf die ersten fünf. Dann teile ich die Arbeit. Für die schweren Schlüssel gibt es rechts nur wenige Zeilen, die passen in einen Broadcast, ganz ohne Shuffle. Die übrigen Schlüssel sind gleichmäßig verteilt, das schafft ein normaler Join. Am Ende füge ich beides zusammen. Das ist mir lieber als Salting: Der Code ist lesbar, und die andere Tabelle wird nicht vervielfacht. Vorher prüfe ich aber, ob AQE es schon löst. Zusätzlicher Code kostet auch."
  },
  "deep": {
   "ru": "<b>Главная ловушка — NULL.</b> <code>~isin(...)</code> для <code>NULL</code> даёт <code>NULL</code>, и строки исчезнут из обеих частей. Поэтому здесь <code>coalesce(..., False)</code>. <b>Условие метода:</b> справа ключ уникален или повторяется редко, иначе broadcast станет большим. <b>Проверка:</b> число строк до и после left join равно, если ключ справа уникален. <b>Если тяжёлый ключ сам NULL:</b> он всё равно не найдёт пару, но весь поедет в один partition; такие строки добавь через union без join. Фактические ключи меняются, поэтому список считают в каждом запуске.",
   "en": "<b>The main trap is NULL.</b> <code>~isin(...)</code> on <code>NULL</code> gives <code>NULL</code>, and those rows vanish from both halves. Hence the <code>coalesce(..., False)</code>. <b>Precondition:</b> the key is unique or nearly unique on the right, otherwise the broadcast gets big. <b>Check:</b> the row count before and after a left join is equal when the right key is unique. <b>If the heavy key is NULL itself:</b> it never matches anyway, but all of it lands in one partition; add those rows through a union without joining. Heavy keys change over time, so the list is recomputed on each run.",
   "de": "<b>Die größte Falle ist NULL.</b> <code>~isin(...)</code> ergibt bei <code>NULL</code> wieder <code>NULL</code>, und diese Zeilen fehlen in beiden Hälften. Daher <code>coalesce(..., False)</code>. <b>Voraussetzung:</b> Der Schlüssel ist rechts eindeutig oder fast eindeutig, sonst wird der Broadcast groß. <b>Probe:</b> Die Zeilenzahl vor und nach dem Left Join ist gleich, wenn der rechte Schlüssel eindeutig ist. <b>Ist NULL selbst der schwere Schlüssel:</b> Er findet nie einen Treffer, landet aber komplett in einer Partition; solche Zeilen fügt man per Union ohne Join an. Schwere Schlüssel ändern sich, darum wird die Liste bei jedem Lauf neu berechnet."
  },
  "code": "from pyspark.sql import functions as F\n\ncounts = facts.groupBy(\"customer_id\").count()\nhot_keys = [\n    r.customer_id\n    for r in counts.where(\"customer_id IS NOT NULL\")\n    .orderBy(F.desc(\"count\"))\n    .limit(5)\n    .collect()\n]\n\nis_hot = F.coalesce(F.col(\"customer_id\").isin(hot_keys), F.lit(False))\n\nhot = facts.where(is_hot).join(\n    F.broadcast(dim.where(F.col(\"customer_id\").isin(hot_keys))), \"customer_id\", \"left\"\n)\nrest = facts.where(~is_hot).join(dim, \"customer_id\", \"left\")\n\nresult = hot.unionByName(rest)",
  "traps": [
   {
    "ru": "Обещать точное ускорение. На малых данных такой код может быть даже медленнее.",
    "en": "Promising an exact speed-up. On small data this code can even be slower.",
    "de": "Eine genaue Beschleunigung zu versprechen. Bei wenig Daten kann der Code sogar langsamer sein."
   }
  ],
  "follow": [
   {
    "q": {
     "ru": "<code>collect()</code> здесь не опасен?",
     "en": "Isn't <code>collect()</code> dangerous here?",
     "de": "Ist <code>collect()</code> hier nicht gefährlich?"
    },
    "a": {
     "ru": "Нет, он возвращает пять строк после <code>limit</code>. Опасен <code>collect()</code> без ограничения размера.",
     "en": "No, it returns five rows after the <code>limit</code>. An unbounded <code>collect()</code> is the dangerous one.",
     "de": "Nein, nach dem <code>limit</code> kommen fünf Zeilen. Gefährlich ist ein <code>collect()</code> ohne Grenze."
    }
   }
  ],
  "lesson": "joins",
  "sources": [
   "https://docs.databricks.com/aws/en/optimizations/aqe",
   "https://docs.databricks.com/aws/en/optimizations/spark-ui-guide/long-spark-stage-page",
   "https://docs.databricks.com/aws/en/sql/language-manual/sql-ref-null-semantics"
  ]
 },
 {
  "id": "sql-merge-idem",
  "block": "coding",
  "level": 2,
  "q": {
   "ru": "Задача: напиши MERGE, который можно безопасно запустить дважды.",
   "en": "Task: write a MERGE that is safe to run twice.",
   "de": "Aufgabe: Schreib ein MERGE, das man gefahrlos zweimal starten kann."
  },
  "short": {
   "ru": "Идемпотентность значит одно: второй запуск той же партии ничего не меняет. Для этого мне нужны три вещи. Бизнес-ключ, чтобы найти строку. Версия или время события, чтобы старое не перезаписало новое. И dedup внутри партии, иначе MERGE упадёт на двух строках с одним ключом. Удаление я делаю мягким, через флаг. Если строку стереть физически, запоздалый старый UPDATE вставит её снова как новую. Флаг с версией это останавливает. Проверка простая: запускаю дважды и сравниваю результат.",
   "en": "Idempotent means one thing: running the same batch a second time changes nothing. I need three things for that. A business key to find the row. A version or event time, so old data can't overwrite new data. And deduplication inside the batch, or MERGE fails when two rows share a key. I make deletes soft, with a flag. If you physically remove the row, a late, older UPDATE will insert it again as if it were new. A flag with a version stops that. The test is simple: run it twice and compare the results.",
   "de": "Idempotent heißt nur: Ein zweiter Lauf mit demselben Batch ändert nichts. Dafür brauche ich drei Dinge. Einen fachlichen Schlüssel, um die Zeile zu finden. Eine Version oder Event-Zeit, damit Altes nichts Neues überschreibt. Und Dedup im Batch, sonst bricht MERGE bei zwei Zeilen mit gleichem Schlüssel ab. Löschungen mache ich weich, mit einem Flag. Entfernt man die Zeile physisch, fügt ein verspätetes altes UPDATE sie wieder als neu ein. Das Flag mit Version verhindert das. Der Test ist einfach: zweimal starten und die Ergebnisse vergleichen."
  },
  "deep": {
   "ru": "<b>Строго больше:</b> при <code>&gt;=</code> повтор снова перепишет строки. Результат тот же, но появятся лишние записи и изменения в change data feed. <b>NULL в version:</b> сравнение даст <code>NULL</code>, обновления не будет; такие строки лови отдельно. <b>Накопительные поля:</b> <code>SET total = t.total + s.amount</code> ломает идемпотентность, это частая ошибка. <b>Одинаковые версии:</b> добавь второй ключ сортировки. <b>Мягкое удаление</b> не выполняет GDPR, физическое удаление остаётся отдельным процессом. Отчёты должны фильтровать <code>is_deleted</code>, удобно сделать это в view.",
   "en": "<b>Strictly greater:</b> with <code>&gt;=</code> a rerun rewrites the rows again. The result is the same, but you get extra writes and extra changes in the change data feed. <b>NULL version:</b> the comparison gives <code>NULL</code> and nothing updates, so catch those rows separately. <b>Accumulating fields:</b> <code>SET total = t.total + s.amount</code> breaks idempotency; it's a common mistake. <b>Equal versions:</b> add a second sort key. <b>Soft deletes</b> don't satisfy GDPR; physical erasure is still a separate process. Reports must filter out <code>is_deleted</code>, and a view is a good place for that.",
   "de": "<b>Strikt größer:</b> Mit <code>&gt;=</code> schreibt ein Wiederholungslauf die Zeilen erneut. Das Ergebnis bleibt gleich, es gibt aber unnötige Schreibvorgänge und Änderungen im Change Data Feed. <b>NULL in version:</b> Der Vergleich ergibt <code>NULL</code>, es gibt kein Update; solche Zeilen separat abfangen. <b>Aufsummierte Felder:</b> <code>SET total = t.total + s.amount</code> zerstört die Idempotenz, ein häufiger Fehler. <b>Gleiche Versionen:</b> einen zweiten Sortierschlüssel ergänzen. <b>Weiches Löschen</b> erfüllt die DSGVO nicht, die physische Löschung bleibt ein eigener Prozess. Reports müssen <code>is_deleted</code> filtern, am besten in einer View."
  },
  "code": "MERGE INTO silver.orders AS t\nUSING (\n  SELECT order_id, status, amount, version, op\n  FROM bronze.orders_batch\n  WHERE order_id IS NOT NULL\n  QUALIFY row_number() OVER (PARTITION BY order_id ORDER BY version DESC) = 1\n) AS s\nON t.order_id = s.order_id\nWHEN MATCHED AND s.version > t.version THEN UPDATE SET\n  status = s.status,\n  amount = s.amount,\n  version = s.version,\n  is_deleted = (s.op = 'DELETE')\nWHEN NOT MATCHED THEN INSERT\n  (order_id, status, amount, version, is_deleted)\n  VALUES (s.order_id, s.status, s.amount, s.version, s.op = 'DELETE')",
  "traps": [
   {
    "ru": "Думать, что MERGE идемпотентен сам по себе.",
    "en": "Thinking MERGE is idempotent by itself.",
    "de": "Zu glauben, MERGE sei von selbst idempotent."
   }
  ],
  "follow": [
   {
    "q": {
     "ru": "А если ключа нет?",
     "en": "What if there is no key?",
     "de": "Und wenn es keinen Schlüssel gibt?"
    },
    "a": {
     "ru": "Тогда перезаписываю целый кусок, например день, через <code>REPLACE WHERE</code>. Повтор даёт тот же день.",
     "en": "Then I overwrite a whole slice, a day for example, with <code>REPLACE WHERE</code>. A rerun produces the same day.",
     "de": "Dann überschreibe ich einen ganzen Abschnitt, etwa einen Tag, mit <code>REPLACE WHERE</code>. Ein zweiter Lauf ergibt denselben Tag."
    }
   }
  ],
  "lesson": "maint",
  "sources": [
   "https://docs.databricks.com/aws/en/delta/merge",
   "https://docs.databricks.com/aws/en/sql/language-manual/delta-merge-into",
   "https://docs.databricks.com/aws/en/structured-streaming/foreach"
  ]
 },
 {
  "id": "sql-scd2",
  "block": "coding",
  "level": 3,
  "q": {
   "ru": "Задача: напиши SCD Type 2 руками, одним MERGE.",
   "en": "Task: write SCD Type 2 by hand in a single MERGE.",
   "de": "Aufgabe: Schreib SCD Type 2 von Hand in einem einzigen MERGE."
  },
  "short": {
   "ru": "При изменении клиента нужны два действия: закрыть старую версию и вставить новую. Но MERGE делает с одной строкой source только одно действие. Поэтому изменённую строку я подаю дважды. С настоящим ключом она находит текущую версию и закрывает её. С ключом <code>NULL</code> она никого не находит и вставляется как новая. Новый клиент идёт один раз и просто вставляется. Главный инвариант: у каждого клиента ровно одна текущая строка. В проекте я бы взял <code>AUTO CDC</code>, но руками показать полезно: видно, что происходит внутри.",
   "en": "When a customer changes, two things must happen: close the old version and insert a new one. But MERGE applies only one action per source row. So I feed the changed row in twice. With its real key it finds the current version and closes it. With a <code>NULL</code> key it matches nothing and gets inserted as the new version. A brand-new customer appears once and is simply inserted. The invariant to protect: exactly one current row per customer. On a project I'd use <code>AUTO CDC</code>, but writing it by hand shows you know what happens underneath.",
   "de": "Ändert sich ein Kunde, sind zwei Dinge nötig: die alte Version schließen und eine neue einfügen. MERGE führt pro Quellzeile aber nur eine Aktion aus. Darum liefere ich die geänderte Zeile zweimal. Mit echtem Schlüssel findet sie die aktuelle Version und schließt sie. Mit <code>NULL</code> als Schlüssel findet sie nichts und wird als neue Version eingefügt. Ein neuer Kunde kommt nur einmal vor und wird einfach eingefügt. Die wichtigste Regel: genau eine aktuelle Zeile pro Kunde. Im Projekt nähme ich <code>AUTO CDC</code>, aber von Hand sieht man, was darunter passiert."
  },
  "deep": {
   "ru": "<b>IS DISTINCT FROM</b> сравнивает <code>NULL</code> правильно; обычный <code>&lt;&gt;</code> пропустит переход из <code>NULL</code> в значение. <b>Одна строка на ключ:</b> две правки клиента в одной партии сломают логику. Бери последнюю или обрабатывай по порядку. <b>Опоздавшие события:</b> условие по <code>changed_at</code> их отбрасывает; вставка версии в середину истории здесь не решена. <b>Повтор партии</b> ничего не меняет: segment уже совпадает. <b>Интервал</b> полуоткрытый: факт попадает в версию, если <code>ts &gt;= valid_from</code> и (<code>ts &lt; valid_to</code> или <code>valid_to IS NULL</code>). Проверка: <code>GROUP BY customer_id</code> по текущим строкам, count всегда 1.",
   "en": "<b>IS DISTINCT FROM</b> compares <code>NULL</code> properly; a plain <code>&lt;&gt;</code> misses a change from <code>NULL</code> to a value. <b>One row per key:</b> two changes for a customer in one batch break the logic, so keep the latest or process them in order. <b>Late events</b> are dropped by the <code>changed_at</code> condition; inserting a version into the middle of the history isn't solved here. <b>Rerunning the batch</b> changes nothing, because the segment already matches. <b>The interval</b> is half-open: a fact belongs to a version if <code>ts &gt;= valid_from</code> and (<code>ts &lt; valid_to</code> or <code>valid_to IS NULL</code>). Check: group current rows by <code>customer_id</code>; the count is always 1.",
   "de": "<b>IS DISTINCT FROM</b> vergleicht <code>NULL</code> korrekt; ein einfaches <code>&lt;&gt;</code> übersieht den Wechsel von <code>NULL</code> zu einem Wert. <b>Eine Zeile pro Schlüssel:</b> Zwei Änderungen eines Kunden im selben Batch zerstören die Logik, also die neueste nehmen oder der Reihe nach verarbeiten. <b>Späte Events</b> verwirft die Bedingung auf <code>changed_at</code>; eine Version mitten in die Historie einzufügen, ist hier nicht gelöst. <b>Ein Wiederholungslauf</b> ändert nichts, das Segment stimmt schon überein. <b>Das Intervall</b> ist halboffen: Ein Fakt gehört zur Version, wenn <code>ts &gt;= valid_from</code> und (<code>ts &lt; valid_to</code> oder <code>valid_to IS NULL</code>). Probe: aktuelle Zeilen nach <code>customer_id</code> gruppieren, die Anzahl ist immer 1."
  },
  "code": "MERGE INTO gold.dim_customer AS t\nUSING (\n  SELECT c.customer_id AS merge_key, c.customer_id, c.segment, c.changed_at\n  FROM silver.customer_changes c\n  UNION ALL\n  SELECT NULL AS merge_key, c.customer_id, c.segment, c.changed_at\n  FROM silver.customer_changes c\n  JOIN gold.dim_customer d\n    ON d.customer_id = c.customer_id AND d.is_current\n  WHERE c.segment IS DISTINCT FROM d.segment\n    AND c.changed_at > d.valid_from\n) AS s\nON t.customer_id = s.merge_key AND t.is_current\nWHEN MATCHED AND t.segment IS DISTINCT FROM s.segment\n             AND s.changed_at > t.valid_from THEN\n  UPDATE SET is_current = false, valid_to = s.changed_at\nWHEN NOT MATCHED THEN\n  INSERT (customer_id, segment, valid_from, valid_to, is_current)\n  VALUES (s.customer_id, s.segment, s.changed_at, NULL, true)",
  "traps": [
   {
    "ru": "Обновить старую строку и забыть вставить новую.",
    "en": "Closing the old row and forgetting to insert the new one.",
    "de": "Die alte Zeile zu schließen und die neue zu vergessen."
   },
   {
    "ru": "Join факта только по <code>customer_id</code>: каждая версия умножит строки факта.",
    "en": "Joining facts on <code>customer_id</code> alone: every version multiplies the fact rows.",
    "de": "Fakten nur über <code>customer_id</code> zu joinen: Jede Version vervielfacht die Faktzeilen."
   }
  ],
  "follow": [
   {
    "q": {
     "ru": "Когда SCD Type 2 не нужен?",
     "en": "When don't you need SCD Type 2?",
     "de": "Wann braucht man SCD Type 2 nicht?"
    },
    "a": {
     "ru": "Когда бизнес не спрашивает «как было тогда». Исправление опечатки в имени — это Type 1. История стоит storage, сложных joins и внимания аналитиков.",
     "en": "When nobody asks \"what was it back then\". Fixing a typo in a name is Type 1. History costs storage, trickier joins and analysts' attention.",
     "de": "Wenn niemand fragt: „Wie war es damals?“ Ein Tippfehler im Namen ist Type 1. Historie kostet Speicher, kompliziertere Joins und Aufmerksamkeit der Analysten."
    }
   }
  ],
  "lesson": "stmv",
  "sources": [
   "https://docs.databricks.com/aws/en/delta/merge",
   "https://docs.databricks.com/aws/en/sql/language-manual/delta-merge-into",
   "https://docs.databricks.com/aws/en/sql/language-manual/sql-ref-null-semantics",
   "https://docs.databricks.com/aws/en/ldp/cdc"
  ]
 },
 {
  "id": "uc-access-error",
  "block": "unity",
  "level": 1,
  "q": {
   "ru": "У аналитика есть SELECT на таблицу, но запрос отвечает «нет доступа». Почему?",
   "en": "An analyst has SELECT on a table but the query says permission denied. Why?",
   "de": "Eine Analystin hat SELECT auf eine Tabelle, die Query meldet aber fehlende Rechte. Warum?"
  },
  "short": {
   "ru": "В Unity Catalog мало права на саму таблицу, нужен ещё путь к ней. То есть <code>USE CATALOG</code> на каталог и <code>USE SCHEMA</code> на схему. Без них <code>SELECT</code> не работает. Если они есть, проверяю дальше по порядку. Состоит ли человек в нужной группе? Привязан ли каталог к этому workspace? Нет ли row filter: тогда ошибки нет, но таблица кажется пустой. Права я выдаю группам, а не людям, и обычно на уровне схемы. Тогда новая таблица сразу доступна, и никто не пишет ticket.",
   "en": "In Unity Catalog, a right on the table isn't enough; you also need the path to it. That means <code>USE CATALOG</code> on the catalog and <code>USE SCHEMA</code> on the schema. Without them, <code>SELECT</code> does nothing. If they're there, I go down the list. Is the person actually in the right group? Is the catalog bound to this workspace? Is there a row filter? In that case there's no error, but the table looks empty. I grant to groups, not to people, and usually at schema level. A new table is then available straight away, and nobody has to open a ticket.",
   "de": "In Unity Catalog reicht das Recht auf die Tabelle nicht, man braucht auch den Weg dorthin: <code>USE CATALOG</code> auf dem Catalog und <code>USE SCHEMA</code> auf dem Schema. Ohne sie bringt <code>SELECT</code> nichts. Sind sie da, gehe ich der Reihe nach weiter. Ist die Person wirklich in der richtigen Gruppe? Ist der Catalog an diesen Workspace gebunden? Gibt es einen Row Filter? Dann kommt kein Fehler, aber die Tabelle wirkt leer. Rechte gebe ich Gruppen statt Personen, meist auf Schema-Ebene. So ist eine neue Tabelle sofort verfügbar, ohne Ticket."
  },
  "deep": {
   "ru": "Права наследуются вниз: <code>SELECT</code> на схему действует на все её таблицы, и на будущие тоже. Группы должны быть на уровне account, их приносит identity provider. Старые workspace-local группы для Unity Catalog не годятся. Для поиска данных дают <code>BROWSE</code>: человек видит описание, но не строки. <code>ALL PRIVILEGES</code> и <code>MANAGE</code> выдают редко. Владелец prod-объектов — группа, а не сотрудник, который завтра уволится.",
   "en": "Privileges inherit downwards: <code>SELECT</code> on a schema covers all its tables, including future ones. Groups should live at account level and come from the identity provider. Old workspace-local groups don't work for Unity Catalog grants. For discovery there's <code>BROWSE</code>: people see the description but not the rows. <code>ALL PRIVILEGES</code> and <code>MANAGE</code> should be rare. Production objects are owned by a group, not by someone who may leave tomorrow.",
   "de": "Rechte vererben sich nach unten: <code>SELECT</code> auf einem Schema gilt für alle Tabellen, auch künftige. Gruppen gehören auf Account-Ebene und kommen aus dem Identity Provider. Alte workspace-lokale Gruppen taugen nicht für Rechte in Unity Catalog. Zum Finden von Daten gibt es <code>BROWSE</code>: Man sieht die Beschreibung, aber keine Zeilen. <code>ALL PRIVILEGES</code> und <code>MANAGE</code> vergibt man selten. Produktive Objekte gehören einer Gruppe, nicht jemandem, der morgen kündigt."
  },
  "code": "GRANT USE CATALOG ON CATALOG prod TO `sales-analysts`;\nGRANT USE SCHEMA, SELECT ON SCHEMA prod.gold TO `sales-analysts`;\nSHOW GRANTS ON TABLE prod.gold.daily_revenue;",
  "traps": [
   {
    "ru": "Выдать <code>ALL PRIVILEGES</code>, чтобы «быстро починить».",
    "en": "Granting <code>ALL PRIVILEGES</code> as a quick fix.",
    "de": "Schnell <code>ALL PRIVILEGES</code> zu vergeben, damit es läuft."
   }
  ],
  "follow": [
   {
    "q": {
     "ru": "Как давать права jobs в prod?",
     "en": "How do you give rights to production jobs?",
     "de": "Wie bekommen produktive Jobs ihre Rechte?"
    },
    "a": {
     "ru": "Job работает от service principal. Только у него есть <code>MODIFY</code> на prod. Люди читают, а меняют через Git и CI.",
     "en": "The job runs as a service principal, and only that principal has <code>MODIFY</code> in prod. People read; they change things through Git and CI.",
     "de": "Der Job läuft als Service Principal, und nur der hat <code>MODIFY</code> in Prod. Menschen lesen und ändern über Git und CI."
    }
   }
  ],
  "lesson": "grants",
  "sources": [
   "https://docs.databricks.com/aws/en/data-governance/unity-catalog/best-practices",
   "https://docs.databricks.com/aws/en/data-governance/unity-catalog/access-control/workspace-catalog-binding",
   "https://docs.databricks.com/aws/en/admin/users-groups/"
  ]
 },
 {
  "id": "abac-pii",
  "block": "unity",
  "level": 2,
  "q": {
   "ru": "300 таблиц с персональными данными. Как закрыть их без 300 ручных настроек?",
   "en": "You have 300 tables with personal data. How do you protect them without 300 manual setups?",
   "de": "Du hast 300 Tabellen mit personenbezogenen Daten. Wie schützt du sie ohne 300 Handgriffe?"
  },
  "short": {
   "ru": "Через теги и политики, это называется ABAC. Я помечаю колонки governed tag, например «pii = email». Потом пишу одну политику на каталог: все видят маску, кроме одной группы. Новая таблица с таким тегом закрыта сразу. Риск здесь не в технике, а в тегах: колонка без тега открыта. Поэтому мне нужны владелец тегов, поиск непомеченных PII и проверка в CI. Начинаю я с одной схемы, проверяю глазами разных ролей и только потом расширяю на каталог.",
   "en": "With tags and policies, what's called ABAC. I put a governed tag on the columns, say \"pii = email\". Then I write one policy on the catalog: everyone sees a mask, except one group. A new table with that tag is protected straight away. The risk isn't the technology, it's the tagging: an untagged column is wide open. So I want an owner for the tags, a scan for untagged PII, and a check in CI. I start with one schema, look at it through the eyes of different roles, and only then roll it out to the catalog.",
   "de": "Mit Tags und Policies, das nennt sich ABAC. Ich versehe die Spalten mit einem Governed Tag, etwa „pii = email“. Dann schreibe ich eine Policy auf dem Catalog: Alle sehen eine Maske, nur eine Gruppe nicht. Eine neue Tabelle mit diesem Tag ist sofort geschützt. Das Risiko ist nicht die Technik, sondern das Taggen: Eine Spalte ohne Tag liegt offen. Darum brauche ich einen Verantwortlichen für Tags, eine Suche nach ungetaggten PII und eine Prüfung in der CI. Ich beginne mit einem Schema, prüfe aus Sicht verschiedener Rollen und weite dann auf den Catalog aus."
  },
  "deep": {
   "ru": "Есть три инструмента. <b>Dynamic view</b> — логика доступа внутри view, хороша для сложной выдачи наружу. <b>Row filter и column mask на таблице</b> — для пары таблиц, ими управляет владелец. <b>ABAC</b> — центрально по тегам, владелец таблицы его не отменит. Governed tags имеют фиксированный список значений, поэтому «PII» и «pii» не разойдутся. Сами теги не прячь: они хранятся открытым текстом, секретов в них быть не должно. Функция маски выполняется в каждом запросе, поэтому держи её простой.",
   "en": "There are three tools. A <b>dynamic view</b> puts access logic inside the view, good for complex output. A <b>row filter or column mask on a table</b> suits a couple of tables and is controlled by the owner. <b>ABAC</b> works centrally by tag, and a table owner can't undo it. Governed tags have a fixed list of allowed values, so \"PII\" and \"pii\" don't drift apart. Tags are stored as plain text, so never put secrets in them. The mask function runs in every query, so keep it simple.",
   "de": "Es gibt drei Werkzeuge. Eine <b>Dynamic View</b> trägt die Zugriffslogik in der View, gut für komplexe Ausgaben. <b>Row Filter oder Column Mask auf der Tabelle</b> passen für wenige Tabellen und liegen beim Owner. <b>ABAC</b> wirkt zentral über Tags, und ein Tabellen-Owner kann es nicht aushebeln. Governed Tags haben feste erlaubte Werte, „PII“ und „pii“ laufen also nicht auseinander. Tags sind Klartext, Geheimnisse gehören nicht hinein. Die Maskenfunktion läuft in jeder Query, also einfach halten."
  },
  "code": "CREATE POLICY mask_email\nON CATALOG prod\nCOLUMN MASK prod.gov.mask_email\nTO `account users` EXCEPT `pii-readers`\nFOR TABLES\nMATCH COLUMNS has_tag_value('pii', 'email') AS email_col\nON COLUMN email_col;",
  "traps": [
   {
    "ru": "Считать, что маска решает всё. Джойн или фильтр по замаскированной колонке тоже надо проверить.",
    "en": "Assuming the mask solves everything. Check joins and filters on the masked column too.",
    "de": "Zu glauben, die Maske löse alles. Auch Joins und Filter auf der maskierten Spalte prüfen."
   },
   {
    "ru": "Использовать <code>is_member()</code> в view вместо <code>is_account_group_member()</code>.",
    "en": "Using <code>is_member()</code> in a view instead of <code>is_account_group_member()</code>.",
    "de": "In einer View <code>is_member()</code> statt <code>is_account_group_member()</code> zu nehmen."
   }
  ],
  "follow": [
   {
    "q": {
     "ru": "Аналитику нужен join по email, но видеть email нельзя.",
     "en": "An analyst needs to join on email but must not see it.",
     "de": "Eine Analystin muss über E-Mail joinen, darf sie aber nicht sehen."
    },
    "a": {
     "ru": "Готовлю в silver отдельную колонку-токен и джойню по ней. Простой hash от email угадывают перебором, поэтому нужен секретный ключ.",
     "en": "I prepare a separate token column in silver and join on that. A plain hash of an email can be guessed by brute force, so it needs a secret key.",
     "de": "Ich lege in Silver eine eigene Token-Spalte an und joine darüber. Ein einfacher Hash einer E-Mail lässt sich durch Ausprobieren erraten, darum braucht er einen geheimen Schlüssel."
    }
   }
  ],
  "lesson": "abac",
  "sources": [
   "https://docs.databricks.com/aws/en/data-governance/unity-catalog/abac/",
   "https://docs.databricks.com/aws/en/data-governance/unity-catalog/abac/policies",
   "https://docs.databricks.com/aws/en/admin/governed-tags/",
   "https://docs.databricks.com/aws/en/data-governance/unity-catalog/filters-and-masks/"
  ]
 },
 {
  "id": "audit-who",
  "block": "unity",
  "level": 2,
  "q": {
   "ru": "Аудитор спрашивает: кто читал эту таблицу и откуда в ней данные?",
   "en": "An auditor asks: who read this table, and where does its data come from?",
   "de": "Eine Prüferin fragt: Wer hat diese Tabelle gelesen, und woher kommen die Daten?"
  },
  "short": {
   "ru": "Это два разных вопроса и два источника. «Кто» — это audit log, системная таблица <code>system.access.audit</code>. «Откуда» — это lineage: Unity Catalog сам записывает связи таблиц и колонок, когда их читают и пишут. Для обоих я не строю ничего своего. Но честно говорю границы. История по умолчанию хранится 395 дней, а аудит может требовать больше: тогда заранее увеличиваем срок в настройках account. И lineage видит только то, что прошло через Unity Catalog. Скрипт, который читает файлы напрямую, там не появится.",
   "en": "Those are two questions with two sources. \"Who\" is the audit log, the system table <code>system.access.audit</code>. \"Where from\" is lineage: Unity Catalog records table and column relationships on its own as data is read and written. I don't build anything custom for either. But I'm honest about the limits. History is kept for 395 days by default, and an audit may need more, so we extend the retention in the account settings ahead of time. And lineage only sees what went through Unity Catalog. A script reading the files directly won't show up.",
   "de": "Das sind zwei Fragen mit zwei Quellen. „Wer“ steht im Audit Log, der Systemtabelle <code>system.access.audit</code>. „Woher“ ist Lineage: Unity Catalog zeichnet Beziehungen zwischen Tabellen und Spalten beim Lesen und Schreiben selbst auf. Eigenes baue ich dafür nicht. Die Grenzen nenne ich aber offen. Die Historie reicht standardmäßig 395 Tage; braucht die Prüfung mehr, verlängern wir die Aufbewahrung rechtzeitig in den Account-Einstellungen. Und Lineage sieht nur, was über Unity Catalog lief. Ein Skript, das direkt Dateien liest, taucht dort nicht auf."
  },
  "deep": {
   "ru": "Обе группы таблиц бесплатно хранят 395 дней. Account admin может задать срок до 3650 дней, это платно, и уже удалённое не вернётся. Чтение таблицы видно по событию <code>generateTemporaryTableCredential</code>; <code>getTable</code> — это только запрос метаданных. Фильтруй audit по <code>event_date</code>, иначе запрос читает лишнее. System tables для lineage содержат не все события: это часть картины, а Catalog Explorer показывает связи дольше. При доступе по пути к файлам колоночный lineage не виден, поэтому обращайся к таблицам по имени. Доступ к system tables по умолчанию закрыт: дай его отдельной группе аудита.",
   "en": "Both sets of tables keep a rolling 395 days for free. An account admin can set up to 3,650 days; that costs extra and doesn't bring back deleted history. A table read shows up as <code>generateTemporaryTableCredential</code>; <code>getTable</code> is only a metadata request. Filter the audit table on <code>event_date</code>, or the query reads far too much. The lineage system tables don't contain every event; Catalog Explorer keeps relationships for longer. With path-based access, column lineage is missing, so refer to tables by name. System tables are closed by default; give access to a dedicated audit group.",
   "de": "Beide Tabellengruppen halten rollierend 395 Tage kostenlos. Ein Account Admin kann bis zu 3650 Tage einstellen; das kostet extra und holt Gelöschtes nicht zurück. Ein Lesezugriff erscheint als <code>generateTemporaryTableCredential</code>; <code>getTable</code> ist nur eine Metadatenabfrage. Die Audit-Tabelle immer über <code>event_date</code> filtern, sonst liest die Query zu viel. Die Lineage-Systemtabellen enthalten nicht jedes Ereignis; der Catalog Explorer bewahrt Beziehungen länger auf. Bei Zugriff über Pfade fehlt die Spalten-Lineage, also Tabellen beim Namen ansprechen. Systemtabellen sind standardmäßig gesperrt; Zugriff bekommt eine eigene Audit-Gruppe."
  },
  "code": "SELECT event_time, user_identity.email, action_name, request_params\nFROM system.access.audit\nWHERE event_date >= current_date() - INTERVAL 30 DAYS\n  AND service_name = 'unityCatalog'\n  AND action_name = 'generateTemporaryTableCredential'\n  AND request_params.table_full_name = 'prod.gold.customers'\nORDER BY event_time DESC",
  "traps": [
   {
    "ru": "Обещать полный список чтений, когда кто-то ходит к файлам напрямую.",
    "en": "Promising a full list of reads while someone accesses the files directly.",
    "de": "Eine vollständige Leseliste zu versprechen, obwohl jemand direkt auf Dateien zugreift."
   }
  ],
  "follow": [
   {
    "q": {
     "ru": "Чем lineage полезен не аудитору, а инженеру?",
     "en": "How does lineage help an engineer, not an auditor?",
     "de": "Was bringt Lineage der Technik, nicht der Prüfung?"
    },
    "a": {
     "ru": "Перед изменением колонки я вижу, какие таблицы и отчёты от неё зависят. Это дешевле, чем узнать об этом от бизнеса.",
     "en": "Before changing a column I see which tables and reports depend on it. That's cheaper than hearing it from the business.",
     "de": "Vor einer Spaltenänderung sehe ich, welche Tabellen und Reports davon abhängen. Das ist billiger, als es vom Business zu erfahren."
    }
   }
  ],
  "lesson": "sysmon",
  "sources": [
   "https://docs.databricks.com/aws/en/admin/system-tables/audit-logs",
   "https://docs.databricks.com/aws/en/admin/account-settings/audit-logs",
   "https://docs.databricks.com/aws/en/admin/system-tables/lineage",
   "https://docs.databricks.com/aws/en/data-governance/unity-catalog/data-lineage",
   "https://docs.databricks.com/aws/en/admin/system-tables/"
  ]
 },
 {
  "id": "storage-access",
  "block": "unity",
  "level": 2,
  "q": {
   "ru": "Что такое storage credential и external location? Зачем они нужны?",
   "en": "What are a storage credential and an external location? Why do you need them?",
   "de": "Was sind Storage Credential und External Location? Wozu braucht man sie?"
  },
  "short": {
   "ru": "Storage credential — это облачная identity, которой Unity Catalog открывает хранилище. External location — это путь плюс эта identity. Пользователь получает право на location, а не ключ к хранилищу. Смысл простой: доступ идёт через одно место, где есть права и аудит. Поэтому на стороне cloud прямой доступ к хранилищу должен быть только у identity Unity Catalog. Если у кого-то остался старый ключ, все маски и фильтры его не касаются. Такие ключи я ищу первым делом в любом существующем проекте.",
   "en": "A storage credential is the cloud identity Unity Catalog uses to open the storage. An external location is a path plus that identity. A user gets a right on the location, never a key to the storage. The point is simple: access goes through one place that has permissions and an audit trail. So on the cloud side, only the Unity Catalog identity should have direct access. If someone still holds an old key, none of your masks and filters apply to them. In any existing project, those keys are the first thing I look for.",
   "de": "Ein Storage Credential ist die Cloud-Identität, mit der Unity Catalog den Storage öffnet. Eine External Location ist ein Pfad plus diese Identität. Nutzer bekommen ein Recht auf die Location, nie einen Schlüssel zum Storage. Der Sinn ist einfach: Der Zugriff läuft über eine Stelle mit Rechten und Audit. Auf der Cloud-Seite sollte darum nur die Identität von Unity Catalog direkten Zugriff haben. Hat jemand noch einen alten Schlüssel, greifen Masken und Filter bei ihm nicht. Danach suche ich in jedem bestehenden Projekt zuerst."
  },
  "deep": {
   "ru": "Права на location разные: <code>READ FILES</code>, <code>WRITE FILES</code>, <code>CREATE EXTERNAL TABLE</code>. Обычному аналитику не нужно ни одно, он работает с таблицами. Для файлов есть volumes: это папка с правами Unity Catalog. Location и credential можно привязать к workspace, чтобы dev не писал в prod-хранилище. Managed storage для каталогов держат отдельно от external locations.",
   "en": "A location has separate rights: <code>READ FILES</code>, <code>WRITE FILES</code>, <code>CREATE EXTERNAL TABLE</code>. A regular analyst needs none of them and works with tables. For files there are volumes, a folder with Unity Catalog permissions. You can bind locations and credentials to a workspace so dev can't write to production storage. Keep managed storage for catalogs apart from external locations.",
   "de": "Eine Location hat eigene Rechte: <code>READ FILES</code>, <code>WRITE FILES</code>, <code>CREATE EXTERNAL TABLE</code>. Normale Analysten brauchen keines davon, sie arbeiten mit Tabellen. Für Dateien gibt es Volumes, also Ordner mit Rechten aus Unity Catalog. Locations und Credentials lassen sich an Workspaces binden, damit Dev nicht in den Prod-Storage schreibt. Managed Storage für Catalogs hält man getrennt von External Locations."
  },
  "code": null,
  "traps": [
   {
    "ru": "Раздавать <code>READ FILES</code> вместо прав на таблицу. Файлы вне таблиц тогда открыты без row filters и masks; на пути самой external table действуют права таблицы.",
    "en": "Handing out <code>READ FILES</code> instead of table rights. Files outside tables are then open with no row filters or masks; on the path of an external table, the table's own privileges apply.",
    "de": "<code>READ FILES</code> statt Tabellenrechten zu vergeben. Dateien außerhalb von Tabellen liegen dann ohne Row Filter und Masken offen; auf dem Pfad einer External Table gelten die Rechte der Tabelle."
   }
  ],
  "follow": [
   {
    "q": {
     "ru": "Старые jobs используют mounts и ключи. Как уйти от них?",
     "en": "Old jobs use mounts and keys. How do you get off them?",
     "de": "Alte Jobs nutzen Mounts und Schlüssel. Wie kommt man davon weg?"
    },
    "a": {
     "ru": "Создаю external locations на те же пути, переношу jobs по одному, слежу за логами хранилища. Ключ отзываю, когда им никто не пользуется.",
     "en": "I create external locations on the same paths, move jobs one at a time and watch the storage logs. Once nobody uses the key, I revoke it.",
     "de": "Ich lege External Locations auf dieselben Pfade, ziehe Jobs einzeln um und beobachte die Storage-Logs. Nutzt niemand mehr den Schlüssel, wird er entzogen."
    }
   }
  ],
  "lesson": "grants",
  "sources": [
   "https://docs.databricks.com/aws/en/connect/unity-catalog/cloud-storage/",
   "https://docs.databricks.com/aws/en/data-governance/unity-catalog/best-practices",
   "https://docs.databricks.com/aws/en/tables/external",
   "https://docs.databricks.com/aws/en/volumes/paths"
  ]
 },
 {
  "id": "sharing",
  "block": "unity",
  "level": 2,
  "q": {
   "ru": "Как безопасно отдать данные партнёру вне компании?",
   "en": "How do you share data safely with a partner outside the company?",
   "de": "Wie teilst du Daten sicher mit einem externen Partner?"
  },
  "short": {
   "ru": "Зависит от того, что партнёр должен видеть. Если ему нужны сами строки, я даю OpenSharing. Копий файлов по почте и FTP больше нет: партнёр читает живую таблицу, а я могу закрыть доступ в любой момент. Работает и для тех, у кого нет Databricks. Отдаю не исходную таблицу, а view только с нужными колонками. Если стороны не должны видеть строки друг друга, а хотят только общий результат, беру Clean Room. До техники я спрашиваю про договор: какие данные, зачем и на какой срок.",
   "en": "It depends on what the partner should see. If they need the rows themselves, I use OpenSharing. No more file copies by email or FTP: the partner reads the live table, and I can cut access at any time. It works for partners without Databricks too. I don't share the source table but a view with only the columns they need. If neither side may see the other's rows and they only want a joint result, that's a Clean Room. Before the technology, I ask about the contract: which data, what for, and for how long.",
   "de": "Das hängt davon ab, was der Partner sehen soll. Braucht er die Zeilen selbst, nehme ich OpenSharing. Dateikopien per Mail oder FTP entfallen: Der Partner liest die Live-Tabelle, und ich kann den Zugriff jederzeit beenden. Das geht auch ohne Databricks auf seiner Seite. Ich teile nicht die Quelltabelle, sondern eine View mit nur den nötigen Spalten. Darf keine Seite die Zeilen der anderen sehen und es zählt nur ein gemeinsames Ergebnis, ist es ein Clean Room. Vor der Technik frage ich nach dem Vertrag: welche Daten, wofür und wie lange."
  },
  "deep": {
   "ru": "OpenSharing — новое имя Delta Sharing. Партнёр с Databricks получает share прямо в свой Unity Catalog. Партнёр без Databricks подключается по открытому протоколу, и его credential надо защищать и менять. Share только для чтения. Clean Room требует, чтобы у всех участников был Databricks с serverless и Unity Catalog. Там видны имена и типы колонок, но не строки, а запускать можно только одобренный notebook. Спроси и про egress: трафик в другой регион или cloud стоит денег.",
   "en": "OpenSharing is the new name of Delta Sharing. A partner on Databricks gets the share straight in their Unity Catalog. A partner without it connects over the open protocol, and their credential has to be protected and rotated. Shares are read-only. A Clean Room requires every participant to have Databricks with serverless and Unity Catalog. Participants see column names and types but not rows, and can only run an approved notebook. Ask about egress as well: traffic to another region or cloud costs money.",
   "de": "OpenSharing ist der neue Name von Delta Sharing. Ein Partner mit Databricks bekommt den Share direkt in seinen Unity Catalog. Ein Partner ohne Databricks verbindet sich über das offene Protokoll, sein Credential muss geschützt und rotiert werden. Shares sind nur lesbar. Ein Clean Room verlangt bei allen Beteiligten Databricks mit Serverless und Unity Catalog. Man sieht Spaltennamen und Typen, aber keine Zeilen, und darf nur ein freigegebenes Notebook starten. Auch nach Egress fragen: Verkehr in eine andere Region oder Cloud kostet Geld."
  },
  "code": null,
  "traps": [
   {
    "ru": "Предложить Clean Room там, где хватает view с тремя колонками.",
    "en": "Offering a Clean Room where a three-column view would do.",
    "de": "Einen Clean Room anzubieten, wo eine View mit drei Spalten reicht."
   }
  ],
  "follow": [
   {
    "q": {
     "ru": "Партнёр уходит. Что делаешь?",
     "en": "The partnership ends. What do you do?",
     "de": "Die Partnerschaft endet. Was tust du?"
    },
    "a": {
     "ru": "Отзываю доступ к share и проверяю audit log. Уже скопированные данные технически не вернуть, поэтому удаление должно быть в договоре.",
     "en": "I revoke the share and check the audit log. Data they already copied can't be pulled back technically, so deletion has to be in the contract.",
     "de": "Ich entziehe den Share und prüfe das Audit Log. Bereits kopierte Daten holt keine Technik zurück, die Löschung muss also im Vertrag stehen."
    }
   }
  ],
  "lesson": "share",
  "sources": [
   "https://docs.databricks.com/aws/en/opensharing/",
   "https://docs.databricks.com/aws/en/opensharing/share-data-databricks",
   "https://docs.databricks.com/aws/en/clean-rooms",
   "https://docs.databricks.com/aws/en/data-sharing"
  ]
 },
 {
  "id": "open-formats",
  "block": "unity",
  "level": 2,
  "q": {
   "ru": "Клиент боится vendor lock-in и спрашивает: Delta или Iceberg?",
   "en": "The customer fears vendor lock-in and asks: Delta or Iceberg?",
   "de": "Der Kunde fürchtet Vendor Lock-in und fragt: Delta oder Iceberg?"
  },
  "short": {
   "ru": "Я спрашиваю, какие движки будут читать и писать эти данные. От ответа зависит выбор, а не от моды. Если почти всё работает в Databricks, беру Delta: там больше функций. Внешние движки читают её через API Unity Catalog. Если другой движок должен регулярно писать по протоколу Iceberg, беру managed Iceberg table. Оба формата хранят данные в открытых файлах Parquet. Настоящая зависимость не в файлах, а в коде, правах и привычках команды. Это я говорю прямо, потому что клиент всё равно это узнает.",
   "en": "I ask which engines will read and write the data. That decides it, not fashion. If almost everything runs on Databricks, I take Delta, because it has more features there, and outside engines can read it through the Unity Catalog APIs. If another engine has to write regularly over the Iceberg protocol, I take a managed Iceberg table. Both keep the data in open Parquet files. The real dependency isn't the files; it's the code, the permissions and the team's habits. I say that openly, because the customer will find out anyway.",
   "de": "Ich frage, welche Engines die Daten lesen und schreiben. Das entscheidet, nicht die Mode. Läuft fast alles auf Databricks, nehme ich Delta: Dort gibt es mehr Funktionen, und externe Engines lesen über die APIs von Unity Catalog mit. Muss eine andere Engine regelmäßig über das Iceberg-Protokoll schreiben, nehme ich eine Managed Iceberg Table. Beide speichern Daten in offenen Parquet-Dateien. Die echte Abhängigkeit liegt nicht in den Dateien, sondern in Code, Rechten und Gewohnheiten des Teams. Das sage ich offen, der Kunde merkt es ohnehin."
  },
  "deep": {
   "ru": "Managed Iceberg tables поддерживают liquid clustering, predictive optimization и транзакции на несколько запросов. Внешние движки работают с ними через Iceberg REST Catalog на чтение и запись. Delta-таблицу можно отдать Iceberg-клиентам только на чтение. Foreign Iceberg tables из другого каталога в Databricks доступны только на чтение. Shallow clone есть у Delta, но нет у managed Iceberg. Credential vending не работает в workspace с default storage, проверь это заранее.",
   "en": "Managed Iceberg tables support liquid clustering, predictive optimization and multi-statement transactions. External engines read and write them through the Iceberg REST Catalog. A Delta table can be exposed to Iceberg clients read-only. Foreign Iceberg tables from another catalog are read-only in Databricks. Delta has shallow clones; managed Iceberg doesn't. Credential vending isn't supported on workspaces that use default storage, so check that early.",
   "de": "Managed Iceberg Tables unterstützen Liquid Clustering, Predictive Optimization und Transaktionen über mehrere Statements. Externe Engines lesen und schreiben sie über den Iceberg REST Catalog. Eine Delta-Tabelle lässt sich für Iceberg-Clients nur lesend freigeben. Foreign Iceberg Tables aus einem anderen Katalog sind in Databricks nur lesbar. Shallow Clones gibt es bei Delta, nicht bei Managed Iceberg. Credential Vending geht nicht in Workspaces mit Default Storage, das prüft man früh."
  },
  "code": null,
  "traps": [
   {
    "ru": "Начать спор «какой формат лучше» вместо вопроса о движках.",
    "en": "Starting a \"which format is better\" debate instead of asking about engines.",
    "de": "Eine Formatdebatte zu beginnen, statt nach den Engines zu fragen."
   }
  ],
  "follow": [
   {
    "q": {
     "ru": "Какой план выхода ты покажешь клиенту?",
     "en": "What exit plan would you show the customer?",
     "de": "Welchen Exit-Plan zeigst du dem Kunden?"
    },
    "a": {
     "ru": "Таблицы лежат в их storage в открытом формате. SQL и dbt-модели переносимы. Дороже всего перенести права, orchestration и функции, которых нет в open-source. Их я записываю списком в начале проекта.",
     "en": "Tables sit in their storage in an open format. SQL and dbt models are portable. Permissions, orchestration and features without an open-source equivalent cost the most to move, so I list those at the start of the project.",
     "de": "Die Tabellen liegen in ihrem Storage im offenen Format. SQL und dbt-Modelle sind übertragbar. Am teuersten sind Rechte, Orchestrierung und Funktionen ohne Open-Source-Pendant. Diese Liste schreibe ich zu Projektbeginn."
    }
   }
  ],
  "lesson": "ice",
  "sources": [
   "https://docs.databricks.com/aws/en/iceberg",
   "https://docs.databricks.com/aws/en/external-access",
   "https://docs.databricks.com/aws/en/tables/managed",
   "https://docs.databricks.com/aws/en/query-federation"
  ]
 },
 {
  "id": "private-network",
  "block": "network",
  "level": 2,
  "q": {
   "ru": "Security требует: никакого публичного интернета. Как построишь сеть?",
   "en": "Security demands no public internet at all. How do you build the network?",
   "de": "Security verlangt: kein öffentliches Internet. Wie baust du das Netz?"
  },
  "short": {
   "ru": "Я рисую три линии и закрываю каждую. Первая: пользователь к платформе. Здесь private link на вход или хотя бы список разрешённых IP. Вторая: classic compute к control plane. Кластеры живут в сети клиента без публичных IP и сами открывают соединение наружу, его тоже можно провести через private link. Третья: serverless к данным клиента. Тут private endpoints из сети Databricks к хранилищу. Потом я спрашиваю, что действительно требует закон. Полная изоляция ломает загрузку пакетов и внешние API, и это надо решить до запуска.",
   "en": "I draw three lines and close each one. First, users to the platform: private link on the way in, or at least an IP allowlist. Second, classic compute to the control plane: clusters live in the customer's network with no public IPs and open the connection outbound themselves, and that can go over private link too. Third, serverless to the customer's data: private endpoints from the Databricks side to the storage. Then I ask what regulation really requires. Full isolation breaks package downloads and external APIs, and you want to solve that before go-live.",
   "de": "Ich zeichne drei Linien und schließe jede. Erstens Nutzer zur Plattform: Private Link am Eingang oder mindestens eine IP-Freigabeliste. Zweitens Classic Compute zur Control Plane: Die Cluster stehen im Netz des Kunden, ohne öffentliche IPs, und bauen die Verbindung selbst nach außen auf; auch das geht über Private Link. Drittens Serverless zu den Kundendaten: Private Endpoints von der Databricks-Seite zum Storage. Dann frage ich, was wirklich vorgeschrieben ist. Volle Isolation bricht Paket-Downloads und externe APIs, das löst man vor dem Go-live."
  },
  "deep": {
   "ru": "На classic secure cluster connectivity включён по умолчанию: нет открытых портов и публичных IP. Для serverless есть network connectivity configuration (NCC): объект уровня account в одном регионе, его подключают к workspaces. Private endpoints в нём тарифицируются по часам и по объёму. Старый список постоянных IP serverless больше не действует. Не забудь DNS: в моём плане это отдельный пункт, потому что private endpoint без верного DNS не работает.",
   "en": "On classic, secure cluster connectivity is on by default: no open ports, no public IPs. For serverless there's the network connectivity configuration (NCC), an account-level object in one region that you attach to workspaces. Its private endpoints are billed by the hour and by volume. The old list of stable serverless IPs has been decommissioned. Don't forget DNS; it's a separate item on my plan, because a private endpoint without the right DNS doesn't work.",
   "de": "Auf Classic ist Secure Cluster Connectivity Standard: keine offenen Ports, keine öffentlichen IPs. Für Serverless gibt es die Network Connectivity Configuration (NCC), ein Objekt auf Account-Ebene in einer Region, das man an Workspaces hängt. Private Endpoints darin werden nach Stunden und Volumen abgerechnet. Die alte Liste fester Serverless-IPs ist abgeschaltet. DNS nicht vergessen: In meinem Plan ist das ein eigener Punkt, denn ein Private Endpoint ohne passendes DNS funktioniert nicht."
  },
  "code": null,
  "traps": [
   {
    "ru": "Закрыть только вход пользователей и забыть путь serverless к хранилищу.",
    "en": "Locking down user access only and forgetting the serverless path to storage.",
    "de": "Nur den Nutzerzugang zu schließen und den Weg von Serverless zum Storage zu vergessen."
   }
  ],
  "follow": [
   {
    "q": {
     "ru": "Private link есть, но notebook не ставит пакет. Почему?",
     "en": "Private link works but a notebook can't install a package. Why?",
     "de": "Private Link steht, aber ein Notebook kann kein Paket installieren. Warum?"
    },
    "a": {
     "ru": "Публичный репозиторий пакетов закрыт, и это правильно. Даю внутреннее зеркало пакетов или кладу wheel-файлы в volume.",
     "en": "The public package repository is blocked, as intended. I provide an internal mirror or put the wheels in a volume.",
     "de": "Das öffentliche Paket-Repository ist gesperrt, so soll es sein. Ich stelle einen internen Mirror bereit oder lege die Wheels in ein Volume."
    }
   }
  ],
  "lesson": "net",
  "sources": [
   "https://docs.databricks.com/aws/en/security/network/",
   "https://docs.databricks.com/aws/en/security/network/front-end/",
   "https://docs.databricks.com/aws/en/security/network/classic/",
   "https://docs.databricks.com/aws/en/security/network/serverless-network-security/"
  ]
 },
 {
  "id": "exfiltration",
  "block": "network",
  "level": 3,
  "q": {
   "ru": "Как помешать сотруднику вынести данные из платформы?",
   "en": "How do you stop an employee from taking data out of the platform?",
   "de": "Wie verhinderst du, dass jemand Daten aus der Plattform abzieht?"
  },
  "short": {
   "ru": "Одного замка нет, нужны слои. Первый слой — права: человек видит только нужное, PII под маской. Второй — сеть: serverless и classic ходят только по разрешённым адресам. Третий — выключаю лёгкие выходы: скачивание результатов, личные токены, лишние external locations. Четвёртый — audit log и алерт на необычный объём. И говорю честно: человек с законным доступом может сфотографировать экран. Цель — сделать массовую утечку трудной и заметной, а не обещать ноль риска.",
   "en": "There's no single lock; you need layers. First, permissions: people see only what they need, with PII masked. Second, the network: serverless and classic can only reach approved addresses. Third, I close the easy exits: downloading results, personal tokens, unnecessary external locations. Fourth, the audit log with an alert on unusual volume. And I'm honest: someone with legitimate access can take a photo of the screen. The goal is to make bulk theft hard and visible, not to promise zero risk.",
   "de": "Ein einzelnes Schloss gibt es nicht, es braucht Schichten. Erstens Rechte: Jeder sieht nur das Nötige, PII ist maskiert. Zweitens Netzwerk: Serverless und Classic erreichen nur freigegebene Adressen. Drittens schließe ich die einfachen Ausgänge: Ergebnis-Downloads, persönliche Tokens, unnötige External Locations. Viertens das Audit Log mit einem Alert auf ungewöhnliche Mengen. Und ich bin ehrlich: Wer legitimen Zugriff hat, kann den Bildschirm fotografieren. Ziel ist, Massenabfluss schwer und sichtbar zu machen, nicht null Risiko zu versprechen."
  },
  "deep": {
   "ru": "Для serverless есть network policies: Full access или Restricted access со списком доменов. External locations из Unity Catalog разрешены по умолчанию. Есть dry-run: сначала собираешь отказы в лог, потом включаешь блокировку. У workspace одна политика, нужен Enterprise tier. Документация прямо говорит: сетевой контроль без прав Unity Catalog и наоборот не хватает, нужны оба. Для classic egress закрывают firewall в сети клиента.",
   "en": "For serverless there are network policies: full access, or restricted access with a list of domains. Unity Catalog external locations are allowed by default. There's a dry-run mode: collect the denials in a log first, then enforce. A workspace has one policy, and it needs the Enterprise tier. The docs are clear that network controls without Unity Catalog controls aren't enough, and the other way round. For classic, you close egress with a firewall in the customer's network.",
   "de": "Für Serverless gibt es Network Policies: Full Access oder Restricted Access mit einer Domain-Liste. External Locations aus Unity Catalog sind standardmäßig erlaubt. Es gibt einen Dry-Run: erst Ablehnungen im Log sammeln, dann scharf schalten. Ein Workspace hat eine Policy, nötig ist der Enterprise Tier. Die Doku sagt klar: Netzwerkkontrollen ohne Unity Catalog reichen nicht, und umgekehrt auch nicht. Bei Classic schließt man den Egress mit einer Firewall im Netz des Kunden."
  },
  "code": null,
  "traps": [
   {
    "ru": "Включить блокировку сразу, без dry-run, и уронить prod jobs.",
    "en": "Enforcing straight away without a dry run and breaking production jobs.",
    "de": "Ohne Dry-Run sofort zu blockieren und Prod-Jobs lahmzulegen."
   }
  ],
  "follow": [
   {
    "q": {
     "ru": "Data scientist просит открыть доступ к публичному API.",
     "en": "A data scientist asks you to open access to a public API.",
     "de": "Eine Data Scientistin möchte Zugriff auf eine öffentliche API."
    },
    "a": {
     "ru": "Спрашиваю, что именно туда уходит. Если данных клиента нет, открываю один домен на срок проекта и записываю владельца.",
     "en": "I ask what exactly gets sent there. If it's no customer data, I open that one domain for the length of the project and record an owner.",
     "de": "Ich frage, was genau dorthin geht. Sind keine Kundendaten dabei, öffne ich diese eine Domain für die Projektdauer und notiere einen Verantwortlichen."
    }
   }
  ],
  "lesson": "net",
  "sources": [
   "https://docs.databricks.com/aws/en/security/network/data-exfiltration-protection/",
   "https://docs.databricks.com/aws/en/security/network/serverless-network-security/network-policies",
   "https://docs.databricks.com/aws/en/data-governance/unity-catalog/best-practices",
   "https://docs.databricks.com/aws/en/admin/system-tables/audit-logs"
  ]
 },
 {
  "id": "keys-secrets",
  "block": "network",
  "level": 2,
  "q": {
   "ru": "Регулируемая отрасль: как ты управляешь ключами, секретами и доступом систем?",
   "en": "A regulated industry: how do you handle encryption keys, secrets and system access?",
   "de": "Regulierte Branche: Wie gehst du mit Schlüsseln, Secrets und Systemzugriffen um?"
  },
  "short": {
   "ru": "Сначала спрашиваю, чего требует регулятор на бумаге, а не что «обычно делают». Данные и так зашифрованы. Свой ключ, customer-managed key, даёт клиенту контроль: он может отозвать ключ. Но это и ответственность: потерял ключ — потерял доступ к данным. Секреты держу в secret store, в коде их нет никогда. Лучше вообще без секретов: GitHub Actions входит в Databricks через OIDC, и красть нечего. Jobs работают от service principal с минимальными правами. И каждый доступ виден в audit log.",
   "en": "First I ask what the regulator requires on paper, not what people \"usually do\". Data is encrypted anyway. A customer-managed key gives the customer control, because they can revoke it. It's also a responsibility: lose the key and you lose the data. Secrets live in a secret store, never in code. Better still, no secrets at all: GitHub Actions logs in to Databricks through OIDC, so there's nothing to steal. Jobs run as a service principal with minimal rights. And every access shows up in the audit log.",
   "de": "Zuerst frage ich, was die Aufsicht schriftlich verlangt, nicht was „man so macht“. Verschlüsselt sind die Daten ohnehin. Ein eigener Schlüssel, ein Customer-Managed Key, gibt dem Kunden Kontrolle, weil er ihn entziehen kann. Es ist aber auch Verantwortung: Schlüssel weg, Daten weg. Secrets liegen in einem Secret Store, nie im Code. Noch besser ganz ohne: GitHub Actions meldet sich per OIDC an Databricks an, da gibt es nichts zu stehlen. Jobs laufen als Service Principal mit minimalen Rechten. Und jeder Zugriff steht im Audit Log."
  },
  "deep": {
   "ru": "Customer-managed keys есть для трёх мест: managed services в control plane, workspace storage и default storage Unity Catalog. Это разные настройки. Секреты живут в scopes уровня workspace, а теперь и в Unity Catalog, с обычными grants. Значение секрета не печатается в выводе notebook, но человек с правом чтения может его получить, поэтому права важнее маскировки. Для строгих стандартов есть compliance security profile. Это платный add-on, и он ограничивает типы машин.",
   "en": "Customer-managed keys cover three places: managed services in the control plane, workspace storage, and Unity Catalog default storage. They're separate settings. Secrets live in workspace-level scopes and now also in Unity Catalog, with normal grants. Notebook output redacts secret values, but anyone with read permission can still get at them, so permissions matter more than redaction. For strict standards there's the compliance security profile, a paid add-on that restricts instance types.",
   "de": "Customer-Managed Keys gibt es für drei Stellen: Managed Services in der Control Plane, Workspace Storage und Default Storage von Unity Catalog. Das sind getrennte Einstellungen. Secrets liegen in Scopes auf Workspace-Ebene und inzwischen auch in Unity Catalog mit normalen Grants. Die Notebook-Ausgabe schwärzt Werte, wer Leserechte hat, kommt trotzdem heran; Rechte zählen also mehr als Schwärzung. Für strenge Standards gibt es das Compliance Security Profile, ein kostenpflichtiges Add-on, das die Instanztypen einschränkt."
  },
  "code": null,
  "traps": [
   {
    "ru": "Предложить свой ключ, не обсудив, кто отвечает за его ротацию и восстановление.",
    "en": "Suggesting a customer key without discussing who rotates and recovers it.",
    "de": "Einen eigenen Schlüssel vorzuschlagen, ohne Rotation und Wiederherstellung zu klären."
   }
  ],
  "follow": [
   {
    "q": {
     "ru": "Токен нашли в Git. Что делаешь первым?",
     "en": "A token turns up in Git. What do you do first?",
     "de": "Ein Token taucht in Git auf. Was machst du zuerst?"
    },
    "a": {
     "ru": "Отзываю токен. Потом смотрю в audit log, кто им пользовался. Чистка истории Git — только третий шаг.",
     "en": "Revoke the token. Then check the audit log to see who used it. Cleaning the Git history is only step three.",
     "de": "Den Token widerrufen. Dann im Audit Log prüfen, wer ihn benutzt hat. Die Git-Historie zu säubern ist erst Schritt drei."
    }
   }
  ],
  "lesson": "net",
  "sources": [
   "https://docs.databricks.com/aws/en/security/keys/customer-managed-keys",
   "https://docs.databricks.com/aws/en/security/secrets/",
   "https://docs.databricks.com/aws/en/dev-tools/auth/provider-github",
   "https://docs.databricks.com/aws/en/security/privacy"
  ]
 },
 {
  "id": "slow-dashboard",
  "block": "sql",
  "level": 2,
  "q": {
   "ru": "Утром дашборд тормозит, когда заходят 100 человек. Что делаешь?",
   "en": "The dashboard crawls in the morning when 100 people log in. What do you do?",
   "de": "Morgens kriecht das Dashboard, wenn 100 Leute gleichzeitig zugreifen. Was tust du?"
  },
  "short": {
   "ru": "Сначала разделяю две болезни: запрос ждёт или запрос работает медленно. Это видно в query profile. Если ждёт, запросы стоят в очереди, и нужно больше clusters у warehouse. Если работает медленно, больше clusters не помогут. Тогда смотрю, сколько данных он читает, есть ли spill и не взрывается ли join. Для spill беру размер больше. Но часто лучший ход — не трогать warehouse. Все смотрят одни и те же суммы, значит их надо посчитать один раз ночью. Дешевле всего запрос, который не нужно выполнять.",
   "en": "First I separate two illnesses: is the query waiting, or is it running slowly? The query profile shows that. If it's waiting, queries are queued, and the warehouse needs more clusters. If it's running slowly, more clusters won't help. Then I look at how much data it reads, whether it spills, and whether a join explodes. For spill I go up a size. Quite often, though, the best move is to leave the warehouse alone. Everyone looks at the same totals, so compute them once overnight. The cheapest query is the one you don't have to run.",
   "de": "Zuerst trenne ich zwei Krankheiten: Wartet die Query, oder läuft sie langsam? Das zeigt das Query Profile. Wartet sie, stehen Queries in der Schlange, und das Warehouse braucht mehr Cluster. Läuft sie langsam, helfen mehr Cluster nicht. Dann schaue ich, wie viel sie liest, ob sie spillt und ob ein Join explodiert. Bei Spill nehme ich eine Größe höher. Oft ist es aber am besten, das Warehouse in Ruhe zu lassen. Alle sehen dieselben Summen, also rechnet man sie nachts einmal. Am billigsten ist die Query, die gar nicht laufen muss."
  },
  "deep": {
   "ru": "Правило: <b>размер</b> лечит один тяжёлый запрос, <b>число clusters</b> лечит много одновременных. Смотри график Peak Queued Queries. Для classic и pro ориентир — один cluster на 10 параллельных запросов. Serverless сам управляет очередью (Intelligent Workload Management) и стартует за 2–6 секунд, а pro и classic — около четырёх минут. Тёплый старт утром можно обеспечить расписанием refresh. Lakehouse//RT для субсекундного чтения с большой нагрузкой пока в Public Preview, для prod это надо сказать вслух.",
   "en": "The rule: <b>size</b> fixes one heavy query, <b>cluster count</b> fixes many at once. Watch the Peak Queued Queries chart. For classic and pro, the guide is one cluster per 10 concurrent queries. Serverless manages the queue itself (Intelligent Workload Management) and starts in 2–6 seconds; pro and classic take about four minutes. Lakehouse//RT, for sub-second reads at high concurrency, is still in Public Preview, and you should say so if it comes up for production.",
   "de": "Die Regel: <b>Größe</b> hilft bei einer schweren Query, <b>mehr Cluster</b> bei vielen gleichzeitigen. Das Diagramm Peak Queued Queries zeigt es. Für Classic und Pro gilt als Richtwert ein Cluster je 10 parallele Queries. Serverless steuert die Schlange selbst (Intelligent Workload Management) und startet in 2–6 Sekunden, Pro und Classic brauchen etwa vier Minuten. Lakehouse//RT für Lesezugriffe unter einer Sekunde ist noch Public Preview, für Prod muss man das dazusagen."
  },
  "code": null,
  "traps": [
   {
    "ru": "Увеличить размер warehouse, когда проблема в очереди.",
    "en": "Making the warehouse bigger when the problem is queueing.",
    "de": "Das Warehouse zu vergrößern, obwohl die Schlange das Problem ist."
   }
  ],
  "follow": [
   {
    "q": {
     "ru": "Клиент хочет ответ меньше секунды для приложения.",
     "en": "The customer wants sub-second answers for an application.",
     "de": "Der Kunde will Antworten unter einer Sekunde für eine App."
    },
    "a": {
     "ru": "Спрашиваю, это чтение одной записи или аналитика. Для записи по ключу подходит Lakebase с synced table. Для аналитики сначала готовлю маленькую gold-таблицу и меряю.",
     "en": "I ask whether it's a lookup of one record or analytics. For key lookups, Lakebase with a synced table fits. For analytics I first build a small gold table and measure.",
     "de": "Ich frage, ob ein einzelner Satz gelesen wird oder Analytik läuft. Für Zugriffe per Schlüssel passt Lakebase mit einer Synced Table. Für Analytik baue ich erst eine kleine Gold-Tabelle und messe."
    }
   }
  ],
  "lesson": "prof",
  "sources": [
   "https://docs.databricks.com/aws/en/compute/sql-warehouse/warehouse-behavior",
   "https://docs.databricks.com/aws/en/compute/sql-warehouse/warehouse-types",
   "https://docs.databricks.com/aws/en/sql/user/queries/query-profile",
   "https://docs.databricks.com/aws/en/compute/sql-warehouse/real-time"
  ]
 },
 {
  "id": "model-metrics",
  "block": "sql",
  "level": 2,
  "q": {
   "ru": "Finance и marketing показывают разную выручку. Как исправить это в модели?",
   "en": "Finance and marketing report different revenue. How do you fix it in the model?",
   "de": "Finance und Marketing melden verschiedene Umsätze. Wie löst du das im Modell?"
  },
  "short": {
   "ru": "Сначала это разговор, а не SQL. Сажаю обе команды рядом и беру один заказ, где цифры расходятся. Обычно одни считают до возвратов, другие после. Обе цифры могут быть верными, но у них должны быть разные имена и один владелец. Потом кладу определение в одно место: metric view в Unity Catalog. Там формула написана один раз, а группировать можно по любому полю. Под ней лежит star schema с ясным зерном: одна строка — это одна позиция заказа. Старые формулы в отчётах потом убираю, иначе всё вернётся.",
   "en": "It starts as a conversation, not as SQL. I put both teams in a room and take a single order where the numbers differ. Usually one side counts before refunds and the other after. Both numbers can be right, but they need different names and one owner. Then the definition goes in one place: a metric view in Unity Catalog. The formula is written once, and people can group by any field. Underneath sits a star schema with a clear grain: one row is one order line. Afterwards I remove the old formulas from the reports, or the problem comes right back.",
   "de": "Das beginnt als Gespräch, nicht als SQL. Ich hole beide Teams an einen Tisch und nehme eine einzelne Bestellung, bei der die Zahlen abweichen. Meist zählt die eine Seite vor Retouren, die andere danach. Beide Zahlen können stimmen, brauchen aber verschiedene Namen und einen Verantwortlichen. Dann kommt die Definition an eine Stelle: eine Metric View in Unity Catalog. Die Formel steht dort einmal, gruppieren kann man nach jedem Feld. Darunter liegt ein Star Schema mit klarer Granularität: eine Zeile pro Bestellposition. Danach fliegen die alten Formeln aus den Reports, sonst ist das Problem bald zurück."
  },
  "deep": {
   "ru": "Почему обычная view не подходит: она фиксирует группировку. Средний процент маржи нельзя усреднить по месяцам, его надо считать как сумма прибыли / сумма выручки на каждом уровне. Metric view хранит формулу, и engine считает её на нужном уровне. Те же метрики видят SQL, dashboards и Genie Agents. Star schema Databricks рекомендует вместо 3NF: меньше joins. Одна широкая таблица (OBT) хороша для одного отчёта, но правка справочника переписывает её всю. Primary и foreign keys только информационные, уникальность проверяй сам.",
   "en": "Why a standard view isn't enough: it locks in the grouping. You can't average margin percentages across months; it has to be total profit over total revenue at every level. A metric view stores the formula, and the engine computes it at the level you ask for. SQL, dashboards and Genie Agents all see the same metrics. Databricks recommends a star schema over 3NF because there are fewer joins. One big table suits a single report, but correcting a dimension means rewriting it. Primary and foreign keys are informational only, so test uniqueness yourself.",
   "de": "Warum eine normale View nicht reicht: Sie legt die Gruppierung fest. Margenprozente darf man nicht über Monate mitteln, es muss auf jeder Ebene Gewinnsumme durch Umsatzsumme sein. Eine Metric View speichert die Formel, die Engine rechnet sie auf der gewünschten Ebene. SQL, Dashboards und Genie Agents sehen dieselben Kennzahlen. Databricks empfiehlt ein Star Schema statt 3NF, weil weniger Joins nötig sind. Eine breite Tabelle passt für einen Report, aber jede Korrektur an einer Dimension schreibt sie neu. Primary und Foreign Keys sind nur informativ, Eindeutigkeit prüft man selbst."
  },
  "code": "SELECT order_month, MEASURE(gross_margin_pct)\nFROM gold.sales_metrics\nGROUP BY order_month",
  "traps": [
   {
    "ru": "Решить за бизнес, чья цифра правильная.",
    "en": "Deciding for the business which number is right.",
    "de": "Für das Business zu entscheiden, welche Zahl stimmt."
   },
   {
    "ru": "Усреднять проценты.",
    "en": "Averaging percentages.",
    "de": "Prozentwerte zu mitteln."
   }
  ],
  "follow": [
   {
    "q": {
     "ru": "Нужен ли Data Vault?",
     "en": "Do you need a Data Vault?",
     "de": "Braucht es ein Data Vault?"
    },
    "a": {
     "ru": "Только если много источников, частые изменения и строгий аудит. Для одной-двух систем это лишние таблицы и joins. Отчёты всё равно читают star schema.",
     "en": "Only with many sources, constant change and strict audit needs. For one or two systems it's just extra tables and joins. Reports still read a star schema.",
     "de": "Nur bei vielen Quellen, ständigen Änderungen und strenger Prüfung. Für ein, zwei Systeme sind es bloß mehr Tabellen und Joins. Reports lesen trotzdem ein Star Schema."
    }
   }
  ],
  "lesson": "model",
  "sources": [
   "https://docs.databricks.com/aws/en/uc-semantics/metric-views",
   "https://docs.databricks.com/aws/en/transform/data-modeling",
   "https://docs.databricks.com/aws/en/lakehouse/medallion"
  ]
 },
 {
  "id": "result-cache",
  "block": "sql",
  "level": 1,
  "q": {
   "ru": "Первый запрос 30 секунд, второй мгновенный. Можно показать клиенту эту скорость?",
   "en": "The first run takes 30 seconds, the second is instant. Can you show the customer that speed?",
   "de": "Der erste Lauf dauert 30 Sekunden, der zweite ist sofort da. Kannst du dem Kunden dieses Tempo zeigen?"
  },
  "short": {
   "ru": "Нет, это result cache. Второй раз запрос не выполнялся, платформа вернула готовый ответ. Как только таблица изменится, кэш сбросится, и пользователь снова получит 30 секунд. Для честного теста я выключаю кэш в сессии и запускаю несколько раз. Если нужна стабильная скорость, результат надо подготовить заранее. Для этого есть materialized view: она обновляется по расписанию, а не по удаче. Кэш — приятный бонус, но не часть архитектуры.",
   "en": "No, that's the result cache. The second time the query didn't run at all; the platform returned a stored answer. As soon as the table changes, the cache is invalid and the user waits 30 seconds again. For an honest test, I turn the cache off in the session and run it several times. If you need steady speed, prepare the result ahead of time. That's what a materialized view is for: it refreshes on a schedule, not by luck. The cache is a nice bonus, but not part of the architecture.",
   "de": "Nein, das ist der Result Cache. Beim zweiten Mal lief die Query gar nicht, die Plattform gab eine fertige Antwort zurück. Sobald sich die Tabelle ändert, ist der Cache ungültig, und man wartet wieder 30 Sekunden. Für einen ehrlichen Test schalte ich den Cache in der Session aus und messe mehrmals. Braucht es verlässliches Tempo, bereitet man das Ergebnis vor. Dafür gibt es die Materialized View: Sie aktualisiert sich nach Plan, nicht nach Glück. Der Cache ist ein netter Bonus, aber kein Teil der Architektur."
  },
  "deep": {
   "ru": "Команда для теста: <code>SET use_cached_result = false</code>. Result cache живёт 24 часа. Local cache лежит в памяти cluster и пропадает при остановке. Remote result cache есть только у serverless warehouses, он переживает рестарт. Это отдельная вещь от disk cache: тот хранит файлы, а не ответы, и всё равно выполняет запрос. MV на serverless может обновляться инкрементально, тогда цена зависит от изменений, а не от размера таблицы.",
   "en": "For the test: <code>SET use_cached_result = false</code>. The result cache has a 24-hour lifecycle. The local cache lives in cluster memory and disappears when the warehouse stops. The remote result cache exists only on serverless warehouses and survives restarts. This is different from the disk cache, which stores files, not answers, so the query still runs. A materialized view on serverless can refresh incrementally, and then the cost follows the changes rather than the table size.",
   "de": "Für den Test: <code>SET use_cached_result = false</code>. Der Result Cache lebt 24 Stunden. Der lokale Cache liegt im Speicher des Clusters und verschwindet beim Stopp. Den Remote Result Cache gibt es nur bei Serverless Warehouses, er übersteht Neustarts. Der Disk Cache ist etwas anderes: Er speichert Dateien, keine Antworten, die Query läuft also trotzdem. Eine Materialized View auf Serverless kann inkrementell aktualisieren, dann richten sich die Kosten nach den Änderungen statt nach der Tabellengröße."
  },
  "code": null,
  "traps": [
   {
    "ru": "Сравнить старую систему с Databricks на прогретом кэше.",
    "en": "Benchmarking Databricks against the old system on a warm cache.",
    "de": "Databricks mit warmem Cache gegen das Altsystem antreten zu lassen."
   }
  ],
  "follow": [
   {
    "q": {
     "ru": "Почему кэш не сработал, хотя запрос тот же?",
     "en": "Why did the cache miss although the query is the same?",
     "de": "Warum griff der Cache nicht, obwohl die Query gleich ist?"
    },
    "a": {
     "ru": "Скорее всего, изменилась таблица или в запросе есть функция времени, например <code>current_timestamp()</code>.",
     "en": "Most likely the table changed, or the query has a time function such as <code>current_timestamp()</code>.",
     "de": "Wahrscheinlich hat sich die Tabelle geändert, oder die Query enthält eine Zeitfunktion wie <code>current_timestamp()</code>."
    }
   }
  ],
  "lesson": "cache",
  "sources": [
   "https://docs.databricks.com/aws/en/sql/user/queries/query-caching",
   "https://docs.databricks.com/aws/en/ldp/incremental-refresh",
   "https://docs.databricks.com/aws/en/sql/mv-st"
  ]
 },
 {
  "id": "bundles",
  "block": "cicd",
  "level": 2,
  "q": {
   "ru": "Что такое Declarative Automation Bundles? Где граница с Terraform?",
   "en": "What are Declarative Automation Bundles? Where does Terraform come in?",
   "de": "Was sind Declarative Automation Bundles? Wo beginnt Terraform?"
  },
  "short": {
   "ru": "Bundle — это проект в Git: код плюс описание jobs, pipelines и прав в YAML. Одна команда ставит его в dev, другая в prod. Разница между средами лежит в targets, а не в копиях кода. Terraform я беру для фундамента: workspaces, сеть, metastore, storage. Bundle — для того, что команда меняет каждую неделю. Правило простое: один ресурс — один хозяин. Если job описан и там и там, они будут перетирать друг друга. В UI в prod никто ничего не правит.",
   "en": "A bundle is a project in Git: the code plus a YAML description of jobs, pipelines and permissions. One command deploys it to dev, another to prod. Differences between environments live in targets, not in copies of the code. Terraform is for the foundation: workspaces, network, metastore, storage. The bundle is for what the team changes every week. The rule is simple: one resource, one owner. If a job is defined in both, they'll keep overwriting each other. And nobody edits production in the UI.",
   "de": "Ein Bundle ist ein Projekt in Git: Code plus YAML-Beschreibung von Jobs, Pipelines und Rechten. Ein Befehl bringt es nach Dev, ein anderer nach Prod. Unterschiede zwischen den Umgebungen stehen in Targets, nicht in Codekopien. Terraform nehme ich fürs Fundament: Workspaces, Netz, Metastore, Storage. Das Bundle ist für alles, was das Team wöchentlich ändert. Die Regel: eine Ressource, ein Besitzer. Ist ein Job in beiden beschrieben, überschreiben sie sich ständig. Und in Prod ändert niemand etwas in der UI."
  },
  "deep": {
   "ru": "Старое имя — Databricks Asset Bundles. Mode <code>development</code> добавляет префикс к именам и ставит расписания на паузу, поэтому двое не мешают друг другу. Mode <code>production</code> проверяет ветку Git и настройки запуска. Bundles больше не работают через Terraform: новые ставятся через direct engine, а Terraform engine убран в CLI 1.20.0. Отсюда ловушка: если удалить поле из YAML, оно вернётся к значению по умолчанию. Перед deploy смотри <code>databricks bundle plan</code>.",
   "en": "The old name is Databricks Asset Bundles. <code>development</code> mode prefixes names and pauses schedules, so two people don't collide. <code>production</code> mode validates the Git branch and run settings. Bundles no longer run on Terraform underneath: new ones use the direct engine, and the Terraform engine was removed in CLI 1.20.0. That brings a trap: remove a field from the YAML and it goes back to its default. Look at <code>databricks bundle plan</code> before you deploy.",
   "de": "Der alte Name ist Databricks Asset Bundles. Der Modus <code>development</code> setzt ein Präfix vor Namen und pausiert Zeitpläne, so kommen sich zwei Leute nicht in die Quere. Der Modus <code>production</code> prüft Git-Branch und Laufeinstellungen. Unter der Haube steckt kein Terraform mehr: Neue Bundles nutzen die Direct Engine, die Terraform Engine wurde in CLI 1.20.0 entfernt. Daraus folgt eine Falle: Ein aus dem YAML entferntes Feld fällt auf seinen Default zurück. Vor dem Deploy <code>databricks bundle plan</code> ansehen."
  },
  "code": "bundle:\n  name: sales_pipeline\n\nresources:\n  jobs:\n    daily_sales:\n      name: daily_sales\n      tasks:\n        - task_key: load\n          notebook_task:\n            notebook_path: ./src/load.py\n\ntargets:\n  dev:\n    mode: development\n    default: true\n  prod:\n    mode: production\n    run_as:\n      service_principal_name: ${var.prod_sp}",
  "traps": [
   {
    "ru": "Сказать, что bundles — это обёртка над Terraform. Это устарело.",
    "en": "Saying bundles are a wrapper around Terraform. That's outdated.",
    "de": "Zu sagen, Bundles seien eine Hülle um Terraform. Das ist überholt."
   }
  ],
  "follow": [
   {
    "q": {
     "ru": "Кто-то изменил prod job в UI. Что будет?",
     "en": "Someone changed a production job in the UI. What happens?",
     "de": "Jemand hat einen Prod-Job in der UI geändert. Was passiert?"
    },
    "a": {
     "ru": "Следующий deploy вернёт то, что в Git. Если правка нужна, вношу её в YAML через pull request. А права на ручные изменения в prod убираю.",
     "en": "The next deploy puts back what's in Git. If the change was right, it goes into the YAML through a pull request. And I remove manual edit rights in production.",
     "de": "Der nächste Deploy stellt den Stand aus Git wieder her. War die Änderung sinnvoll, kommt sie per Pull Request ins YAML. Und die Rechte für manuelle Änderungen in Prod entziehe ich."
    }
   }
  ],
  "lesson": "bundle",
  "sources": [
   "https://docs.databricks.com/aws/en/dev-tools/bundles/",
   "https://docs.databricks.com/aws/en/dev-tools/bundles/deployment-modes",
   "https://docs.databricks.com/aws/en/dev-tools/bundles/direct",
   "https://docs.databricks.com/aws/en/dev-tools/bundles/run-as",
   "https://docs.databricks.com/aws/en/dev-tools/terraform/"
  ]
 },
 {
  "id": "cicd-flow",
  "block": "cicd",
  "level": 2,
  "q": {
   "ru": "Опиши путь изменения от ноутбука разработчика до prod.",
   "en": "Walk me through a change from a developer's laptop to production.",
   "de": "Beschreib den Weg einer Änderung vom Laptop bis in die Produktion."
  },
  "short": {
   "ru": "Разработчик делает короткую ветку и ставит bundle в dev под своим префиксом. В pull request CI проверяет стиль, запускает unit tests и валидирует bundle. После merge тот же код идёт в staging, и там job работает на настоящих таблицах тестового каталога. Если всё зелёное, человек подтверждает prod. Deploy делает service principal, без паролей, через OIDC. Важно, что в prod едет ровно тот commit, который проверили. Тесты я пишу там, где ошибка дорогая: деньги, ключи, даты. Гнаться за 100 % покрытия смысла нет.",
   "en": "The developer opens a short-lived branch and deploys the bundle to dev under their own prefix. On the pull request, CI checks style, runs unit tests and validates the bundle. After the merge, the same code goes to staging, where the job runs against real tables in a test catalog. If it's green, a person approves production. A service principal does the deploy, with no passwords, through OIDC. What matters is that production gets exactly the commit we tested. I write tests where a mistake is expensive: money, keys, dates. Chasing 100% coverage isn't worth it.",
   "de": "Die Entwicklerin legt einen kurzlebigen Branch an und deployt das Bundle unter eigenem Präfix nach Dev. Im Pull Request prüft die CI den Stil, startet Unit Tests und validiert das Bundle. Nach dem Merge geht derselbe Code nach Staging, dort läuft der Job gegen echte Tabellen in einem Testkatalog. Ist alles grün, gibt ein Mensch Prod frei. Das Deployment macht ein Service Principal, ohne Passwörter, über OIDC. Wichtig: In Prod landet genau der geprüfte Commit. Tests schreibe ich dort, wo Fehler teuer sind: Geld, Schlüssel, Datumswerte. 100 % Abdeckung zu jagen lohnt nicht."
  },
  "deep": {
   "ru": "Логику выноси из notebook в функции: DataFrame на входе, DataFrame на выходе. Тогда её легко тестировать. OIDC работает так: GitHub выдаёт короткий токен, а federation policy в Databricks проверяет, что он пришёл из нужного repo и environment. Для repo, созданных или переименованных с 15 июля 2026, поле <code>sub</code> содержит числовые ID, и старая политика не совпадёт. Документация советует trunk-based ветки: одна главная и короткие рабочие.",
   "en": "Move logic out of notebooks into functions: DataFrame in, DataFrame out. That makes it easy to test. OIDC works like this: GitHub issues a short-lived token, and a federation policy in Databricks checks that it came from the right repo and environment. For repos created or renamed since 15 July 2026, the <code>sub</code> field contains numeric IDs, so an old-style policy won't match. The docs recommend trunk-based development: one main branch and short-lived feature branches.",
   "de": "Logik gehört aus dem Notebook in Funktionen: DataFrame hinein, DataFrame heraus. So lässt sie sich leicht testen. OIDC läuft so: GitHub stellt ein kurzlebiges Token aus, und eine Federation Policy in Databricks prüft, ob es aus dem richtigen Repo und Environment kommt. Bei Repos, die seit dem 15. Juli 2026 angelegt oder umbenannt wurden, enthält <code>sub</code> numerische IDs, eine alte Policy passt dann nicht. Die Doku empfiehlt Trunk-based Development: ein Hauptbranch und kurze Feature-Branches."
  },
  "code": "permissions:\n  id-token: write\n  contents: read\n\njobs:\n  deploy:\n    runs-on: ubuntu-latest\n    environment: prod\n    env:\n      DATABRICKS_AUTH_TYPE: github-oidc\n      DATABRICKS_HOST: ${{ vars.DATABRICKS_HOST }}\n      DATABRICKS_CLIENT_ID: ${{ vars.DATABRICKS_CLIENT_ID }}\n    steps:\n      - uses: actions/checkout@v4\n      - uses: databricks/setup-cli@main\n      - run: databricks bundle validate -t prod\n      - run: databricks bundle deploy -t prod",
  "traps": [
   {
    "ru": "Собирать код отдельно для каждой среды. Тогда в prod едет не то, что проверили.",
    "en": "Building the code separately per environment, so production isn't what you tested.",
    "de": "Den Code je Umgebung neu zu bauen. Dann ist Prod nicht das, was getestet wurde."
   }
  ],
  "follow": [
   {
    "q": {
     "ru": "На каких данных тестировать, если prod-данные нельзя?",
     "en": "What do you test on if production data is off limits?",
     "de": "Womit testest du, wenn Prod-Daten tabu sind?"
    },
    "a": {
     "ru": "Unit tests — на маленьких придуманных наборах с краевыми случаями. Для объёма — синтетические данные. Если нужны реальные распределения, беру замаскированную выборку с согласия владельца.",
     "en": "Unit tests use small made-up sets with edge cases. For volume I generate synthetic data. If I need real distributions, I take a masked sample with the owner's approval.",
     "de": "Unit Tests nutzen kleine erfundene Datensätze mit Randfällen. Für Volumen erzeuge ich synthetische Daten. Brauche ich echte Verteilungen, nehme ich eine maskierte Stichprobe mit Zustimmung des Verantwortlichen."
    }
   }
  ],
  "lesson": "tests",
  "sources": [
   "https://docs.databricks.com/aws/en/dev-tools/ci-cd/",
   "https://docs.databricks.com/aws/en/dev-tools/auth/provider-github",
   "https://docs.databricks.com/aws/en/developers/best-practices",
   "https://docs.databricks.com/aws/en/notebooks/testing",
   "https://docs.databricks.com/aws/en/dev-tools/bundles/run-as"
  ]
 },
 {
  "id": "rollback",
  "block": "cicd",
  "level": 2,
  "q": {
   "ru": "Плохой релиз вышел в prod и испортил таблицу. Как откатываешься?",
   "en": "A bad release went to production and corrupted a table. How do you roll back?",
   "de": "Ein schlechtes Release ist in Prod und hat eine Tabelle beschädigt. Wie rollst du zurück?"
  },
  "short": {
   "ru": "Откатить надо две вещи: код и данные. Про вторую часто забывают. Сначала останавливаю job, чтобы не стало хуже. Потом ставлю прошлую версию кода из Git через тот же CI. Для данных смотрю историю таблицы и нахожу последнюю хорошую версию. Проверяю её цифры и только тогда делаю <code>RESTORE</code>. Дальше по lineage иду к таблицам ниже и пересчитываю их. Бизнесу сразу пишу, какие отчёты были неверны и за какой период. Потом добавляю проверку, которая поймала бы эту ошибку до релиза.",
   "en": "Two things need rolling back: the code and the data. People often forget the second. First I stop the job so it doesn't get worse. Then I redeploy the previous version from Git through the same CI. For the data, I look at the table history and find the last good version. I check its numbers, and only then run <code>RESTORE</code>. Next I follow the lineage to the tables downstream and rebuild those. I tell the business right away which reports were wrong and for what period. Afterwards I add the check that would have caught it before release.",
   "de": "Zurückrollen muss man zweierlei: Code und Daten. Das Zweite wird oft vergessen. Zuerst stoppe ich den Job, damit es nicht schlimmer wird. Dann deploye ich die vorige Version aus Git über dieselbe CI. Bei den Daten suche ich in der Tabellenhistorie die letzte gute Version. Ich prüfe ihre Zahlen, erst dann kommt <code>RESTORE</code>. Danach folge ich der Lineage zu den abhängigen Tabellen und baue sie neu auf. Dem Business sage ich sofort, welche Reports für welchen Zeitraum falsch waren. Am Ende ergänze ich die Prüfung, die den Fehler vor dem Release gefunden hätte."
  },
  "deep": {
   "ru": "<code>RESTORE</code> сам создаёт новую версию, история не теряется, и его тоже можно отменить. Он работает, пока файлы не удалил <code>VACUUM</code>, по умолчанию 7 дней. Если после плохого релиза пришли хорошие данные, <code>RESTORE</code> уберёт и их: тогда пересчитай партию из bronze. Stream, который читает эту таблицу, увидит необычное изменение, проверь его отдельно. Смену схемы лучше делать в два релиза: сначала добавить новую колонку, потом, когда все перешли, убрать старую.",
   "en": "<code>RESTORE</code> creates a new version, so history isn't lost, and you can undo it. It works as long as <code>VACUUM</code> hasn't removed the files, 7 days by default. If good data arrived after the bad release, <code>RESTORE</code> removes that too, so you replay the batch from bronze. A stream reading that table will see an unusual change, so check it separately. Schema changes are safest in two releases: add the new column first, then drop the old one once everyone has moved.",
   "de": "<code>RESTORE</code> erzeugt eine neue Version, die Historie bleibt, und man kann es rückgängig machen. Es geht, solange <code>VACUUM</code> die Dateien nicht gelöscht hat, standardmäßig 7 Tage. Kamen nach dem Release auch gute Daten an, entfernt <code>RESTORE</code> sie mit; dann spielt man den Batch aus Bronze neu ein. Ein Stream auf dieser Tabelle sieht eine ungewöhnliche Änderung, den prüft man extra. Schemaänderungen macht man am besten in zwei Releases: erst die neue Spalte ergänzen, die alte später entfernen, wenn alle umgestellt sind."
  },
  "code": "DESCRIBE HISTORY prod.gold.daily_revenue;\nRESTORE TABLE prod.gold.daily_revenue TO VERSION AS OF 87;",
  "traps": [
   {
    "ru": "Откатить код и оставить испорченные данные.",
    "en": "Rolling back the code and leaving the corrupted data.",
    "de": "Den Code zurückzurollen und die kaputten Daten stehen zu lassen."
   }
  ],
  "follow": [
   {
    "q": {
     "ru": "Ошибку нашли через три недели. RESTORE уже невозможен.",
     "en": "The bug is found three weeks later. RESTORE is no longer possible.",
     "de": "Der Fehler fällt erst nach drei Wochen auf. RESTORE geht nicht mehr."
    },
    "a": {
     "ru": "Пересобираю silver и gold из bronze исправленным кодом в отдельную таблицу. Сверяю с текущей и меняю местами. Вот зачем bronze хранит сырые данные.",
     "en": "I rebuild silver and gold from bronze with the fixed code into a separate table, compare it with the current one, and swap. That's exactly why bronze keeps raw data.",
     "de": "Ich baue Silver und Gold mit korrigiertem Code aus Bronze in eine separate Tabelle neu auf, vergleiche und tausche. Genau dafür hält Bronze die Rohdaten."
    }
   }
  ],
  "lesson": "bundle",
  "sources": [
   "https://docs.databricks.com/aws/en/dev-tools/bundles/direct",
   "https://docs.databricks.com/aws/en/tables/history",
   "https://docs.databricks.com/aws/en/jobs/repair-job-failures",
   "https://docs.databricks.com/aws/en/data-governance/unity-catalog/data-lineage"
  ]
 },
 {
  "id": "cost-doubled",
  "block": "cost",
  "level": 2,
  "q": {
   "ru": "Счёт за Databricks удвоился за месяц. Твои первые шаги?",
   "en": "The Databricks bill doubled in a month. What are your first steps?",
   "de": "Die Databricks-Rechnung hat sich in einem Monat verdoppelt. Was sind deine ersten Schritte?"
  },
  "short": {
   "ru": "Сначала нахожу, что выросло, и только потом режу. В system tables смотрю расход по неделям: по продукту, workspace, job и команде. Обычно рост дают один-два источника. Частые причины: stream, который работает сутки ради одного отчёта, ночные jobs на all-purpose кластере, warehouse без автостопа, полный пересчёт вместо изменений. Потом спрашиваю, выросла ли польза. Если данных стало вдвое больше, счёт может быть нормальным. Дальше беру три самых дорогих места, чиню их и ставлю budget с алертом. И прошу у каждой команды tags, иначе через месяц гадаем снова.",
   "en": "First I find out what grew, and only then start cutting. In the system tables I look at spend by week, broken down by product, workspace, job and team. Usually one or two sources explain the jump. Common causes: a stream running all day for one report, nightly jobs on an all-purpose cluster, a warehouse without auto-stop, full rebuilds instead of changes. Then I ask whether the value grew too. If data volume doubled, the bill may be fine. After that I fix the three most expensive spots and set a budget with an alert. And I insist on tags per team, or we'll be guessing again next month.",
   "de": "Zuerst finde ich heraus, was gewachsen ist, erst dann kürze ich. In den Systemtabellen schaue ich die Ausgaben pro Woche an: nach Produkt, Workspace, Job und Team. Meist erklären ein, zwei Quellen den Sprung. Häufige Ursachen: ein Stream, der für einen Report rund um die Uhr läuft, Nachtjobs auf einem All-Purpose Cluster, ein Warehouse ohne Auto-Stopp, volle Neuberechnung statt Änderungen. Dann frage ich, ob auch der Nutzen gewachsen ist. Hat sich das Datenvolumen verdoppelt, kann die Rechnung passen. Danach behebe ich die drei teuersten Stellen und setze ein Budget mit Alert. Und ich bestehe auf Tags pro Team, sonst raten wir nächsten Monat wieder."
  },
  "deep": {
   "ru": "<code>system.billing.usage</code> показывает DBU, а не весь счёт. На classic машины и storage выставляет облачный провайдер, их надо сложить отдельно. Записи обычно приходят в пределах 12 часов. Для денег появилась <code>system.billing.cost</code> (Beta): цены и скидки уже посчитаны, join с price list не нужен. Для SQL warehouse есть <code>system.billing.attributed_cost</code>: доля каждого запроса. В таблице бывают строки-исправления, поэтому всегда складывай, а не считай строки.",
   "en": "<code>system.billing.usage</code> shows DBUs, not the whole bill. On classic, machines and storage are billed by the cloud provider, so add them separately. Records usually land within 12 hours. For money there's now <code>system.billing.cost</code> (Beta), with prices and discounts already applied, so you don't need a join to the price list. For SQL warehouses, <code>system.billing.attributed_cost</code> gives each query's share. The tables contain correction rows, so always sum instead of counting rows.",
   "de": "<code>system.billing.usage</code> zeigt DBUs, nicht die ganze Rechnung. Bei Classic kommen Maschinen und Storage vom Cloud-Anbieter dazu, die rechnet man extra. Einträge erscheinen meist innerhalb von 12 Stunden. Für Geldbeträge gibt es jetzt <code>system.billing.cost</code> (Beta) mit fertigen Preisen und Rabatten, der Join mit der Preisliste entfällt. Für SQL Warehouses liefert <code>system.billing.attributed_cost</code> den Anteil jeder Query. Es gibt Korrekturzeilen, also immer summieren statt Zeilen zählen."
  },
  "code": "SELECT date_trunc('WEEK', usage_date) AS week,\n       billing_origin_product,\n       custom_tags['team'] AS team,\n       SUM(usage_quantity) AS dbus\nFROM system.billing.usage\nWHERE usage_date >= current_date() - INTERVAL 60 DAYS\nGROUP BY ALL\nORDER BY dbus DESC",
  "traps": [
   {
    "ru": "Сразу уменьшить все кластеры. Jobs пойдут дольше, и счёт может вырасти.",
    "en": "Shrinking every cluster first. Jobs run longer and the bill may even grow.",
    "de": "Sofort alle Cluster zu verkleinern. Jobs laufen länger, und die Rechnung kann sogar steigen."
   }
  ],
  "follow": [
   {
    "q": {
     "ru": "Как измерить успех, если данные растут?",
     "en": "How do you measure success while data keeps growing?",
     "de": "Wie misst du Erfolg, wenn die Daten weiter wachsen?"
    },
    "a": {
     "ru": "Считаю цену единицы: DBU на миллион строк или на один отчёт. Общий счёт может расти, а цена единицы должна падать.",
     "en": "I track a unit cost: DBUs per million rows or per report. The total may rise, but the unit cost should fall.",
     "de": "Ich messe Stückkosten: DBUs je Million Zeilen oder je Report. Die Summe darf steigen, die Stückkosten sollen sinken."
    }
   }
  ],
  "lesson": "cost",
  "sources": [
   "https://docs.databricks.com/aws/en/admin/system-tables/billing",
   "https://docs.databricks.com/aws/en/admin/system-tables/cost",
   "https://docs.databricks.com/aws/en/admin/system-tables/attributed-cost",
   "https://docs.databricks.com/aws/en/admin/usage/",
   "https://docs.databricks.com/aws/en/lakehouse-architecture/cost-optimization/best-practices"
  ]
 },
 {
  "id": "cost-guardrails",
  "block": "cost",
  "level": 2,
  "q": {
   "ru": "Как заранее не дать командам потратить слишком много?",
   "en": "How do you stop teams from overspending before it happens?",
   "de": "Wie verhinderst du vorab, dass Teams zu viel ausgeben?"
  },
  "short": {
   "ru": "Я ставлю три уровня. Первый — учёт: каждая трата имеет tag команды, иначе спорить не о чем. Второй — рамки: compute policy ограничивает размер кластера, требует автостоп и tags. Люди создают кластеры сами, но не могут взять сто машин. Третий — сигналы: budget с письмом, когда дошли до порога. Важно понимать, что budget обычно предупреждает, а не выключает. Поэтому защита — это policy, а budget — датчик дыма. И раз в месяц показываю командам их цифры, без наказаний. Это работает лучше запретов.",
   "en": "I work on three levels. First, attribution: every cost carries a team tag, otherwise there's nothing to discuss. Second, limits: a compute policy caps cluster size and enforces auto-termination and tags. People can still create clusters themselves, just not with a hundred machines. Third, signals: a budget that sends an email at a threshold. You need to know that a budget usually warns; it doesn't switch things off. So the policy is the protection, and the budget is the smoke detector. Once a month I show teams their numbers, with no blame. That works better than bans.",
   "de": "Ich arbeite auf drei Ebenen. Erstens Zuordnung: Jede Ausgabe trägt ein Team-Tag, sonst gibt es nichts zu besprechen. Zweitens Grenzen: Eine Compute Policy deckelt die Cluster-Größe und erzwingt Auto-Termination und Tags. Cluster anlegen darf jeder selbst, nur nicht mit hundert Maschinen. Drittens Signale: ein Budget, das ab einer Schwelle eine Mail schickt. Wichtig ist, dass ein Budget meist warnt und nichts abschaltet. Die Policy ist also der Schutz, das Budget der Rauchmelder. Einmal im Monat zeige ich den Teams ihre Zahlen, ohne Vorwurf. Das wirkt besser als Verbote."
  },
  "deep": {
   "ru": "Budgets считают по list price, без скидок, поэтому цифра не равна счёту. Исключение: бюджеты Unity Gateway для AI могут блокировать запросы. Compute policy умеет ограничить DBU в час. На serverless compute policies не действуют; там tags приходят через serverless usage policy (Public Preview, раньше budget policy). Доступ к policy — это и есть право создавать compute: убери у всех «unrestricted».",
   "en": "Budgets use list prices without discounts, so the figure won't match the invoice. One exception: Unity Gateway budgets for AI can block requests. A compute policy can cap DBUs per hour. Compute policies don't apply to serverless; there, tags come from a serverless usage policy (Public Preview, formerly budget policy). Access to a policy is effectively the right to create compute, so take \"unrestricted\" away from everyone.",
   "de": "Budgets rechnen mit Listenpreisen ohne Rabatt, die Zahl entspricht also nicht der Rechnung. Eine Ausnahme: Budgets im Unity Gateway für AI können Anfragen blockieren. Eine Compute Policy kann DBUs pro Stunde deckeln. Für Serverless gelten Compute Policies nicht; dort kommen Tags über eine Serverless Usage Policy (Public Preview, früher Budget Policy). Zugriff auf eine Policy heißt faktisch, Compute anlegen zu dürfen, also „Unrestricted“ allen entziehen."
  },
  "code": null,
  "traps": [
   {
    "ru": "Обещать, что budget остановит расходы.",
    "en": "Promising that a budget will stop the spending.",
    "de": "Zu versprechen, dass ein Budget die Ausgaben stoppt."
   }
  ],
  "follow": [
   {
    "q": {
     "ru": "Команда говорит, что policy мешает работать.",
     "en": "A team says the policy gets in their way.",
     "de": "Ein Team sagt, die Policy behindere die Arbeit."
    },
    "a": {
     "ru": "Прошу пример job, который не помещается. Если причина реальная, делаю отдельную policy с их бюджетом и датой пересмотра.",
     "en": "I ask for the job that doesn't fit. If the reason is real, they get their own policy, tied to their budget, with a review date.",
     "de": "Ich lasse mir den Job zeigen, der nicht hineinpasst. Ist der Grund echt, bekommt das Team eine eigene Policy mit eigenem Budget und Prüftermin."
    }
   }
  ],
  "lesson": "cost",
  "sources": [
   "https://docs.databricks.com/aws/en/admin/account-settings/budgets",
   "https://docs.databricks.com/aws/en/admin/clusters/policies",
   "https://docs.databricks.com/aws/en/admin/account-settings/usage-detail-tags",
   "https://docs.databricks.com/aws/en/admin/usage/budget-policies"
  ]
 },
 {
  "id": "cost-estimate",
  "block": "cost",
  "level": 3,
  "q": {
   "ru": "Клиент просит оценить цену платформы на встрече. Как считаешь?",
   "en": "The customer wants a cost estimate in the meeting. How do you work it out?",
   "de": "Der Kunde will im Termin eine Kostenschätzung. Wie rechnest du?"
  },
  "short": {
   "ru": "Я не называю одну цифру, а показываю формулу и диапазон. Беру три части: загрузка, отчёты, эксперименты. Для каждой спрашиваю, сколько данных и сколько часов в день работает compute. Часы умножаю на DBU в час и на цену за DBU из прайса клиента. На classic добавляю машины, везде добавляю storage. Потом говорю, что в этой цифре самое шаткое, обычно это число пользователей. И предлагаю проверить: две недели на одном реальном процессе дадут честный коэффициент. Клиенты уважают диапазон с допущениями больше, чем точную выдумку.",
   "en": "I don't give a single number; I show the formula and a range. I take three parts: ingestion, reporting, experiments. For each I ask how much data there is and how many hours a day the compute runs. Hours times DBUs per hour, times the DBU price on the customer's contract. On classic I add the machines, and storage everywhere. Then I say which assumption is the shakiest; usually it's the number of users. And I suggest a check: two weeks on one real process gives us an honest factor. Customers respect a range with assumptions more than a precise guess.",
   "de": "Ich nenne nicht eine Zahl, sondern zeige Formel und Spanne. Ich nehme drei Teile: Aufnahme, Reporting, Experimente. Für jeden frage ich nach der Datenmenge und den Compute-Stunden pro Tag. Stunden mal DBUs pro Stunde mal DBU-Preis aus dem Vertrag des Kunden. Bei Classic kommen die Maschinen dazu, überall der Storage. Dann sage ich, welche Annahme am wackligsten ist, meist die Zahl der Nutzer. Und ich schlage einen Test vor: Zwei Wochen mit einem echten Prozess liefern einen ehrlichen Faktor. Eine Spanne mit Annahmen überzeugt Kunden mehr als eine genaue Erfindung."
  },
  "deep": {
   "ru": "Пример хода мысли с придуманными числами: job работает 2 часа в сутки и тратит 20 DBU в час. Это 40 DBU в день, около 1200 в месяц. Умножаем на цену DBU из договора. Рычаги, которые меняют цену сильнее всего: обрабатывать изменения вместо всей таблицы; job compute вместо all-purpose; автостоп; standard mode для ночных serverless jobs; spot-машины там, где срок мягкий. Не забудь трафик между регионами и время инженеров.",
   "en": "Here's the reasoning with made-up numbers: a job runs 2 hours a day and uses 20 DBUs an hour. That's 40 DBUs a day, about 1,200 a month. Multiply by the contract price. The levers that move the cost most: process changes instead of the whole table; job compute instead of all-purpose; auto-stop; standard mode for nightly serverless jobs; spot machines where the deadline is soft. Don't forget cross-region traffic and engineering time.",
   "de": "Der Rechenweg mit erfundenen Zahlen: Ein Job läuft 2 Stunden am Tag und braucht 20 DBUs pro Stunde. Das sind 40 DBUs am Tag, rund 1200 im Monat. Mal Vertragspreis. Die stärksten Hebel: Änderungen statt der ganzen Tabelle verarbeiten; Job Compute statt All-Purpose; Auto-Stopp; Standard-Modus für nächtliche Serverless Jobs; Spot-Maschinen bei weichem Termin. Verkehr zwischen Regionen und Arbeitszeit nicht vergessen."
  },
  "code": null,
  "traps": [
   {
    "ru": "Назвать цену DBU по памяти. Она зависит от cloud, региона и договора.",
    "en": "Quoting a DBU price from memory. It depends on cloud, region and contract.",
    "de": "Einen DBU-Preis aus dem Kopf zu nennen. Er hängt von Cloud, Region und Vertrag ab."
   }
  ],
  "follow": [
   {
    "q": {
     "ru": "Клиент сравнивает только цену за час с другой платформой.",
     "en": "The customer only compares the hourly price with another platform.",
     "de": "Der Kunde vergleicht nur den Stundenpreis mit einer anderen Plattform."
    },
    "a": {
     "ru": "Предлагаю сравнить цену одного результата: этот отчёт к 7 утра. Берём одинаковые данные, холодный кэш и считаем всё, включая работу людей.",
     "en": "I suggest comparing the cost of one outcome: this report, ready by 7 a.m. Same data, cold cache, everything counted, including people's time.",
     "de": "Ich schlage vor, die Kosten eines Ergebnisses zu vergleichen: dieser Report bis 7 Uhr. Gleiche Daten, kalter Cache, alles gerechnet, auch die Arbeitszeit."
    }
   }
  ],
  "lesson": "cost",
  "sources": [
   "https://docs.databricks.com/aws/en/compute/cluster-config-best-practices",
   "https://docs.databricks.com/aws/en/jobs/run-serverless-jobs",
   "https://docs.databricks.com/aws/en/lakehouse-architecture/cost-optimization/best-practices",
   "https://docs.databricks.com/aws/en/admin/system-tables/billing"
  ]
 },
 {
  "id": "d-greenfield",
  "block": "design",
  "level": 3,
  "q": {
   "ru": "Кейс: платёжная компания строит платформу данных с нуля. С чего начнёшь?",
   "en": "Case: a payments company is building a data platform from scratch. Where do you start?",
   "de": "Case: Ein Zahlungsdienstleister baut eine Datenplattform von null. Womit fängst du an?"
  },
  "short": {
   "ru": "С двух отчётов, а не с платформы. Спрашиваю, какие решения должны стать лучше через три месяца и кто за них платит. Под них беру две-три системы-источника и довожу до prod целиком: загрузка, качество, права, отчёт, мониторинг. Фундамент делаю сразу правильно: каталоги dev и prod, группы, deploy из Git. Остальное растёт по мере нужды. Компания регулируемая, поэтому security зову на первую встречу, а не на последнюю. Риск здесь не техника. Риск — полгода строить идеальную платформу, которой никто не пользуется.",
   "en": "With two reports, not with a platform. I ask which decisions should be better in three months and who is paying for that. For those I take two or three source systems all the way to production: ingestion, quality, permissions, report, monitoring. The foundation has to be right from day one: dev and prod catalogs, groups, deployment from Git. Everything else grows when it's needed. The company is regulated, so security joins the first meeting, not the last one. The risk here isn't technology. It's spending six months on a perfect platform nobody uses.",
   "de": "Mit zwei Reports, nicht mit einer Plattform. Ich frage, welche Entscheidungen in drei Monaten besser werden sollen und wer dafür zahlt. Dafür bringe ich zwei, drei Quellsysteme komplett in Produktion: Aufnahme, Qualität, Rechte, Report, Monitoring. Das Fundament muss von Anfang an stimmen: Kataloge für Dev und Prod, Gruppen, Deployment aus Git. Der Rest wächst bei Bedarf. Die Firma ist reguliert, also sitzt Security im ersten Termin, nicht im letzten. Das Risiko ist nicht die Technik. Es ist ein halbes Jahr Arbeit an einer perfekten Plattform, die niemand nutzt."
  },
  "deep": {
   "ru": "<b>Вопросы:</b> кто пользователи, какая свежесть, где можно хранить данные, что требует регулятор, сколько людей в команде. <b>Числа:</b> допустим, 50 GB в день, отчёты к 7 утра, 80 пользователей. <b>Дизайн:</b> Lakeflow Connect для баз, Auto Loader для файлов, bronze/silver/gold в Lakeflow pipelines, serverless SQL warehouse для отчётов, Unity Catalog на всё, bundles для CI/CD. <b>Trade-offs:</b> serverless экономит время маленькой команды, но нужен ответ security о месте обработки. Один metastore на регион, поэтому регион выбирают осознанно. <b>Риски:</b> нет владельца у данных; номера карт попали в bronze. Их токенизируют до загрузки или не берут вовсе.",
   "en": "<b>Clarify:</b> who the users are, how fresh the data must be, where it may be stored, what the regulator requires, how big the team is. <b>Numbers:</b> say 50 GB a day, reports by 7 a.m., 80 users. <b>Design:</b> Lakeflow Connect for databases, Auto Loader for files, bronze/silver/gold in Lakeflow pipelines, a serverless SQL warehouse for reports, Unity Catalog over everything, bundles for CI/CD. <b>Trade-offs:</b> serverless saves a small team a lot of time, but security has to accept where processing happens. There's one metastore per region, so choose the region deliberately. <b>Risks:</b> data without an owner; card numbers landing in bronze. Tokenise them before ingestion, or don't take them at all.",
   "de": "<b>Klären:</b> Wer nutzt es, wie aktuell muss es sein, wo darf gespeichert werden, was verlangt die Aufsicht, wie groß ist das Team? <b>Zahlen:</b> etwa 50 GB am Tag, Reports bis 7 Uhr, 80 Nutzer. <b>Entwurf:</b> Lakeflow Connect für Datenbanken, Auto Loader für Dateien, Bronze/Silver/Gold in Lakeflow Pipelines, ein Serverless SQL Warehouse für Reports, Unity Catalog über allem, Bundles für CI/CD. <b>Trade-offs:</b> Serverless spart einem kleinen Team viel Zeit, Security muss aber den Ort der Verarbeitung akzeptieren. Pro Region gibt es einen Metastore, die Region wählt man also bewusst. <b>Risiken:</b> Daten ohne Verantwortliche; Kartennummern in Bronze. Die tokenisiert man vor der Aufnahme oder lässt sie weg."
  },
  "code": null,
  "traps": [
   {
    "ru": "Нарисовать двадцать сервисов до первого вопроса.",
    "en": "Drawing twenty services before asking one question.",
    "de": "Zwanzig Dienste zu zeichnen, bevor eine Frage gestellt ist."
   }
  ],
  "follow": [
   {
    "q": {
     "ru": "Что НЕ делаешь в первые три месяца?",
     "en": "What do you NOT do in the first three months?",
     "de": "Was machst du in den ersten drei Monaten NICHT?"
    },
    "a": {
     "ru": "Второй регион, streaming без явной нужды, свой framework для загрузки. Всё это можно добавить потом без переделки.",
     "en": "A second region, streaming without a clear need, a home-made ingestion framework. All of those can be added later without rework.",
     "de": "Zweite Region, Streaming ohne klaren Bedarf, ein eigenes Ingestion-Framework. Das lässt sich später ohne Umbau ergänzen."
    }
   }
  ],
  "lesson": "srvstream",
  "sources": [
   "https://docs.databricks.com/aws/en/getting-started/high-level-architecture",
   "https://docs.databricks.com/aws/en/data-governance/unity-catalog/best-practices",
   "https://docs.databricks.com/aws/en/lakehouse/medallion",
   "https://docs.databricks.com/aws/en/developers/best-practices",
   "https://docs.databricks.com/aws/en/ingestion/overview"
  ]
 },
 {
  "id": "d-files",
  "block": "design",
  "level": 2,
  "q": {
   "ru": "Кейс: 500 GB файлов в день от 40 поставщиков, отчёт нужен к 8 утра. Спроектируй загрузку.",
   "en": "Case: 500 GB of files a day from 40 suppliers, report due by 8 a.m. Design the ingestion.",
   "de": "Case: 500 GB Dateien am Tag von 40 Lieferanten, Report bis 8 Uhr. Entwirf die Aufnahme."
  },
  "short": {
   "ru": "Срок раз в день, значит постоянный stream не нужен. Auto Loader запускаю партиями, как только файлы пришли или каждый час ночью. Так нагрузка размазана, и в 7 утра нет пика. Каждый поставщик — это строка в таблице конфигурации, а не отдельный notebook: формат, папка, контакт. Bronze хранит всё как пришло. В silver — dedup, типы и quarantine. Главный алерт здесь не «job упал», а «от поставщика X к 5 утра нет файлов». Потому что тишина — это самая частая авария с файлами.",
   "en": "The deadline is once a day, so we don't need a permanent stream. I run Auto Loader in batches, when files arrive or hourly through the night. That spreads the load and avoids a peak at 7 a.m. Each supplier is a row in a config table, not its own notebook: format, folder, contact. Bronze keeps everything as delivered. Silver does deduplication, types and quarantine. The main alert isn't \"the job failed\", it's \"no files from supplier X by 5 a.m.\". With files, silence is the most common failure.",
   "de": "Der Termin ist einmal täglich, ein Dauerstream ist unnötig. Auto Loader läuft in Batches, sobald Dateien da sind oder nachts stündlich. So verteilt sich die Last, und um 7 Uhr gibt es keine Spitze. Jeder Lieferant ist eine Zeile in einer Konfigurationstabelle, kein eigenes Notebook: Format, Ordner, Kontakt. Bronze speichert alles wie geliefert. Silver macht Dedup, Typen und Quarantäne. Der wichtigste Alert heißt nicht „Job fehlgeschlagen“, sondern „bis 5 Uhr keine Dateien von Lieferant X“. Denn bei Dateien ist Stille die häufigste Störung."
  },
  "deep": {
   "ru": "<b>Вопросы:</b> форматы, размер файлов, исправляют ли прошлые дни, что делать, если один поставщик опоздал. <b>Числа:</b> 500 GB в сутки — около 6 MB в секунду в среднем. Это немного, сложность в 40 форматах, а не в объёме. <b>Дизайн:</b> file events + Auto Loader c <code>availableNow</code> → bronze → pipeline в silver → gold с кластеризацией по дате. File arrival trigger в Lakeflow Jobs. <b>Trade-offs:</b> часовые партии чуть дороже одной ночной, но дают запас времени на ошибку. <b>Сбои:</b> новая колонка останавливает stream один раз, нужен retry; битый файл не должен держать остальных 39. <b>Backfill:</b> отдельный запуск, который не мешает дневному.",
   "en": "<b>Clarify:</b> formats, file sizes, whether past days get corrected, what to do when one supplier is late. <b>Numbers:</b> 500 GB a day averages about 6 MB a second. That's modest; the hard part is 40 formats, not volume. <b>Design:</b> file events and Auto Loader with <code>availableNow</code>, into bronze, a pipeline to silver, then gold clustered by date, with a file arrival trigger in Lakeflow Jobs. <b>Trade-offs:</b> hourly batches cost a bit more than one nightly run but leave time to recover. <b>Failures:</b> a new column stops the stream once, so allow retries; one broken file mustn't hold up the other 39. <b>Backfill:</b> a separate run that stays out of the daily one's way.",
   "de": "<b>Klären:</b> Formate, Dateigrößen, Korrekturen für vergangene Tage, Verhalten bei einem verspäteten Lieferanten. <b>Zahlen:</b> 500 GB am Tag sind im Schnitt rund 6 MB pro Sekunde. Das ist wenig, schwierig sind die 40 Formate, nicht das Volumen. <b>Entwurf:</b> File Events und Auto Loader mit <code>availableNow</code> nach Bronze, eine Pipeline nach Silver, dann Gold nach Datum geclustert, gestartet über einen File-Arrival-Trigger in Lakeflow Jobs. <b>Trade-offs:</b> Stündliche Batches kosten etwas mehr als ein Nachtlauf, lassen aber Zeit für Fehler. <b>Ausfälle:</b> Eine neue Spalte stoppt den Stream einmal, also Retries; eine kaputte Datei darf die anderen 39 nicht aufhalten. <b>Backfill:</b> ein eigener Lauf, der den täglichen nicht stört."
  },
  "code": null,
  "traps": [
   {
    "ru": "Сделать 40 почти одинаковых pipelines.",
    "en": "Building 40 almost identical pipelines.",
    "de": "40 fast gleiche Pipelines zu bauen."
   }
  ],
  "follow": [
   {
    "q": {
     "ru": "Один поставщик опоздал. Выпускаешь отчёт?",
     "en": "One supplier is late. Do you publish the report?",
     "de": "Ein Lieferant ist zu spät. Veröffentlichst du den Report?"
    },
    "a": {
     "ru": "Это решение бизнеса, и я прошу принять его заранее. Обычно отчёт выходит с ясной пометкой, каких данных нет.",
     "en": "That's a business decision, and I ask for it in advance. Usually the report goes out with a clear note on what's missing.",
     "de": "Das entscheidet das Business, und zwar vorab. Meist erscheint der Report mit klarem Hinweis, was fehlt."
    }
   }
  ],
  "lesson": "autol",
  "sources": [
   "https://docs.databricks.com/aws/en/ingestion/cloud-object-storage/auto-loader/",
   "https://docs.databricks.com/aws/en/ingestion/cloud-object-storage/auto-loader/production",
   "https://docs.databricks.com/aws/en/ingestion/cloud-object-storage/auto-loader/file-detection-modes",
   "https://docs.databricks.com/aws/en/jobs/triggers",
   "https://docs.databricks.com/aws/en/tables/clustering"
  ]
 },
 {
  "id": "d-cdc",
  "block": "design",
  "level": 3,
  "q": {
   "ru": "Кейс: заказы из операционной базы должны быть в отчётах через 15 минут, с историей изменений.",
   "en": "Case: orders from an operational database must reach reports within 15 minutes, with change history.",
   "de": "Case: Bestellungen aus einer operativen Datenbank sollen in 15 Minuten im Reporting sein, mit Historie."
  },
  "short": {
   "ru": "Делю задачу на три шага. Первый: полный снимок таблиц, чтобы было с чего начать. Второй: поток изменений из журнала базы, потому что так видны и удаления. Третий: сверка, иначе никто не поверит цифрам. Технически это CDC connector, потом <code>AUTO CDC</code>: текущая таблица и отдельно история. Отчёты читают materialized view. Самое опасное место — стык снимка и потока: там теряют или дублируют заказы. И второе: база живая, поэтому нагрузку на неё согласую с DBA до старта, а не после жалобы.",
   "en": "I split it into three steps. First, a full snapshot of the tables, so we have a starting point. Second, a change stream from the database log, because that shows deletes too. Third, reconciliation, or nobody will trust the numbers. In practice that's a CDC connector followed by <code>AUTO CDC</code>: one table for the current state and one for history. Reports read a materialized view. The most dangerous spot is the seam between snapshot and stream, where orders get lost or duplicated. And the database is live, so I agree the load with the DBA before we start, not after the first complaint.",
   "de": "Ich teile es in drei Schritte. Erstens ein voller Snapshot der Tabellen als Startpunkt. Zweitens ein Änderungsstrom aus dem Datenbank-Log, denn nur dort sieht man auch Löschungen. Drittens ein Abgleich, sonst glaubt niemand den Zahlen. Technisch ist das ein CDC Connector und danach <code>AUTO CDC</code>: eine Tabelle für den aktuellen Stand, eine für die Historie. Reports lesen eine Materialized View. Am gefährlichsten ist die Naht zwischen Snapshot und Strom, dort gehen Bestellungen verloren oder doppeln sich. Und die Datenbank ist produktiv, also stimme ich die Last vorher mit dem DBA ab, nicht nach der ersten Beschwerde."
  },
  "deep": {
   "ru": "<b>Вопросы:</b> сколько изменений в пик, есть ли первичные ключи, меняется ли схема, сколько хранится журнал базы. <b>Числа:</b> 15 минут делю на бюджет: 5 на захват, 5 на обработку, 5 запас. <b>Дизайн:</b> gateway → staging → bronze → SCD Type 1 для текущего и SCD Type 2 для истории → MV. Первую загрузку делает flow с <code>once</code>. <b>Сбои:</b> если pipeline стоит дольше, чем живёт журнал базы, поток рвётся и нужен новый снимок. Нужен алерт на отставание. <b>Сверка:</b> раз в день сравниваю число строк и суммы за закрытый день. <b>Trade-off:</b> постоянный gateway стоит денег; если хватит часа, дешевле опрос по расписанию.",
   "en": "<b>Clarify:</b> peak change rate, primary keys, schema changes, how long the database keeps its log. <b>Numbers:</b> I budget the 15 minutes: 5 for capture, 5 for processing, 5 spare. <b>Design:</b> gateway, staging, bronze, then SCD Type 1 for the current state and SCD Type 2 for history, then an MV. The first load is a <code>once</code> flow. <b>Failures:</b> if the pipeline is down longer than the database keeps its log, the stream breaks and you need a new snapshot, so alert on lag. <b>Reconcile:</b> once a day, compare row counts and totals for a closed day. <b>Trade-off:</b> an always-on gateway costs money; if hourly is good enough, scheduled queries are cheaper.",
   "de": "<b>Klären:</b> Änderungen zur Spitzenzeit, Primärschlüssel, Schemaänderungen, Aufbewahrung des Datenbank-Logs. <b>Zahlen:</b> Die 15 Minuten teile ich auf: 5 für Erfassung, 5 für Verarbeitung, 5 Reserve. <b>Entwurf:</b> Gateway, Staging, Bronze, dann SCD Type 1 für den aktuellen Stand und SCD Type 2 für die Historie, dann eine MV. Der Erstlauf ist ein Flow mit <code>once</code>. <b>Ausfälle:</b> Steht die Pipeline länger, als das Datenbank-Log aufbewahrt wird, reißt der Strom und ein neuer Snapshot ist nötig; also Alert auf Rückstand. <b>Abgleich:</b> täglich Zeilenzahl und Summen eines abgeschlossenen Tages vergleichen. <b>Trade-off:</b> Ein dauerhaftes Gateway kostet; reicht stündlich, sind geplante Abfragen günstiger."
  },
  "code": null,
  "traps": [
   {
    "ru": "Забыть про удаления и про сверку.",
    "en": "Forgetting deletes and reconciliation.",
    "de": "Löschungen und Abgleich zu vergessen."
   }
  ],
  "follow": [
   {
    "q": {
     "ru": "Сверка показала разницу в 12 заказов. Дальше?",
     "en": "Reconciliation shows 12 orders missing. What next?",
     "de": "Der Abgleich zeigt 12 fehlende Bestellungen. Was nun?"
    },
    "a": {
     "ru": "Беру их номера и иду от bronze к gold: где они пропали впервые. Чаще всего это фильтр качества, часовой пояс или граница дня.",
     "en": "I take those 12 IDs and walk from bronze to gold to see where they first disappear. Usually it's a quality rule, a time zone or a day boundary.",
     "de": "Ich nehme die 12 IDs und gehe von Bronze nach Gold: Wo fehlen sie zuerst? Meist sind es eine Qualitätsregel, die Zeitzone oder die Tagesgrenze."
    }
   }
  ],
  "lesson": "lfc",
  "sources": [
   "https://docs.databricks.com/aws/en/ingestion/lakeflow-connect/cdc-overview",
   "https://docs.databricks.com/aws/en/ldp/cdc",
   "https://docs.databricks.com/aws/en/ldp/database-replication",
   "https://docs.databricks.com/aws/en/ldp/concepts/materialized-views",
   "https://docs.databricks.com/aws/en/ldp/updates"
  ]
 },
 {
  "id": "d-fraud",
  "block": "design",
  "level": 3,
  "q": {
   "ru": "Кейс: антифрод отвечает за 300 мс, и те же данные нужны аналитикам. Одна система или две?",
   "en": "Case: fraud checks must answer in 300 ms, and analysts need the same data. One system or two?",
   "de": "Case: Betrugsprüfung in 300 ms, und Analysten brauchen dieselben Daten. Ein System oder zwei?"
  },
  "short": {
   "ru": "Два пути от одного потока. Быстрый путь отвечает на один вопрос: пропустить платёж или нет. Он читает Kafka, берёт готовые признаки из быстрого хранилища, спрашивает модель и отвечает. Медленный путь пишет те же события в Delta для аналитики и обучения модели. Смешивать их нельзя: отчёт аналитика не должен тормозить платежи. Важнейший вопрос к бизнесу: что делать, если модель не ответила вовремя? Пропустить платёж или отклонить? Я прошу решение до разработки. И начинаю с простых правил, модель добавляю второй.",
   "en": "Two paths from one stream. The fast path answers a single question: let the payment through or not. It reads Kafka, picks up ready-made features from a fast store, asks the model and replies. The slow path writes the same events to Delta for analytics and model training. You can't mix them, because an analyst's report must never slow down payments. The key question for the business is: what happens when the model doesn't answer in time? Approve or decline? I want that decided before we build. And I'd start with simple rules and add the model second.",
   "de": "Zwei Wege aus einem Strom. Der schnelle Weg beantwortet eine Frage: Zahlung durchlassen oder nicht? Er liest Kafka, holt fertige Features aus einem schnellen Speicher, fragt das Modell und antwortet. Der langsame Weg schreibt dieselben Events nach Delta, für Analytik und Training. Mischen darf man sie nicht, denn ein Report darf nie Zahlungen bremsen. Die wichtigste Frage ans Business: Was passiert, wenn das Modell nicht rechtzeitig antwortet? Freigeben oder ablehnen? Das will ich vor dem Bau geklärt haben. Und ich beginne mit einfachen Regeln, das Modell kommt danach."
  },
  "deep": {
   "ru": "<b>Вопросы:</b> 300 мс — это среднее или 99-й перцентиль? От какой точки до какой? Цена ложного отказа? <b>Числа:</b> бюджет времени: сеть 50, признаки 30, модель 50, запас 170 мс. <b>Дизайн:</b> если ответ синхронный, платёжный сервис сам зовёт serving endpoint, а stream заранее обновляет признаки. Для потока — real-time mode из Kafka, sink в Lakebase (Structured Streaming на classic, DBR 18 LTS+) или обратно в Kafka; в Lakeflow pipelines Lakebase нет в списке real-time sinks. Online feature store работает на Lakebase. <b>Важно:</b> real-time mode не пишет в Delta, поэтому аналитика — отдельный query. <b>Trade-offs:</b> постоянный compute и дежурство 24/7. <b>Риск:</b> признаки в обучении и в prod считаются по-разному. Нужен один код для обоих.",
   "en": "<b>Clarify:</b> is 300 ms the average or the 99th percentile? Measured from where to where? What does a false decline cost? <b>Numbers:</b> a time budget: 50 ms network, 30 features, 50 model, 170 spare. <b>Design:</b> if the answer is synchronous, the payment service calls the serving endpoint itself, and the stream keeps features fresh ahead of time. The stream uses real-time mode from Kafka, with Lakebase (Structured Streaming on classic, DBR 18 LTS+) or Kafka as the sink; Lakeflow pipelines don't list Lakebase as a real-time sink. The online feature store runs on Lakebase. <b>Note:</b> real-time mode doesn't write to Delta, so analytics is a separate query. <b>Trade-offs:</b> always-on compute and 24/7 on-call. <b>Risk:</b> features computed differently in training and production. Use one definition for both.",
   "de": "<b>Klären:</b> Sind 300 ms der Durchschnitt oder das 99. Perzentil? Von wo bis wo gemessen? Was kostet eine falsche Ablehnung? <b>Zahlen:</b> Zeitbudget: Netz 50, Features 30, Modell 50, Reserve 170 ms. <b>Entwurf:</b> Ist die Antwort synchron, ruft der Zahlungsdienst den Serving Endpoint selbst auf, und der Stream hält die Features vorab frisch. Der Stream nutzt Real-Time Mode aus Kafka, mit Lakebase (Structured Streaming auf Classic, ab DBR 18 LTS) oder Kafka als Sink; in Lakeflow Pipelines steht Lakebase nicht auf der Liste der Real-Time-Sinks. Der Online Feature Store läuft auf Lakebase. <b>Wichtig:</b> Real-Time Mode schreibt nicht nach Delta, Analytik ist also eine eigene Query. <b>Trade-offs:</b> dauerhafter Compute und Bereitschaft rund um die Uhr. <b>Risiko:</b> Features werden im Training anders berechnet als in Prod. Es braucht eine Definition für beides."
  },
  "code": null,
  "traps": [
   {
    "ru": "Поставить SQL warehouse в путь платежа.",
    "en": "Putting a SQL warehouse in the payment path.",
    "de": "Ein SQL Warehouse in den Zahlungsweg zu setzen."
   },
   {
    "ru": "Не спросить про поведение при отказе.",
    "en": "Not asking what happens on failure.",
    "de": "Nicht zu fragen, was bei einem Ausfall passiert."
   }
  ],
  "follow": [
   {
    "q": {
     "ru": "Как выкатить новую модель без риска?",
     "en": "How do you roll out a new model safely?",
     "de": "Wie rollst du ein neues Modell sicher aus?"
    },
    "a": {
     "ru": "Сначала она считает рядом и ничего не решает. Сравниваю с текущей. Потом даю ей 10 % трафика и оставляю быстрый возврат.",
     "en": "First it scores alongside without deciding anything, and I compare it with the current one. Then it gets 10% of traffic, with a quick way back.",
     "de": "Zuerst rechnet es nur mit und entscheidet nichts, ich vergleiche mit dem aktuellen. Dann bekommt es 10 % des Traffics, mit schnellem Rückweg."
    }
   }
  ],
  "lesson": "lakeb",
  "sources": [
   "https://docs.databricks.com/aws/en/structured-streaming/real-time/concepts",
   "https://docs.databricks.com/aws/en/structured-streaming/real-time/reference",
   "https://docs.databricks.com/aws/en/structured-streaming/production",
   "https://docs.databricks.com/aws/en/machine-learning/feature-store/online-feature-store",
   "https://docs.databricks.com/aws/en/machine-learning/model-serving/"
  ]
 },
 {
  "id": "d-events",
  "block": "design",
  "level": 3,
  "q": {
   "ru": "Кейс: 6 млн событий в минуту с устройств, часть опаздывает на сутки. Нужен живой экран и точный отчёт.",
   "en": "Case: 6 million events a minute from devices, some a day late. You need a live screen and an exact report.",
   "de": "Case: 6 Mio. Events pro Minute von Geräten, manche einen Tag zu spät. Gefragt: Live-Anzeige und exakter Report."
  },
  "short": {
   "ru": "Это 100 тысяч событий в секунду, для Spark это рабочая нагрузка. Сложность в опозданиях. Живой экран и точный отчёт — это два обещания, и я делаю две таблицы. Экран показывает последние минуты и честно пишет «предварительно». Отчёт за день пересчитывается ночью из silver, когда опоздавшие уже пришли. Все сырые события лежат в bronze, ничего не теряем. Бизнес должен назвать момент, когда день закрыт. Без этой договорённости никакая архитектура не поможет: люди будут сравнивать два разных числа.",
   "en": "That's 100,000 events a second, which is a normal load for Spark. The hard part is the late data. A live screen and an exact report are two different promises, so I build two tables. The screen shows the last few minutes and is clearly labelled \"preliminary\". The daily report is recomputed overnight from silver, when the late events have arrived. All raw events stay in bronze, so nothing is lost. The business has to say when a day is closed. Without that agreement no architecture will help, because people will compare two different numbers.",
   "de": "Das sind 100.000 Events pro Sekunde, für Spark eine normale Last. Schwierig sind die Nachzügler. Live-Anzeige und exakter Report sind zwei verschiedene Versprechen, also baue ich zwei Tabellen. Die Anzeige zeigt die letzten Minuten und trägt den Hinweis „vorläufig“. Der Tagesreport wird nachts aus Silver neu gerechnet, wenn die späten Events da sind. Alle Rohdaten bleiben in Bronze, nichts geht verloren. Das Business muss sagen, wann ein Tag abgeschlossen ist. Ohne diese Absprache hilft keine Architektur, weil alle zwei verschiedene Zahlen vergleichen."
  },
  "deep": {
   "ru": "<b>Вопросы:</b> насколько живой экран, 5 секунд или 5 минут? Сколько событий опаздывает? Бывают ли дубли? <b>Числа:</b> при 500 байт на событие это 50 MB в секунду, около 4 TB сырых данных в сутки. Поэтому срок хранения bronze — отдельное решение о деньгах. <b>Дизайн:</b> Kafka → bronze (streaming table) → silver с dedup по event ID → агрегат с watermark 10–15 минут для экрана; MV или ночной batch для отчёта. <b>Trade-offs:</b> dedup за сутки держит огромное состояние; лучше короткий dedup в потоке и окончательный через <code>MERGE</code>. <b>Эксплуатация:</b> алерт на отставание, кластеризация по дате и устройству, predictive optimization для мелких файлов. <b>Риск:</b> часы на устройствах врут, поэтому храню и время события, и время приёма.",
   "en": "<b>Clarify:</b> how live is live, 5 seconds or 5 minutes? What share is late? Are there duplicates? <b>Numbers:</b> at 500 bytes an event, that's 50 MB a second, about 4 TB of raw data a day. So bronze retention is a money decision of its own. <b>Design:</b> Kafka to bronze (streaming table), silver with deduplication on event ID, an aggregate with a 10–15 minute watermark for the screen, and an MV or nightly batch for the report. <b>Trade-offs:</b> deduplicating over a full day means huge state; do a short window in the stream and the final pass with <code>MERGE</code>. <b>Operations:</b> alert on lag, cluster by date and device, let predictive optimization handle small files. <b>Risk:</b> device clocks lie, so I store both event time and arrival time.",
   "de": "<b>Klären:</b> Wie live ist live, 5 Sekunden oder 5 Minuten? Welcher Anteil kommt zu spät? Gibt es Duplikate? <b>Zahlen:</b> Bei 500 Byte pro Event sind das 50 MB pro Sekunde, rund 4 TB Rohdaten am Tag. Die Aufbewahrung in Bronze ist also eine eigene Geldfrage. <b>Entwurf:</b> Kafka nach Bronze (Streaming Table), Silver mit Dedup über die Event-ID, ein Aggregat mit 10–15 Minuten Watermark für die Anzeige, eine MV oder ein Nachtbatch für den Report. <b>Trade-offs:</b> Dedup über einen ganzen Tag hält riesigen State; besser ein kurzes Fenster im Stream und der endgültige Schritt per <code>MERGE</code>. <b>Betrieb:</b> Alert auf Rückstand, Clustering nach Datum und Gerät, Predictive Optimization für kleine Dateien. <b>Risiko:</b> Geräteuhren gehen falsch, darum speichere ich Event-Zeit und Eingangszeit."
  },
  "code": null,
  "traps": [
   {
    "ru": "Поставить watermark на сутки для живого экрана.",
    "en": "Setting a one-day watermark for the live screen.",
    "de": "Für die Live-Anzeige eine Watermark von einem Tag zu setzen."
   }
  ],
  "follow": [
   {
    "q": {
     "ru": "Нагрузка вырастет в 10 раз на акции. Что сломается первым?",
     "en": "Traffic will jump tenfold during a campaign. What breaks first?",
     "de": "Bei einer Aktion verzehnfacht sich die Last. Was bricht zuerst?"
    },
    "a": {
     "ru": "Скорее всего, число Kafka partitions или запись в silver. Проверяю нагрузочным тестом заранее и ограничиваю размер batch, чтобы отставание росло мягко, а не падало.",
     "en": "Probably the number of Kafka partitions or the write to silver. I load-test ahead of time and cap the batch size, so it falls behind gracefully instead of crashing.",
     "de": "Wahrscheinlich die Zahl der Kafka-Partitionen oder das Schreiben nach Silver. Ich mache vorher einen Lasttest und begrenze die Batch-Größe, damit es sanft zurückfällt statt abzustürzen."
    }
   }
  ],
  "lesson": "kafka",
  "sources": [
   "https://docs.databricks.com/aws/en/structured-streaming/production",
   "https://docs.databricks.com/aws/en/structured-streaming/watermarks",
   "https://docs.databricks.com/aws/en/structured-streaming/triggers",
   "https://docs.databricks.com/aws/en/optimizations/predictive-optimization",
   "https://docs.databricks.com/aws/en/tables/clustering",
   "https://docs.databricks.com/aws/en/ldp/concepts/materialized-views"
  ]
 },
 {
  "id": "d-dr",
  "block": "design",
  "level": 3,
  "q": {
   "ru": "Кейс: нужен disaster recovery: RTO 1 час, RPO 15 минут. Что предложишь?",
   "en": "Case: they need disaster recovery with a 1-hour RTO and 15-minute RPO. What do you propose?",
   "de": "Case: Disaster Recovery mit RTO 1 Stunde und RPO 15 Minuten. Was schlägst du vor?"
  },
  "short": {
   "ru": "Сначала спрашиваю: для чего именно? Для всей платформы такие цифры дорогие, а нужны они обычно трём процессам. Делю системы на классы и даю строгие цифры только критичным. Databricks сегодня рекомендует managed disaster recovery: он сам копирует метаданные, managed tables и объекты workspace в другой регион. Но доступ к нему дают по заявке, и копирует он не всё: streaming tables, materialized views, pipelines и модели остаются на мне. Потом самое главное: учения. План, который ни разу не запускали, — это документ, а не восстановление. И напоминаю, что DR не спасает от плохого кода. Он быстро скопирует и ошибку.",
   "en": "First I ask what it's for. Those numbers are expensive for a whole platform, and usually only three processes need them. I sort systems into classes and give the strict targets only to the critical ones. Databricks now recommends managed disaster recovery: it replicates metadata, managed tables and workspace objects to another region. But access is by request, and it doesn't copy everything: streaming tables, materialized views, pipelines and models are still on me. Then the most important part: drills. A plan nobody has ever run is a document, not a recovery. And I remind them that DR doesn't protect against bad code. It'll replicate the mistake too, and quickly.",
   "de": "Zuerst frage ich: wofür genau? Für eine ganze Plattform sind diese Werte teuer, meist brauchen sie nur drei Prozesse. Ich teile Systeme in Klassen und gebe nur den kritischen die strengen Ziele. Databricks empfiehlt heute Managed Disaster Recovery: Metadaten, Managed Tables und Workspace-Objekte werden in eine andere Region repliziert. Den Zugang gibt es aber nur auf Antrag, und nicht alles wird kopiert: Streaming Tables, Materialized Views, Pipelines und Modelle bleiben meine Aufgabe. Dann das Wichtigste: Übungen. Ein Plan, der nie ausgeführt wurde, ist ein Dokument, keine Wiederherstellung. Und ich erinnere daran, dass DR nicht vor schlechtem Code schützt. Es repliziert auch den Fehler, und zwar schnell."
  },
  "deep": {
   "ru": "<b>RTO</b> — за сколько поднимемся. <b>RPO</b> — сколько данных можем потерять. <b>Два разных сбоя:</b> падение одной зоны платформа переживает сама, control plane восстанавливается примерно за 15 минут. Падение региона — это уже DR. <b>Дизайн:</b> managed DR даёт стабильный URL и failover из account console. От external tables он копирует только метаданные. Таблицы с row filters, column masks и ABAC — в Private Preview, без него они останавливают репликацию. Storage во втором регионе создаёт клиент. Частоту репликации и RPO подтверди у Databricks и на учениях. Источники, Kafka, BI и сеть нужны и во втором регионе, иначе платформа поднимется, а данных нет. <b>Trade-offs:</b> active-active даёт лучшие RTO и RPO, но jobs работают дважды, и это самый сложный вариант. <b>Риск:</b> возврат обратно (failback) сложнее, чем переход, его тоже надо отрепетировать. От порчи данных лечит time travel, а не DR.",
   "en": "<b>RTO</b> is how fast you're back. <b>RPO</b> is how much data you can lose. <b>Two different failures:</b> the platform survives the loss of one zone by itself, with the control plane recovering in about 15 minutes. Losing a region is what DR is for. <b>Design:</b> managed DR gives you a stable URL and failover from the account console. For external tables it copies metadata only. Tables with row filters, column masks or ABAC are in Private Preview; without it they fail to replicate and hold up the RPO. The customer creates the storage in the second region. Confirm replication frequency and RPO with Databricks and in a drill. Sources, Kafka, BI and networking must exist in the second region too, or the platform comes up with no data. <b>Trade-offs:</b> active-active gives the best RTO and RPO, but jobs run twice and it's the most complex option. <b>Risk:</b> failing back is harder than failing over, so rehearse it too. For corrupted data the cure is time travel, not DR.",
   "de": "<b>RTO</b> heißt: Wie schnell läuft es wieder? <b>RPO</b> heißt: Wie viele Daten dürfen fehlen? <b>Zwei verschiedene Ausfälle:</b> Den Verlust einer Zone übersteht die Plattform selbst, die Control Plane erholt sich in etwa 15 Minuten. Der Ausfall einer Region ist der DR-Fall. <b>Entwurf:</b> Managed DR bietet eine stabile URL und Failover aus der Account Console. Bei External Tables kopiert es nur Metadaten. Tabellen mit Row Filters, Column Masks oder ABAC sind in Private Preview; ohne sie scheitert ihre Replikation und hält das RPO auf. Den Storage in der zweiten Region legt der Kunde an. Replikationsfrequenz und RPO mit Databricks und in einer Übung bestätigen. Quellen, Kafka, BI und Netz müssen auch in der zweiten Region stehen, sonst läuft die Plattform ohne Daten. <b>Trade-offs:</b> Active-Active liefert die besten Werte, aber Jobs laufen doppelt, und es ist die komplexeste Variante. <b>Risiko:</b> Der Rückweg ist schwieriger als der Wechsel, also auch üben. Gegen beschädigte Daten hilft Time Travel, nicht DR."
  },
  "code": null,
  "traps": [
   {
    "ru": "Назвать deep clone раз в сутки решением для RPO 15 минут.",
    "en": "Offering a daily deep clone for a 15-minute RPO.",
    "de": "Einen täglichen Deep Clone für ein RPO von 15 Minuten anzubieten."
   }
  ],
  "follow": [
   {
    "q": {
     "ru": "Бюджета на второй регион нет.",
     "en": "There's no budget for a second region.",
     "de": "Für eine zweite Region gibt es kein Budget."
    },
    "a": {
     "ru": "Тогда честно пишем реальные цифры: восстановление из Git и копии данных за день-два. Бизнес подписывает этот риск. Часто после этого бюджет находится.",
     "en": "Then we write down the honest numbers: recovery from Git and a data copy takes a day or two. The business signs off on that risk. Quite often the budget turns up after that.",
     "de": "Dann schreiben wir die ehrlichen Werte auf: Wiederherstellung aus Git und Datenkopie in ein, zwei Tagen. Das Business zeichnet dieses Risiko ab. Danach findet sich oft doch ein Budget."
    }
   }
  ],
  "lesson": "regions",
  "sources": [
   "https://docs.databricks.com/aws/en/admin/disaster-recovery",
   "https://docs.databricks.com/aws/en/lakehouse-architecture/reliability/best-practices",
   "https://docs.databricks.com/aws/en/tables/history",
   "https://docs.databricks.com/aws/en/dev-tools/bundles/",
   "https://docs.databricks.com/aws/en/admin/managed-disaster-recovery"
  ]
 },
 {
  "id": "d-mesh",
  "block": "design",
  "level": 2,
  "q": {
   "ru": "Кейс: 12 команд и 5 стран хотят работать с данными. Одна центральная команда или data mesh?",
   "en": "Case: 12 teams in 5 countries want to work with data. One central team or a data mesh?",
   "de": "Case: 12 Teams in 5 Ländern wollen mit Daten arbeiten. Zentrales Team oder Data Mesh?"
  },
  "short": {
   "ru": "Я беру середину. Центральная команда даёт дорогу: платформу, шаблоны, правила доступа. Команды сами едут: владеют своими данными и отвечают за них. Полностью центральная модель превращается в очередь, где все ждут одного инженера. Полностью свободная — в двенадцать разных определений клиента. Начинаю с двух сильных команд, а не с двенадцати. Общие вещи, например клиент и продукт, делаем один раз и называем владельца по имени. Mesh — это на 80 % вопрос людей и ответственности. Инструмент здесь только помогает.",
   "en": "I go for the middle. A central team builds the road: the platform, templates, access rules. The domain teams do the driving: they own their data and answer for it. A fully central model turns into a queue where everyone waits for one engineer. A completely free one gives you twelve definitions of a customer. I start with two strong teams, not all twelve. Shared things like customer and product are built once, with a named owner. A mesh is about 80% people and responsibility. The tool only helps.",
   "de": "Ich nehme die Mitte. Ein zentrales Team baut die Straße: Plattform, Vorlagen, Zugriffsregeln. Fahren müssen die Fachteams selbst: Ihnen gehören ihre Daten, und sie stehen dafür gerade. Ein völlig zentrales Modell wird zur Warteschlange vor einem einzigen Engineer. Ein völlig freies liefert zwölf Definitionen von „Kunde“. Ich beginne mit zwei starken Teams, nicht mit zwölf. Gemeinsames wie Kunde und Produkt baut man einmal, mit namentlich benannter Verantwortung. Ein Mesh ist zu 80 % eine Frage von Menschen und Zuständigkeit. Das Werkzeug hilft nur."
  },
  "deep": {
   "ru": "<b>Вопросы:</b> кто сегодня отвечает за цифры, есть ли в командах инженеры, какие законы стран о хранении данных. <b>Дизайн:</b> catalog на домен и среду, владелец — группа. Центр держит metastore, governed tags, ABAC-политики, compute policies, шаблоны bundles. Команда публикует data product: gold-схема, описание, SLA, контакт. <code>BROWSE</code> даёт всем найти данные, доступ выдаёт владелец. <b>Страны:</b> если закон требует хранить данные в регионе, нужны отдельные metastores и OpenSharing для общих агрегатов. Если нет — одна таблица и row filter по стране. <b>Trade-off:</b> доменам нужны свои инженеры, иначе «владение» остаётся на бумаге. <b>Метрика успеха:</b> сколько дней проходит от вопроса до данных.",
   "en": "<b>Clarify:</b> who answers for the numbers today, whether teams have engineers, what each country's law says about data location. <b>Design:</b> one catalog per domain and environment, owned by a group. The centre keeps the metastore, governed tags, ABAC policies, compute policies and bundle templates. A team publishes a data product: a gold schema, a description, an SLA, a contact. <code>BROWSE</code> lets everyone find data; the owner grants access. <b>Countries:</b> if the law requires local storage, you need separate metastores and OpenSharing for shared aggregates. If not, one table with a row filter by country. <b>Trade-off:</b> domains need their own engineers, or ownership exists only on paper. <b>Success metric:</b> days from question to data.",
   "de": "<b>Klären:</b> Wer steht heute für die Zahlen gerade, haben die Teams Engineers, was sagt das Recht der Länder zum Speicherort? <b>Entwurf:</b> ein Catalog je Domäne und Umgebung, Eigentümer ist eine Gruppe. Zentral bleiben Metastore, Governed Tags, ABAC-Policies, Compute Policies und Bundle-Vorlagen. Ein Team veröffentlicht ein Datenprodukt: Gold-Schema, Beschreibung, SLA, Kontakt. <code>BROWSE</code> macht Daten auffindbar, Zugriff gibt der Eigentümer. <b>Länder:</b> Verlangt das Gesetz lokale Speicherung, braucht es getrennte Metastores und OpenSharing für gemeinsame Aggregate. Sonst reicht eine Tabelle mit Row Filter nach Land. <b>Trade-off:</b> Domänen brauchen eigene Engineers, sonst steht Ownership nur auf dem Papier. <b>Erfolgsmaß:</b> Tage von der Frage bis zu den Daten."
  },
  "code": null,
  "traps": [
   {
    "ru": "Назвать mesh функцией продукта.",
    "en": "Treating a mesh as a product feature.",
    "de": "Mesh als Produktfunktion zu verkaufen."
   }
  ],
  "follow": [
   {
    "q": {
     "ru": "Домен не поддерживает свой data product. Что делать?",
     "en": "A domain neglects its data product. What do you do?",
     "de": "Eine Domäne vernachlässigt ihr Datenprodukt. Was tun?"
    },
    "a": {
     "ru": "Показываю, кто от него зависит. Если владельца нет, снимаю с таблицы метку «сертифицировано» и сообщаю потребителям. Обычно ответственность быстро находится.",
     "en": "I show who depends on it. If nobody owns it, I remove its \"certified\" label and tell the consumers. An owner usually turns up quickly.",
     "de": "Ich zeige, wer davon abhängt. Ohne Verantwortliche verliert die Tabelle ihr Label „zertifiziert“, und die Nutzer werden informiert. Dann findet sich meist schnell jemand."
    }
   }
  ],
  "lesson": "grants",
  "sources": [
   "https://docs.databricks.com/aws/en/data-governance/unity-catalog/best-practices",
   "https://docs.databricks.com/aws/en/data-governance/unity-catalog/access-control/workspace-catalog-binding",
   "https://docs.databricks.com/aws/en/admin/governed-tags/",
   "https://docs.databricks.com/aws/en/data-governance/unity-catalog/abac/",
   "https://docs.databricks.com/aws/en/lakehouse-architecture/data-governance/best-practices"
  ]
 },
 {
  "id": "d-6h-1h",
  "block": "design",
  "level": 3,
  "q": {
   "ru": "Кейс: ночной pipeline идёт 6 часов, окно сократили до часа. Твой план?",
   "en": "Case: the nightly pipeline takes 6 hours and the window shrinks to one. What's your plan?",
   "de": "Case: Die Nachtpipeline läuft 6 Stunden, das Fenster schrumpft auf eine. Dein Plan?"
  },
  "short": {
   "ru": "Сначала рисую шаги на шкале времени и ищу самый длинный путь. Обычно два шага из двадцати съедают 70 % времени, и только их стоит трогать. Потом задаю неприятный вопрос: зачем мы каждую ночь считаем всю историю? Обычно меняется один процент строк. Переход на изменения даёт больше, чем любой кластер. Дальше убираю лишний порядок: шаги, которые не зависят друг от друга, идут параллельно. И только в конце добавляю мощность. Каждое изменение сверяю со старым результатом, потому что быстрый неверный отчёт хуже медленного.",
   "en": "First I put the steps on a timeline and find the longest path. Usually two steps out of twenty eat 70% of the time, and only those are worth touching. Then I ask an awkward question: why do we recompute all of history every night? Usually about one percent of the rows change. Switching to changes only gets you further than any cluster. Next I remove needless ordering, so independent steps run in parallel. Only at the very end do I add power. I compare every change with the old result, because a fast wrong report is worse than a slow one.",
   "de": "Zuerst lege ich die Schritte auf eine Zeitachse und suche den längsten Pfad. Meist fressen zwei von zwanzig Schritten 70 % der Zeit, nur die lohnen sich. Dann stelle ich eine unbequeme Frage: Warum rechnen wir jede Nacht die ganze Historie? Meist ändert sich etwa ein Prozent der Zeilen. Nur Änderungen zu verarbeiten, bringt mehr als jeder Cluster. Danach entferne ich unnötige Reihenfolge, unabhängige Schritte laufen parallel. Erst ganz am Ende gebe ich mehr Leistung dazu. Jede Änderung vergleiche ich mit dem alten Ergebnis, denn ein schneller falscher Report ist schlimmer als ein langsamer."
  },
  "deep": {
   "ru": "<b>Вопросы:</b> что должно быть готово за час, всё или пять отчётов? Можно ли начать раньше? Иногда ответ «да», и задача решена. <b>Диагностика:</b> run history для шагов, Spark UI или query profile для двух худших. <b>Рычаги по порядку:</b> 1) инкрементально: streaming tables, MV, change data feed; 2) читать меньше: clustering, фильтры до join; 3) починить skew и spill; 4) параллельные tasks; 5) больше cores. <b>Trade-off:</b> инкрементальный код сложнее, ему нужны ключи и правило для поздних данных. <b>Риск:</b> исправления задним числом. Поэтому раз в неделю полный пересчёт и сверка. <b>План:</b> старый и новый pipeline работают рядом две недели.",
   "en": "<b>Clarify:</b> what must be ready in an hour, everything or five reports? Could we start earlier? Sometimes the answer is yes, and you're done. <b>Diagnose:</b> run history for the steps, Spark UI or query profile for the worst two. <b>Levers in order:</b> 1) go incremental with streaming tables, MVs or change data feed; 2) read less, with clustering and filters before joins; 3) fix skew and spill; 4) parallel tasks; 5) more cores. <b>Trade-off:</b> incremental code is harder; it needs keys and a rule for late data. <b>Risk:</b> backdated corrections, so do a weekly full rebuild and compare. <b>Rollout:</b> run old and new side by side for two weeks.",
   "de": "<b>Klären:</b> Was muss in einer Stunde fertig sein, alles oder fünf Reports? Kann man früher starten? Manchmal lautet die Antwort Ja, und man ist fertig. <b>Diagnose:</b> Run History für die Schritte, Spark UI oder Query Profile für die zwei schlimmsten. <b>Hebel der Reihe nach:</b> 1) inkrementell mit Streaming Tables, MVs oder Change Data Feed; 2) weniger lesen durch Clustering und Filter vor Joins; 3) Skew und Spill beheben; 4) parallele Tasks; 5) mehr Cores. <b>Trade-off:</b> Inkrementeller Code ist schwieriger, er braucht Schlüssel und eine Regel für späte Daten. <b>Risiko:</b> rückwirkende Korrekturen, darum wöchentlich voll neu rechnen und vergleichen. <b>Einführung:</b> alt und neu laufen zwei Wochen parallel."
  },
  "code": null,
  "traps": [
   {
    "ru": "Начать с кластера в шесть раз больше. Shuffle и skew не ускорятся линейно.",
    "en": "Starting with a cluster six times the size. Shuffle and skew don't scale linearly.",
    "de": "Mit einem sechsmal größeren Cluster zu beginnen. Shuffle und Skew skalieren nicht linear."
   }
  ],
  "follow": [
   {
    "q": {
     "ru": "Самый долгий шаг ждёт файл от другой системы.",
     "en": "The slowest step is waiting for a file from another system.",
     "de": "Der langsamste Schritt wartet auf eine Datei aus einem anderen System."
    },
    "a": {
     "ru": "Тогда тюнинг Spark ничего не даст. Договариваюсь о раннем файле или беру изменения из источника в течение дня.",
     "en": "Then tuning Spark won't help. I negotiate an earlier file, or pick up changes from the source during the day.",
     "de": "Dann bringt Spark-Tuning nichts. Ich verhandle eine frühere Lieferung oder hole Änderungen über den Tag verteilt."
    }
   }
  ],
  "lesson": "prof",
  "sources": [
   "https://docs.databricks.com/aws/en/optimizations/spark-ui-guide/",
   "https://docs.databricks.com/aws/en/ldp/incremental-refresh",
   "https://docs.databricks.com/aws/en/structured-streaming/triggers",
   "https://docs.databricks.com/aws/en/tables/features/change-data-feed",
   "https://docs.databricks.com/aws/en/compute/cluster-config-best-practices",
   "https://docs.databricks.com/aws/en/jobs/monitor"
  ]
 },
 {
  "id": "d-genai",
  "block": "design",
  "level": 3,
  "q": {
   "ru": "Кейс: сотрудники хотят чат, который отвечает по документам и по таблицам. Спроектируй.",
   "en": "Case: employees want a chat that answers from documents and tables. Design it.",
   "de": "Case: Mitarbeitende wollen einen Chat über Dokumente und Tabellen. Entwirf ihn."
  },
  "short": {
   "ru": "Сначала прошу 50 настоящих вопросов от сотрудников. По ним видно, что нужно: цифры, правила из документов или и то и другое. Цифры не ищут в тексте, для них нужен SQL. Начинаю с готового: Genie Agent на пяти хороших таблицах, при нужде с документами. Свой агент пишу, только если готовый не справился с этими вопросами. Главный риск — права: чат не должен показать зарплату тому, кто её не видит в таблице. И 50 вопросов становятся тестом: без него нельзя сказать, стало лучше или хуже.",
   "en": "First I ask for 50 real questions from employees. They show what we need: numbers, rules from documents, or both. You don't search for numbers in text; you need SQL for that. I start with what's already there: a Genie Agent on five good tables, with documents if needed. I only write a custom agent if the ready-made one fails on those questions. The main risk is permissions: the chat must never show a salary to someone who can't see it in the table. And the 50 questions become our test. Without one, you can't say whether a change made things better or worse.",
   "de": "Zuerst bitte ich um 50 echte Fragen aus der Belegschaft. Daran sieht man, was gebraucht wird: Zahlen, Regeln aus Dokumenten oder beides. Zahlen sucht man nicht im Text, dafür braucht es SQL. Ich beginne mit Fertigem: ein Genie Agent auf fünf guten Tabellen, bei Bedarf mit Dokumenten. Einen eigenen Agenten schreibe ich nur, wenn der fertige an diesen Fragen scheitert. Das größte Risiko sind Rechte: Der Chat darf nie ein Gehalt zeigen, das jemand in der Tabelle nicht sieht. Und die 50 Fragen werden unser Test. Ohne ihn weiß man nicht, ob eine Änderung besser oder schlechter war."
  },
  "deep": {
   "ru": "<b>Вопросы:</b> кто пользователи, на каких языках, что бывает при неверном ответе. <b>Дизайн 1:</b> Genie Agent: таблицы и metric views, файлы в volumes через Agent mode. Советуют не больше пяти таблиц на старте, примеры SQL работают лучше длинных инструкций. <b>Дизайн 2:</b> свой агент на Agent Bricks: AI Search для документов, Genie или SQL как инструмент для цифр, MLflow Tracing. <b>Права:</b> SQL идёт с правами пользователя. Для документов фильтр по группе в запросе к индексу, и его ставит приложение, а не модель. <b>Контроль:</b> Unity Gateway даёт лимиты, бюджет и учёт. <b>Устарело:</b> Knowledge Assistant и Supervisor Agent теперь legacy, для нового не бери. <b>Риск:</b> старые документы дают уверенный неверный ответ; нужен владелец контента и ссылка на источник.",
   "en": "<b>Clarify:</b> who the users are, which languages, what a wrong answer costs. <b>Design 1:</b> a Genie Agent over tables and metric views, with files in volumes through Agent mode. The advice is to start with no more than five tables, and example SQL works better than long instructions. <b>Design 2:</b> a custom agent on Agent Bricks, with AI Search for documents, Genie or SQL as a tool for numbers, and MLflow Tracing. <b>Permissions:</b> SQL runs with the user's rights. For documents, filter by group in the index query, and let the application set that filter, not the model. <b>Control:</b> Unity Gateway handles limits, budgets and usage. <b>Outdated:</b> Knowledge Assistant and Supervisor Agent are legacy now, so don't pick them for something new. <b>Risk:</b> old documents produce confident wrong answers, so you need a content owner and source links.",
   "de": "<b>Klären:</b> Wer nutzt es, in welchen Sprachen, was kostet eine falsche Antwort? <b>Entwurf 1:</b> ein Genie Agent über Tabellen und Metric Views, Dateien in Volumes über den Agent Mode. Empfohlen sind zum Start höchstens fünf Tabellen, und SQL-Beispiele wirken besser als lange Anweisungen. <b>Entwurf 2:</b> ein eigener Agent auf Agent Bricks mit AI Search für Dokumente, Genie oder SQL als Werkzeug für Zahlen und MLflow Tracing. <b>Rechte:</b> SQL läuft mit den Rechten der Person. Bei Dokumenten filtert die Index-Abfrage nach Gruppe, und diesen Filter setzt die Anwendung, nicht das Modell. <b>Kontrolle:</b> Unity Gateway liefert Limits, Budgets und Nutzungsdaten. <b>Überholt:</b> Knowledge Assistant und Supervisor Agent sind inzwischen Legacy, für Neues nicht mehr nehmen. <b>Risiko:</b> Alte Dokumente führen zu selbstsicheren falschen Antworten; es braucht Verantwortliche für Inhalte und Quellenlinks."
  },
  "code": null,
  "traps": [
   {
    "ru": "Загрузить таблицы в vector index и ждать верных сумм.",
    "en": "Loading tables into a vector index and expecting correct totals.",
    "de": "Tabellen in einen Vektorindex zu laden und richtige Summen zu erwarten."
   },
   {
    "ru": "Дать агенту service principal с доступом ко всему.",
    "en": "Giving the agent a service principal that can see everything.",
    "de": "Dem Agenten einen Service Principal mit Zugriff auf alles zu geben."
   }
  ],
  "follow": [
   {
    "q": {
     "ru": "Когда скажешь «готово»?",
     "en": "When do you call it done?",
     "de": "Wann ist es fertig?"
    },
    "a": {
     "ru": "Когда доля верных ответов на 50 вопросов выше порога, который назвал бизнес, и на остальные чат честно говорит «не знаю».",
     "en": "When the share of correct answers on the 50 questions beats the threshold the business set, and for the rest the chat honestly says \"I don't know\".",
     "de": "Wenn der Anteil richtiger Antworten auf die 50 Fragen über der Schwelle des Business liegt und der Chat beim Rest ehrlich sagt: „Weiß ich nicht.“"
    }
   }
  ],
  "lesson": "aifn",
  "sources": [
   "https://docs.databricks.com/aws/en/genie-agents/",
   "https://docs.databricks.com/aws/en/genie-agents/concepts",
   "https://docs.databricks.com/aws/en/genie-agents/best-practices",
   "https://docs.databricks.com/aws/en/ai-search/ai-search",
   "https://docs.databricks.com/aws/en/ai-search/query-ai-search",
   "https://docs.databricks.com/aws/en/mlflow3/genai/eval-monitor/",
   "https://docs.databricks.com/aws/en/unity-gateway/"
  ]
 },
 {
  "id": "d-dwh-migration",
  "block": "design",
  "level": 3,
  "q": {
   "ru": "Кейс: перенести старый data warehouse с 3000 таблиц и 800 процедур. Как построишь проект?",
   "en": "Case: migrate an old data warehouse with 3,000 tables and 800 procedures. How do you run it?",
   "de": "Case: Ein altes Data Warehouse mit 3000 Tabellen und 800 Prozeduren migrieren. Wie gehst du vor?"
  },
  "short": {
   "ru": "Первое, что я делаю, — не переношу. По логам запросов смотрю, что реально читают. Часто половина таблиц никому не нужна, и это самая дешёвая миграция. Остальное делю по бизнес-темам, а не по слоям. Каждая волна приносит готовый отчёт, и пользователь видит пользу через два месяца, а не через два года. Код перевожу инструментом, но проверяю сам: главное — сверка цифр. Старое и новое работают рядом, потом старое выключаем. Дата выключения стоит в плане с первого дня, иначе клиент платит за две системы бесконечно.",
   "en": "The first thing I do is not migrate. I check the query logs to see what people really read. Often half the tables aren't used by anyone, and that's the cheapest migration there is. The rest I split by business topic, not by layer. Each wave delivers a finished report, so users see value in two months rather than two years. I convert code with a tool but check it myself; what counts is that the numbers reconcile. Old and new run side by side, then we switch the old one off. The switch-off date is in the plan from day one, or the customer pays for two systems forever.",
   "de": "Als Erstes migriere ich nicht. Ich schaue in die Query-Logs, was wirklich gelesen wird. Oft braucht die Hälfte der Tabellen niemand, und das ist die günstigste Migration. Den Rest teile ich nach Fachthemen, nicht nach Schichten. Jede Welle liefert einen fertigen Report, der Nutzen zeigt sich also nach zwei Monaten statt nach zwei Jahren. Code übersetze ich mit einem Werkzeug, prüfe ihn aber selbst; entscheidend ist, dass die Zahlen stimmen. Alt und neu laufen parallel, dann schalten wir das Alte ab. Das Abschaltdatum steht ab Tag eins im Plan, sonst zahlt der Kunde ewig für zwei Systeme."
  },
  "deep": {
   "ru": "<b>Вопросы:</b> почему уходят, когда кончается лицензия, что должно работать без перерыва. <b>Числа:</b> 3000 таблиц → допустим, 1200 живых → 8 волн по 150. Первая волна даёт скорость для честного прогноза. <b>Дизайн:</b> Genie Migrate для анализа и перевода SQL, Lakeflow Connect для данных, Federation для чтения того, что ещё не переехало. <b>Технические ловушки:</b> primary keys не проверяются, поэтому нужны тесты на дубли. Процедуры с транзакцией на несколько таблиц требуют catalog commits или другой логики. Типы decimal и сортировка строк отличаются. <b>Trade-off:</b> перенос «как есть» быстрее, но старые проблемы едут с вами. Я переношу логику как есть, а модель правлю там, где отчёт медленный. <b>Риск:</b> бизнес просит новое во время миграции. Нужна заморозка по волнам.",
   "en": "<b>Clarify:</b> why they're leaving, when the licence ends, what can't have downtime. <b>Numbers:</b> 3,000 tables, say 1,200 alive, 8 waves of 150. The first wave tells you the real pace for an honest forecast. <b>Design:</b> Genie Migrate to assess and convert SQL, Lakeflow Connect to move data, Federation to read what hasn't moved yet. <b>Technical traps:</b> primary keys aren't enforced, so you need duplicate tests. Procedures with a transaction across several tables need catalog commits or different logic. Decimal types and string ordering can differ. <b>Trade-off:</b> lift-and-shift is faster, but old problems come along. I move logic as it is and only remodel where a report is slow. <b>Risk:</b> the business asks for new features mid-migration, so freeze changes wave by wave.",
   "de": "<b>Klären:</b> Warum der Wechsel, wann endet die Lizenz, was darf nicht ausfallen? <b>Zahlen:</b> 3000 Tabellen, davon etwa 1200 lebendig, 8 Wellen zu je 150. Die erste Welle zeigt das echte Tempo für eine ehrliche Prognose. <b>Entwurf:</b> Genie Migrate für Analyse und SQL-Umwandlung, Lakeflow Connect für die Daten, Federation zum Lesen dessen, was noch nicht umgezogen ist. <b>Technische Fallen:</b> Primary Keys werden nicht erzwungen, also Tests auf Duplikate. Prozeduren mit Transaktionen über mehrere Tabellen brauchen Catalog Commits oder andere Logik. Decimal-Typen und String-Sortierung können abweichen. <b>Trade-off:</b> Eins-zu-eins ist schneller, nimmt aber alte Probleme mit. Ich übernehme Logik unverändert und modelliere nur um, wo ein Report langsam ist. <b>Risiko:</b> Das Business wünscht mitten in der Migration Neues, also Änderungen je Welle einfrieren."
  },
  "code": null,
  "traps": [
   {
    "ru": "Обещать срок до анализа логов.",
    "en": "Promising a date before analysing the logs.",
    "de": "Einen Termin zu nennen, bevor die Logs ausgewertet sind."
   },
   {
    "ru": "Не назначить дату выключения старой системы.",
    "en": "Not setting a switch-off date for the old system.",
    "de": "Kein Abschaltdatum für das Altsystem festzulegen."
   }
  ],
  "follow": [
   {
    "q": {
     "ru": "Цифры не сходятся, и виноват старый отчёт.",
     "en": "The numbers don't match, and the old report is the one that's wrong.",
     "de": "Die Zahlen weichen ab, und der alte Report ist falsch."
    },
    "a": {
     "ru": "Показываю владельцу один пример до строки. Он решает: исправить сейчас или повторить старую ошибку до конца миграции. Решение записываем.",
     "en": "I show the owner one example down to the row. They decide: fix it now, or reproduce the old error until the migration is over. We write the decision down.",
     "de": "Ich zeige der verantwortlichen Person ein Beispiel bis auf die Zeile. Sie entscheidet: jetzt korrigieren oder den alten Fehler bis Migrationsende übernehmen. Das halten wir fest."
    }
   }
  ],
  "lesson": "migr",
  "sources": [
   "https://docs.databricks.com/aws/en/migration/",
   "https://docs.databricks.com/aws/en/migration/warehouse-to-lakehouse",
   "https://docs.databricks.com/aws/en/migration/genie-migrate",
   "https://docs.databricks.com/aws/en/query-federation",
   "https://docs.databricks.com/aws/en/transactions",
   "https://docs.databricks.com/aws/en/transform/data-modeling"
  ]
 },
 {
  "id": "d-choice",
  "block": "design",
  "level": 2,
  "q": {
   "ru": "Клиент спрашивает: «Почему Databricks, а не наш cloud data warehouse?» Что ответишь?",
   "en": "The customer asks: \"Why Databricks and not our cloud data warehouse?\" What do you say?",
   "de": "Der Kunde fragt: „Warum Databricks und nicht unser Cloud Data Warehouse?“ Was sagst du?"
  },
  "short": {
   "ru": "Начинаю с вопроса: что вам сегодня мешает? Если у вас только SQL-отчёты, команда довольна и цена устраивает, я честно скажу: возможно, менять ничего не надо. Databricks силён, когда рядом живут разные задачи: большие pipelines, streaming, ML, агенты и отчёты на одних данных и с одними правами. Тогда исчезают копии между системами. Цена вопроса — новые навыки и дисциплина в инженерии. Я предлагаю не спорить, а взять один ваш больной процесс, запустить его за две-три недели и сравнить цену, время и работу людей.",
   "en": "I start with a question: what's holding you back today? If it's only SQL reports, the team is happy and the cost is fine, I'll say honestly that you may not need to change anything. Databricks is strong when different kinds of work live side by side: big pipelines, streaming, ML, agents and reports, on the same data and the same permissions. Then the copies between systems disappear. The price is new skills and engineering discipline. Rather than argue, I suggest taking one painful process of yours, running it for two or three weeks, and comparing cost, time and effort.",
   "de": "Ich beginne mit einer Frage: Was bremst euch heute? Sind es nur SQL-Reports, das Team ist zufrieden und der Preis passt, sage ich ehrlich: Vielleicht müsst ihr nichts ändern. Databricks ist stark, wenn verschiedene Aufgaben nebeneinander leben: große Pipelines, Streaming, ML, Agenten und Reports, auf denselben Daten und mit denselben Rechten. Dann entfallen die Kopien zwischen den Systemen. Der Preis sind neue Fähigkeiten und Disziplin im Engineering. Statt zu streiten, schlage ich vor, einen schmerzhaften Prozess zu nehmen, ihn zwei, drei Wochen laufen zu lassen und Kosten, Zeit und Aufwand zu vergleichen."
  },
  "deep": {
   "ru": "Хорошая структура: <b>нагрузка</b> (SQL, streaming, ML), <b>люди</b> (что умеет команда), <b>данные</b> (сколько копий и форматов), <b>цена</b> результата, а не часа, <b>риск</b> перехода. Технический факт в пользу lakehouse: таблицы лежат в открытом формате, и другие движки читают их через API. Оба мира можно совместить: warehouse остаётся для отчётов, а Databricks готовит данные. Это часто честный первый шаг. Плохих слов о конкуренте не говори: этот выбор когда-то сделал кто-то в этой комнате.",
   "en": "A good structure: <b>workload</b> (SQL, streaming, ML), <b>people</b> (what the team can do), <b>data</b> (how many copies and formats), <b>cost</b> per outcome rather than per hour, and the <b>risk</b> of switching. A technical point for the lakehouse: tables are stored in an open format, and other engines read them through APIs. You can also combine both, with the warehouse kept for reports and Databricks preparing the data. That's often an honest first step. Don't badmouth the competitor: someone in the room probably made that choice.",
   "de": "Eine gute Struktur: <b>Last</b> (SQL, Streaming, ML), <b>Menschen</b> (was kann das Team), <b>Daten</b> (wie viele Kopien und Formate), <b>Kosten</b> pro Ergebnis statt pro Stunde, <b>Risiko</b> des Wechsels. Ein technisches Argument fürs Lakehouse: Tabellen liegen in einem offenen Format, andere Engines lesen sie über APIs. Beides lässt sich kombinieren: Das Warehouse bleibt fürs Reporting, Databricks bereitet die Daten auf. Das ist oft ein ehrlicher erster Schritt. Nie schlecht über den Wettbewerber reden: Jemand im Raum hat ihn vermutlich ausgewählt."
  },
  "code": null,
  "traps": [
   {
    "ru": "Перечислить функции и объявить победителя.",
    "en": "Listing features and declaring a winner.",
    "de": "Funktionen aufzuzählen und einen Sieger zu küren."
   }
  ],
  "follow": [
   {
    "q": {
     "ru": "Клиент уже решил и не согласен с твоей рекомендацией.",
     "en": "The customer has already decided and disagrees with your advice.",
     "de": "Der Kunde hat sich schon entschieden und widerspricht deiner Empfehlung."
    },
    "a": {
     "ru": "Один раз ясно называю риск и цену, письменно. Потом помогаю сделать его решение хорошо. Если риск касается безопасности или закона, поднимаю вопрос выше.",
     "en": "I state the risk and cost clearly once, in writing. Then I help make their decision work. If it touches security or the law, I escalate.",
     "de": "Ich nenne Risiko und Kosten einmal klar und schriftlich. Dann helfe ich, die Entscheidung gut umzusetzen. Berührt es Sicherheit oder Recht, eskaliere ich."
    }
   }
  ],
  "lesson": "ice",
  "sources": [
   "https://docs.databricks.com/aws/en/getting-started/high-level-architecture",
   "https://docs.databricks.com/aws/en/tables/managed",
   "https://docs.databricks.com/aws/en/external-access",
   "https://docs.databricks.com/aws/en/iceberg",
   "https://docs.databricks.com/aws/en/migration/warehouse-to-lakehouse"
  ]
 },
 {
  "id": "c-intro",
  "block": "customer",
  "level": 1,
  "q": {
   "ru": "Расскажи о себе.",
   "en": "Tell me about yourself.",
   "de": "Erzähl etwas über dich."
  },
  "short": {
   "ru": "Шаблон на 90 секунд, заполни своими фактами. Я [роль] и последние [N] лет строю [что именно] для [тип клиентов]. Сильнее всего я в двух вещах: [тема 1] и [тема 2]. Недавний пример: у клиента было [проблема]. Я сделал [твоё действие], и в итоге [цифра: часы, деньги, ошибки]. Мне нравится работать рядом с клиентом: разобраться в задаче, выбрать простое решение и довести его до prod. Поэтому мне интересна эта роль: здесь [причина именно про эту работу]. С чего вам удобнее начать, с техники или с проекта?",
   "en": "A 90-second template; fill in your own facts. I'm a [role], and for the last [N] years I've been building [what exactly] for [type of customer]. I'm strongest in two things: [topic 1] and [topic 2]. A recent example: a customer had [problem]. I did [your action], and the result was [number: hours, money, errors]. I like working close to the customer: understanding the problem, picking a simple solution and getting it into production. That's why this role appeals to me: [a reason about this particular job]. Would you rather start with the technical side or with a project?",
   "de": "Eine Vorlage für 90 Sekunden, füll sie mit eigenen Fakten. Ich bin [Rolle] und baue seit [N] Jahren [was genau] für [Art von Kunden]. Am stärksten bin ich in zwei Dingen: [Thema 1] und [Thema 2]. Ein aktuelles Beispiel: Ein Kunde hatte [Problem]. Ich habe [dein Beitrag] gemacht, das Ergebnis war [Zahl: Stunden, Geld, Fehler]. Ich arbeite gern nah am Kunden: das Problem verstehen, eine einfache Lösung wählen und sie in Produktion bringen. Darum reizt mich diese Rolle: [Grund, der genau zu dieser Arbeit passt]. Womit wollen wir anfangen, mit der Technik oder einem Projekt?"
  },
  "deep": {
   "ru": "Порядок «настоящее → доказательство → почему здесь» работает лучше, чем хронология. Две темы, которые ты назвал, интервьюер спросит следующими. Выбирай те, где готов к трём вопросам вглубь. Последняя фраза передаёт ход собеседнику и показывает, что ты умеешь вести встречу. Запиши себя на телефон: если дольше 100 секунд, убери одно предложение, а не говори быстрее.",
   "en": "\"Present, proof, why here\" works better than a chronology. The two topics you name are what the interviewer will ask about next, so pick ones where you can survive three follow-ups. The last line hands over the floor and shows you can run a meeting. Record yourself on your phone: if it runs past 100 seconds, cut a sentence rather than talking faster.",
   "de": "„Gegenwart, Beleg, warum hier“ wirkt besser als eine Chronologie. Zu den zwei genannten Themen kommen die nächsten Fragen, also nimm solche, bei denen du drei Nachfragen überstehst. Der letzte Satz gibt das Wort zurück und zeigt, dass du ein Gespräch führen kannst. Nimm dich mit dem Handy auf: Dauert es länger als 100 Sekunden, streich einen Satz, statt schneller zu reden."
  },
  "code": null,
  "traps": [
   {
    "ru": "Начать с учёбы и дойти до сегодня через пять минут.",
    "en": "Starting with school and reaching today five minutes later.",
    "de": "Bei der Ausbildung anzufangen und nach fünf Minuten im Heute anzukommen."
   },
   {
    "ru": "Назвать тему, в которой ты слаб.",
    "en": "Naming a topic you're weak in.",
    "de": "Ein Thema zu nennen, in dem du schwach bist."
   }
  ],
  "follow": [
   {
    "q": {
     "ru": "Почему ты подходишь на архитектора, а не на инженера?",
     "en": "Why are you a fit for an architect role rather than an engineer role?",
     "de": "Warum passt du in eine Architektenrolle und nicht ins Engineering?"
    },
    "a": {
     "ru": "Покажи решение, где ты выбирал между вариантами и отвечал за последствия. Формула: [варианты], [критерий], [выбор], [что было через полгода].",
     "en": "Show a decision where you weighed options and lived with the outcome. Formula: [options], [criterion], [choice], [how it looked six months later].",
     "de": "Zeig eine Entscheidung, bei der du Optionen abgewogen und die Folgen getragen hast. Formel: [Optionen], [Kriterium], [Wahl], [Stand nach einem halben Jahr]."
    }
   }
  ],
  "lesson": null,
  "sources": [
   "https://www.databricks.com/sites/default/files/2025-04/field-engineering-careers-site-interview-prep-april-2025-002.pdf",
   "https://www.databricks.com/company/careers/interview-prep"
  ]
 },
 {
  "id": "c-failure",
  "block": "customer",
  "level": 2,
  "q": {
   "ru": "Расскажи о случае, когда ты ошибся.",
   "en": "Tell me about a time you made a mistake.",
   "de": "Erzähl von einem Fehler, den du gemacht hast."
  },
  "short": {
   "ru": "Шаблон, вставь свою историю. На проекте [какой] я решил [решение]. Я считал, что [моё допущение], и не проверил это. В итоге [последствие с цифрой]. Когда это стало видно, я сразу сказал [кому] и предложил [временное решение]. Потом я нашёл причину: [настоящая причина]. С тех пор я делаю иначе: [конкретная привычка]. Например, на следующем проекте это помогло [результат]. Дорогой урок, но теперь я проверяю такие допущения в первую неделю, а не в последнюю.",
   "en": "A template; put in your own story. On a project [which one], I decided to [decision]. I assumed [my assumption] and didn't check it. The result was [consequence, with a number]. As soon as it was clear, I told [whom] and suggested [workaround]. Then I found the real reason: [root cause]. Since then I do one thing differently: [specific habit]. On the next project it helped us [result]. It was an expensive lesson, but now I test assumptions like that in the first week, not in the last.",
   "de": "Eine Vorlage für deine eigene Geschichte. In einem Projekt [welches] habe ich entschieden, [Entscheidung]. Ich nahm an, dass [meine Annahme], und habe es nicht geprüft. Die Folge war [Konsequenz mit Zahl]. Als es klar war, habe ich sofort [wem] Bescheid gesagt und [Übergangslösung] vorgeschlagen. Dann fand ich die eigentliche Ursache: [Grund]. Seitdem mache ich eines anders: [konkrete Gewohnheit]. Im nächsten Projekt hat das geholfen: [Ergebnis]. Eine teure Lektion, aber heute prüfe ich solche Annahmen in der ersten Woche und nicht in der letzten."
  },
  "deep": {
   "ru": "Официальная страница карьеры Databricks говорит, что поведенческие вопросы просят реальные примеры и оценивают всех по одним критериям. Поэтому держи форму: ситуация, твоё действие, результат, вывод. Больше половины времени — твои действия. Говори «я», а не «мы», там, где решал ты. Ошибка должна быть настоящей, но не о честности и не о безопасности данных. Имена клиентов не называй.",
   "en": "The official Databricks careers page says behavioural questions ask for real examples and judge everyone on the same criteria. So keep to a shape: situation, your action, result, lesson. More than half of the time goes to what you did. Say \"I\", not \"we\", where the decision was yours. Pick a real mistake, but not one about honesty or data security. Don't name customers.",
   "de": "Laut offizieller Karriereseite von Databricks fragen Verhaltensinterviews nach echten Beispielen und bewerten alle nach denselben Kriterien. Halte also eine Form ein: Situation, dein Handeln, Ergebnis, Lehre. Mehr als die Hälfte der Zeit gehört deinem Handeln. Sag „ich“ statt „wir“, wo du entschieden hast. Der Fehler soll echt sein, aber nicht Ehrlichkeit oder Datensicherheit betreffen. Kundennamen lässt du weg."
  },
  "code": null,
  "traps": [
   {
    "ru": "«Я слишком большой перфекционист».",
    "en": "\"I'm too much of a perfectionist.\"",
    "de": "„Ich bin zu perfektionistisch.“"
   },
   {
    "ru": "Виноваты все, кроме тебя.",
    "en": "Everyone was to blame except you.",
    "de": "Schuld waren alle außer dir."
   }
  ],
  "follow": [
   {
    "q": {
     "ru": "Что ты сделал бы иначе сегодня?",
     "en": "What would you do differently today?",
     "de": "Was würdest du heute anders machen?"
    },
    "a": {
     "ru": "Назови одно действие и день, когда его сделал бы. «Проверил бы [допущение] на реальных данных в первую неделю».",
     "en": "Name one action and when you'd do it. \"I'd test [assumption] on real data in week one.\"",
     "de": "Nenn eine Handlung und den Zeitpunkt. „Ich würde [Annahme] in Woche eins an echten Daten prüfen.“"
    }
   }
  ],
  "lesson": null,
  "sources": [
   "https://www.databricks.com/company/careers/interview-prep"
  ]
 },
 {
  "id": "c-vague",
  "block": "customer",
  "level": 2,
  "q": {
   "ru": "Клиент говорит: «Нам нужен AI и современная платформа». Как ты ведёшь первую встречу?",
   "en": "The customer says: \"We need AI and a modern platform.\" How do you run the first meeting?",
   "de": "Der Kunde sagt: „Wir brauchen AI und eine moderne Plattform.“ Wie führst du das erste Gespräch?"
  },
  "short": {
   "ru": "Я не показываю слайды, я задаю вопросы. Какое решение вы принимаете сегодня медленно или вслепую? Кто его принимает? Во что это обходится? Что вы уже пробовали? Обычно через двадцать минут вместо «AI» появляется конкретная боль, например ручной отчёт на три дня. Потом повторяю услышанное своими словами и спрашиваю, верно ли я понял. В конце предлагаю один маленький шаг с датой и мерой успеха. Если AI там не нужен, я так и говорю. Доверие в этот момент дороже, чем продажа.",
   "en": "I don't show slides; I ask questions. Which decision do you make slowly or blindly today? Who makes it? What does that cost you? What have you tried already? Usually, after twenty minutes, \"AI\" has turned into a concrete pain, like a manual report that takes three days. Then I repeat what I heard in my own words and ask whether I got it right. At the end I suggest one small step with a date and a measure of success. If they don't need AI for it, I say so. Trust is worth more than the sale at that point.",
   "de": "Ich zeige keine Folien, ich stelle Fragen. Welche Entscheidung trefft ihr heute langsam oder blind? Wer trifft sie? Was kostet euch das? Was habt ihr schon versucht? Nach zwanzig Minuten ist aus „AI“ meist ein konkreter Schmerz geworden, etwa ein manueller Report, der drei Tage dauert. Dann gebe ich das Gehörte in eigenen Worten wieder und frage, ob es stimmt. Am Ende schlage ich einen kleinen Schritt mit Termin und Erfolgsmaß vor. Braucht es dafür keine AI, sage ich das. Vertrauen ist an dieser Stelle mehr wert als der Verkauf."
  },
  "deep": {
   "ru": "Набор вопросов, который подходит почти всегда: <b>цель</b> (что изменится через полгода), <b>люди</b> (кто пользуется и кто платит), <b>данные</b> (где лежат, кто владеет), <b>рамки</b> (срок, бюджет, закон), <b>сегодня</b> (как делают сейчас), <b>успех</b> (какая цифра докажет). В официальном гиде презентация устроена так же: сначала вопросы, потом решение. После встречи отправь полстраницы: что понял, что предлагаю, что открыто.",
   "en": "A set of questions that almost always works: <b>goal</b> (what's different in six months), <b>people</b> (who uses it and who pays), <b>data</b> (where it is and who owns it), <b>limits</b> (deadline, budget, regulation), <b>today</b> (how it's done now), <b>success</b> (which number proves it). The official guide describes the presentation round the same way: discovery first, then the solution. After the meeting, send half a page: what I understood, what I propose, what's open.",
   "de": "Diese Fragen passen fast immer: <b>Ziel</b> (was ist in sechs Monaten anders), <b>Menschen</b> (wer nutzt es, wer zahlt), <b>Daten</b> (wo liegen sie, wem gehören sie), <b>Rahmen</b> (Termin, Budget, Recht), <b>Heute</b> (wie läuft es jetzt), <b>Erfolg</b> (welche Zahl beweist ihn). Der offizielle Leitfaden beschreibt die Präsentationsrunde genauso: erst Fragen, dann Lösung. Nach dem Termin eine halbe Seite schicken: was ich verstanden habe, was ich vorschlage, was offen ist."
  },
  "code": null,
  "traps": [
   {
    "ru": "Начать demo на пятой минуте.",
    "en": "Starting a demo in minute five.",
    "de": "In Minute fünf mit einer Demo zu starten."
   }
  ],
  "follow": [
   {
    "q": {
     "ru": "Клиент хочет всё сразу.",
     "en": "The customer wants everything at once.",
     "de": "Der Kunde will alles auf einmal."
    },
    "a": {
     "ru": "Прошу расставить три задачи по порядку: что болит сильнее, если сделать только одну? Остальное записываю в план с датами.",
     "en": "I ask them to rank three items: if we could only do one, which hurts most? The rest goes into a plan with dates.",
     "de": "Ich lasse drei Punkte ordnen: Wenn nur einer ginge, welcher schmerzt am meisten? Der Rest kommt mit Terminen in den Plan."
    }
   }
  ],
  "lesson": null,
  "sources": [
   "https://www.databricks.com/sites/default/files/2025-04/field-engineering-careers-site-interview-prep-april-2025-002.pdf",
   "https://docs.databricks.com/aws/en/genie-agents/best-practices"
  ]
 },
 {
  "id": "c-exec",
  "block": "customer",
  "level": 1,
  "q": {
   "ru": "Объясни lakehouse директору без технических слов.",
   "en": "Explain the lakehouse to an executive without technical words.",
   "de": "Erklär das Lakehouse einer Geschäftsführerin ohne Fachbegriffe."
  },
  "short": {
   "ru": "Сегодня ваши данные лежат в разных местах, и у каждого отдела своя копия. Поэтому на совещании два отчёта показывают две цифры, и вы спорите о цифрах, а не о решении. Мы кладём всё в одно место. Там видно, откуда пришла каждая цифра и кто имеет право её видеть. Отчёты, прогнозы и AI берут данные оттуда же. Что это даёт вам: одна цифра выручки, отчёт к восьми утра вместо обеда и меньше ручной работы. Первый результат вы увидите через два месяца на одном отчёте. По нему и решите, идти ли дальше.",
   "en": "Today your data sits in different places, and every department has its own copy. So two reports show two numbers in the same meeting, and you argue about the numbers instead of the decision. We put everything in one place. There you can see where each number came from and who is allowed to see it. Reports, forecasts and AI all draw on the same source. What you get: one revenue figure, the report at eight instead of noon, and less manual work. You'll see the first result in two months, on one report. Then you decide whether to go on.",
   "de": "Heute liegen Ihre Daten an verschiedenen Orten, und jede Abteilung hat ihre eigene Kopie. Deshalb zeigen zwei Berichte im selben Meeting zwei Zahlen, und Sie streiten über Zahlen statt über die Entscheidung. Wir legen alles an einen Ort. Dort sieht man, woher jede Zahl kommt und wer sie sehen darf. Berichte, Prognosen und AI greifen auf dieselbe Quelle zu. Was Sie davon haben: eine Umsatzzahl, der Bericht um acht statt mittags und weniger Handarbeit. Das erste Ergebnis sehen Sie in zwei Monaten an einem Bericht. Danach entscheiden Sie, ob es weitergeht."
  },
  "deep": {
   "ru": "Приём: <b>боль → что меняется → польза → первый шаг</b>. Ни одного названия продукта. Проверка: если фразу поймёт человек из бухгалтерии, она годится. Инженеру ту же идею говори иначе: открытые файлы с транзакциями, один каталог прав, разные движки поверх. Интервьюеры часто просят обе версии подряд, чтобы увидеть, как ты меняешь язык. В немецком с директором уместно «Sie», поэтому в примере оно и стоит.",
   "en": "The pattern is <b>pain, change, benefit, first step</b>, with no product names at all. A test: if someone in accounting understands the sentence, it's good. For an engineer, say the same idea differently: open files with transactions, one catalog for permissions, several engines on top. Interviewers often ask for both versions back to back to see how you switch register.",
   "de": "Das Muster: <b>Schmerz, Veränderung, Nutzen, erster Schritt</b>, ganz ohne Produktnamen. Test: Versteht jemand aus der Buchhaltung den Satz, passt er. Für Engineers sagt man dieselbe Idee anders: offene Dateien mit Transaktionen, ein Katalog für Rechte, mehrere Engines darüber. Oft werden beide Versionen direkt nacheinander verlangt, um zu sehen, wie du die Sprache wechselst. Gegenüber der Geschäftsführung ist „Sie“ üblich, darum steht es im Beispiel."
  },
  "code": null,
  "traps": [
   {
    "ru": "Сказать «Delta», «Parquet» или «medallion» во втором предложении.",
    "en": "Saying \"Delta\", \"Parquet\" or \"medallion\" in the second sentence.",
    "de": "Im zweiten Satz „Delta“, „Parquet“ oder „Medallion“ zu sagen."
   }
  ],
  "follow": [
   {
    "q": {
     "ru": "Директор спрашивает: «А сколько это стоит?»",
     "en": "The executive asks: \"And what does it cost?\"",
     "de": "Die Geschäftsführerin fragt: „Und was kostet das?“"
    },
    "a": {
     "ru": "Называю диапазон для первого шага и что в него входит. Общую цену обещаю после первого отчёта, когда будут реальные измерения.",
     "en": "I give a range for the first step and say what's included. The total comes after the first report, when we have real measurements.",
     "de": "Ich nenne eine Spanne für den ersten Schritt und was darin steckt. Die Gesamtzahl folgt nach dem ersten Bericht, wenn es echte Messwerte gibt."
    }
   }
  ],
  "lesson": null,
  "sources": [
   "https://www.databricks.com/sites/default/files/2025-04/field-engineering-careers-site-interview-prep-april-2025-002.pdf",
   "https://docs.databricks.com/aws/en/getting-started/high-level-architecture",
   "https://docs.databricks.com/aws/en/lakehouse/medallion"
  ]
 },
 {
  "id": "c-deadline",
  "block": "customer",
  "level": 2,
  "q": {
   "ru": "Срок через неделю, а качество данных плохое. Что делаешь?",
   "en": "The deadline is in a week and the data quality is poor. What do you do?",
   "de": "Der Termin ist in einer Woche, die Datenqualität ist schlecht. Was tust du?"
  },
  "short": {
   "ru": "Я не выбираю молча за клиента. Сначала считаю размер беды: сколько строк, какие отчёты, какая ошибка в деньгах. «Плохое качество» — это не аргумент, а «у 4 % заказов нет региона» — аргумент. Потом даю три варианта. Выпустить в срок меньше, но верное. Выпустить всё с ясной пометкой. Или сдвинуть срок на две недели. Говорю, что выбрал бы сам и почему. Решает владелец бизнеса, и я записываю решение. Чего я не сделаю никогда — не промолчу о проблеме, которую вижу.",
   "en": "I don't quietly choose for the customer. First I measure the damage: how many rows, which reports, how big the error is in money. \"Poor quality\" isn't an argument; \"4% of orders have no region\" is. Then I offer three options. Ship less on time, but correct. Ship everything with a clear warning. Or move the date by two weeks. I say which one I'd pick and why. The business owner decides, and I write the decision down. The one thing I'll never do is keep quiet about a problem I can see.",
   "de": "Ich entscheide nicht stillschweigend für den Kunden. Zuerst messe ich den Schaden: wie viele Zeilen, welche Reports, wie groß der Fehler in Geld. „Schlechte Qualität“ ist kein Argument, „bei 4 % der Bestellungen fehlt die Region“ schon. Dann biete ich drei Wege an. Pünktlich weniger liefern, aber korrekt. Alles liefern, mit deutlichem Hinweis. Oder den Termin um zwei Wochen schieben. Ich sage, was ich nähme und warum. Entscheiden muss die fachlich verantwortliche Person, und ich halte es schriftlich fest. Eines tue ich nie: ein Problem verschweigen, das ich sehe."
  },
  "deep": {
   "ru": "Свою историю собери по шаблону: [срок и ставка], [что я измерил], [три варианта], [кто решил], [результат], [что изменили потом]. Техническая часть короткая: expectations показывают долю плохих строк, quarantine хранит их, отчёт получает пометку. После релиза назначь владельца проблемы у источника, иначе через месяц всё повторится. Интервьюер проверяет две вещи: говоришь ли ты плохие новости рано и умеешь ли считать цену.",
   "en": "Build your own story from this outline: [deadline and stakes], [what I measured], [three options], [who decided], [result], [what we changed afterwards]. The technical part is short: expectations show the share of bad rows, quarantine keeps them, the report carries a note. After the release, find an owner for the problem at the source, or it comes back in a month. The interviewer is checking two things: whether you bring bad news early, and whether you can put a price on it.",
   "de": "Bau deine Geschichte nach dieser Vorlage: [Termin und Einsatz], [was ich gemessen habe], [drei Optionen], [wer entschieden hat], [Ergebnis], [was danach geändert wurde]. Der technische Teil ist kurz: Expectations zeigen den Anteil schlechter Zeilen, die Quarantäne bewahrt sie auf, der Report trägt einen Hinweis. Nach dem Release braucht das Problem an der Quelle eine verantwortliche Person, sonst ist es in einem Monat zurück. Geprüft wird zweierlei: ob du schlechte Nachrichten früh bringst und ob du ihren Preis beziffern kannst."
  },
  "code": null,
  "traps": [
   {
    "ru": "«Я просто поработал все выходные».",
    "en": "\"I just worked all weekend.\"",
    "de": "„Ich habe einfach das Wochenende durchgearbeitet.“"
   }
  ],
  "follow": [
   {
    "q": {
     "ru": "Менеджер просит не говорить клиенту.",
     "en": "Your manager asks you not to tell the customer.",
     "de": "Dein Manager bittet dich, dem Kunden nichts zu sagen."
    },
    "a": {
     "ru": "Говорю, что неверные цифры всё равно всплывут, и тогда мы потеряем доверие. Предлагаю сказать вместе и сразу с планом.",
     "en": "I say the wrong numbers will surface anyway, and then we lose trust. I suggest we tell them together, with a plan in hand.",
     "de": "Ich sage, dass falsche Zahlen ohnehin auffallen und wir dann Vertrauen verlieren. Ich schlage vor, es gemeinsam zu sagen, gleich mit Plan."
    }
   }
  ],
  "lesson": null,
  "sources": [
   "https://www.databricks.com/company/careers/interview-prep",
   "https://docs.databricks.com/aws/en/ldp/expectations"
  ]
 },
 {
  "id": "c-weak-team",
  "block": "customer",
  "level": 2,
  "q": {
   "ru": "Команда клиента слабая и сопротивляется новому. Как передашь ей платформу?",
   "en": "The customer's team is inexperienced and resists the change. How do you hand the platform over?",
   "de": "Das Team des Kunden ist unerfahren und wehrt sich gegen das Neue. Wie übergibst du die Plattform?"
  },
  "short": {
   "ru": "Сопротивление обычно значит страх: «меня заменят» или «я буду выглядеть глупо». Поэтому сначала разговариваю с людьми по одному и спрашиваю, что у них болит сейчас. Потом решаю одну их проблему, а не свою. Дальше меняю роли постепенно. Первый pipeline делаю я, они смотрят. Второй делаем вместе. Третий делают они, я смотрю. Архитектуру держу проще, чем мог бы: лучше решение, которое они поддержат, чем красивое, которое умрёт после моего ухода. Мой успех — это когда мне перестали звонить.",
   "en": "Resistance usually means fear: \"I'll be replaced\" or \"I'll look stupid\". So I talk to people one to one first and ask what hurts today. Then I solve one of their problems, not one of mine. After that I shift the roles step by step. I build the first pipeline while they watch. We build the second together. They build the third while I watch. I keep the architecture simpler than I could, because a solution they can run beats a beautiful one that dies when I leave. I've succeeded when they stop calling me.",
   "de": "Widerstand bedeutet meist Angst: „Ich werde ersetzt“ oder „Ich stehe dumm da“. Darum rede ich zuerst einzeln mit den Leuten und frage, was heute wehtut. Dann löse ich eines ihrer Probleme, nicht meines. Danach verschiebe ich die Rollen schrittweise. Die erste Pipeline baue ich, sie schauen zu. Die zweite bauen wir zusammen. Die dritte bauen sie, ich schaue zu. Die Architektur halte ich einfacher, als ich könnte: Eine Lösung, die sie betreiben können, ist besser als eine schöne, die nach mir stirbt. Erfolg habe ich, wenn niemand mehr anruft."
  },
  "deep": {
   "ru": "Что оставляю после себя: один шаблон проекта, runbook на три самые частые аварии, список решений с причинами, именованный владелец каждой части. Проверяю передачу делом: команда сама чинит учебную аварию, пока я молчу. Шаблон для своей истории: [кто сопротивлялся и почему], [что я спросил], [маленькая победа], [как менялись роли], [что они делают сами сегодня].",
   "en": "What I leave behind: one project template, a runbook for the three most common failures, a list of decisions with reasons, a named owner for each part. I test the handover for real: the team fixes a staged incident while I keep quiet. An outline for your own story: [who resisted and why], [what I asked], [small win], [how roles shifted], [what they do on their own today].",
   "de": "Was ich hinterlasse: eine Projektvorlage, ein Runbook für die drei häufigsten Störungen, eine Liste der Entscheidungen mit Begründung, eine benannte Zuständigkeit je Teil. Die Übergabe teste ich praktisch: Das Team behebt eine gestellte Störung, während ich schweige. Vorlage für deine Geschichte: [wer sich wehrte und warum], [was ich gefragt habe], [kleiner Erfolg], [wie sich die Rollen verschoben], [was sie heute allein machen]."
  },
  "code": null,
  "traps": [
   {
    "ru": "Сказать «они не хотели учиться».",
    "en": "Saying \"they didn't want to learn\".",
    "de": "„Die wollten nicht lernen“ zu sagen."
   }
  ],
  "follow": [
   {
    "q": {
     "ru": "Один сильный скептик тормозит всех.",
     "en": "One strong sceptic is holding everyone back.",
     "de": "Ein starker Skeptiker bremst alle."
    },
    "a": {
     "ru": "Часто он знает систему лучше всех. Прошу его проверить мой дизайн и найти слабые места. Критик, которого услышали, становится владельцем.",
     "en": "They often know the system better than anyone. I ask them to review my design and find its weak spots. A critic who feels heard often becomes an owner.",
     "de": "Oft kennt diese Person das System am besten. Ich bitte sie, meinen Entwurf zu prüfen und Schwachstellen zu suchen. Wer sich gehört fühlt, übernimmt oft Verantwortung."
    }
   }
  ],
  "lesson": null,
  "sources": [
   "https://www.databricks.com/sites/default/files/2025-04/field-engineering-careers-site-interview-prep-april-2025-002.pdf",
   "https://docs.databricks.com/aws/en/developers/best-practices"
  ]
 },
 {
  "id": "mig-hms-uc",
  "block": "migration",
  "level": 3,
  "q": {
   "ru": "Как перевести workspace со старого Hive metastore на Unity Catalog без остановки?",
   "en": "How do you move a workspace from the old Hive metastore to Unity Catalog without downtime?",
   "de": "Wie bringst du einen Workspace vom alten Hive Metastore ohne Stillstand auf Unity Catalog?"
  },
  "short": {
   "ru": "Большим прыжком это не делают. Сначала опись: какие таблицы живые, где лежат файлы, какой код ходит к файлам по пути. Последнее ломается чаще всего. Потом группы на уровне account и новые каталоги. Затем иду волнами: таблицы, права, jobs, отчёты одной темы. Старое и новое какое-то время живут рядом, и это нормально. Для больших миграций беру UCX, для маленьких хватает <code>SYNC</code> и клонов. Перенести таблицы — это простая половина. Трудная — поменять код и не раздать всем права <code>ALL PRIVILEGES</code>, чтобы «просто заработало».",
   "en": "You don't do it in one big jump. First an inventory: which tables are alive, where the files sit, which code reads files by path. That last one breaks most often. Then account-level groups and new catalogs. After that I go in waves: the tables, permissions, jobs and reports of one topic. Old and new live side by side for a while, and that's fine. For larger migrations I use UCX; for small ones <code>SYNC</code> and clones are enough. Moving tables is the easy half. The hard half is changing the code, and not handing everyone <code>ALL PRIVILEGES</code> just to make it work.",
   "de": "Nicht in einem großen Sprung. Zuerst eine Inventur: Welche Tabellen leben, wo liegen die Dateien, welcher Code liest Dateien direkt über den Pfad? Letzteres bricht am häufigsten. Dann Gruppen auf Account-Ebene und neue Kataloge. Danach gehe ich in Wellen vor: Tabellen, Rechte, Jobs und Reports eines Themas. Alt und neu leben eine Weile nebeneinander, das ist in Ordnung. Für große Migrationen nehme ich UCX, für kleine reichen <code>SYNC</code> und Clones. Tabellen umzuziehen ist die leichte Hälfte. Schwer ist es, den Code zu ändern und nicht allen <code>ALL PRIVILEGES</code> zu geben, nur damit es läuft."
  },
  "deep": {
   "ru": "<b>Инструменты.</b> UCX оценивает workspace и ведёт группы, права, места хранения и таблицы; это проект Databricks Labs. <code>SYNC</code> регистрирует таблицу как external в Unity Catalog и не копирует данные; его можно запускать по расписанию, пока идёт переход. Managed tables в старом хранилище workspace (DBFS root) он не берёт. <code>CLONE</code> или CTAS создают managed table и копируют данные. <b>Другой путь:</b> Hive metastore federation. Старый metastore виден как каталог в Unity Catalog, и код переносят постепенно. <b>После переезда:</b> external table можно превратить в managed, чтобы получить автоматическое обслуживание. <b>Проверка:</b> число строк, суммы, права под тестовым пользователем каждой роли.",
   "en": "<b>Tools.</b> UCX assesses the workspace and handles groups, permissions, storage locations and tables; it's a Databricks Labs project. <code>SYNC</code> registers a table as external in Unity Catalog without copying data, and you can schedule it while the transition runs. It can't take managed tables stored in the old workspace storage (DBFS root). <code>CLONE</code> or CTAS create a managed table and copy the data. <b>Another route</b> is Hive metastore federation: the old metastore shows up as a catalog in Unity Catalog, and you move code gradually. <b>Afterwards</b>, an external table can be converted to managed, so you get automatic maintenance. <b>Check:</b> row counts, totals, and access with a test user for each role.",
   "de": "<b>Werkzeuge.</b> UCX bewertet den Workspace und kümmert sich um Gruppen, Rechte, Speicherorte und Tabellen; es ist ein Projekt der Databricks Labs. <code>SYNC</code> registriert eine Tabelle als External in Unity Catalog, ohne Daten zu kopieren, und lässt sich während des Übergangs planen. Managed Tables im alten Workspace-Speicher (DBFS Root) übernimmt es nicht. <code>CLONE</code> oder CTAS erzeugen eine Managed Table und kopieren die Daten. <b>Ein anderer Weg</b> ist Hive Metastore Federation: Der alte Metastore erscheint als Katalog in Unity Catalog, der Code zieht schrittweise um. <b>Danach</b> kann man eine External Table in eine Managed Table umwandeln und bekommt automatische Wartung. <b>Prüfen:</b> Zeilenzahl, Summen und Zugriff mit einem Testnutzer je Rolle."
  },
  "code": null,
  "traps": [
   {
    "ru": "Считать таблицы готовыми, хотя jobs всё ещё читают файлы по пути.",
    "en": "Calling the tables done while jobs still read files by path.",
    "de": "Tabellen für fertig zu erklären, während Jobs noch Dateien über Pfade lesen."
   }
  ],
  "follow": [
   {
    "q": {
     "ru": "Как откатиться, если волна не удалась?",
     "en": "How do you roll back a failed wave?",
     "de": "Wie machst du eine misslungene Welle rückgängig?"
    },
    "a": {
     "ru": "При <code>SYNC</code> данные не двигались, поэтому возвращаю jobs на старое имя таблицы. Имя каталога держу параметром, тогда это одна настройка.",
     "en": "With <code>SYNC</code> the data never moved, so I point the jobs back at the old table name. I keep the catalog name as a parameter, so it's a single setting.",
     "de": "Bei <code>SYNC</code> wurden keine Daten bewegt, also zeigen die Jobs wieder auf den alten Tabellennamen. Der Katalogname ist ein Parameter, damit ist das eine einzige Einstellung."
    }
   }
  ],
  "lesson": "migr",
  "sources": [
   "https://docs.databricks.com/aws/en/data-governance/unity-catalog/upgrade/",
   "https://docs.databricks.com/aws/en/data-governance/unity-catalog/migrate",
   "https://docs.databricks.com/aws/en/tables/convert-to-managed"
  ]
 },
 {
  "id": "mig-sql-code",
  "block": "migration",
  "level": 2,
  "q": {
   "ru": "Как переводишь сотни SQL-процедур и как доказываешь, что результат верный?",
   "en": "How do you convert hundreds of SQL procedures, and how do you prove the result is right?",
   "de": "Wie übersetzt du Hunderte SQL-Prozeduren und beweist, dass das Ergebnis stimmt?"
  },
  "short": {
   "ru": "Сортирую процедуры на три кучи. Простые переводит инструмент, человек только смотрит. Средние переводит инструмент, а человек правит. Сложные, с курсорами и временными таблицами, пишем заново, потому что построчная логика на Spark медленная. Доказательство всегда одно: старая и новая версия на одинаковом входе. Сравниваю число строк, суммы и разницу по ключам. Важно заморозить вход, иначе я сравниваю два разных дня. И ещё нужен порог, согласованный заранее: копейка из-за округления — это ошибка или нет?",
   "en": "I sort the procedures into three piles. Simple ones are converted by a tool and a person just reviews them. Medium ones are converted and then fixed by hand. The hard ones, with cursors and temp tables, we rewrite, because row-by-row logic is slow on Spark. The proof is always the same: old and new version on identical input. I compare row counts, totals and differences by key. The input has to be frozen, or I'm comparing two different days. And we need a tolerance agreed in advance: is one cent of rounding an error or not?",
   "de": "Ich sortiere die Prozeduren in drei Stapel. Einfache übersetzt ein Werkzeug, ein Mensch schaut nur drüber. Mittlere übersetzt das Werkzeug, ein Mensch bessert nach. Schwierige mit Cursorn und temporären Tabellen schreiben wir neu, weil zeilenweise Logik auf Spark langsam ist. Der Beweis ist immer gleich: alte und neue Version auf identischem Input. Ich vergleiche Zeilenzahl, Summen und Abweichungen je Schlüssel. Der Input muss eingefroren sein, sonst vergleiche ich zwei verschiedene Tage. Und es braucht eine vorab vereinbarte Toleranz: Ist ein Cent Rundung ein Fehler oder nicht?"
  },
  "deep": {
   "ru": "В миграции четыре шага: оценка, перевод кода, перенос данных, проверка данных. Genie Migrate закрывает оценку, перевод и проверку; данные переносит Lakeflow Connect. Проверка пока Beta и работает не для всех источников, поэтому свою сверку не отменяй. Человек видит старый и новый код рядом. <b>Где обычно расходятся цифры:</b> округление decimal, пустая строка против <code>NULL</code>, часовой пояс, сравнение строк по регистру, порядок при одинаковых ключах в <code>ROW_NUMBER</code>. <b>Приём:</b> <code>EXCEPT</code> в обе стороны на маленькой таблице, на большой — hash по ключу. <b>Оценка срока:</b> возьми по пять процедур из каждой кучи, измерь часы и умножь.",
   "en": "A migration has four steps: assessment, code conversion, data migration, data validation. Genie Migrate covers assessment, conversion and validation; Lakeflow Connect moves the data. Validation is still Beta and doesn't support every source, so keep your own reconciliation. Reviewers see old and new code side by side. <b>Where numbers usually differ:</b> decimal rounding, empty string versus <code>NULL</code>, time zones, case-sensitive comparison, and ties in <code>ROW_NUMBER</code>. <b>A handy trick:</b> <code>EXCEPT</code> in both directions on a small table, and a hash per key on a large one. <b>Estimating:</b> take five procedures from each pile, measure the hours and multiply.",
   "de": "Eine Migration hat vier Schritte: Bewertung, Code-Umwandlung, Datenmigration, Datenprüfung. Genie Migrate deckt Bewertung, Umwandlung und Prüfung ab; die Daten bewegt Lakeflow Connect. Die Prüfung ist noch Beta und unterstützt nicht jede Quelle, der eigene Abgleich bleibt also Pflicht. Beim Review stehen alter und neuer Code nebeneinander. <b>Wo Zahlen meist abweichen:</b> Decimal-Rundung, leerer String statt <code>NULL</code>, Zeitzone, Groß- und Kleinschreibung beim Vergleich, Gleichstände in <code>ROW_NUMBER</code>. <b>Praktisch:</b> <code>EXCEPT</code> in beide Richtungen bei kleinen Tabellen, ein Hash je Schlüssel bei großen. <b>Schätzung:</b> fünf Prozeduren aus jedem Stapel nehmen, Stunden messen, hochrechnen."
  },
  "code": null,
  "traps": [
   {
    "ru": "Проверить только число строк.",
    "en": "Checking row counts only.",
    "de": "Nur die Zeilenzahl zu prüfen."
   }
  ],
  "follow": [
   {
    "q": {
     "ru": "Стоит ли менять модель данных при переезде?",
     "en": "Should you remodel the data during the move?",
     "de": "Sollte man beim Umzug das Datenmodell ändern?"
    },
    "a": {
     "ru": "Обычно нет: тогда нельзя сравнить со старым. Сначала переношу и сверяю. Потом меняю то, что реально медленно.",
     "en": "Usually not, because then you can't compare with the old system. Move and reconcile first, then change what's really slow.",
     "de": "Meist nicht, sonst fehlt der Vergleich mit dem Altsystem. Erst umziehen und abgleichen, dann ändern, was wirklich langsam ist."
    }
   }
  ],
  "lesson": "migr",
  "sources": [
   "https://docs.databricks.com/aws/en/migration/genie-migrate",
   "https://docs.databricks.com/aws/en/migration/warehouse-to-lakehouse",
   "https://docs.databricks.com/aws/en/migration/spark"
  ]
 },
 {
  "id": "ai-rag-rights",
  "block": "genai",
  "level": 3,
  "q": {
   "ru": "RAG-чат по документам: как не показать человеку чужой документ и почему ответы плохие?",
   "en": "A RAG chat over documents: how do you stop people seeing the wrong document, and why are answers poor?",
   "de": "Ein RAG-Chat über Dokumente: Wie verhinderst du fremde Einblicke, und warum sind Antworten schlecht?"
  },
  "short": {
   "ru": "Права проверяю до модели, а не в prompt. Если текст попал в контекст, считай, что человек его увидел. Поэтому у каждого куска документа есть колонка с группой, и приложение добавляет фильтр по группам пользователя. Теперь качество. Когда ответ плохой, я сначала смотрю, что нашёл поиск. Если нужного куска нет в найденном, менять модель бесполезно. Чаще виноваты разбивка на куски, старые версии документов или точные коды, которые поиск по смыслу не ловит. Тогда помогает hybrid search. И только потом я трогаю prompt.",
   "en": "I check permissions before the model, never in the prompt. Once text is in the context, assume the person has seen it. So every chunk has a column with its group, and the application adds a filter for the user's groups. Now quality. When an answer is poor, I first look at what the search returned. If the right chunk isn't there, swapping the model is pointless. It's usually the chunking, outdated document versions, or exact codes that semantic search misses. Hybrid search helps with those. Only then do I touch the prompt.",
   "de": "Rechte prüfe ich vor dem Modell, nie im Prompt. Sobald ein Text im Kontext steht, hat die Person ihn praktisch gesehen. Darum hat jeder Textabschnitt eine Spalte mit der Gruppe, und die Anwendung filtert nach den Gruppen der Person. Nun zur Qualität. Ist eine Antwort schlecht, schaue ich zuerst, was die Suche gefunden hat. Fehlt dort der richtige Abschnitt, hilft kein anderes Modell. Meist liegt es am Chunking, an alten Dokumentversionen oder an exakten Codes, die die semantische Suche verpasst. Dagegen hilft Hybrid Search. Erst danach fasse ich den Prompt an."
  },
  "deep": {
   "ru": "<b>Поток:</b> документы → текст → куски → Delta table → delta sync index → поиск → модель. Удалил документ в таблице, и после синхронизации он уйдёт из index. <b>Hybrid search</b> соединяет поиск по смыслу и по словам (BM25). <b>Ловушка с фильтром:</b> на storage-optimized endpoint поиск сначала берёт кандидатов, а потом фильтрует. При узком фильтре результат может быть пустым, хотя документ есть. Тогда бери standard endpoint или отдельный index для закрытой группы. <b>Меряй отдельно:</b> нашёл ли поиск нужный кусок и верен ли ответ по этому куску.",
   "en": "<b>Flow:</b> documents, text, chunks, a Delta table, a delta sync index, search, model. Delete a document from the table and it leaves the index after the next sync. <b>Hybrid search</b> combines search by meaning and by keyword (BM25). <b>A filter trap:</b> on a storage-optimized endpoint, search fetches candidates first and filters afterwards. With a narrow filter you can get nothing back even though the document exists. Then use a standard endpoint, or a separate index for the restricted group. <b>Measure two things separately:</b> did search find the right chunk, and is the answer correct given that chunk?",
   "de": "<b>Ablauf:</b> Dokumente, Text, Chunks, Delta Table, Delta Sync Index, Suche, Modell. Löscht man ein Dokument in der Tabelle, verschwindet es nach dem nächsten Sync aus dem Index. <b>Hybrid Search</b> verbindet Suche nach Bedeutung und nach Wörtern (BM25). <b>Falle beim Filtern:</b> Auf einem storage-optimized Endpoint holt die Suche erst Kandidaten und filtert danach. Bei engem Filter kommt eventuell nichts zurück, obwohl das Dokument existiert. Dann hilft ein Standard Endpoint oder ein eigener Index für die geschützte Gruppe. <b>Getrennt messen:</b> Hat die Suche den richtigen Abschnitt gefunden, und stimmt die Antwort zu diesem Abschnitt?"
  },
  "code": null,
  "traps": [
   {
    "ru": "Написать в prompt «не показывай секретное».",
    "en": "Writing \"don't reveal secrets\" in the prompt.",
    "de": "„Verrate nichts Geheimes“ in den Prompt zu schreiben."
   }
  ],
  "follow": [
   {
    "q": {
     "ru": "Вопрос «сколько заказов в марте?» RAG отвечает неверно.",
     "en": "RAG gets \"how many orders in March?\" wrong.",
     "de": "RAG beantwortet „Wie viele Bestellungen im März?“ falsch."
    },
    "a": {
     "ru": "Это вопрос к таблице, а не к тексту. Даю агенту SQL-инструмент или Genie Agent, и считает база.",
     "en": "That's a question for a table, not for text. I give the agent a SQL tool or a Genie Agent and let the database count.",
     "de": "Das ist eine Frage an eine Tabelle, nicht an Text. Der Agent bekommt ein SQL-Werkzeug oder einen Genie Agent, dann zählt die Datenbank."
    }
   }
  ],
  "lesson": "aifn",
  "sources": [
   "https://docs.databricks.com/aws/en/ai-search/ai-search",
   "https://docs.databricks.com/aws/en/ai-search/query-ai-search",
   "https://docs.databricks.com/aws/en/ai-search/retrieval-quality",
   "https://docs.databricks.com/aws/en/ai-search/create-ai-search"
  ]
 },
 {
  "id": "ai-gateway",
  "block": "genai",
  "level": 2,
  "q": {
   "ru": "Десять команд зовут LLM напрямую. Как вернуть контроль над ценой и безопасностью?",
   "en": "Ten teams call LLMs directly. How do you regain control of cost and security?",
   "de": "Zehn Teams rufen LLMs direkt auf. Wie gewinnst du Kontrolle über Kosten und Sicherheit zurück?"
  },
  "short": {
   "ru": "Запрещать я не стану: люди просто уйдут в личные аккаунты. Я делаю одну удобную дверь. Все запросы идут через Unity Gateway, ключи провайдеров лежат там, а не в коде команд. Тогда видно, кто, какую модель и на сколько использует. Дальше ставлю лимит запросов и бюджет на команду. Потом смотрю на расход: часто дорогая модель делает простую работу, и там хватит маленькой. Цена в том, что появляется ещё одна общая точка. За неё кто-то должен отвечать, и лимиты должны меняться за час, а не за месяц.",
   "en": "I wouldn't ban it, because people would just move to personal accounts. I build one convenient door. All requests go through Unity Gateway, and provider keys live there instead of in each team's code. Then we can see who uses which model and what it costs. Next I set rate limits and a budget per team. Then I look at the spend: often an expensive model is doing simple work that a small one could handle. The trade-off is one more shared component. Someone has to own it, and changing a limit should take an hour, not a month.",
   "de": "Verbieten würde ich es nicht, sonst weichen alle auf private Accounts aus. Ich baue eine bequeme Tür. Alle Anfragen laufen über Unity Gateway, die Schlüssel der Anbieter liegen dort und nicht im Code der Teams. Dann sieht man, wer welches Modell nutzt und was es kostet. Danach setze ich Rate Limits und ein Budget je Team. Dann schaue ich auf die Ausgaben: Oft macht ein teures Modell einfache Arbeit, für die ein kleines reicht. Der Preis ist ein weiterer gemeinsamer Baustein. Jemand muss ihn verantworten, und ein Limit muss sich in einer Stunde ändern lassen, nicht in einem Monat."
  },
  "deep": {
   "ru": "Unity Gateway управляет моделями и MCP services из одного места: права Unity Catalog, лимиты, бюджеты, учёт использования. Budget может не только предупредить, но и заблокировать. Service policies проверяют содержимое запроса и ответа, но это Beta: для жёстких требований держи второй контроль. <b>Порядок внедрения:</b> 1) сначала только учёт, без лимитов; 2) две недели данных; 3) лимиты чуть выше обычного расхода; 4) закрыть прямой выход к провайдерам в сети. Без четвёртого шага дверь можно обойти. <b>Prod отдельно:</b> эксперимент не должен съесть лимит рабочего приложения.",
   "en": "Unity Gateway governs models and MCP services from one place: Unity Catalog permissions, limits, budgets, usage tracking. A budget can block, not just warn. Service policies check request and response content, but they're Beta, so keep a second control for strict requirements. <b>Rollout order:</b> 1) tracking only, no limits; 2) two weeks of data; 3) limits slightly above normal use; 4) close direct network access to providers. Without step four, people can walk around the door. <b>Keep production separate:</b> an experiment mustn't eat the limit of a live application.",
   "de": "Unity Gateway steuert Modelle und MCP Services zentral: Rechte aus Unity Catalog, Limits, Budgets, Nutzungsdaten. Ein Budget kann nicht nur warnen, sondern auch sperren. Service Policies prüfen den Inhalt von Anfrage und Antwort, sind aber Beta; bei strengen Vorgaben bleibt eine zweite Kontrolle nötig. <b>Einführung:</b> 1) nur messen, ohne Limits; 2) zwei Wochen Daten sammeln; 3) Limits knapp über dem Normalverbrauch; 4) direkten Netzzugang zu den Anbietern schließen. Ohne Schritt vier geht man an der Tür vorbei. <b>Prod trennen:</b> Ein Experiment darf nicht das Limit einer Live-Anwendung aufbrauchen."
  },
  "code": null,
  "traps": [
   {
    "ru": "Поставить лимиты до того, как измерил расход.",
    "en": "Setting limits before measuring usage.",
    "de": "Limits zu setzen, bevor der Verbrauch gemessen ist."
   }
  ],
  "follow": [
   {
    "q": {
     "ru": "Клиент боится, что провайдер увидит персональные данные.",
     "en": "The customer fears the provider will see personal data.",
     "de": "Der Kunde fürchtet, dass der Anbieter personenbezogene Daten sieht."
    },
    "a": {
     "ru": "Лучшее решение — не посылать их. Маскирую до вызова и прошу юристов проверить договор и регион обработки.",
     "en": "The best fix is not to send them. I mask before the call, and ask legal to check the contract and the processing region.",
     "de": "Am besten schickt man sie gar nicht erst. Ich maskiere vor dem Aufruf und lasse Vertrag und Verarbeitungsregion rechtlich prüfen."
    }
   }
  ],
  "lesson": "aifn",
  "sources": [
   "https://docs.databricks.com/aws/en/unity-gateway/",
   "https://docs.databricks.com/aws/en/ai-gateway/ai-governance",
   "https://docs.databricks.com/aws/en/ai-gateway/model-provider-services",
   "https://docs.databricks.com/aws/en/admin/account-settings/budgets"
  ]
 },
 {
  "id": "ai-eval",
  "block": "genai",
  "level": 2,
  "q": {
   "ru": "Как доказать, что агент готов к prod, и как заметить, что он стал хуже?",
   "en": "How do you prove an agent is ready for production, and notice when it gets worse?",
   "de": "Wie belegst du, dass ein Agent reif für Prod ist, und merkst, wenn er schlechter wird?"
  },
  "short": {
   "ru": "«Я попробовал, вроде хорошо» — это не доказательство. Я собираю набор настоящих вопросов с верными ответами, для начала хватит пятидесяти. На нём считаю несколько оценок: верно ли, есть ли опора в источнике, безопасно ли. Любая смена prompt или модели проходит этот тест, как обычный код. Потом в prod те же оценки идут на части живого трафика. Плохие ответы попадают обратно в набор. Судья-модель удобна, но тоже ошибается. Поэтому раз в неделю человек проверяет двадцать её решений.",
   "en": "\"I tried it and it seemed fine\" isn't proof. I collect a set of real questions with correct answers; fifty is enough to start. I score a few things on it: is it correct, is it grounded in the source, is it safe. Every prompt or model change has to pass that test, just like code. In production the same scorers run on a sample of live traffic, and bad answers go back into the set. An LLM judge is convenient, but it makes mistakes too. So once a week a person checks twenty of its verdicts.",
   "de": "„Ich habe es probiert, sah gut aus“ ist kein Beleg. Ich sammle echte Fragen mit richtigen Antworten, fünfzig reichen zum Start. Darauf messe ich einige Dinge: Stimmt die Antwort, stützt sie sich auf die Quelle, ist sie sicher? Jede Änderung an Prompt oder Modell muss diesen Test bestehen, wie normaler Code. In Prod laufen dieselben Scorer auf einem Teil des Live-Traffics, schlechte Antworten wandern zurück in den Testsatz. Ein LLM als Judge ist praktisch, irrt aber auch. Darum prüft einmal pro Woche ein Mensch zwanzig seiner Urteile."
  },
  "deep": {
   "ru": "MLflow Tracing записывает каждый шаг агента: вход, выход, время, tokens. Без trace ты видишь плохой ответ, но не видишь, какой шаг виноват. <code>mlflow.genai.evaluate()</code> запускает scorers: готовые LLM judges и свои проверки кодом. Где можно проверить кодом, проверяй кодом: это дешевле и всегда одинаково. <b>Порог</b> называет бизнес, и он зависит от цены ошибки: совет по обеду и совет по договору — разные вещи. <b>Следи в prod:</b> доля «не знаю», жалобы, время ответа, цена ответа.",
   "en": "MLflow Tracing records every agent step: input, output, latency, tokens. Without a trace you see a bad answer but not which step caused it. <code>mlflow.genai.evaluate()</code> runs scorers: built-in LLM judges and your own code checks. If code can check it, use code; it's cheaper and always consistent. <b>The threshold</b> comes from the business and depends on the cost of an error: lunch advice and contract advice aren't the same. <b>Watch in production:</b> share of \"I don't know\", complaints, response time, cost per answer.",
   "de": "MLflow Tracing zeichnet jeden Schritt des Agenten auf: Eingabe, Ausgabe, Dauer, Tokens. Ohne Trace sieht man die schlechte Antwort, aber nicht den schuldigen Schritt. <code>mlflow.genai.evaluate()</code> startet Scorer: fertige LLM Judges und eigene Prüfungen im Code. Was Code prüfen kann, soll Code prüfen, das ist günstiger und immer gleich. <b>Die Schwelle</b> nennt das Business, und sie hängt vom Preis eines Fehlers ab: Ein Essenstipp ist keine Vertragsauskunft. <b>In Prod beobachten:</b> Anteil „weiß ich nicht“, Beschwerden, Antwortzeit, Kosten pro Antwort."
  },
  "code": null,
  "traps": [
   {
    "ru": "Тестовый набор придумал разработчик, а не пользователи.",
    "en": "A test set invented by the developer, not by users.",
    "de": "Ein Testsatz, den sich Entwickler statt Nutzer ausgedacht haben."
   }
  ],
  "follow": [
   {
    "q": {
     "ru": "Оценка упала с 90 до 82 %. Первый шаг?",
     "en": "The score drops from 90% to 82%. First step?",
     "de": "Der Wert fällt von 90 auf 82 %. Erster Schritt?"
    },
    "a": {
     "ru": "Смотрю, какие именно вопросы упали и что менялось: prompt, модель, документы. Потом открываю traces трёх худших ответов.",
     "en": "I look at which questions failed and what changed: prompt, model or documents. Then I open the traces of the three worst answers.",
     "de": "Ich schaue, welche Fragen gekippt sind und was sich geändert hat: Prompt, Modell oder Dokumente. Dann öffne ich die Traces der drei schlechtesten Antworten."
    }
   }
  ],
  "lesson": "aifn",
  "sources": [
   "https://docs.databricks.com/aws/en/mlflow3/genai/eval-monitor/",
   "https://docs.databricks.com/aws/en/mlflow3/genai/agent-observability-and-quality",
   "https://mlflow.org/docs/latest/genai/tracing/"
  ]
 },
 {
  "id": "ai-genie-agent",
  "block": "genai",
  "level": 2,
  "q": {
   "ru": "Когда хватит Genie Agent, а когда писать своего агента?",
   "en": "When is a Genie Agent enough, and when do you write your own agent?",
   "de": "Wann reicht ein Genie Agent, und wann schreibst du einen eigenen?"
  },
  "short": {
   "ru": "Genie Agent беру, когда люди задают вопросы, а ответ лежит в данных. Он готов быстро, код не нужен, и он видит только то, что разрешено самому пользователю. Свой агент нужен, когда надо действовать: создать заявку, пройти пять шагов, спросить внешнюю систему, встроиться в приложение. Но тогда на мне код, тесты, поддержка и безопасность каждого действия. Я начинаю с Genie и смотрю, на каких вопросах он не справился. Часто причина не в нём, а в плохих названиях колонок и в трёх разных определениях выручки.",
   "en": "I choose a Genie Agent when people ask questions and the answer is in the data. It's quick to set up, needs no code, and only sees what the user is allowed to see. I need a custom agent when it has to act: open a ticket, work through five steps, call an external system, live inside an application. But then I own the code, the tests, the support and the safety of every action. I start with Genie and look at which questions it fails. Often the problem isn't Genie but poor column names and three definitions of revenue.",
   "de": "Einen Genie Agent nehme ich, wenn Leute Fragen stellen und die Antwort in den Daten liegt. Er steht schnell, braucht keinen Code und sieht nur, was die Person selbst sehen darf. Einen eigenen Agenten brauche ich, wenn er handeln soll: ein Ticket anlegen, fünf Schritte abarbeiten, ein externes System fragen, in einer Anwendung stecken. Dann gehören mir aber Code, Tests, Support und die Sicherheit jeder Aktion. Ich beginne mit Genie und schaue, woran er scheitert. Oft liegt es nicht an ihm, sondern an schlechten Spaltennamen und drei Definitionen von Umsatz."
  },
  "deep": {
   "ru": "<b>Genie Agent хорошо настроен,</b> если в нём мало таблиц (старт до пяти, предел 50), описания колонок, SQL-выражения для показателей и примеры запросов. Длинный текст инструкций помогает хуже. Benchmarks проверяют ответы. Запросы, которые он пишет, только читают данные. <b>Свой агент</b> запускают на Databricks Apps, инструменты дают через MCP: SQL, Genie, функции. Права на инструмент даёт Unity Catalog. Знай перемену: Knowledge Assistant и Supervisor Agent теперь legacy. <b>Правило безопасности:</b> действие, которое нельзя отменить, подтверждает человек.",
   "en": "<b>A well-built Genie Agent</b> has few tables (start with up to five, limit 50), column descriptions, SQL expressions for the metrics and example queries. Long text instructions help less. Benchmarks check its answers. The queries it writes are read-only. <b>A custom agent</b> runs on Databricks Apps and gets its tools through MCP: SQL, Genie, functions. Unity Catalog controls access to the tools. Know what changed: Knowledge Assistant and Supervisor Agent are now legacy. <b>A safety rule:</b> a person confirms anything that can't be undone.",
   "de": "<b>Ein guter Genie Agent</b> hat wenige Tabellen (Start mit bis zu fünf, Grenze 50), Spaltenbeschreibungen, SQL-Ausdrücke für Kennzahlen und Beispielabfragen. Lange Textanweisungen helfen weniger. Benchmarks prüfen die Antworten. Die erzeugten Abfragen lesen nur. <b>Ein eigener Agent</b> läuft auf Databricks Apps und bekommt Werkzeuge über MCP: SQL, Genie, Funktionen. Den Zugriff darauf regelt Unity Catalog. Wichtig zu wissen: Knowledge Assistant und Supervisor Agent sind inzwischen Legacy. <b>Sicherheitsregel:</b> Was sich nicht rückgängig machen lässt, bestätigt ein Mensch."
  },
  "code": null,
  "traps": [
   {
    "ru": "Подключить 40 таблиц сразу, «чтобы знал всё».",
    "en": "Adding 40 tables at once \"so it knows everything\".",
    "de": "Gleich 40 Tabellen anzuschließen, „damit er alles weiß“."
   }
  ],
  "follow": [
   {
    "q": {
     "ru": "Два человека получили разные цифры на один вопрос.",
     "en": "Two people get different numbers for the same question.",
     "de": "Zwei Leute bekommen auf dieselbe Frage verschiedene Zahlen."
    },
    "a": {
     "ru": "Сначала сверяю права: row filter даёт разные строки. Потом смотрю SQL. Если дело в определении, выношу его в metric view.",
     "en": "First I check permissions, since a row filter returns different rows. Then I read the SQL. If it's the definition, I move it into a metric view.",
     "de": "Zuerst prüfe ich die Rechte, denn ein Row Filter liefert andere Zeilen. Dann lese ich das SQL. Liegt es an der Definition, kommt sie in eine Metric View."
    }
   }
  ],
  "lesson": "aifn",
  "sources": [
   "https://docs.databricks.com/aws/en/genie-agents/best-practices",
   "https://docs.databricks.com/aws/en/genie-agents/concepts",
   "https://docs.databricks.com/aws/en/agents/concepts/",
   "https://docs.databricks.com/aws/en/agents/mcp-tools/",
   "https://docs.databricks.com/aws/en/agents/deploy"
  ]
 },
 {
  "id": "ml-lifecycle",
  "block": "ml",
  "level": 2,
  "q": {
   "ru": "Как модель попадает из notebook в prod и как её вернуть назад?",
   "en": "How does a model get from a notebook to production, and how do you roll it back?",
   "de": "Wie kommt ein Modell vom Notebook in Prod, und wie machst du es rückgängig?"
  },
  "short": {
   "ru": "Я переношу код, а не файл модели. Код обучения проходит Git, review и тесты, а потом обучается в prod на prod-данных. Новая версия регистрируется в Unity Catalog и получает имя Challenger. Дальше сравнение с действующей моделью, Champion, на одних данных. Если новая лучше, я переставляю alias. Приложение просит «Champion» и не знает номера версии. Поэтому для batch откат — это вернуть alias на старую версию, без нового deploy. Serving endpoint надо отдельно переключить на старую версию. Самое слабое место здесь — люди: кто решает, что модель «лучше», и по какой цифре.",
   "en": "I move the code, not the model file. Training code goes through Git, review and tests, and then trains in production on production data. The new version is registered in Unity Catalog and gets the alias Challenger. Then I compare it with the current model, Champion, on the same data. If it's better, I move the alias. The application asks for \"Champion\" and never knows the version number. So for batch, a rollback means pointing the alias at the old version, with no new deployment. A serving endpoint has to be switched back separately. The weakest spot is people: who decides that a model is \"better\", and on which number?",
   "de": "Ich bringe den Code nach Prod, nicht die Modelldatei. Der Trainingscode geht durch Git, Review und Tests und trainiert dann in Prod auf Prod-Daten. Die neue Version wird in Unity Catalog registriert und bekommt den Alias Challenger. Dann vergleiche ich sie auf denselben Daten mit dem aktuellen Modell, dem Champion. Ist sie besser, setze ich den Alias um. Die Anwendung fragt nach „Champion“ und kennt keine Versionsnummer. Bei Batch heißt zurück also: Alias wieder auf die alte Version, ohne neues Deployment. Einen Serving Endpoint muss man eigens zurückstellen. Die Schwachstelle sind Menschen: Wer entscheidet anhand welcher Zahl, dass ein Modell „besser“ ist?"
  },
  "deep": {
   "ru": "Почему код: модель, обученную на dev-данных, нельзя честно повторить, а prod-данные в dev часто запрещены. Исключение: обучение очень дорогое, тогда переносят саму модель. <b>Что хранит MLflow:</b> параметры, метрики, версию данных и кода, поэтому модель можно объяснить через год. <b>Endpoint и alias — разное:</b> batch job берёт alias при каждом запуске, а serving endpoint надо обновить на новую версию; обновление идёт без простоя. <b>После релиза:</b> следи за входными данными и бизнес-метрикой, а не только за точностью: верные ответы часто приходят через недели.",
   "en": "Why code: a model trained on dev data can't be honestly reproduced, and production data often isn't allowed in dev. The exception is very expensive training, where you move the model itself. <b>What MLflow keeps:</b> parameters, metrics, data and code versions, so you can still explain the model a year later. <b>An alias and an endpoint are different things:</b> a batch job resolves the alias on every run, while a serving endpoint has to be updated to the new version, which happens without downtime. <b>After release:</b> watch the input data and a business metric, not only accuracy, because true labels often arrive weeks later.",
   "de": "Warum Code: Ein auf Dev-Daten trainiertes Modell lässt sich nicht ehrlich reproduzieren, und Prod-Daten sind in Dev oft verboten. Ausnahme ist sehr teures Training, dann wandert das Modell selbst. <b>Was MLflow speichert:</b> Parameter, Metriken, Daten- und Codeversion, damit man das Modell auch nach einem Jahr erklären kann. <b>Alias und Endpoint sind verschieden:</b> Ein Batch-Job löst den Alias bei jedem Lauf auf, ein Serving Endpoint muss auf die neue Version aktualisiert werden, und zwar ohne Ausfall. <b>Nach dem Release:</b> Eingangsdaten und eine Geschäftskennzahl beobachten, nicht nur die Genauigkeit, denn echte Labels kommen oft erst Wochen später."
  },
  "code": null,
  "traps": [
   {
    "ru": "Записать номер версии модели в код приложения.",
    "en": "Hard-coding the model version in the application.",
    "de": "Die Modellversion fest in die Anwendung zu schreiben."
   }
  ],
  "follow": [
   {
    "q": {
     "ru": "Когда переобучать?",
     "en": "When do you retrain?",
     "de": "Wann trainierst du neu?"
    },
    "a": {
     "ru": "По расписанию, если мир меняется ровно, и по сигналу, если метрика упала. Новая модель всё равно проходит сравнение, автоматически в prod она не попадает.",
     "en": "On a schedule if the world changes steadily, and on a signal if the metric drops. Either way the new model has to win the comparison; it doesn't go live automatically.",
     "de": "Nach Plan, wenn sich die Welt gleichmäßig ändert, und auf Signal, wenn die Kennzahl fällt. Das neue Modell muss immer erst den Vergleich gewinnen, automatisch geht es nicht live."
    }
   }
  ],
  "lesson": "model",
  "sources": [
   "https://docs.databricks.com/aws/en/machine-learning/mlops/mlops-workflow",
   "https://docs.databricks.com/aws/en/machine-learning/mlops/deployment-patterns",
   "https://docs.databricks.com/aws/en/machine-learning/manage-model-lifecycle/"
  ]
 },
 {
  "id": "ml-features",
  "block": "ml",
  "level": 3,
  "q": {
   "ru": "Модель отличная в тестах и плохая в prod. Что проверяешь?",
   "en": "The model is great in testing and poor in production. What do you check?",
   "de": "Das Modell ist im Test großartig und in Prod schlecht. Was prüfst du?"
  },
  "short": {
   "ru": "Первый подозреваемый — утечка: модель при обучении видела будущее. Например, признак «число жалоб клиента» взят на сегодня, а решение было в марте. В тесте это чудо, в prod этих данных ещё нет. Второй — признак считают по-разному: в обучении SQL, в приложении другой код. Беру сто живых запросов и сравниваю признаки по одному. Третий — мир изменился: новые клиенты, новые цены. Первые две причины я чиню одним местом для признаков и соединением «на момент события». Третью — переобучением.",
   "en": "The first suspect is leakage: during training the model saw the future. Say the feature \"number of complaints\" is taken as of today, but the decision was made in March. In testing it looks like magic; in production that data doesn't exist yet. The second is a feature computed two ways: SQL in training, other code in the application. I take a hundred live requests and compare features one by one. The third is that the world has changed: new customers, new prices. I fix the first two with one place for features and point-in-time joins. The third needs retraining.",
   "de": "Erster Verdacht ist Leakage: Das Modell hat im Training die Zukunft gesehen. Zum Beispiel stammt das Feature „Anzahl Beschwerden“ von heute, die Entscheidung fiel aber im März. Im Test wirkt das wie Magie, in Prod gibt es diese Daten noch nicht. Zweitens wird ein Feature doppelt berechnet: im Training per SQL, in der Anwendung mit anderem Code. Ich nehme hundert Live-Anfragen und vergleiche Feature für Feature. Drittens hat sich die Welt geändert: neue Kunden, neue Preise. Die ersten zwei behebe ich mit einem zentralen Ort für Features und Joins zum Zeitpunkt des Ereignisses. Beim dritten hilft neues Training."
  },
  "deep": {
   "ru": "<b>Point-in-time join:</b> для каждой строки берётся последнее значение признака, известное на тот момент. В Feature Store для этого у таблицы есть колонка времени. <b>Одно определение:</b> модель, записанная через Feature Store, сама находит свои признаки, поэтому приложение посылает только ключ. <b>Online store</b> работает на Lakebase и нужен, когда ответ ждут миллисекунды; для ночного batch он лишний. <b>Быстрый тест на утечку:</b> раздели данные по времени, а не случайно. Если точность резко упала, утечка вероятна. <b>Ещё признак:</b> одна колонка даёт почти всю точность.",
   "en": "<b>Point-in-time join:</b> for each row, take the latest feature value known at that moment. In Feature Store, the table has a timestamp column for this. <b>One definition:</b> a model logged through Feature Store looks up its own features, so the application only sends a key. <b>The online store</b> runs on Lakebase and is for answers within milliseconds; a nightly batch doesn't need it. <b>A quick leakage test:</b> split data by time instead of at random. If accuracy falls sharply, leakage is likely. <b>Another sign:</b> a single column delivers almost all the accuracy.",
   "de": "<b>Point-in-time Join:</b> Für jede Zeile gilt der letzte Feature-Wert, der zu diesem Zeitpunkt bekannt war. Im Feature Store hat die Tabelle dafür eine Zeitspalte. <b>Eine Definition:</b> Ein über den Feature Store geloggtes Modell holt sich seine Features selbst, die Anwendung schickt nur den Schlüssel. <b>Der Online Store</b> läuft auf Lakebase und lohnt sich für Antworten in Millisekunden; ein Nachtbatch braucht ihn nicht. <b>Schneller Test auf Leakage:</b> Daten nach Zeit statt zufällig teilen. Fällt die Genauigkeit stark, ist Leakage wahrscheinlich. <b>Weiteres Zeichen:</b> Eine einzige Spalte liefert fast die ganze Genauigkeit."
  },
  "code": null,
  "traps": [
   {
    "ru": "Сразу менять алгоритм.",
    "en": "Switching algorithms straight away.",
    "de": "Sofort den Algorithmus zu wechseln."
   }
  ],
  "follow": [
   {
    "q": {
     "ru": "Точность 97 %, а бизнес недоволен. Почему?",
     "en": "Accuracy is 97% but the business is unhappy. Why?",
     "de": "97 % Genauigkeit, aber das Business ist unzufrieden. Warum?"
    },
    "a": {
     "ru": "Если мошенничества 3 %, модель «никогда не мошенник» тоже даёт 97 %. Смотрю precision, recall и цену каждой ошибки в деньгах.",
     "en": "If 3% of cases are fraud, a model that always says \"not fraud\" also gets 97%. I look at precision, recall and what each kind of error costs.",
     "de": "Bei 3 % Betrug erreicht auch ein Modell, das immer „kein Betrug“ sagt, 97 %. Ich schaue auf Precision, Recall und die Kosten jeder Fehlerart."
    }
   }
  ],
  "lesson": "model",
  "sources": [
   "https://docs.databricks.com/aws/en/machine-learning/feature-store/",
   "https://docs.databricks.com/aws/en/machine-learning/feature-store/time-series",
   "https://docs.databricks.com/aws/en/machine-learning/feature-store/online-feature-store"
  ]
 },
 {
  "id": "ml-batch-online",
  "block": "ml",
  "level": 2,
  "q": {
   "ru": "Batch или online serving? Как решаешь?",
   "en": "Batch or online serving? How do you decide?",
   "de": "Batch oder Online Serving? Wie entscheidest du?"
  },
  "short": {
   "ru": "Один вопрос решает почти всё: известен ли вход заранее? Прогноз спроса или риск ухода клиента можно посчитать ночью и положить в таблицу. Это просто, дёшево и легко повторить. Online нужен, когда вход появляется в момент запроса: платёж, текст в чате, корзина. Тогда я плачу за готовый endpoint, слежу за временем ответа и держу запасной ответ на случай сбоя. Многие просят «real time», а решение принимают раз в неделю. Поэтому начинаю с batch и перехожу на online, когда кто-то показал, сколько стоит задержка.",
   "en": "One question settles most of it: do we know the input in advance? A demand forecast or churn risk can be computed overnight and stored in a table. That's simple, cheap and easy to rerun. You need online when the input only appears with the request: a payment, a chat message, a shopping basket. Then I'm paying for a ready endpoint, watching response times and keeping a fallback answer for outages. Many people ask for \"real time\" but make the decision once a week. So I start with batch and go online when someone can show what the delay costs.",
   "de": "Eine Frage klärt fast alles: Ist der Input vorher bekannt? Eine Absatzprognose oder ein Kündigungsrisiko lässt sich nachts berechnen und in eine Tabelle schreiben. Das ist einfach, günstig und leicht zu wiederholen. Online braucht man, wenn der Input erst mit der Anfrage entsteht: eine Zahlung, eine Chat-Nachricht, ein Warenkorb. Dann zahle ich für einen bereiten Endpoint, beobachte die Antwortzeit und halte eine Ersatzantwort für Ausfälle bereit. Viele wünschen „Echtzeit“ und entscheiden einmal pro Woche. Also beginne ich mit Batch und gehe online, sobald jemand zeigt, was die Verzögerung kostet."
  },
  "deep": {
   "ru": "Документация говорит то же: batch и streaming inference обычно выгоднее при большом объёме и нестрогой задержке. <b>Online:</b> endpoint масштабируется сам и может спуститься до нуля. Для prod с жёстким временем ответа ноль опасен: первый запрос ждёт запуска. <b>Безопасный релиз:</b> endpoint делит трафик между версиями, например 90 и 10 %. <b>Средний путь:</b> считать ночью для известных клиентов, а online только для новых. Так можно убрать большую часть запросов. <b>Запасной ответ:</b> правило или вчерашний прогноз, и его надо проверить до аварии.",
   "en": "The docs say the same: batch and streaming inference are generally the cheaper choice for high volume with relaxed latency. <b>Online:</b> the endpoint scales by itself and can go down to zero. For production with a strict response time, zero is risky because the first request waits for start-up. <b>Safe release:</b> an endpoint can split traffic between versions, for example 90 and 10%. <b>A middle way:</b> score known customers overnight and only new ones online. That can remove most of the requests. <b>Fallback:</b> a rule or yesterday's score, tested before you need it.",
   "de": "Die Doku sagt dasselbe: Batch und Streaming Inference sind bei hohem Volumen und lockerer Latenz meist günstiger. <b>Online:</b> Der Endpoint skaliert selbst und kann auf null gehen. Bei strenger Antwortzeit in Prod ist null riskant, denn die erste Anfrage wartet auf den Start. <b>Sicherer Release:</b> Ein Endpoint teilt den Traffic zwischen Versionen auf, etwa 90 und 10 %. <b>Mittelweg:</b> bekannte Kunden nachts bewerten, nur neue online. Das kann den Großteil der Anfragen sparen. <b>Ersatzantwort:</b> eine Regel oder die Prognose von gestern, getestet vor dem Ernstfall."
  },
  "code": null,
  "traps": [
   {
    "ru": "Выбрать online, потому что звучит современнее.",
    "en": "Choosing online because it sounds more modern.",
    "de": "Online zu wählen, weil es moderner klingt."
   }
  ],
  "follow": [
   {
    "q": {
     "ru": "Endpoint отвечает 2 секунды вместо 200 мс.",
     "en": "The endpoint takes 2 seconds instead of 200 ms.",
     "de": "Der Endpoint braucht 2 Sekunden statt 200 ms."
    },
    "a": {
     "ru": "Делю время на части: сеть, поиск признаков, сама модель, очередь. Часто виноваты запуск с нуля или поиск признаков, а не модель.",
     "en": "I split the time into network, feature lookup, the model itself and queueing. It's often scale-from-zero or the feature lookup, not the model.",
     "de": "Ich zerlege die Zeit: Netz, Feature-Abfrage, Modell, Warteschlange. Oft ist es der Start von null oder die Feature-Abfrage, nicht das Modell."
    }
   }
  ],
  "lesson": "model",
  "sources": [
   "https://docs.databricks.com/aws/en/machine-learning/mlops/mlops-workflow",
   "https://docs.databricks.com/aws/en/machine-learning/model-serving/",
   "https://docs.databricks.com/aws/en/machine-learning/model-serving/serve-multiple-models-to-serving-endpoint"
  ]
 }
];
window.INTERVIEW_STAGES = [
 {
  "id": "partner-tech",
  "t": {
   "ru": "Техническое интервью у партнёра",
   "en": "Technical interview at the consulting partner",
   "de": "Technisches Interview beim Beratungspartner"
  },
  "what": {
   "ru": "Официального описания этого этапа нет. Рамка подготовки такая: 45 минут, два интервьюера, без live coding. Готовься к разговору: знакомство, несколько технических тем подряд, одна архитектурная ситуация, твои вопросы. Партнёр решает одно: можно ли завтра поставить тебя перед клиентом. Поэтому ясность речи весит почти столько же, сколько знания. План времени: 2 минуты о себе, ответы по 30–45 секунд, схема словами за 5 минут, 5 минут на вопросы.",
   "en": "There is no official description of this stage. The setup to prepare for: 45 minutes, two interviewers, no live coding. Expect a conversation: an introduction, several technical topics in a row, one architecture situation, and your questions. The partner is deciding one thing: could they put you in front of a customer tomorrow? So clear speech counts almost as much as knowledge. Time plan: 2 minutes about yourself, answers of 30–45 seconds, a design described in 5 minutes, 5 minutes for questions.",
   "de": "Eine offizielle Beschreibung dieser Stufe gibt es nicht. Der Rahmen für die Vorbereitung: 45 Minuten, zwei Interviewer, kein Live Coding. Stell dich auf ein Gespräch ein: Vorstellung, mehrere technische Themen nacheinander, eine Architektursituation, deine Fragen. Der Partner entscheidet eines: Kann man dich morgen vor einen Kunden setzen? Klare Sprache zählt darum fast so viel wie Wissen. Zeitplan: 2 Minuten zu dir, Antworten von 30–45 Sekunden, ein Entwurf in 5 Minuten, 5 Minuten für Fragen."
  },
  "strong": [
   {
    "ru": "Отвечаешь сначала выводом, потом причиной, потом ценой решения.",
    "en": "You give the conclusion first, then the reason, then the trade-off.",
    "de": "Du nennst zuerst das Fazit, dann den Grund, dann den Preis der Lösung."
   },
   {
    "ru": "Задаёшь один-два вопроса до того, как рисуешь архитектуру.",
    "en": "You ask one or two questions before you design anything.",
    "de": "Du stellst ein, zwei Fragen, bevor du etwas entwirfst."
   },
   {
    "ru": "Говоришь «не знаю, проверю так» и называешь, где проверишь.",
    "en": "You say \"I don't know, here's how I'd check\" and name the place.",
    "de": "Du sagst: „Weiß ich nicht, so würde ich es prüfen“, und nennst die Quelle."
   },
   {
    "ru": "Используешь новые имена продуктов и знаешь старые.",
    "en": "You use the current product names and know the old ones.",
    "de": "Du nutzt die aktuellen Produktnamen und kennst die alten."
   }
  ],
  "weak": [
   {
    "ru": "Перечисляешь функции без связи с задачей клиента.",
    "en": "Listing features with no link to the customer's problem.",
    "de": "Funktionen aufzählen ohne Bezug zum Problem des Kunden."
   },
   {
    "ru": "Говоришь три минуты без паузы.",
    "en": "Talking for three minutes without a pause.",
    "de": "Drei Minuten ohne Pause reden."
   },
   {
    "ru": "Угадываешь лимиты и цены.",
    "en": "Guessing limits and prices.",
    "de": "Limits und Preise raten."
   }
  ],
  "sources": []
 },
 {
  "id": "vetting",
  "t": {
   "ru": "Проверка со стороны Databricks",
   "en": "Vetting by Databricks",
   "de": "Vetting durch Databricks"
  },
  "what": {
   "ru": "После партнёра кандидата проверяет сам Databricks. Публичного официального описания этой проверки для людей от партнёра я не нашёл. Спроси у партнёра формат, длительность, язык и темы: это нормальный вопрос. Разумная опора — официальный Technical Screen для Solutions Architect: хранение данных, pipelines, аналитика и ML, перенос в prod, архитектура облака, работа с клиентом. Это предположение, а не подтверждённая программа.",
   "en": "After the partner, Databricks itself checks the candidate. I found no public official description of this vetting for people who come through a partner. Ask the partner about format, length, language and topics; that's a perfectly normal question. A sensible anchor is the official Technical Screen for Solutions Architects: storage, pipelines, analytics and ML, going to production, cloud architecture, working with customers. That's an assumption, not a confirmed agenda.",
   "de": "Nach dem Partner prüft Databricks selbst. Eine öffentliche offizielle Beschreibung dieses Vettings für Leute, die über Partner kommen, habe ich nicht gefunden. Frag den Partner nach Format, Dauer, Sprache und Themen, das ist völlig normal. Ein sinnvoller Anker ist der offizielle Technical Screen für Solutions Architects: Speicherung, Pipelines, Analytik und ML, Produktivsetzung, Cloud-Architektur, Arbeit mit Kunden. Das ist eine Annahme, kein bestätigter Ablauf."
  },
  "strong": [
   {
    "ru": "Объясняешь механизм, а не только имя функции.",
    "en": "You explain the mechanism, not just the name of the feature.",
    "de": "Du erklärst den Mechanismus, nicht nur den Namen der Funktion."
   },
   {
    "ru": "Ведёшь диагностику по шагам: симптом, гипотеза, проверка, решение.",
    "en": "You diagnose step by step: symptom, theory, check, fix.",
    "de": "Du gehst bei Fehlern schrittweise vor: Symptom, Vermutung, Prüfung, Lösung."
   },
   {
    "ru": "Сам называешь границы: preview, регион, лимит.",
    "en": "You name the limits yourself: preview status, region, quota.",
    "de": "Du nennst Grenzen von dir aus: Preview, Region, Limit."
   }
  ],
  "weak": [
   {
    "ru": "Повторяешь маркетинг.",
    "en": "Repeating marketing lines.",
    "de": "Marketing nachsprechen."
   },
   {
    "ru": "Споришь с интервьюером вместо уточнения.",
    "en": "Arguing with the interviewer instead of clarifying.",
    "de": "Mit dem Interviewer streiten, statt nachzufragen."
   }
  ],
  "sources": []
 },
 {
  "id": "recruiter",
  "t": {
   "ru": "Recruiter screen (официально, Databricks)",
   "en": "Recruiter screen (official, Databricks)",
   "de": "Recruiter Screen (offiziell, Databricks)"
  },
  "what": {
   "ru": "Источник: официальный гид Databricks для Solutions Architect, апрель 2025. Созвон 30 минут. Говорят о твоём опыте, интересе к роли и условиях. Официальная страница карьеры пишет, что весь процесс обычно длится два-три месяца, все интервью проходят онлайн. Сейчас порядок этапов может быть другим, уточни его у recruiter.",
   "en": "Source: the official Databricks guide for Solutions Architects, April 2025. A 30-minute call about your background, your interest in the role and the basics. The official careers page says the whole process typically takes two to three months and interviews are virtual. The order of stages may have changed since, so check with your recruiter.",
   "de": "Quelle: der offizielle Databricks-Leitfaden für Solutions Architects, April 2025. Ein Gespräch von 30 Minuten über Werdegang, Interesse an der Rolle und Rahmenbedingungen. Laut offizieller Karriereseite dauert der ganze Prozess meist zwei bis drei Monate, die Interviews laufen virtuell. Die Reihenfolge kann sich geändert haben, frag im Recruiting nach."
  },
  "strong": [
   {
    "ru": "Рассказ о себе за 90 секунд с одной цифрой результата.",
    "en": "A 90-second story about yourself with one number as the result.",
    "de": "Deine Vorstellung in 90 Sekunden mit einer Ergebniszahl."
   },
   {
    "ru": "Ясная причина, почему эта роль.",
    "en": "A clear reason why this role.",
    "de": "Ein klarer Grund für genau diese Rolle."
   }
  ],
  "weak": [
   {
    "ru": "Пересказ резюме по годам.",
    "en": "Reading out your CV year by year.",
    "de": "Den Lebenslauf Jahr für Jahr vorlesen."
   },
   {
    "ru": "Нет вопросов о процессе.",
    "en": "Having no questions about the process.",
    "de": "Keine Fragen zum Ablauf haben."
   }
  ],
  "sources": [
   "https://www.databricks.com/sites/default/files/2025-04/field-engineering-careers-site-interview-prep-april-2025-002.pdf",
   "https://www.databricks.com/company/careers/interview-prep"
  ]
 },
 {
  "id": "manager",
  "t": {
   "ru": "Hiring manager (официально, Databricks)",
   "en": "Hiring manager (official, Databricks)",
   "de": "Hiring Manager (offiziell, Databricks)"
  },
  "what": {
   "ru": "Источник: официальный гид, апрель 2025. Один час. Темы: опыт и мотивация, знание продуктов, выигранные и проигранные сделки, развитие бизнеса у клиента, понимание данных и AI. Здесь проверяют, думаешь ли ты о результате клиента, а не только о технике.",
   "en": "Source: the official guide, April 2025. One hour. Topics: background and motivation, knowledge of the offerings, deals won and lost, building business with customers, understanding of data and AI. They want to see whether you think about the customer's outcome and not only the technology.",
   "de": "Quelle: der offizielle Leitfaden, April 2025. Eine Stunde. Themen: Werdegang und Motivation, Kenntnis des Angebots, gewonnene und verlorene Deals, Geschäftsaufbau beim Kunden, Verständnis von Daten und AI. Es geht darum, ob du an das Ergebnis des Kunden denkst und nicht nur an Technik."
  },
  "strong": [
   {
    "ru": "Честная история поражения и вывод из неё.",
    "en": "An honest story of a loss and what you learned.",
    "de": "Eine ehrliche Geschichte einer Niederlage samt Lehre."
   },
   {
    "ru": "Результат в деньгах, часах или рисках.",
    "en": "Results in money, hours or risk.",
    "de": "Ergebnisse in Geld, Stunden oder Risiko."
   }
  ],
  "weak": [
   {
    "ru": "«Мы всё сделали хорошо», без твоей роли.",
    "en": "\"We did well\" with no sign of your own part.",
    "de": "„Wir haben das gut gemacht“, ohne deinen eigenen Anteil."
   },
   {
    "ru": "Критика прошлых клиентов.",
    "en": "Complaining about past customers.",
    "de": "Über frühere Kunden schimpfen."
   }
  ],
  "sources": [
   "https://www.databricks.com/sites/default/files/2025-04/field-engineering-careers-site-interview-prep-april-2025-002.pdf"
  ]
 },
 {
  "id": "tech-screen",
  "t": {
   "ru": "Technical screen (официально, Databricks)",
   "en": "Technical screen (official, Databricks)",
   "de": "Technical Screen (offiziell, Databricks)"
  },
  "what": {
   "ru": "Источник: официальный гид, апрель 2025. Один час. Темы из гида: слой хранения (warehouses и lakes), data pipelines, аналитические системы и ML-приложения, масштабирование и вывод в prod, архитектура облака и платформы, работа с клиентами. Это лучший официальный список тем, по нему построены блоки этого раздела.",
   "en": "Source: the official guide, April 2025. One hour. Topics named there: the storage layer (warehouses and lakes), data pipelines, analytical stacks and ML applications, scaling and productionising, cloud and platform architecture, working with customers. It's the best official topic list there is, and the blocks in this section follow it.",
   "de": "Quelle: der offizielle Leitfaden, April 2025. Eine Stunde. Genannte Themen: Speicherschicht (Warehouses und Lakes), Data Pipelines, Analytik- und ML-Anwendungen, Skalierung und Produktivsetzung, Cloud- und Plattformarchitektur, Arbeit mit Kunden. Das ist die beste offizielle Themenliste, die Blöcke hier folgen ihr."
  },
  "strong": [
   {
    "ru": "Связываешь Spark, Delta и governance в одну картину.",
    "en": "You connect Spark, Delta and governance into one picture.",
    "de": "Du verbindest Spark, Delta und Governance zu einem Bild."
   },
   {
    "ru": "Называешь альтернативу и почему не выбрал её.",
    "en": "You name the alternative and why you didn't pick it.",
    "de": "Du nennst die Alternative und warum du sie nicht nimmst."
   }
  ],
  "weak": [
   {
    "ru": "Глубоко знаешь одну тему и молчишь в остальных.",
    "en": "Going deep on one topic and going quiet on the rest.",
    "de": "Ein Thema tief können und beim Rest schweigen."
   }
  ],
  "sources": [
   "https://www.databricks.com/sites/default/files/2025-04/field-engineering-careers-site-interview-prep-april-2025-002.pdf"
  ]
 },
 {
  "id": "coding-round",
  "t": {
   "ru": "Задание на код (официально, Databricks)",
   "en": "Coding assignment (official, Databricks)",
   "de": "Coding-Aufgabe (offiziell, Databricks)"
  },
  "what": {
   "ru": "Источник: официальный гид, апрель 2025. Проверяют решение задач, реализацию функции и операции с DataFrame на Python или Scala. По рассказам кандидатов осенью 2026 бывает и раунд, где разрешён AI-ассистент. Это не подтверждено официально. Тренируй оба варианта на блоке «Задачи SQL и PySpark».",
   "en": "Source: the official guide, April 2025. It covers problem solving, implementing a feature and DataFrame operations in Python or Scala. Candidate reports from autumn 2026 also mention a round where an AI assistant is allowed. That isn't officially confirmed. Practise both ways with the \"SQL and PySpark tasks\" block.",
   "de": "Quelle: der offizielle Leitfaden, April 2025. Geprüft werden Problemlösung, die Umsetzung einer Funktion und DataFrame-Operationen in Python oder Scala. Berichte von Kandidaten aus dem Herbst 2026 erwähnen auch eine Runde, in der ein AI-Assistent erlaubt ist. Offiziell bestätigt ist das nicht. Übe beides mit dem Block „SQL- und PySpark-Aufgaben“."
  },
  "strong": [
   {
    "ru": "Сначала вопрос о дублях, NULL и зерне, потом код.",
    "en": "Ask about duplicates, NULLs and grain before you code.",
    "de": "Erst nach Duplikaten, NULL und Granularität fragen, dann coden."
   },
   {
    "ru": "Проверяешь число строк до и после.",
    "en": "You check row counts before and after.",
    "de": "Du prüfst die Zeilenzahl vorher und nachher."
   },
   {
    "ru": "Если есть AI-ассистент: читаешь его код вслух и находишь ошибку.",
    "en": "With an AI assistant: you read its code aloud and catch the mistake.",
    "de": "Mit AI-Assistent: Du liest den Code laut durch und findest den Fehler."
   }
  ],
  "weak": [
   {
    "ru": "Молча пишешь код.",
    "en": "Coding in silence.",
    "de": "Schweigend coden."
   },
   {
    "ru": "<code>collect()</code> и Python-циклы по большим данным.",
    "en": "<code>collect()</code> and Python loops over large data.",
    "de": "<code>collect()</code> und Python-Schleifen über große Daten."
   }
  ],
  "sources": [
   "https://www.databricks.com/sites/default/files/2025-04/field-engineering-careers-site-interview-prep-april-2025-002.pdf"
  ]
 },
 {
  "id": "panel",
  "t": {
   "ru": "Панель и презентация (официально, Databricks)",
   "en": "Panel and presentation (official, Databricks)",
   "de": "Panel und Präsentation (offiziell, Databricks)"
  },
  "what": {
   "ru": "Источник: официальный гид, апрель 2025. Панель: два-три интервью по часу, иногда ещё встреча с руководством Field Engineering. Презентация: один час, вымышленная ситуация клиента. Сначала ты задаёшь вопросы, потом показываешь ценность и решение. После этого идут рекомендации и offer.",
   "en": "Source: the official guide, April 2025. The panel is two or three one-hour interviews, sometimes followed by a conversation with Field Engineering leadership. The presentation is one hour on a hypothetical customer scenario: you ask discovery questions first, then pitch the value and the solution. References and the offer come after that.",
   "de": "Quelle: der offizielle Leitfaden, April 2025. Das Panel umfasst zwei bis drei Interviews von je einer Stunde, manchmal folgt ein Gespräch mit der Leitung von Field Engineering. Die Präsentation dauert eine Stunde und behandelt ein erfundenes Kundenszenario: Du stellst zuerst Fragen und zeigst dann Nutzen und Lösung. Danach folgen Referenzen und Angebot."
  },
  "strong": [
   {
    "ru": "Первые минуты — о проблеме клиента и её цене.",
    "en": "The first minutes are about the customer's problem and what it costs.",
    "de": "Die ersten Minuten gehören dem Problem des Kunden und seinen Kosten."
   },
   {
    "ru": "Есть короткая версия на 10 минут.",
    "en": "You have a 10-minute version ready.",
    "de": "Eine Kurzversion von 10 Minuten liegt bereit."
   },
   {
    "ru": "Говоришь, чего решение не делает.",
    "en": "You say what the solution doesn't do.",
    "de": "Du sagst, was die Lösung nicht leistet."
   }
  ],
  "weak": [
   {
    "ru": "Сразу показываешь схему с двадцатью блоками.",
    "en": "Opening with a twenty-box diagram.",
    "de": "Mit einem Diagramm aus zwanzig Kästen zu starten."
   },
   {
    "ru": "Не задаёшь вопросов до решения.",
    "en": "Presenting a solution without asking anything first.",
    "de": "Eine Lösung zu zeigen, ohne vorher zu fragen."
   }
  ],
  "sources": [
   "https://www.databricks.com/sites/default/files/2025-04/field-engineering-careers-site-interview-prep-april-2025-002.pdf",
   "https://www.databricks.com/company/careers/interview-prep"
  ]
 },
 {
  "id": "reports",
  "t": {
   "ru": "Что рассказывают кандидаты (не подтверждено)",
   "en": "What candidates report (unconfirmed)",
   "de": "Was Kandidaten berichten (unbestätigt)"
  },
  "what": {
   "ru": "Это только рассказы кандидатов и видео за осень 2026. Официальной страницы, которая их подтверждает, я не нашёл. Описывают такой порядок: разговор с recruiter и менеджером, coding с AI-ассистентом, discovery и архитектура, задание «Build, Demo, Pitch» на 24 часа с показом перед панелью, поведенческое интервью. Рассказывают, что время показа могут внезапно сократить. Это относится к найму в сам Databricks, а не к проверке через партнёра. Используй как тренировку, а не как прогноз.",
   "en": "These are only candidate reports and videos from autumn 2026. I found no official page that confirms them. They describe this order: recruiter and manager, coding with an AI assistant, discovery and architecture, a 24-hour \"Build, Demo, Pitch\" task presented to a panel, and a behavioural interview. Some say the presentation time may be cut without warning. This is about being hired by Databricks itself, not about vetting through a partner. Use it as practice, not as a forecast.",
   "de": "Das sind nur Berichte von Kandidaten und Videos aus dem Herbst 2026. Eine offizielle Seite, die sie bestätigt, habe ich nicht gefunden. Beschrieben wird dieser Ablauf: Recruiting und Manager, Coding mit AI-Assistent, Discovery und Architektur, eine 24-Stunden-Aufgabe „Build, Demo, Pitch“ vor einem Panel und ein Verhaltensinterview. Manche berichten, dass die Präsentationszeit kurzfristig gekürzt wird. Es geht um die Einstellung bei Databricks selbst, nicht um das Vetting über einen Partner. Nutze es als Übung, nicht als Prognose."
  },
  "strong": [
   {
    "ru": "Маленькое работающее demo вместо большого плана.",
    "en": "A small demo that works rather than a big plan.",
    "de": "Eine kleine Demo, die läuft, statt eines großen Plans."
   },
   {
    "ru": "Рассказ понятен и руководителю, и инженеру.",
    "en": "A story that both an executive and an engineer can follow.",
    "de": "Eine Geschichte, der Management und Technik folgen können."
   },
   {
    "ru": "Честно говоришь, где помог AI и что ты проверил.",
    "en": "You're open about where AI helped and what you checked.",
    "de": "Du sagst offen, wo AI geholfen hat und was du geprüft hast."
   }
  ],
  "weak": [
   {
    "ru": "Принимать эти рассказы за правила.",
    "en": "Treating these reports as rules.",
    "de": "Diese Berichte für Regeln zu halten."
   },
   {
    "ru": "Код из ассистента, который ты не можешь объяснить.",
    "en": "Assistant code you can't explain.",
    "de": "Assistentencode, den du nicht erklären kannst."
   }
  ],
  "sources": []
 }
];
window.INTERVIEW_PLAN = [
 {
  "day": 1,
  "t": {
   "ru": "Платформа и как работает Spark",
   "en": "The platform and how Spark works",
   "de": "Plattform und wie Spark arbeitet"
  },
  "lessons": [
   "jvm",
   "srvstream"
  ],
  "blocks": [
   "platform",
   "spark"
  ],
  "do": [
   {
    "ru": "20 минут: запиши рассказ о себе на 90 секунд. Прослушай и сократи.",
    "en": "20 minutes: record a 90-second introduction. Listen back and trim it.",
    "de": "20 Minuten: Nimm eine Vorstellung von 90 Sekunden auf. Hör sie an und kürze."
   },
   {
    "ru": "40 минут: блок «Архитектура платформы» и вопрос про job, stage, task. Отвечай вслух.",
    "en": "40 minutes: the \"Platform architecture\" block plus the job, stage, task question. Answer out loud.",
    "de": "40 Minuten: Block „Plattformarchitektur“ und die Frage zu Job, Stage, Task. Laut antworten."
   },
   {
    "ru": "10 минут: нарисуй по памяти control plane, classic и serverless.",
    "en": "10 minutes: draw the control plane, classic and serverless from memory.",
    "de": "10 Minuten: Zeichne Control Plane, Classic und Serverless aus dem Kopf."
   }
  ]
 },
 {
  "day": 2,
  "t": {
   "ru": "Spark: skew, joins, память",
   "en": "Spark: skew, joins, memory",
   "de": "Spark: Skew, Joins, Speicher"
  },
  "lessons": [
   "joins",
   "udfs",
   "cache"
  ],
  "blocks": [
   "spark"
  ],
  "do": [
   {
    "ru": "50 минут: весь блок Spark. На каждый вопрос 45 секунд по таймеру.",
    "en": "50 minutes: the whole Spark block, 45 seconds per answer on a timer.",
    "de": "50 Minuten: der ganze Spark-Block, 45 Sekunden pro Antwort mit Timer."
   },
   {
    "ru": "20 минут: расскажи диагностику «вчера 20 минут, сегодня два часа» по шагам.",
    "en": "20 minutes: talk through \"20 minutes yesterday, two hours today\" step by step.",
    "de": "20 Minuten: Erzähl die Diagnose „gestern 20 Minuten, heute zwei Stunden“ Schritt für Schritt."
   }
  ]
 },
 {
  "day": 3,
  "t": {
   "ru": "Delta Lake",
   "en": "Delta Lake",
   "de": "Delta Lake"
  },
  "lessons": [
   "acid",
   "layout",
   "dv",
   "maint",
   "rlc"
  ],
  "blocks": [
   "delta"
  ],
  "do": [
   {
    "ru": "60 минут: блок Delta. После каждого ответа назови одну цену решения.",
    "en": "60 minutes: the Delta block. After each answer, name one trade-off.",
    "de": "60 Minuten: Delta-Block. Nenne nach jeder Antwort einen Nachteil der Lösung."
   },
   {
    "ru": "15 минут: сравни вслух партиции и liquid clustering для своей любимой таблицы.",
    "en": "15 minutes: compare partitions and liquid clustering out loud for a table you know.",
    "de": "15 Minuten: Vergleiche laut Partitionen und Liquid Clustering an einer Tabelle, die du kennst."
   }
  ]
 },
 {
  "day": 4,
  "t": {
   "ru": "Загрузка и streaming",
   "en": "Ingestion and streaming",
   "de": "Datenaufnahme und Streaming"
  },
  "lessons": [
   "autol",
   "feb",
   "state",
   "lfc"
  ],
  "blocks": [
   "ingest",
   "streaming"
  ],
  "do": [
   {
    "ru": "60 минут: оба блока.",
    "en": "60 minutes: both blocks.",
    "de": "60 Minuten: beide Blöcke."
   },
   {
    "ru": "15 минут: объясни watermark человеку без опыта в данных, за две минуты.",
    "en": "15 minutes: explain a watermark in two minutes to someone with no data background.",
    "de": "15 Minuten: Erklär eine Watermark in zwei Minuten für jemanden ohne Datenhintergrund."
   }
  ]
 },
 {
  "day": 5,
  "t": {
   "ru": "Unity Catalog",
   "en": "Unity Catalog",
   "de": "Unity Catalog"
  },
  "lessons": [
   "grants",
   "abac",
   "sysmon",
   "share"
  ],
  "blocks": [
   "unity"
  ],
  "do": [
   {
    "ru": "50 минут: блок Unity Catalog.",
    "en": "50 minutes: the Unity Catalog block.",
    "de": "50 Minuten: Block Unity Catalog."
   },
   {
    "ru": "20 минут: напиши по памяти права для аналитика, инженера и service principal.",
    "en": "20 minutes: write from memory the grants for an analyst, an engineer and a service principal.",
    "de": "20 Minuten: Schreib aus dem Kopf die Rechte für Analystin, Engineer und Service Principal auf."
   }
  ]
 },
 {
  "day": 6,
  "t": {
   "ru": "Pipelines, jobs и CI/CD",
   "en": "Pipelines, jobs and CI/CD",
   "de": "Pipelines, Jobs und CI/CD"
  },
  "lessons": [
   "stmv",
   "expect",
   "jobsflow",
   "bundle"
  ],
  "blocks": [
   "pipelines",
   "cicd"
  ],
  "do": [
   {
    "ru": "60 минут: оба блока.",
    "en": "60 minutes: both blocks.",
    "de": "60 Minuten: beide Blöcke."
   },
   {
    "ru": "15 минут: расскажи путь изменения от ветки до prod за две минуты.",
    "en": "15 minutes: describe a change from branch to production in two minutes.",
    "de": "15 Minuten: Beschreib den Weg vom Branch bis Prod in zwei Minuten."
   }
  ]
 },
 {
  "day": 7,
  "t": {
   "ru": "Пробное интервью 1",
   "en": "Mock interview 1",
   "de": "Probeinterview 1"
  },
  "lessons": [],
  "blocks": [
   "spark",
   "delta",
   "unity",
   "design"
  ],
  "do": [
   {
    "ru": "45 минут: пробное интервью без пауз. Рассказ о себе, 8 случайных вопросов из Spark, Delta и Unity Catalog, один архитектурный кейс. Записывай голос.",
    "en": "45 minutes: a mock interview with no breaks. Introduction, 8 random questions from Spark, Delta and Unity Catalog, one design case. Record it.",
    "de": "45 Minuten: Probeinterview ohne Pause. Vorstellung, 8 zufällige Fragen aus Spark, Delta und Unity Catalog, ein Architektur-Case. Aufnehmen."
   },
   {
    "ru": "30 минут: прослушай запись. Отметь ответы длиннее минуты и слова-паразиты. Выпиши 5 слабых тем.",
    "en": "30 minutes: listen back. Mark answers over a minute and filler words. Write down 5 weak topics.",
    "de": "30 Minuten: Aufnahme anhören. Antworten über einer Minute und Füllwörter markieren. 5 schwache Themen notieren."
   }
  ]
 },
 {
  "day": 8,
  "t": {
   "ru": "Архитектурные кейсы, часть 1",
   "en": "Design cases, part 1",
   "de": "Architektur-Cases, Teil 1"
  },
  "lessons": [
   "net",
   "cost",
   "prof"
  ],
  "blocks": [
   "design"
  ],
  "do": [
   {
    "ru": "15 минут: выучи порядок: вопросы, числа, поток, сбои, governance, эксплуатация, trade-offs.",
    "en": "15 minutes: learn the order: questions, numbers, flow, failures, governance, operations, trade-offs.",
    "de": "15 Minuten: Lern die Reihenfolge: Fragen, Zahlen, Datenfluss, Ausfälle, Governance, Betrieb, Trade-offs."
   },
   {
    "ru": "60 минут: три кейса. Сначала 10 минут сам на бумаге, потом сравни с ответом.",
    "en": "60 minutes: three cases. Ten minutes on paper by yourself first, then compare.",
    "de": "60 Minuten: drei Cases. Zuerst 10 Minuten allein auf Papier, dann vergleichen."
   }
  ]
 },
 {
  "day": 9,
  "t": {
   "ru": "SQL warehouses, стоимость, сеть",
   "en": "SQL warehouses, cost, networking",
   "de": "SQL Warehouses, Kosten, Netzwerk"
  },
  "lessons": [
   "model",
   "cost",
   "cache"
  ],
  "blocks": [
   "sql",
   "cost",
   "network"
  ],
  "do": [
   {
    "ru": "60 минут: три блока.",
    "en": "60 minutes: the three blocks.",
    "de": "60 Minuten: die drei Blöcke."
   },
   {
    "ru": "15 минут: оцени вслух цену одного job: часы, DBU, машины, допущения.",
    "en": "15 minutes: estimate the cost of one job out loud: hours, DBUs, machines, assumptions.",
    "de": "15 Minuten: Schätz laut die Kosten eines Jobs: Stunden, DBUs, Maschinen, Annahmen."
   }
  ]
 },
 {
  "day": 10,
  "t": {
   "ru": "Код и истории",
   "en": "Code and stories",
   "de": "Code und Geschichten"
  },
  "lessons": [
   "variant",
   "joins",
   "maint"
  ],
  "blocks": [
   "coding",
   "customer"
  ],
  "do": [
   {
    "ru": "45 минут: четыре задачи из блока SQL и PySpark. Пиши код сам, потом сверяй краевые случаи.",
    "en": "45 minutes: four tasks from the SQL and PySpark block. Write the code yourself, then check the edge cases.",
    "de": "45 Minuten: vier Aufgaben aus dem SQL- und PySpark-Block. Code selbst schreiben, dann Randfälle abgleichen."
   },
   {
    "ru": "30 минут: заполни шаблоны трёх своих историй: ошибка, конфликт, результат с цифрой.",
    "en": "30 minutes: fill in the outlines for three stories of your own: a mistake, a conflict, a result with a number.",
    "de": "30 Minuten: Füll die Vorlagen für drei eigene Geschichten: ein Fehler, ein Konflikt, ein Ergebnis mit Zahl."
   }
  ]
 },
 {
  "day": 11,
  "t": {
   "ru": "GenAI, ML и миграция",
   "en": "GenAI, ML and migration",
   "de": "GenAI, ML und Migration"
  },
  "lessons": [
   "aifn",
   "lakeb",
   "migr"
  ],
  "blocks": [
   "genai",
   "ml",
   "migration"
  ],
  "do": [
   {
    "ru": "60 минут: три блока. Цель — уверенный разговор, а не глубина исследователя.",
    "en": "60 minutes: the three blocks. The goal is a confident conversation, not research depth.",
    "de": "60 Minuten: die drei Blöcke. Ziel ist ein sicheres Gespräch, keine Forschungstiefe."
   },
   {
    "ru": "15 минут: объясни RAG и права доступа за две минуты.",
    "en": "15 minutes: explain RAG and access rights in two minutes.",
    "de": "15 Minuten: Erklär RAG und Zugriffsrechte in zwei Minuten."
   }
  ]
 },
 {
  "day": 12,
  "t": {
   "ru": "Пробное интервью 2",
   "en": "Mock interview 2",
   "de": "Probeinterview 2"
  },
  "lessons": [],
  "blocks": [
   "design",
   "customer",
   "spark",
   "pipelines"
  ],
  "do": [
   {
    "ru": "45 минут: пробное интервью на языке настоящего интервью. Два «интервьюера»: один спрашивает про технику, другой перебивает вопросами бизнеса.",
    "en": "45 minutes: a mock in the language of the real interview. Two \"interviewers\": one asks technical questions, the other interrupts with business ones.",
    "de": "45 Minuten: Probeinterview in der Sprache des echten Gesprächs. Zwei „Interviewer“: Der eine fragt technisch, der andere unterbricht mit Business-Fragen."
   },
   {
    "ru": "30 минут: разбор. Сравни с записью дня 7. Повтори две самые слабые темы.",
    "en": "30 minutes: review. Compare with the day 7 recording. Repeat your two weakest topics.",
    "de": "30 Minuten: Auswertung. Mit der Aufnahme von Tag 7 vergleichen. Die zwei schwächsten Themen wiederholen."
   }
  ]
 },
 {
  "day": 13,
  "t": {
   "ru": "Архитектурные кейсы, часть 2, и слабые места",
   "en": "Design cases, part 2, and weak spots",
   "de": "Architektur-Cases, Teil 2, und Schwachstellen"
  },
  "lessons": [],
  "blocks": [
   "design",
   "streaming",
   "delta"
  ],
  "do": [
   {
    "ru": "45 минут: три новых кейса, по 5 минут вслух на каждый.",
    "en": "45 minutes: three new cases, five minutes out loud for each.",
    "de": "45 Minuten: drei neue Cases, je fünf Minuten laut."
   },
   {
    "ru": "30 минут: свой список слабых тем. Только короткие ответы.",
    "en": "30 minutes: your own list of weak topics. Short answers only.",
    "de": "30 Minuten: deine Liste der Schwachstellen. Nur kurze Antworten."
   }
  ]
 },
 {
  "day": 14,
  "t": {
   "ru": "Пробное интервью 3 и отдых",
   "en": "Mock interview 3 and rest",
   "de": "Probeinterview 3 und Ausruhen"
  },
  "lessons": [],
  "blocks": [
   "platform",
   "design",
   "customer"
  ],
  "do": [
   {
    "ru": "45 минут: последнее пробное интервью, как настоящее: камера, часы, вода.",
    "en": "45 minutes: the final mock, as in real life: camera, clock, water.",
    "de": "45 Minuten: letztes Probeinterview wie echt: Kamera, Uhr, Wasser."
   },
   {
    "ru": "15 минут: приготовь пять вопросов интервьюерам о проекте, команде и формате проверки.",
    "en": "15 minutes: prepare five questions for the interviewers about the project, the team and the vetting format.",
    "de": "15 Minuten: Bereite fünf Fragen an die Interviewer vor: Projekt, Team, Ablauf des Vettings."
   },
   {
    "ru": "Ничего нового не учи. Проверь звук и ссылку, ложись раньше.",
    "en": "Learn nothing new. Check the sound and the link, and go to bed early.",
    "de": "Nichts Neues mehr lernen. Ton und Link prüfen, früh schlafen gehen."
   }
  ]
 }
];
