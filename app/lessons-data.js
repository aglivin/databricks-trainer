window.MORE_LESSONS = (window.MORE_LESSONS || []).concat([
{id:"sparkui",w:"0-1 1-2h 1-3g",
ru:{g:"Скорость и наблюдение",t:"Spark UI: почему job упал или завис",s:"user 0 0 h сбой;srv 1 0 n timeline;gate 2 0 h stage;file 2 1 g event log",
f:["Порядок: jobs timeline → самый долгий job → самый долгий stage → skew и spill → I/O",
"Skew: Max duration в Summary Metrics больше 75-го percentile на 50% и более",
"Executor пропал: сначала event log (autoscaling, spot), потом логи executor, потом память",
"На serverless нет Spark UI и логов Spark: смотрите query profile"],
e:[["Найти skew в stage",
`join orders и customers, stage идёт 41 минуту
200 задач`,
`Spark UI -> Jobs -> самый долгий job
-> Stages -> самый долгий stage
-> Summary Metrics`,
`          Median  75th   Max
Duration  18 s    20 s   40 min
Max намного больше 75th: skew
Spill в деталях stage нет: памяти хватает`],
["Stage из одной задачи",
`events: 800 млн строк, 16 ядер
работает одно ядро, остальные ждут`,
`-- было
row_number() OVER (ORDER BY ts)
-- стало
row_number() OVER (
  PARTITION BY device_id ORDER BY ts)`,
`было   1 задача на весь набор
стало  много задач, ядра заняты
то же лечение нужно для gzip, multiLine
и repartition(1): они тоже дают одну задачу
смысл номера изменился: теперь он внутри device_id`],
["ExecutorLostFailure",
`Task 3 in stage 0.0 failed 4 times
ExecutorLostFailure ... Remote RPC client
disassociated
worker: 4 ядра, 16 ГБ`,
`1. compute -> Event log: spot? resize?
2. Spark UI -> Executors -> логи упавшего
3. проверка: 4 ядра и 32 ГБ
   (8 ГБ на ядро вместо 4)
4. SET spark.sql.shuffle.partitions = auto;`,
`в event log пусто -> вероятна память
32 ГБ помогли   -> это память
дальше причина: мало shuffle partitions,
большой broadcast, UDF, skew`]],
z:["Важна память на ядро, а не общая: 8 ядер и 32 ГБ дают те же 4 ГБ на ядро",
"Новые workers не ускорят stage из одной задачи",
"Время узлов в SQL DAG это сумма по всем задачам, а не время по часам"]},
en:{g:"Performance and observability",t:"Spark UI: why a job failed or hangs",s:"user 0 0 h failure;srv 1 0 n timeline;gate 2 0 h stage;file 2 1 g event log",
f:["Order: jobs timeline → longest job → longest stage → skew and spill → I/O",
"Skew: Max duration in Summary Metrics is 50% or more above the 75th percentile",
"Executor lost: event log first (autoscaling, spot), then executor logs, then memory",
"Serverless has no Spark UI and no Spark logs: use the query profile"],
e:[["Find skew in a stage",
`join of orders and customers, stage runs 41 minutes
200 tasks`,
`Spark UI -> Jobs -> longest job
-> Stages -> longest stage
-> Summary Metrics`,
`          Median  75th   Max
Duration  18 s    20 s   40 min
Max is far above 75th: skew
no spill in the stage details: memory is enough`],
["A stage with one task",
`events: 800M rows, 16 cores
one core works, the others wait`,
`-- before
row_number() OVER (ORDER BY ts)
-- after
row_number() OVER (
  PARTITION BY device_id ORDER BY ts)`,
`before  1 task for the whole dataset
after   many tasks, cores are busy
gzip, multiLine and repartition(1)
also lead to a single task
the number now counts inside device_id`],
["ExecutorLostFailure",
`Task 3 in stage 0.0 failed 4 times
ExecutorLostFailure ... Remote RPC client
disassociated
worker: 4 cores, 16 GB`,
`1. compute -> Event log: spot? resize?
2. Spark UI -> Executors -> logs of the failed one
3. test: 4 cores and 32 GB
   (8 GB per core instead of 4)
4. SET spark.sql.shuffle.partitions = auto;`,
`event log is empty -> memory is likely
32 GB helped       -> it is memory
then the cause: few shuffle partitions,
large broadcast, UDF, skew`]],
z:["Memory per core matters, not total memory: 8 cores with 32 GB is still 4 GB per core",
"More workers do not speed up a stage with one task",
"Node times in the SQL DAG are summed over all tasks, not wall-clock time"]},
de:{g:"Performance und Monitoring",t:"Spark UI: warum ein Job scheitert oder hängt",s:"user 0 0 h Fehler;srv 1 0 n timeline;gate 2 0 h stage;file 2 1 g event log",
f:["Reihenfolge: Jobs-Timeline → längster Job → längster Stage → Skew und Spill → I/O",
"Skew: Max duration in den Summary Metrics liegt 50% oder mehr über dem 75. Perzentil",
"Executor weg: zuerst das event log (Autoscaling, Spot), dann Executor-Logs, dann Speicher",
"Auf serverless gibt es weder Spark UI noch Spark-Logs: nutzen Sie das query profile"],
e:[["Skew in einem Stage finden",
`Join von orders und customers, Stage läuft 41 Minuten
200 Tasks`,
`Spark UI -> Jobs -> längster Job
-> Stages -> längster Stage
-> Summary Metrics`,
`          Median  75th   Max
Duration  18 s    20 s   40 min
Max weit über 75th: Skew
kein Spill in den Stage-Details: Speicher reicht`],
["Ein Stage mit nur einem Task",
`events: 800 Mio Zeilen, 16 Kerne
ein Kern arbeitet, die anderen warten`,
`-- vorher
row_number() OVER (ORDER BY ts)
-- nachher
row_number() OVER (
  PARTITION BY device_id ORDER BY ts)`,
`vorher   1 Task für den ganzen Datensatz
nachher  viele Tasks, Kerne ausgelastet
gzip, multiLine und repartition(1)
führen ebenfalls zu einem einzigen Task
die Nummer zählt jetzt je device_id`],
["ExecutorLostFailure",
`Task 3 in stage 0.0 failed 4 times
ExecutorLostFailure ... Remote RPC client
disassociated
Worker: 4 Kerne, 16 GB`,
`1. compute -> Event log: Spot? Resize?
2. Spark UI -> Executors -> Logs des ausgefallenen
3. Test: 4 Kerne und 32 GB
   (8 GB pro Kern statt 4)
4. SET spark.sql.shuffle.partitions = auto;`,
`Event log ist leer -> vermutlich Speicher
32 GB halfen       -> es ist der Speicher
dann die Ursache: wenige shuffle partitions,
großer Broadcast, UDF, Skew`]],
z:["Entscheidend ist der Speicher pro Kern, nicht die Summe: 8 Kerne mit 32 GB sind weiter 4 GB pro Kern",
"Mehr Worker beschleunigen einen Stage mit einem Task nicht",
"Knotenzeiten im SQL-DAG sind die Summe über alle Tasks, nicht die reale Dauer"]},
quiz:[{topic:"Debugging and Deploying",level:2,q:{ru:"В Summary Metrics: 75th percentile 20 секунд, Max 35 минут. Spill нет. Что делать?",en:"Summary Metrics show 75th percentile 20 seconds, Max 35 minutes. There is no spill. What helps?",de:"Summary Metrics: 75. Perzentil 20 Sekunden, Max 35 Minuten. Kein Spill. Was hilft?"},code:null,options:[
{t:{ru:"Проверить, превысил ли partition оба порога AQE skew join",en:"Check whether the partition exceeds both AQE skew join thresholds",de:"Prüfen, ob die Partition beide AQE-Skew-Schwellen übersteigt"},ok:true,why:{ru:"AQE делит partition, только если превышены и множитель медианы, и размер в байтах.",en:"AQE splits a partition only if it exceeds both the median factor and the byte threshold.",de:"AQE teilt eine Partition nur, wenn Median-Faktor und Byte-Schwelle beide überschritten sind."}},
{t:{ru:"Добавить salt к ключу и агрегировать в два шага",en:"Add salt to the key and aggregate in two stages",de:"Den Key salzen und in zwei Stufen aggregieren"},ok:true,why:{ru:"Так один тяжёлый ключ расходится по нескольким задачам.",en:"One heavy key is then spread over several tasks.",de:"So verteilt sich ein schwerer Key auf mehrere Tasks."}},
{t:{ru:"Добавить workers, чтобы долгая задача поделилась",en:"Add workers so that the long task is divided",de:"Worker hinzufügen, damit sich der lange Task teilt"},ok:false,why:{ru:"Одна задача занимает одно ядро, новые ядра будут ждать.",en:"One task uses one core, so the new cores wait.",de:"Ein Task belegt einen Kern, neue Kerne warten nur."}},
{t:{ru:"Увеличить память executor, потому что данных слишком много",en:"Increase executor memory because there is too much data",de:"Executor-Speicher erhöhen, weil es zu viele Daten sind"},ok:false,why:{ru:"Spill нет, значит памяти хватает. Причина в распределении.",en:"There is no spill, so memory is enough. The cause is distribution.",de:"Kein Spill, also reicht der Speicher. Die Ursache ist die Verteilung."}}],
sum:{ru:"Max далеко от 75th percentile: skew. Spill: нехватка памяти.",en:"Max far from the 75th percentile means skew. Spill means low memory.",de:"Max weit über dem 75. Perzentil: Skew. Spill: zu wenig Speicher."}},
{topic:"Debugging and Deploying",level:2,q:{ru:"Самый долгий stage состоит из одной задачи. Какие причины возможны?",en:"The longest stage has exactly one task. Which causes are possible?",de:"Der längste Stage hat genau einen Task. Welche Ursachen sind möglich?"},code:null,options:[
{t:{ru:"Window function без PARTITION BY",en:"A window function without PARTITION BY",de:"Eine Window Function ohne PARTITION BY"},ok:true,why:{ru:"Окно охватывает весь набор, его считает одна задача.",en:"The window covers the whole dataset, so one task computes it.",de:"Das Fenster umfasst alle Daten, ein Task rechnet alles."}},
{t:{ru:"Чтение одного большого файла gzip",en:"Reading one large gzip file",de:"Lesen einer großen gzip-Datei"},ok:true,why:{ru:"Spark не может читать gzip по частям.",en:"Spark cannot read a gzip file in parts.",de:"Spark kann gzip nicht in Teilen lesen."}},
{t:{ru:"Чтение JSON с опцией multiLine",en:"Reading JSON with the multiLine option",de:"Lesen von JSON mit der Option multiLine"},ok:true,why:{ru:"Файл с multiLine не делится на части.",en:"With multiLine the file is not split.",de:"Mit multiLine wird die Datei nicht geteilt."}},
{t:{ru:"Вызов coalesce(1) перед записью",en:"A coalesce(1) call before the write",de:"Ein coalesce(1) vor dem Schreiben"},ok:true,why:{ru:"Все данные попадают в один partition.",en:"All data goes into one partition.",de:"Alle Daten landen in einer Partition."}}],
sum:{ru:"Все четыре. Одна задача значит ноль параллельности.",en:"All four. One task means zero parallelism.",de:"Alle vier. Ein Task heißt: keine Parallelität."}},
{topic:"Debugging and Deploying",level:3,q:{ru:"Job на classic compute упал с ExecutorLostFailure. Что проверить первым?",en:"A job on classic compute failed with ExecutorLostFailure. What do you check first?",de:"Ein Job auf classic compute endet mit ExecutorLostFailure. Was prüfen Sie zuerst?"},code:null,options:[
{t:{ru:"Query profile всех запросов в истории SQL warehouse",en:"The query profiles in the SQL warehouse query history",de:"Das query profile in der SQL-Warehouse-History"},ok:false,why:{ru:"Он показывает операторы запроса, а не причину потери машины.",en:"It shows query operators, not why a machine was lost.",de:"Es zeigt Operatoren der Query, nicht den Grund für den Ausfall."}},
{t:{ru:"Event log compute: resize или потеря spot",en:"The compute event log: resize or spot loss",de:"Das event log: Resize oder Spot-Verlust"},ok:true,why:{ru:"Autoscaling и отзыв spot видны там сразу. Это не ошибка кода.",en:"Autoscaling and spot reclaims show up there. They are not code errors.",de:"Autoscaling und Spot-Entzug stehen dort. Das ist kein Codefehler."}},
{t:{ru:"DESCRIBE HISTORY целевой таблицы Delta",en:"DESCRIBE HISTORY of the target Delta table",de:"DESCRIBE HISTORY der Delta-Zieltabelle"},ok:false,why:{ru:"История хранит commit, а не сбои executor.",en:"History stores commits, not executor failures.",de:"Die History enthält Commits, keine Executor-Ausfälle."}},
{t:{ru:"Метрики expectations в event log pipeline",en:"Expectation metrics in the pipeline event log",de:"Expectation-Metriken im event log der Pipeline"},ok:false,why:{ru:"Они говорят о качестве данных, а не о машинах.",en:"They describe data quality, not machines.",de:"Sie beschreiben Datenqualität, nicht Maschinen."}}],
sum:{ru:"Сначала event log. Если там пусто, ищите проблему памяти.",en:"Event log first. If it explains nothing, look for a memory problem.",de:"Zuerst das event log. Erklärt es nichts, suchen Sie ein Speicherproblem."}},
{topic:"Debugging and Deploying",level:3,q:{ru:"Job перенесли с classic compute на serverless. Он стал медленнее. Чем искать причину?",en:"A job moved from classic compute to serverless and got slower. How do you look for the cause?",de:"Ein Job zog von classic compute auf serverless um und wurde langsamer. Womit suchen Sie die Ursache?"},code:null,options:[
{t:{ru:"Вкладка Stages в Spark UI этого запуска job",en:"The Stages tab in the Spark UI of the run",de:"Der Tab Stages in der Spark UI des Laufs"},ok:false,why:{ru:"На serverless Spark UI нет.",en:"Serverless has no Spark UI.",de:"Auf serverless gibt es keine Spark UI."}},
{t:{ru:"Логи log4j на каждом executor",en:"The log4j output of every executor",de:"Die log4j-Ausgabe jedes Executors"},ok:false,why:{ru:"Логи Spark на serverless недоступны.",en:"Spark logs are not available on serverless.",de:"Spark-Logs sind auf serverless nicht verfügbar."}},
{t:{ru:"Query profile нужного запроса из timeline",en:"The query profile opened from the run timeline",de:"Das query profile aus der Timeline des Laufs"},ok:true,why:{ru:"Timeline запуска ведёт к запросам и их профилям.",en:"The run timeline links to the queries and their profiles.",de:"Die Timeline führt zu den Queries und ihren Profilen."}},
{t:{ru:"Event log compute с событиями resize",en:"The compute event log with resize events",de:"Das event log des Computes mit Resize-Events"},ok:false,why:{ru:"Compute event log на serverless не поддерживается.",en:"Compute event logs are not supported on serverless.",de:"Compute event logs gibt es auf serverless nicht."}}],
sum:{ru:"Classic: Spark UI, event log, логи. Serverless: query profile.",en:"Classic: Spark UI, event log, logs. Serverless: query profile.",de:"Classic: Spark UI, event log, Logs. Serverless: query profile."}}],
sources:["https://docs.databricks.com/aws/en/optimizations/spark-ui-guide/",
"https://docs.databricks.com/aws/en/optimizations/spark-ui-guide/jobs-timeline",
"https://docs.databricks.com/aws/en/optimizations/spark-ui-guide/long-spark-stage-page",
"https://docs.databricks.com/aws/en/optimizations/spark-ui-guide/one-spark-task",
"https://docs.databricks.com/aws/en/optimizations/spark-ui-guide/failing-spark-jobs",
"https://docs.databricks.com/aws/en/optimizations/spark-ui-guide/spark-memory-issues",
"https://docs.databricks.com/aws/en/optimizations/spark-ui-guide/slow-spark-stage-low-io",
"https://docs.databricks.com/aws/en/optimizations/aqe",
"https://docs.databricks.com/aws/en/compute/serverless/limitations",
"https://docs.databricks.com/aws/en/jobs/run-serverless-jobs"]},

{id:"envs",w:"0-1 1-2g 1-3h",
ru:{g:"Пайплайны",t:"Compute для job: режим, среда, память, retry",s:"file 0 0 n job;gate 1 0 h настройки;srv 2 0 g STANDARD;srv 2 1 h OPTIMIZED",
f:["По умолчанию serverless job идёт в performance-optimized: старт обычно меньше минуты. Standard стартует за 4–6 минут и тратит меньше DBU",
"<code>environment_version</code> фиксирует Python и библиотеки. Каждую версию поддерживают три года",
"High memory: 32 ГБ вместо 16 для процесса notebook. Память Spark не меняется",
"Serverless сам повторяет упавшие задачи. На classic без настройки повторов нет"],
e:[["Ночной job дешевле",
`nightly_etl: старт 02:00, нужен к 07:00
в dev важна скорость`,
`resources:
  jobs:
    nightly_etl:
      name: nightly_etl
      performance_target: STANDARD
targets:
  dev:
    resources:
      jobs:
        nightly_etl:
          performance_target: PERFORMANCE_OPTIMIZED`,
`prod  старт через 4–6 минут, меньше DBU
dev   старт обычно меньше минуты
результат одинаковый: runtime один и тот же`],
["Воспроизводимая среда",
`wheel sales-1.4.0 и pandas
сегодня работает, через полгода должно
работать так же`,
`tasks:
  - task_key: load
    environment_key: etl
    spark_python_task:
      python_file: ../src/load.py
environments:
  - environment_key: etl
    spec:
      environment_version: '5'
      dependencies:
        - pandas==2.2.3
        - /Volumes/prod/libs/whl/sales-1.4.0-py3-none-any.whl`,
`Python 3.12.3, pandas 2.2.3, sales 1.4.0
в каждом запуске
изменили код пакета -> поднимите версию,
иначе job возьмёт старый из cache`],
["Не списать деньги дважды",
`задача charge вызывает платёжный API
упала после 300 из 500 вызовов`,
`tasks:
  - task_key: charge
    max_retries: 0
    disable_auto_optimization: true
    notebook_task:
      notebook_path: ../src/charge.ipynb
# надёжнее: ключ идемпотентности в API`,
`только max_retries: 0
  serverless всё ещё может повторить задачу
с disable_auto_optimization: true
  задача падает один раз, решает человек`]],
z:["Performance mode задают на весь job. Срочные и несрочные задачи разделите на два job",
"PySpark в зависимостях ломает сессию serverless",
"Init scripts и compute policies на serverless не работают"]},
en:{g:"Pipelines",t:"Compute for jobs: mode, environment, memory, retry",s:"file 0 0 n job;gate 1 0 h settings;srv 2 0 g STANDARD;srv 2 1 h OPTIMIZED",
f:["Serverless jobs default to performance-optimized: start is typically under a minute. Standard starts in 4 to 6 minutes and uses fewer DBUs",
"<code>environment_version</code> fixes Python and libraries. Each version is supported for three years",
"High memory: 32 GB instead of 16 for the notebook process. Spark memory stays the same",
"Serverless retries failed tasks on its own. Classic does not retry without a setting"],
e:[["A cheaper nightly job",
`nightly_etl: starts 02:00, needed by 07:00
in dev, speed matters`,
`resources:
  jobs:
    nightly_etl:
      name: nightly_etl
      performance_target: STANDARD
targets:
  dev:
    resources:
      jobs:
        nightly_etl:
          performance_target: PERFORMANCE_OPTIMIZED`,
`prod  starts after 4 to 6 minutes, fewer DBUs
dev   typically starts in under a minute
same result: the runtime is the same`],
["A reproducible environment",
`wheel sales-1.4.0 and pandas
works today and must work
the same way in six months`,
`tasks:
  - task_key: load
    environment_key: etl
    spark_python_task:
      python_file: ../src/load.py
environments:
  - environment_key: etl
    spec:
      environment_version: '5'
      dependencies:
        - pandas==2.2.3
        - /Volumes/prod/libs/whl/sales-1.4.0-py3-none-any.whl`,
`Python 3.12.3, pandas 2.2.3, sales 1.4.0
in every run
package code changed -> raise its version,
otherwise the job uses the cached one`],
["Do not charge twice",
`task charge calls a payment API
it failed after 300 of 500 calls`,
`tasks:
  - task_key: charge
    max_retries: 0
    disable_auto_optimization: true
    notebook_task:
      notebook_path: ../src/charge.ipynb
# safer: an idempotency key in the API`,
`only max_retries: 0
  serverless can still retry the task
with disable_auto_optimization: true
  the task fails once, a person decides`]],
z:["Performance mode is set for the whole job. Split urgent and patient tasks into two jobs",
"PySpark in the dependencies breaks the serverless session",
"Init scripts and compute policies do not work on serverless"]},
de:{g:"Pipelines",t:"Compute für Jobs: Modus, Environment, Speicher, Retry",s:"file 0 0 n Job;gate 1 0 h Einstellungen;srv 2 0 g STANDARD;srv 2 1 h OPTIMIZED",
f:["Serverless Jobs laufen standardmäßig performance-optimized: Start meist unter einer Minute. Standard startet in 4–6 Minuten und verbraucht weniger DBUs",
"<code>environment_version</code> legt Python und Libraries fest. Jede Version wird drei Jahre unterstützt",
"High memory: 32 GB statt 16 für den Notebook-Prozess. Der Spark-Speicher bleibt gleich",
"Serverless wiederholt fehlgeschlagene Tasks selbst. Classic tut das ohne Einstellung nicht"],
e:[["Ein günstigerer Nacht-Job",
`nightly_etl: Start 02:00, gebraucht um 07:00
in dev zählt Tempo`,
`resources:
  jobs:
    nightly_etl:
      name: nightly_etl
      performance_target: STANDARD
targets:
  dev:
    resources:
      jobs:
        nightly_etl:
          performance_target: PERFORMANCE_OPTIMIZED`,
`prod  Start nach 4–6 Minuten, weniger DBUs
dev   Start meist unter einer Minute
gleiches Ergebnis: die Runtime ist dieselbe`],
["Ein reproduzierbares Environment",
`Wheel sales-1.4.0 und pandas
läuft heute und muss in sechs Monaten
genauso laufen`,
`tasks:
  - task_key: load
    environment_key: etl
    spark_python_task:
      python_file: ../src/load.py
environments:
  - environment_key: etl
    spec:
      environment_version: '5'
      dependencies:
        - pandas==2.2.3
        - /Volumes/prod/libs/whl/sales-1.4.0-py3-none-any.whl`,
`Python 3.12.3, pandas 2.2.3, sales 1.4.0
in jedem Lauf
Paketcode geändert -> Version erhöhen,
sonst nimmt der Job die alte aus dem Cache`],
["Nicht doppelt abbuchen",
`Task charge ruft eine Zahlungs-API auf
Abbruch nach 300 von 500 Aufrufen`,
`tasks:
  - task_key: charge
    max_retries: 0
    disable_auto_optimization: true
    notebook_task:
      notebook_path: ../src/charge.ipynb
# sicherer: Idempotenz-Key in der API`,
`nur max_retries: 0
  serverless kann den Task trotzdem wiederholen
mit disable_auto_optimization: true
  der Task scheitert einmal, ein Mensch entscheidet`]],
z:["Der Performance mode gilt für den ganzen Job. Trennen Sie eilige und geduldige Tasks in zwei Jobs",
"PySpark in den Dependencies zerstört die Serverless-Session",
"Init scripts und compute policies funktionieren auf serverless nicht"]},
quiz:[{topic:"Developing Code",level:2,q:{ru:"Какой serverless job стоит перевести в standard mode?",en:"Which serverless job should move to standard mode?",de:"Welcher Serverless-Job passt in den standard mode?"},code:null,options:[
{t:{ru:"Ночная загрузка, запас до отчёта три часа",en:"A nightly load, three hours before the report",de:"Nächtlicher Load, drei Stunden vor dem Report"},ok:true,why:{ru:"Задержка старта в 4–6 минут не мешает, DBU меньше.",en:"A start of 4 to 6 minutes does no harm and DBUs go down.",de:"4–6 Minuten Startzeit stören nicht, die DBUs sinken."}},
{t:{ru:"Запуск каждые три минуты по новым файлам",en:"A run every three minutes for new files",de:"Ein Lauf alle drei Minuten für neue Dateien"},ok:false,why:{ru:"Старт дольше интервала: запуски встанут в очередь.",en:"The start takes longer than the interval, so runs queue up.",de:"Der Start dauert länger als das Intervall, Läufe stauen sich."}},
{t:{ru:"Разовый backfill за прошлые пять лет",en:"A one-time backfill of the last five years",de:"Ein einmaliger Backfill über fünf Jahre"},ok:true,why:{ru:"Backfill обычно не срочный, режим для него подходит.",en:"A backfill is usually not urgent, so the mode fits.",de:"Ein Backfill ist meist nicht eilig, der Modus passt."}},
{t:{ru:"Задача, результат которой ждёт пользователь",en:"A task whose result a user is waiting for",de:"Ein Task, auf den ein Benutzer wartet"},ok:false,why:{ru:"Человек увидит несколько минут простоя.",en:"The person would see several minutes of idle time.",de:"Die Person sieht mehrere Minuten Leerlauf."}}],
sum:{ru:"Standard для расписаний с запасом времени. Optimized там, где ждут результат.",en:"Standard for schedules with slack. Optimized where someone waits.",de:"Standard für Zeitpläne mit Puffer. Optimized, wo jemand wartet."}},
{topic:"Developing Code",level:3,q:{ru:"Serverless notebook падает с out of memory на <code>toPandas()</code>. Что поможет?",en:"A serverless notebook runs out of memory in <code>toPandas()</code>. What helps?",de:"Ein Serverless-Notebook bricht bei <code>toPandas()</code> mit out of memory ab. Was hilft?"},code:null,options:[
{t:{ru:"Включить High memory в панели Environment",en:"Turn on High memory in the Environment pane",de:"High memory im Environment-Bereich einschalten"},ok:true,why:{ru:"<code>toPandas()</code> собирает данные в процесс Python, а он получит 32 ГБ.",en:"<code>toPandas()</code> collects data into the Python process, which then gets 32 GB.",de:"<code>toPandas()</code> holt die Daten in den Python-Prozess, der dann 32 GB hat."}},
{t:{ru:"Сначала агрегировать в Spark, потом собирать",en:"Aggregate in Spark first, then collect",de:"Zuerst in Spark aggregieren, dann sammeln"},ok:true,why:{ru:"В Python приедет маленький результат.",en:"Only a small result reaches Python.",de:"In Python kommt nur ein kleines Ergebnis an."}},
{t:{ru:"Поднять <code>spark.executor.memory</code> в notebook",en:"Raise <code>spark.executor.memory</code> in the notebook",de:"<code>spark.executor.memory</code> im Notebook erhöhen"},ok:false,why:{ru:"Serverless принимает только короткий список параметров Spark, этого там нет.",en:"Serverless accepts only a short list of Spark settings, and this is not one of them.",de:"Serverless erlaubt nur wenige Spark-Parameter, dieser gehört nicht dazu."}},
{t:{ru:"Перевести job в performance-optimized mode",en:"Switch the job to performance-optimized mode",de:"Den Job auf performance-optimized umstellen"},ok:false,why:{ru:"Режим меняет скорость старта и масштабирования, а не память notebook.",en:"The mode changes start and scale-up speed, not notebook memory.",de:"Der Modus ändert Start und Skalierung, nicht den Notebook-Speicher."}}],
sum:{ru:"High memory лечит процесс Python, а не Spark.",en:"High memory fixes the Python process, not Spark.",de:"High memory hilft dem Python-Prozess, nicht Spark."}},
{topic:"Developing Code",level:3,q:{ru:"Задача на serverless не идемпотентна и должна выполниться не более одного раза. Чего достаточно?",en:"A serverless task is not idempotent and must run at most once. What is sufficient?",de:"Ein Serverless-Task ist nicht idempotent und darf höchstens einmal laufen. Was genügt?"},code:null,options:[
{t:{ru:"Не задавать retry policy: по умолчанию повторов нет",en:"Leave the retry policy empty: the default is no retry",de:"Keine Retry Policy setzen: Standard ist kein Retry"},ok:false,why:{ru:"Так на classic. Serverless повторяет сам.",en:"That holds on classic. Serverless retries on its own.",de:"Das gilt auf classic. Serverless wiederholt selbst."}},
{t:{ru:"Поставить только <code>max_retries: 0</code> у задачи",en:"Set only <code>max_retries: 0</code> on the task",de:"Nur <code>max_retries: 0</code> am Task setzen"},ok:false,why:{ru:"Auto-optimization добавляет повторы сверх этой настройки.",en:"Auto-optimization can retry in addition to this setting.",de:"Auto-optimization kann zusätzlich zu dieser Einstellung wiederholen."}},
{t:{ru:"Без повторов и с <code>disable_auto_optimization: true</code>",en:"No retries plus <code>disable_auto_optimization: true</code>",de:"Keine Retries und <code>disable_auto_optimization: true</code>"},ok:true,why:{ru:"Так отключены и ваши повторы, и повторы платформы.",en:"This turns off both your retries and those of the platform.",de:"Damit sind Ihre Retries und die der Plattform aus."}},
{t:{ru:"Перевести job на <code>performance_target: STANDARD</code>",en:"Switch the job to <code>performance_target: STANDARD</code>",de:"Den Job auf <code>performance_target: STANDARD</code> umstellen"},ok:false,why:{ru:"Режим производительности не управляет повторами.",en:"Performance mode does not control retries.",de:"Der Performance mode steuert keine Retries."}}],
sum:{ru:"Лучше всего сделать задачу идемпотентной. Тогда повторы безопасны.",en:"Best of all, make the task idempotent. Then retries are safe.",de:"Am besten machen Sie den Task idempotent. Dann sind Retries sicher."}},
{topic:"Developing Code",level:2,q:{ru:"Job использует только serverless. Команда хочет одинаковые библиотеки в каждом запуске. Что сработает?",en:"A job uses only serverless. The team wants the same libraries in every run. What works?",de:"Ein Job nutzt nur serverless. Das Team will in jedem Lauf dieselben Libraries. Was funktioniert?"},code:null,options:[
{t:{ru:"Init script с командами <code>pip install</code>",en:"An init script with <code>pip install</code> commands",de:"Ein Init Script mit <code>pip install</code>"},ok:false,why:{ru:"Serverless не поддерживает init scripts.",en:"Serverless does not support init scripts.",de:"Serverless unterstützt keine Init Scripts."}},
{t:{ru:"Compute policy со списком библиотек",en:"A compute policy with a library list",de:"Eine compute policy mit Library-Liste"},ok:false,why:{ru:"Compute policies на serverless не поддерживаются.",en:"Compute policies are not supported on serverless.",de:"compute policies werden auf serverless nicht unterstützt."}},
{t:{ru:"Зависимости по имени, без номеров версий",en:"Dependencies by name, without versions",de:"Dependencies nur mit Namen, ohne Version"},ok:false,why:{ru:"Без версии пакет может прийти другой.",en:"Without a version a different package can be resolved.",de:"Ohne Version kann ein anderes Paket kommen."}},
{t:{ru:"Dependencies с <code>pyspark==4.0.0</code> в списке",en:"Dependencies that include <code>pyspark==4.0.0</code>",de:"Dependencies mit <code>pyspark==4.0.0</code>"},ok:false,why:{ru:"Установка PySpark останавливает сессию с ошибкой.",en:"Installing PySpark stops the session with an error.",de:"Die Installation von PySpark beendet die Session mit Fehler."}}],
sum:{ru:"Ни один. Нужны <code>environment_version</code> и точные версии в <code>dependencies</code>.",en:"None. You need <code>environment_version</code> and pinned versions in <code>dependencies</code>.",de:"Keine. Nötig sind <code>environment_version</code> und feste Versionen in <code>dependencies</code>."}}],
sources:["https://docs.databricks.com/aws/en/compute/serverless/performance-modes",
"https://docs.databricks.com/aws/en/compute/serverless/dependencies",
"https://docs.databricks.com/aws/en/compute/serverless/limitations",
"https://docs.databricks.com/aws/en/compute/serverless/best-practices",
"https://docs.databricks.com/aws/en/jobs/run-serverless-jobs",
"https://docs.databricks.com/aws/en/jobs/configure-task",
"https://docs.databricks.com/aws/en/dev-tools/bundles/job-task-types",
"https://docs.databricks.com/aws/en/release-notes/serverless/environment-version/",
"https://docs.databricks.com/aws/en/spark/conf",
"https://spark.apache.org/docs/latest/api/python/reference/pyspark.sql/api/pyspark.sql.DataFrame.toPandas.html"]},

{id:"windows",w:"0-1 1-2g",
ru:{g:"Потоки и трансформации",t:"Window functions, join и агрегации",s:"file 0 0 n строки;srv 1 0 h OVER;log 2 0 g те же строки",
f:["GROUP BY сворачивает строки, OVER оставляет каждую строку",
"<code>row_number</code> 1, 2, 3 · <code>rank</code> 1, 1, 3 · <code>dense_rank</code> 1, 1, 2",
"С ORDER BY рамка по умолчанию RANGE до текущей строки: равные значения входят вместе",
"ROLLUP по N колонкам даёт N+1 уровней, CUBE даёт 2^N"],
e:[["Последняя строка на ключ",
`cust  ts     city
1     09:00  Graz
1     11:00  Wien
2     10:00  Linz`,
`SELECT * FROM src
QUALIFY row_number() OVER (
  PARTITION BY cust ORDER BY ts DESC) = 1;

w = Window.partitionBy("cust").orderBy(F.desc("ts"))
(df.withColumn("rn", F.row_number().over(w))
   .where("rn = 1").drop("rn"))`,
`cust  ts     city
1     11:00  Wien
2     10:00  Linz
WHERE не видит window function, QUALIFY видит`],
["Нарастающая сумма и равные даты",
`id  d      amt
1   01.12  10
2   02.12  20
3   02.12  30
4   03.12   5`,
`SELECT id,
  sum(amt) OVER (ORDER BY d) AS by_range,
  sum(amt) OVER (ORDER BY d, id
    ROWS BETWEEN UNBOUNDED PRECEDING
         AND CURRENT ROW) AS by_rows
FROM t;`,
`id  by_range  by_rows
1   10        10
2   60        30   <- RANGE взял обе строки 02.12
3   60        60
4   65        65`],
["Join удвоил выручку",
`orders:   (o1, AT, 100) (o2, DE, 50)
payments: (o1, 60) (o1, 40) (o2, 50)
верная выручка: 150`,
`-- неверно: 250
SELECT sum(o.amt) FROM orders o
JOIN payments p USING (id);
-- верно: сначала свернуть, потом join
WITH p AS (SELECT id, sum(paid) paid
  FROM payments GROUP BY id)
SELECT o.country, sum(o.amt) amt,
       sum(p.paid) paid
FROM orders o LEFT JOIN p USING (id)
GROUP BY ROLLUP (o.country);`,
`country  amt  paid
AT       100  100
DE       50   50
null     150  150   <- строка итога`]],
z:["Без PARTITION BY всё окно считает одна задача",
"NULL не равен NULL в join. Нужно совпадение: <code>&lt;=&gt;</code>",
"При равных ORDER BY <code>row_number</code> выбирает строку случайно: добавьте уникальную колонку"]},
en:{g:"Streaming and transformations",t:"Window functions, joins and aggregations",s:"file 0 0 n rows;srv 1 0 h OVER;log 2 0 g same rows",
f:["GROUP BY collapses rows, OVER keeps every row",
"<code>row_number</code> 1, 2, 3 · <code>rank</code> 1, 1, 3 · <code>dense_rank</code> 1, 1, 2",
"With ORDER BY the default frame is RANGE up to the current row: equal values enter together",
"ROLLUP over N columns gives N+1 levels, CUBE gives 2^N"],
e:[["Latest row per key",
`cust  ts     city
1     09:00  Graz
1     11:00  Wien
2     10:00  Linz`,
`SELECT * FROM src
QUALIFY row_number() OVER (
  PARTITION BY cust ORDER BY ts DESC) = 1;

w = Window.partitionBy("cust").orderBy(F.desc("ts"))
(df.withColumn("rn", F.row_number().over(w))
   .where("rn = 1").drop("rn"))`,
`cust  ts     city
1     11:00  Wien
2     10:00  Linz
WHERE cannot use a window function, QUALIFY can`],
["Running total with equal dates",
`id  d      amt
1   01.12  10
2   02.12  20
3   02.12  30
4   03.12   5`,
`SELECT id,
  sum(amt) OVER (ORDER BY d) AS by_range,
  sum(amt) OVER (ORDER BY d, id
    ROWS BETWEEN UNBOUNDED PRECEDING
         AND CURRENT ROW) AS by_rows
FROM t;`,
`id  by_range  by_rows
1   10        10
2   60        30   <- RANGE took both rows of 02.12
3   60        60
4   65        65`],
["A join doubled revenue",
`orders:   (o1, AT, 100) (o2, DE, 50)
payments: (o1, 60) (o1, 40) (o2, 50)
correct revenue: 150`,
`-- wrong: 250
SELECT sum(o.amt) FROM orders o
JOIN payments p USING (id);
-- right: aggregate first, then join
WITH p AS (SELECT id, sum(paid) paid
  FROM payments GROUP BY id)
SELECT o.country, sum(o.amt) amt,
       sum(p.paid) paid
FROM orders o LEFT JOIN p USING (id)
GROUP BY ROLLUP (o.country);`,
`country  amt  paid
AT       100  100
DE       50   50
null     150  150   <- total row`]],
z:["Without PARTITION BY one task computes the whole window",
"NULL does not equal NULL in a join. To match them use <code>&lt;=&gt;</code>",
"With ties in ORDER BY <code>row_number</code> picks an arbitrary row: add a unique column"]},
de:{g:"Streaming und Transformationen",t:"Window Functions, Joins und Aggregationen",s:"file 0 0 n Zeilen;srv 1 0 h OVER;log 2 0 g gleiche Zeilen",
f:["GROUP BY fasst Zeilen zusammen, OVER behält jede Zeile",
"<code>row_number</code> 1, 2, 3 · <code>rank</code> 1, 1, 3 · <code>dense_rank</code> 1, 1, 2",
"Mit ORDER BY gilt standardmäßig RANGE bis zur aktuellen Zeile: gleiche Werte zählen gemeinsam",
"ROLLUP über N Spalten ergibt N+1 Ebenen, CUBE ergibt 2^N"],
e:[["Letzte Zeile pro Key",
`cust  ts     city
1     09:00  Graz
1     11:00  Wien
2     10:00  Linz`,
`SELECT * FROM src
QUALIFY row_number() OVER (
  PARTITION BY cust ORDER BY ts DESC) = 1;

w = Window.partitionBy("cust").orderBy(F.desc("ts"))
(df.withColumn("rn", F.row_number().over(w))
   .where("rn = 1").drop("rn"))`,
`cust  ts     city
1     11:00  Wien
2     10:00  Linz
WHERE kennt keine Window Function, QUALIFY schon`],
["Laufende Summe bei gleichen Daten",
`id  d      amt
1   01.12  10
2   02.12  20
3   02.12  30
4   03.12   5`,
`SELECT id,
  sum(amt) OVER (ORDER BY d) AS by_range,
  sum(amt) OVER (ORDER BY d, id
    ROWS BETWEEN UNBOUNDED PRECEDING
         AND CURRENT ROW) AS by_rows
FROM t;`,
`id  by_range  by_rows
1   10        10
2   60        30   <- RANGE nahm beide Zeilen vom 02.12
3   60        60
4   65        65`],
["Ein Join verdoppelt den Umsatz",
`orders:   (o1, AT, 100) (o2, DE, 50)
payments: (o1, 60) (o1, 40) (o2, 50)
richtiger Umsatz: 150`,
`-- falsch: 250
SELECT sum(o.amt) FROM orders o
JOIN payments p USING (id);
-- richtig: erst aggregieren, dann joinen
WITH p AS (SELECT id, sum(paid) paid
  FROM payments GROUP BY id)
SELECT o.country, sum(o.amt) amt,
       sum(p.paid) paid
FROM orders o LEFT JOIN p USING (id)
GROUP BY ROLLUP (o.country);`,
`country  amt  paid
AT       100  100
DE       50   50
null     150  150   <- Summenzeile`]],
z:["Ohne PARTITION BY rechnet ein Task das ganze Fenster",
"NULL ist im Join nicht gleich NULL. Für Treffer: <code>&lt;=&gt;</code>",
"Bei Gleichstand in ORDER BY wählt <code>row_number</code> eine beliebige Zeile: eindeutige Spalte ergänzen"]},
quiz:[{topic:"Data Manipulation",level:2,q:{ru:"Нужны две самые дорогие позиции в каждом отделе. При равной цене все равные входят в результат, но третья по величине цена не входит. Что даст это?",en:"You need the two highest prices per department. Rows with equal prices all count, but the third highest price does not. What returns this?",de:"Gesucht: die zwei höchsten Preise je Abteilung. Zeilen mit gleichem Preis zählen alle, der dritthöchste Preis nicht. Was liefert das?"},code:`SELECT * FROM items
QUALIFY f() OVER (PARTITION BY dept ORDER BY price DESC) <= 2`,options:[
{t:{ru:"<code>dense_rank()</code> на месте <code>f()</code>",en:"<code>dense_rank()</code> in place of <code>f()</code>",de:"<code>dense_rank()</code> anstelle von <code>f()</code>"},ok:true,why:{ru:"Номера без пропусков: 1 и 2 это ровно две цены.",en:"Ranks have no gaps, so 1 and 2 are exactly two prices.",de:"Ränge ohne Lücken: 1 und 2 sind genau zwei Preise."}},
{t:{ru:"<code>row_number()</code> на месте <code>f()</code>",en:"<code>row_number()</code> in place of <code>f()</code>",de:"<code>row_number()</code> anstelle von <code>f()</code>"},ok:false,why:{ru:"Вернёт ровно две строки и потеряет равные цены.",en:"It returns exactly two rows and drops equal prices.",de:"Liefert genau zwei Zeilen und verliert gleiche Preise."}},
{t:{ru:"<code>rank()</code> на месте <code>f()</code>",en:"<code>rank()</code> in place of <code>f()</code>",de:"<code>rank()</code> anstelle von <code>f()</code>"},ok:false,why:{ru:"При двух первых местах следующая цена получит 3 и пропадёт.",en:"With two rows in first place the next price gets rank 3 and is lost.",de:"Bei zwei ersten Plätzen bekommt der nächste Preis Rang 3 und fehlt."}},
{t:{ru:"<code>max(price)</code> на месте <code>f()</code>",en:"<code>max(price)</code> in place of <code>f()</code>",de:"<code>max(price)</code> anstelle von <code>f()</code>"},ok:false,why:{ru:"Сравнит цену с числом 2, а не номер строки.",en:"It compares a price with 2, not a position.",de:"Vergleicht einen Preis mit 2, nicht eine Position."}}],
sum:{ru:"Считаете строки: row_number. Считаете значения: dense_rank.",en:"Counting rows: row_number. Counting values: dense_rank.",de:"Zeilen zählen: row_number. Werte zählen: dense_rank."}},
{topic:"Data Manipulation",level:3,q:{ru:"Датчик иногда присылает NULL. Нужно подставить последнее известное значение. Что верно?",en:"A sensor sometimes sends NULL. You need the last known value instead. What is true?",de:"Ein Sensor liefert manchmal NULL. Gesucht ist der letzte bekannte Wert. Was stimmt?"},code:`SELECT ts, last_value(temp) IGNORE NULLS OVER (
  PARTITION BY sensor ORDER BY ts) AS temp_filled
FROM readings`,options:[
{t:{ru:"Запрос решает задачу без других изменений",en:"The query solves the task as written",de:"Die Query löst die Aufgabe unverändert"},ok:true,why:{ru:"Рамка по умолчанию идёт от начала до текущей строки, NULL пропущены.",en:"The default frame runs from the start to the current row, and NULLs are skipped.",de:"Der Standard-Frame reicht vom Anfang bis zur aktuellen Zeile, NULLs entfallen."}},
{t:{ru:"Нужна рамка до <code>UNBOUNDED FOLLOWING</code>",en:"The frame must reach <code>UNBOUNDED FOLLOWING</code>",de:"Der Frame muss bis <code>UNBOUNDED FOLLOWING</code> gehen"},ok:false,why:{ru:"Тогда в прошлое попадёт самое позднее значение, то есть будущее.",en:"Then the latest value of the partition, the future, leaks into the past.",de:"Dann landet der späteste Wert, also die Zukunft, in der Vergangenheit."}},
{t:{ru:"Первые NULL до первого замера останутся NULL",en:"NULLs before the first reading stay NULL",de:"NULLs vor der ersten Messung bleiben NULL"},ok:true,why:{ru:"Предыдущего значения ещё нет.",en:"There is no earlier value yet.",de:"Es gibt noch keinen früheren Wert."}},
{t:{ru:"Без <code>IGNORE NULLS</code> результат будет тем же",en:"Without <code>IGNORE NULLS</code> the result is the same",de:"Ohne <code>IGNORE NULLS</code> bleibt das Ergebnis gleich"},ok:false,why:{ru:"По умолчанию RESPECT NULLS: вернётся NULL текущей строки.",en:"The default is RESPECT NULLS, so the current NULL comes back.",de:"Standard ist RESPECT NULLS: das aktuelle NULL kommt zurück."}}],
sum:{ru:"Заполнение вперёд: last_value с IGNORE NULLS и рамкой до текущей строки.",en:"Forward fill: last_value with IGNORE NULLS and a frame up to the current row.",de:"Forward Fill: last_value mit IGNORE NULLS und Frame bis zur aktuellen Zeile."}},
{topic:"Data Manipulation",level:2,q:{ru:"Запрос группирует по <code>CUBE(country, channel)</code>. Какие уровни он посчитает?",en:"A query groups by <code>CUBE(country, channel)</code>. Which levels does it compute?",de:"Eine Query gruppiert mit <code>CUBE(country, channel)</code>. Welche Ebenen berechnet sie?"},code:null,options:[
{t:{ru:"Каждая пара страны и канала",en:"Every pair of country and channel",de:"Jedes Paar aus Land und Kanal"},ok:true,why:{ru:"Это самый подробный уровень.",en:"This is the most detailed level.",de:"Das ist die feinste Ebene."}},
{t:{ru:"Итог по стране для всех каналов",en:"Total per country for all channels",de:"Summe je Land über alle Kanäle"},ok:true,why:{ru:"Уровень <code>(country)</code> есть и в CUBE, и в ROLLUP.",en:"The level <code>(country)</code> exists in CUBE and in ROLLUP.",de:"Die Ebene <code>(country)</code> gibt es in CUBE und ROLLUP."}},
{t:{ru:"Итог по каналу для всех стран",en:"Total per channel for all countries",de:"Summe je Kanal über alle Länder"},ok:true,why:{ru:"Его даёт CUBE. ROLLUP в этом порядке его не даёт.",en:"CUBE gives it. ROLLUP in this order does not.",de:"CUBE liefert sie, ROLLUP in dieser Reihenfolge nicht."}},
{t:{ru:"Общий итог одной строкой",en:"A grand total in one row",de:"Gesamtsumme in einer Zeile"},ok:true,why:{ru:"Пустой набор <code>()</code> входит в CUBE.",en:"The empty set <code>()</code> is part of CUBE.",de:"Die leere Menge <code>()</code> gehört zu CUBE."}}],
sum:{ru:"Все четыре: 2^2 = 4 уровня. ROLLUP дал бы три.",en:"All four: 2^2 = 4 levels. ROLLUP would give three.",de:"Alle vier: 2^2 = 4 Ebenen. ROLLUP ergäbe drei."}},
{topic:"Data Manipulation",level:3,q:{ru:"После join заказов с оплатами сумма заказов выросла. У части заказов несколько оплат. Что исправит сумму?",en:"After joining orders with payments the order total grew. Some orders have several payments. What fixes the total?",de:"Nach dem Join von Bestellungen und Zahlungen ist die Bestellsumme zu hoch. Manche Bestellungen haben mehrere Zahlungen. Was korrigiert sie?"},code:null,options:[
{t:{ru:"Свернуть оплаты до одной строки на заказ до join",en:"Aggregate payments to one row per order before the join",de:"Zahlungen vor dem Join auf eine Zeile je Bestellung verdichten"},ok:true,why:{ru:"Гранулярность обеих сторон станет одинаковой.",en:"Both sides then have the same grain.",de:"Beide Seiten haben dann dieselbe Granularität."}},
{t:{ru:"Заменить inner join на left join с той же таблицей",en:"Replace the inner join with a left join to the same table",de:"Den Inner Join durch einen Left Join ersetzen"},ok:false,why:{ru:"Left join тоже размножит строку на каждую оплату.",en:"A left join also repeats the row for every payment.",de:"Auch der Left Join vervielfacht die Zeile je Zahlung."}},
{t:{ru:"Считать <code>sum(DISTINCT amt)</code> после join таблиц",en:"Compute <code>sum(DISTINCT amt)</code> after the join",de:"Nach dem Join <code>sum(DISTINCT amt)</code> rechnen"},ok:false,why:{ru:"Два разных заказа по 100 дадут 100 вместо 200.",en:"Two different orders of 100 would give 100 instead of 200.",de:"Zwei verschiedene Bestellungen zu 100 ergäben 100 statt 200."}},
{t:{ru:"Взять semi join, если колонки оплат не нужны",en:"Use a semi join if no payment columns are needed",de:"Semi Join nehmen, wenn keine Zahlungsspalten nötig sind"},ok:true,why:{ru:"Semi join проверяет наличие пары и не размножает строки.",en:"A semi join only checks for a match and does not repeat rows.",de:"Ein Semi Join prüft nur auf Treffer und vervielfacht nichts."}}],
sum:{ru:"Перед join спросите: одна строка справа на один ключ?",en:"Before a join ask: is there one row per key on the right?",de:"Vor dem Join fragen: gibt es rechts genau eine Zeile je Key?"}}],
sources:["https://docs.databricks.com/aws/en/sql/language-manual/sql-ref-window-functions",
"https://docs.databricks.com/aws/en/sql/language-manual/sql-ref-syntax-window-functions-frame",
"https://docs.databricks.com/aws/en/pyspark/reference/classes/window",
"https://docs.databricks.com/aws/en/sql/language-manual/sql-ref-syntax-qry-select-qualify",
"https://docs.databricks.com/aws/en/sql/language-manual/functions/rank",
"https://docs.databricks.com/aws/en/sql/language-manual/functions/last_value",
"https://docs.databricks.com/aws/en/sql/language-manual/sql-ref-syntax-qry-select-groupby",
"https://docs.databricks.com/aws/en/sql/language-manual/sql-ref-syntax-qry-select-join",
"https://docs.databricks.com/aws/en/sql/language-manual/sql-ref-null-semantics",
"https://docs.databricks.com/aws/en/optimizations/spark-ui-guide/one-spark-task"]},

{id:"erase",w:"0-1 1-2h 2-3g",
ru:{g:"Защита данных",t:"GDPR и retention: удалить по-настоящему",s:"log 0 0 n строка;gate 1 0 h DELETE;srv 2 0 h PURGE;file 2 1 g VACUUM",
f:["DELETE создаёт новую версию. Старые файлы остаются в хранилище и доступны через time travel",
"С deletion vectors строка остаётся и в текущем файле: сначала <code>REORG … APPLY (PURGE)</code>, потом VACUUM",
"VACUUM удаляет файлы старше <code>deletedFileRetentionDuration</code>, по умолчанию 7 дней",
"Порядок по слоям: источник, Bronze, Silver, Gold"],
e:[["Один человек, одна таблица",
`users: user_id 5, eve@example.com
управляемая таблица, deletion vectors включены`,
`DELETE FROM users WHERE user_id = 5;
REORG TABLE users APPLY (PURGE);
-- через 7 дней
VACUUM users;`,
`шаг     SELECT  файлы в хранилище
DELETE  нет     email ещё в текущем файле
REORG   нет     email только в старых файлах
VACUUM  нет     email удалён`],
["Пачка запросов и поток ниже",
`deletion_requests: 1200 user_id
bronze.clicks -> поток -> silver.clicks -> MV gold`,
`MERGE INTO bronze.clicks t
USING deletion_requests r
ON t.user_id = r.user_id
WHEN MATCHED THEN DELETE;

MERGE INTO silver.clicks t
USING deletion_requests r
ON t.user_id = r.user_id
WHEN MATCHED THEN DELETE;

spark.readStream
  .option("skipChangeCommits", "true")
  .table("bronze.clicks")`,
`без skipChangeCommits: поток упадёт на DELETE
с ним: поток идёт дальше, но удаления
  сам не переносит, поэтому второй MERGE
MV gold: refresh пересчитает сама`],
["Срок хранения без job",
`правило: физически удалить логи
не позже 30 дней после created_at
retention файлов: 7 дней`,
`-- 30 - 6 (буфер) - 7 (retention) = 17
ALTER TABLE prod.web.logs
  DELETE ROWS 17 DAYS AFTER created_at;

SELECT operation_type, start_time
FROM system.storage
  .predictive_optimization_operations_history
WHERE table_name = 'logs'
  AND operation_type IN
    ('DELETE','PURGE','VACUUM');`,
`день 17     строка просрочена
до дня 20   DELETE
до дня 27   проходит retention файла
до дня 30   VACUUM удалил файл
точный час не гарантирован: проверяйте
по системной таблице`]],
z:["Маскирование и псевдонимизация оставляют риск узнать человека. Удаление надёжнее",
"Full refresh streaming table читает источник заново. Если Kafka уже стёрла старое, данные потеряны",
"Auto TTL требует predictive optimization и не работает на materialized views"]},
en:{g:"Data protection",t:"GDPR and retention: delete for real",s:"log 0 0 n row;gate 1 0 h DELETE;srv 2 0 h PURGE;file 2 1 g VACUUM",
f:["DELETE creates a new version. Old files stay in storage and remain reachable by time travel",
"With deletion vectors the row also stays in the current file: first <code>REORG … APPLY (PURGE)</code>, then VACUUM",
"VACUUM removes files older than <code>deletedFileRetentionDuration</code>, 7 days by default",
"Order by layer: source, Bronze, Silver, Gold"],
e:[["One person, one table",
`users: user_id 5, eve@example.com
managed table, deletion vectors on`,
`DELETE FROM users WHERE user_id = 5;
REORG TABLE users APPLY (PURGE);
-- 7 days later
VACUUM users;`,
`step    SELECT  files in storage
DELETE  gone    email still in the current file
REORG   gone    email only in old files
VACUUM  gone    email removed`],
["A batch of requests and a stream below",
`deletion_requests: 1200 user_ids
bronze.clicks -> stream -> silver.clicks -> MV gold`,
`MERGE INTO bronze.clicks t
USING deletion_requests r
ON t.user_id = r.user_id
WHEN MATCHED THEN DELETE;

MERGE INTO silver.clicks t
USING deletion_requests r
ON t.user_id = r.user_id
WHEN MATCHED THEN DELETE;

spark.readStream
  .option("skipChangeCommits", "true")
  .table("bronze.clicks")`,
`without skipChangeCommits: the stream fails on DELETE
with it: the stream goes on but does not
  carry deletes, hence the second MERGE
MV gold: a refresh recalculates it`],
["Retention without a job",
`rule: physically remove logs
no later than 30 days after created_at
file retention: 7 days`,
`-- 30 - 6 (buffer) - 7 (retention) = 17
ALTER TABLE prod.web.logs
  DELETE ROWS 17 DAYS AFTER created_at;

SELECT operation_type, start_time
FROM system.storage
  .predictive_optimization_operations_history
WHERE table_name = 'logs'
  AND operation_type IN
    ('DELETE','PURGE','VACUUM');`,
`day 17        the row expires
by day 20     DELETE
by day 27     file retention has passed
by day 30     VACUUM has removed the file
the exact hour is not guaranteed: check
the system table`]],
z:["Masking and pseudonymization leave a risk of reidentification. Deletion is safer",
"A full refresh of a streaming table rereads the source. If Kafka has already dropped old data, it is lost",
"Auto TTL needs predictive optimization and does not work on materialized views"]},
de:{g:"Datenschutz",t:"GDPR und Retention: wirklich löschen",s:"log 0 0 n Zeile;gate 1 0 h DELETE;srv 2 0 h PURGE;file 2 1 g VACUUM",
f:["DELETE erzeugt eine neue Version. Alte Dateien bleiben im Speicher und sind per time travel lesbar",
"Mit deletion vectors bleibt die Zeile auch in der aktuellen Datei: erst <code>REORG … APPLY (PURGE)</code>, dann VACUUM",
"VACUUM entfernt Dateien, die älter als <code>deletedFileRetentionDuration</code> sind, standardmäßig 7 Tage",
"Reihenfolge nach Schichten: Quelle, Bronze, Silver, Gold"],
e:[["Eine Person, eine Tabelle",
`users: user_id 5, eve@example.com
Managed Table, deletion vectors aktiv`,
`DELETE FROM users WHERE user_id = 5;
REORG TABLE users APPLY (PURGE);
-- 7 Tage später
VACUUM users;`,
`Schritt SELECT  Dateien im Speicher
DELETE  weg     E-Mail noch in aktueller Datei
REORG   weg     E-Mail nur in alten Dateien
VACUUM  weg     E-Mail entfernt`],
["Viele Anfragen und ein Stream dahinter",
`deletion_requests: 1200 user_ids
bronze.clicks -> Stream -> silver.clicks -> MV gold`,
`MERGE INTO bronze.clicks t
USING deletion_requests r
ON t.user_id = r.user_id
WHEN MATCHED THEN DELETE;

MERGE INTO silver.clicks t
USING deletion_requests r
ON t.user_id = r.user_id
WHEN MATCHED THEN DELETE;

spark.readStream
  .option("skipChangeCommits", "true")
  .table("bronze.clicks")`,
`ohne skipChangeCommits: der Stream bricht beim DELETE ab
mit: der Stream läuft weiter, überträgt aber
  keine Deletes, daher das zweite MERGE
MV gold: ein Refresh rechnet sie neu`],
["Aufbewahrungsfrist ohne Job",
`Regel: Logs physisch entfernen,
spätestens 30 Tage nach created_at
Datei-Retention: 7 Tage`,
`-- 30 - 6 (Puffer) - 7 (Retention) = 17
ALTER TABLE prod.web.logs
  DELETE ROWS 17 DAYS AFTER created_at;

SELECT operation_type, start_time
FROM system.storage
  .predictive_optimization_operations_history
WHERE table_name = 'logs'
  AND operation_type IN
    ('DELETE','PURGE','VACUUM');`,
`Tag 17        die Zeile läuft ab
bis Tag 20    DELETE
bis Tag 27    Datei-Retention ist vorbei
bis Tag 30    VACUUM hat die Datei entfernt
der genaue Zeitpunkt ist nicht garantiert:
in der System Table prüfen`]],
z:["Maskierung und Pseudonymisierung lassen ein Risiko der Re-Identifikation. Löschen ist sicherer",
"Ein Full Refresh der streaming table liest die Quelle neu. Hat Kafka alte Daten verworfen, sind sie weg",
"Auto TTL braucht predictive optimization und funktioniert nicht auf materialized views"]},
quiz:[{topic:"Ensuring Data Security and Compliance",level:2,q:{ru:"На таблице включены deletion vectors. Выполнили DELETE и через 8 дней VACUUM. Что верно?",en:"A table has deletion vectors. DELETE ran, and VACUUM ran 8 days later. What is true?",de:"Eine Tabelle hat deletion vectors. DELETE lief, 8 Tage später VACUUM. Was stimmt?"},code:null,options:[
{t:{ru:"Данные строки физически удалены из хранилища",en:"The row data is physically gone from storage",de:"Die Zeile ist physisch aus dem Speicher entfernt"},ok:false,why:{ru:"Текущий файл всё ещё содержит строку, VACUUM его не трогает.",en:"The current file still holds the row, and VACUUM does not touch it.",de:"Die aktuelle Datei enthält die Zeile noch, VACUUM lässt sie stehen."}},
{t:{ru:"Строка может лежать в текущем файле данных",en:"The row can still sit in a current data file",de:"Die Zeile kann noch in einer aktuellen Datei liegen"},ok:true,why:{ru:"Deletion vector только пометил её удалённой.",en:"The deletion vector only marked it as deleted.",de:"Der deletion vector hat sie nur als gelöscht markiert."}},
{t:{ru:"До VACUUM не хватало REORG с APPLY (PURGE)",en:"REORG with APPLY (PURGE) was missing before VACUUM",de:"Vor VACUUM fehlte REORG mit APPLY (PURGE)"},ok:true,why:{ru:"REORG переписывает файлы без помеченных строк.",en:"REORG rewrites the files without the marked rows.",de:"REORG schreibt die Dateien ohne die markierten Zeilen neu."}},
{t:{ru:"SELECT снова покажет строку после VACUUM",en:"SELECT shows the row again after VACUUM",de:"SELECT zeigt die Zeile nach VACUUM wieder"},ok:false,why:{ru:"Для запросов строка удалена сразу после DELETE.",en:"For queries the row is gone right after DELETE.",de:"Für Queries ist die Zeile direkt nach DELETE weg."}}],
sum:{ru:"С deletion vectors: DELETE, REORG PURGE, срок retention, VACUUM.",en:"With deletion vectors: DELETE, REORG PURGE, retention period, VACUUM.",de:"Mit deletion vectors: DELETE, REORG PURGE, Retention-Frist, VACUUM."}},
{topic:"Ensuring Data Security and Compliance",level:3,q:{ru:"Из Bronze удалили пользователя. Streaming table в Silver читает Bronze. Какие шаги завершат удаление и сохранят поток?",en:"A user was deleted from Bronze. A streaming table in Silver reads Bronze. Which steps finish the deletion and keep the stream alive?",de:"Ein Benutzer wurde in Bronze gelöscht. Eine streaming table in Silver liest Bronze. Welche Schritte schließen die Löschung ab und erhalten den Stream?"},code:null,options:[
{t:{ru:"Удалить те же строки в Silver командой DML",en:"Delete the same rows in Silver with DML",de:"Dieselben Zeilen in Silver per DML löschen"},ok:true,why:{ru:"Поток из Delta передаёт только новые строки, удаления нет.",en:"A Delta stream only carries new rows, not deletes.",de:"Ein Delta-Stream überträgt nur neue Zeilen, keine Deletes."}},
{t:{ru:"Читать Bronze с опцией <code>skipChangeCommits</code>",en:"Read Bronze with the option <code>skipChangeCommits</code>",de:"Bronze mit der Option <code>skipChangeCommits</code> lesen"},ok:true,why:{ru:"Поток пропустит commit с DELETE и не упадёт.",en:"The stream skips the DELETE commit and does not fail.",de:"Der Stream überspringt den DELETE-Commit und bricht nicht ab."}},
{t:{ru:"Ничего: Silver удалит строки при обновлении",en:"Nothing: Silver removes the rows at the next update",de:"Nichts: Silver löscht die Zeilen beim nächsten Update"},ok:false,why:{ru:"Так ведёт себя materialized view, а не streaming table.",en:"That is how a materialized view behaves, not a streaming table.",de:"So verhält sich eine materialized view, keine streaming table."}},
{t:{ru:"Сменить trigger потока на более частый запуск",en:"Give the stream a more frequent trigger",de:"Dem Stream einen häufigeren Trigger geben"},ok:false,why:{ru:"Частота не меняет обработку удалений.",en:"Frequency does not change how deletes are handled.",de:"Die Häufigkeit ändert nichts am Umgang mit Deletes."}}],
sum:{ru:"Streaming table: DML плюс skipChangeCommits. Materialized view: refresh.",en:"Streaming table: DML plus skipChangeCommits. Materialized view: refresh.",de:"Streaming table: DML plus skipChangeCommits. Materialized view: Refresh."}},
{topic:"Ensuring Data Security and Compliance",level:3,q:{ru:"Строки должны исчезнуть из хранилища за 90 дней. Retention файлов 30 дней. Какой срок указать в <code>DELETE ROWS … DAYS AFTER</code>?",en:"Rows must leave storage within 90 days. File retention is 30 days. Which period belongs in <code>DELETE ROWS … DAYS AFTER</code>?",de:"Zeilen müssen in 90 Tagen aus dem Speicher sein. Datei-Retention: 30 Tage. Welche Frist gehört in <code>DELETE ROWS … DAYS AFTER</code>?"},code:null,options:[
{t:{ru:"90 дней, как в требовании",en:"90 days, as in the requirement",de:"90 Tage, wie gefordert"},ok:false,why:{ru:"Физическое удаление случится позже, срок нарушен.",en:"Physical removal happens later, so the limit is broken.",de:"Die physische Entfernung kommt später, die Frist ist verletzt."}},
{t:{ru:"60 дней, минус retention",en:"60 days, minus retention",de:"60 Tage, minus Retention"},ok:false,why:{ru:"Не учтён буфер до 6 дней на DELETE и VACUUM.",en:"It ignores the buffer of up to 6 days for DELETE and VACUUM.",de:"Der Puffer von bis zu 6 Tagen für DELETE und VACUUM fehlt."}},
{t:{ru:"54 дня, минус retention и буфер",en:"54 days, minus retention and buffer",de:"54 Tage, minus Retention und Puffer"},ok:true,why:{ru:"90 минус 30 минус 6. Формула из документации.",en:"90 minus 30 minus 6, the formula from the docs.",de:"90 minus 30 minus 6, die Formel aus der Doku."}},
{t:{ru:"84 дня, минус только буфер",en:"84 days, minus the buffer only",de:"84 Tage, nur minus Puffer"},ok:false,why:{ru:"Файл ещё 30 дней хранится для time travel.",en:"The file stays another 30 days for time travel.",de:"Die Datei bleibt weitere 30 Tage für time travel."}}],
sum:{ru:"Срок = цель − 6 − retention файлов. Потом проверьте системную таблицу.",en:"Period = target − 6 − file retention. Then check the system table.",de:"Frist = Ziel − 6 − Datei-Retention. Danach die System Table prüfen."}},
{topic:"Ensuring Data Security and Compliance",level:2,q:{ru:"Человек требует удалить его данные. Какое одно действие само по себе завершает удаление?",en:"A person asks for erasure. Which single action completes it on its own?",de:"Eine Person verlangt die Löschung ihrer Daten. Welche einzelne Aktion schließt sie allein ab?"},code:null,options:[
{t:{ru:"Маска на колонках с именем и email",en:"A mask on the name and email columns",de:"Eine Maske auf Name und E-Mail"},ok:false,why:{ru:"Данные остаются, скрыт только вывод.",en:"The data stays, only the output is hidden.",de:"Die Daten bleiben, nur die Ausgabe ist verdeckt."}},
{t:{ru:"DELETE в таблицах слоя Gold",en:"DELETE in the Gold tables",de:"DELETE in den Gold-Tabellen"},ok:false,why:{ru:"Bronze, Silver и источник сохранят строки.",en:"Bronze, Silver and the source keep the rows.",de:"Bronze, Silver und die Quelle behalten die Zeilen."}},
{t:{ru:"VACUUM всех таблиц каталога",en:"VACUUM on every table of the catalog",de:"VACUUM auf allen Tabellen des Katalogs"},ok:false,why:{ru:"Без DELETE удалять нечего: строки текущие.",en:"Without DELETE there is nothing to remove: the rows are current.",de:"Ohne DELETE gibt es nichts zu entfernen: die Zeilen sind aktuell."}},
{t:{ru:"DELETE в Bronze без других шагов",en:"DELETE in Bronze with no other step",de:"DELETE in Bronze ohne weitere Schritte"},ok:false,why:{ru:"Останутся старые файлы, Silver, Gold и источник.",en:"Old files, Silver, Gold and the source remain.",de:"Alte Dateien, Silver, Gold und die Quelle bleiben."}}],
sum:{ru:"Ни одно. Это процесс: источник, все слои, PURGE, VACUUM, проверка.",en:"None. It is a process: source, all layers, PURGE, VACUUM, check.",de:"Keine. Es ist ein Prozess: Quelle, alle Schichten, PURGE, VACUUM, Prüfung."}}],
sources:["https://docs.databricks.com/aws/en/ldp/gdpr",
"https://docs.databricks.com/aws/en/tables/operations/vacuum",
"https://docs.databricks.com/aws/en/tables/operations/auto-ttl",
"https://docs.databricks.com/aws/en/tables/features/deletion-vectors",
"https://docs.databricks.com/aws/en/tables/history",
"https://docs.databricks.com/aws/en/sql/language-manual/delta-reorg-table"]},

{id:"sdpchoice",w:"0-1 1-2g 1-3h",
ru:{g:"Пайплайны",t:"Structured Streaming или pipeline",s:"log 0 0 n поток;gate 1 0 h что важнее?;srv 2 0 g pipeline;file 2 1 h свой код",
f:["Pipeline: вы описываете таблицы. Порядок, checkpoints и повторы берёт на себя система",
"Structured Streaming: вы пишете каждый шаг, checkpoint и trigger сами. Больше контроля и больше работы",
"Для новых ETL и streaming задач Databricks рекомендует Lakeflow pipelines",
"Свой код оправдан, когда нужна особая логика шагов или уже есть рабочий код"],
e:[["Одна таблица двумя способами",
`JSON-файлы в /Volumes/main/raw/orders
цель: таблица orders_raw`,
`(spark.readStream.format("cloudFiles")
  .option("cloudFiles.format", "json")
  .option("cloudFiles.schemaLocation", ckpt)
  .load("/Volumes/main/raw/orders")
  .writeStream
  .option("checkpointLocation", ckpt)
  .trigger(availableNow=True)
  .toTable("main.shop.orders_raw"))

CREATE OR REFRESH STREAMING TABLE orders_raw
AS SELECT * FROM STREAM read_files(
  "/Volumes/main/raw/orders", format => "json");`,
`обе версии читают только новые файлы
сверху: checkpoint и trigger ваши
снизу: checkpoint ведёт pipeline
одна таблица: разница небольшая`],
["Цепочка с качеством данных",
`orders_raw: 1000 строк, у 12 amount меньше 0
ещё нужна сумма по дням`,
`CREATE OR REFRESH STREAMING TABLE orders_clean (
  CONSTRAINT positive EXPECT (amount >= 0)
    ON VIOLATION DROP ROW
) AS SELECT * FROM STREAM(orders_raw);

CREATE OR REFRESH MATERIALIZED VIEW daily AS
SELECT order_date, sum(amount) AS total
FROM orders_clean GROUP BY order_date;`,
`orders_clean: 988 строк, daily после неё
12 отброшенных строк видны в event log
своим кодом: два job tasks, checkpoint,
проверка, счётчик ошибок и пересчёт сумм`],
["Своя логика в каждом batch",
`готовый код пишет один batch в две таблицы
batch 42: orders записан, audit упал`,
`def write(batch, batch_id):
    batch.persist()
    for name in ["orders", "audit"]:
        (batch.write
          .option("txnAppId", "shop-fanout")
          .option("txnVersion", batch_id)
          .mode("append")
          .saveAsTable(f"main.shop.{name}"))
    batch.unpersist()

(events.writeStream.foreachBatch(write)
  .option("checkpointLocation", ckpt)
  .start())`,
`повтор batch 42:
  orders: та же пара txn, запись пропущена
  audit: записан
дублей нет, но об этом позаботились вы
запуск: Lakeflow Job, режим Continuous`]],
z:["<code>foreachBatch</code> сам даёт только at-least-once. Без <code>txnVersion</code> или MERGE по ключу повтор создаст дубли",
"Задержка ниже секунды не решает выбор: real-time mode есть и в Structured Streaming, и в pipelines",
"Для своего потока не берите all-purpose compute и autoscaling: только jobs compute"]},
en:{g:"Pipelines",t:"Structured Streaming or a pipeline",s:"log 0 0 n stream;gate 1 0 h what matters?;srv 2 0 g pipeline;file 2 1 h own code",
f:["Pipeline: you describe tables. The system handles order, checkpoints and retries",
"Structured Streaming: you write every step, checkpoint and trigger. More control and more work",
"For new ETL and streaming workloads Databricks recommends Lakeflow pipelines",
"Own code makes sense for special step logic or when working code already exists"],
e:[["One table in two ways",
`JSON files in /Volumes/main/raw/orders
target: table orders_raw`,
`(spark.readStream.format("cloudFiles")
  .option("cloudFiles.format", "json")
  .option("cloudFiles.schemaLocation", ckpt)
  .load("/Volumes/main/raw/orders")
  .writeStream
  .option("checkpointLocation", ckpt)
  .trigger(availableNow=True)
  .toTable("main.shop.orders_raw"))

CREATE OR REFRESH STREAMING TABLE orders_raw
AS SELECT * FROM STREAM read_files(
  "/Volumes/main/raw/orders", format => "json");`,
`both versions read only new files
top: checkpoint and trigger are yours
bottom: the pipeline keeps the checkpoint
one table: the difference is small`],
["A chain with data quality",
`orders_raw: 1000 rows, 12 have amount below 0
daily totals are needed too`,
`CREATE OR REFRESH STREAMING TABLE orders_clean (
  CONSTRAINT positive EXPECT (amount >= 0)
    ON VIOLATION DROP ROW
) AS SELECT * FROM STREAM(orders_raw);

CREATE OR REFRESH MATERIALIZED VIEW daily AS
SELECT order_date, sum(amount) AS total
FROM orders_clean GROUP BY order_date;`,
`orders_clean: 988 rows, daily runs after it
the 12 dropped rows show in the event log
own code: two job tasks, a checkpoint,
a check, an error counter and the totals logic`],
["Own logic in every batch",
`existing code writes a batch to two tables
batch 42: orders is written, audit failed`,
`def write(batch, batch_id):
    batch.persist()
    for name in ["orders", "audit"]:
        (batch.write
          .option("txnAppId", "shop-fanout")
          .option("txnVersion", batch_id)
          .mode("append")
          .saveAsTable(f"main.shop.{name}"))
    batch.unpersist()

(events.writeStream.foreachBatch(write)
  .option("checkpointLocation", ckpt)
  .start())`,
`retry of batch 42:
  orders: same txn pair, write is skipped
  audit: written
no duplicates, but you took care of it
run it as a Lakeflow Job in Continuous mode`]],
z:["<code>foreachBatch</code> alone is at-least-once. Without <code>txnVersion</code> or a MERGE on a key a retry creates duplicates",
"Sub-second latency does not decide: real-time mode exists in Structured Streaming and in pipelines",
"Do not run your own stream on all-purpose compute or with autoscaling: use jobs compute"]},
de:{g:"Pipelines",t:"Structured Streaming oder Pipeline",s:"log 0 0 n Stream;gate 1 0 h was zählt?;srv 2 0 g Pipeline;file 2 1 h eigener Code",
f:["Pipeline: Sie beschreiben Tabellen. Reihenfolge, Checkpoints und Retries übernimmt das System",
"Structured Streaming: Sie schreiben jeden Schritt, Checkpoint und Trigger. Mehr Kontrolle, mehr Arbeit",
"Für neue ETL- und Streaming-Aufgaben empfiehlt Databricks Lakeflow Pipelines",
"Eigener Code lohnt sich bei spezieller Ablauflogik oder wenn er schon läuft"],
e:[["Eine Tabelle, zwei Wege",
`JSON-Dateien in /Volumes/main/raw/orders
Ziel: Tabelle orders_raw`,
`(spark.readStream.format("cloudFiles")
  .option("cloudFiles.format", "json")
  .option("cloudFiles.schemaLocation", ckpt)
  .load("/Volumes/main/raw/orders")
  .writeStream
  .option("checkpointLocation", ckpt)
  .trigger(availableNow=True)
  .toTable("main.shop.orders_raw"))

CREATE OR REFRESH STREAMING TABLE orders_raw
AS SELECT * FROM STREAM read_files(
  "/Volumes/main/raw/orders", format => "json");`,
`beide Varianten lesen nur neue Dateien
oben: Checkpoint und Trigger sind Ihre Sache
unten: Die Pipeline führt den Checkpoint
eine Tabelle: kleiner Unterschied`],
["Kette mit Datenqualität",
`orders_raw: 1000 Zeilen, 12 mit amount unter 0
dazu die Summe pro Tag`,
`CREATE OR REFRESH STREAMING TABLE orders_clean (
  CONSTRAINT positive EXPECT (amount >= 0)
    ON VIOLATION DROP ROW
) AS SELECT * FROM STREAM(orders_raw);

CREATE OR REFRESH MATERIALIZED VIEW daily AS
SELECT order_date, sum(amount) AS total
FROM orders_clean GROUP BY order_date;`,
`orders_clean: 988 Zeilen, danach daily
die 12 verworfenen Zeilen stehen im Event Log
eigener Code: zwei Job Tasks, Checkpoint,
Prüfung, Fehlerzähler und Summenlogik`],
["Eigene Logik in jedem Batch",
`vorhandener Code schreibt in zwei Tabellen
Batch 42: orders geschrieben, audit gescheitert`,
`def write(batch, batch_id):
    batch.persist()
    for name in ["orders", "audit"]:
        (batch.write
          .option("txnAppId", "shop-fanout")
          .option("txnVersion", batch_id)
          .mode("append")
          .saveAsTable(f"main.shop.{name}"))
    batch.unpersist()

(events.writeStream.foreachBatch(write)
  .option("checkpointLocation", ckpt)
  .start())`,
`Wiederholung von Batch 42:
  orders: gleiches txn-Paar, übersprungen
  audit: geschrieben
keine Duplikate, aber dafür sorgten Sie
Start: Lakeflow Job im Modus Continuous`]],
z:["<code>foreachBatch</code> allein ist at-least-once. Ohne <code>txnVersion</code> oder MERGE über einen Key entstehen beim Retry Duplikate",
"Latenz unter einer Sekunde entscheidet nicht: Real-Time Mode gibt es in Structured Streaming und in Pipelines",
"Eigene Streams nicht auf All-Purpose Compute oder mit Autoscaling betreiben: Jobs Compute nehmen"]},
quiz:[{topic:"Developing Code for Data Processing using Python and SQL",level:2,q:{ru:"Где свой код Structured Streaming разумнее, чем новый Lakeflow pipeline?",en:"Where is your own Structured Streaming code a better fit than a new Lakeflow pipeline?",de:"Wo passt eigener Structured-Streaming-Code besser als eine neue Lakeflow Pipeline?"},code:null,options:[
{t:{ru:"Пять связанных таблиц с проверками качества",en:"Five dependent tables with quality checks",de:"Fünf abhängige Tabellen mit Qualitätsprüfungen"},ok:false,why:{ru:"Порядок и expectations pipeline даёт готовыми.",en:"A pipeline gives you ordering and expectations ready-made.",de:"Reihenfolge und Expectations liefert die Pipeline fertig."}},
{t:{ru:"История клиентов SCD Type 2 из CDC-потока",en:"Customer history as SCD Type 2 from a CDC feed",de:"Kundenhistorie als SCD Type 2 aus CDC-Feed"},ok:false,why:{ru:"Для этого есть AUTO CDC, свой MERGE сложнее.",en:"AUTO CDC does this, a hand-written MERGE is harder.",de:"Dafür gibt es AUTO CDC, eigenes MERGE ist schwerer."}},
{t:{ru:"Поток, где ответ нужен быстрее секунды",en:"A stream that must answer in under a second",de:"Ein Stream mit Antwort unter einer Sekunde"},ok:false,why:{ru:"Real-time mode есть в обоих вариантах.",en:"Both options have real-time mode.",de:"Real-Time Mode gibt es in beiden Varianten."}},
{t:{ru:"Рабочий код с особым порядком шагов",en:"Working code with its own step order",de:"Laufender Code mit eigener Schrittfolge"},ok:true,why:{ru:"Полный контроль над выполнением это сила процедурного кода.",en:"Full control over execution is the strength of procedural code.",de:"Volle Kontrolle über den Ablauf ist die Stärke prozeduralen Codes."}}],
sum:{ru:"Новый ETL: pipeline. Особый контроль или готовый код: Structured Streaming.",en:"New ETL: pipeline. Special control or existing code: Structured Streaming.",de:"Neues ETL: Pipeline. Besondere Kontrolle oder vorhandener Code: Structured Streaming."}},
{topic:"Developing Code for Data Processing using Python and SQL",level:1,q:{ru:"Что Lakeflow pipeline делает за вас по сравнению со своим streaming-кодом?",en:"What does a Lakeflow pipeline do for you compared with your own streaming code?",de:"Was nimmt Ihnen eine Lakeflow Pipeline gegenüber eigenem Streaming-Code ab?"},code:null,options:[
{t:{ru:"Определяет порядок обновления таблиц",en:"Works out the order of table updates",de:"Bestimmt die Reihenfolge der Tabellen"},ok:true,why:{ru:"Он видит зависимости в запросах.",en:"It sees the dependencies in the queries.",de:"Sie erkennt die Abhängigkeiten in den Queries."}},
{t:{ru:"Хранит checkpoints для каждого flow",en:"Keeps checkpoints for every flow",de:"Verwaltet Checkpoints für jeden Flow"},ok:true,why:{ru:"После сбоя обновление продолжит с того же места.",en:"After a failure the update resumes from there.",de:"Nach einem Fehler geht es dort weiter."}},
{t:{ru:"Пишет метрики качества в event log",en:"Writes quality metrics to the event log",de:"Schreibt Qualitätsmetriken ins Event Log"},ok:true,why:{ru:"Их дают expectations, отдельный код не нужен.",en:"Expectations provide them without extra code.",de:"Expectations liefern sie ohne zusätzlichen Code."}},
{t:{ru:"Применяет поздние CDC-события по порядку",en:"Applies late CDC events in the right order",de:"Wendet späte CDC-Events richtig geordnet an"},ok:true,why:{ru:"AUTO CDC сравнивает колонку <code>SEQUENCE BY</code>.",en:"AUTO CDC compares the <code>SEQUENCE BY</code> column.",de:"AUTO CDC vergleicht die Spalte <code>SEQUENCE BY</code>."}}],
sum:{ru:"Всё это в своём коде пришлось бы писать и поддерживать.",en:"In your own code you would write and maintain all of this.",de:"In eigenem Code müssten Sie all das schreiben und pflegen."}},
{topic:"Developing Code for Data Processing using Python and SQL",level:3,q:{ru:"Код pipeline должен работать и на открытом Apache Spark Declarative Pipelines. Чего избегать?",en:"Pipeline code must also run on open Apache Spark Declarative Pipelines. What should you avoid?",de:"Pipeline-Code soll auch auf offenen Apache Spark Declarative Pipelines laufen. Was meiden?"},code:null,options:[
{t:{ru:"Streaming tables и append flows",en:"Streaming tables and append flows",de:"Streaming Tables und Append Flows"},ok:false,why:{ru:"Они есть в открытой версии.",en:"They exist in the open version.",de:"Die offene Version kennt sie."}},
{t:{ru:"AUTO CDC для SCD Type 1 и 2",en:"AUTO CDC for SCD Type 1 and 2",de:"AUTO CDC für SCD Type 1 und 2"},ok:true,why:{ru:"Это добавка Lakeflow pipelines.",en:"This is an addition of Lakeflow pipelines.",de:"Das ist eine Ergänzung von Lakeflow Pipelines."}},
{t:{ru:"Expectations для качества данных",en:"Expectations for data quality",de:"Expectations für Datenqualität"},ok:true,why:{ru:"В открытой версии их нет.",en:"The open version does not have them.",de:"In der offenen Version fehlen sie."}},
{t:{ru:"Materialized views на SQL",en:"Materialized views in SQL",de:"Materialized Views in SQL"},ok:false,why:{ru:"Они переносимы.",en:"They are portable.",de:"Sie sind portabel."}}],
sum:{ru:"Только в Lakeflow: AUTO CDC, expectations, event log, foreachBatch sinks, continuous mode.",en:"Lakeflow only: AUTO CDC, expectations, event log, foreachBatch sinks, continuous mode.",de:"Nur in Lakeflow: AUTO CDC, Expectations, Event Log, foreachBatch Sinks, Continuous Mode."}},
{topic:"Developing Code for Data Processing using Python and SQL",level:3,q:{ru:"Поток со своим кодом перенесли в job на serverless. Trigger <code>processingTime</code> не поддерживается, а данные нужны постоянно. Что делать?",en:"A hand-written stream moved to a serverless job. The <code>processingTime</code> trigger is not supported, but data must flow all the time. What to do?",de:"Ein eigener Stream zog in einen Serverless-Job um. Der Trigger <code>processingTime</code> geht nicht, die Daten sollen aber ständig fließen. Was tun?"},code:null,options:[
{t:{ru:"Перенести в serverless pipeline, mode Continuous",en:"Move it to a serverless pipeline, mode Continuous",de:"In eine Serverless Pipeline, Modus Continuous, umziehen"},ok:true,why:{ru:"Так Databricks советует вести непрерывный поток на serverless.",en:"Databricks advises this for continuous streams on serverless.",de:"Das rät Databricks für dauerhafte Streams auf Serverless."}},
{t:{ru:"Поставить <code>availableNow</code> и считать поток постоянным",en:"Set <code>availableNow</code> and treat the stream as continuous",de:"<code>availableNow</code> setzen und als Dauerstream ansehen"},ok:false,why:{ru:"Он обработает доступное и остановится.",en:"It processes what is there and stops.",de:"Er verarbeitet das Vorhandene und stoppt."}},
{t:{ru:"Оставить код и вернуть job на jobs compute",en:"Keep the code and move the job back to jobs compute",de:"Code behalten und den Job auf Jobs Compute zurückstellen"},ok:true,why:{ru:"На classic compute этот trigger работает.",en:"This trigger works on classic compute.",de:"Auf Classic Compute funktioniert dieser Trigger."}},
{t:{ru:"Запустить тот же код на all-purpose compute",en:"Run the same code on all-purpose compute",de:"Denselben Code auf All-Purpose Compute starten"},ok:false,why:{ru:"Для production потоков это не рекомендуют.",en:"This is not recommended for production streams.",de:"Für Produktions-Streams wird das nicht empfohlen."}}],
sum:{ru:"Serverless job: только <code>availableNow</code> или <code>once</code>. Постоянно: pipeline.",en:"Serverless job: only <code>availableNow</code> or <code>once</code>. All the time: pipeline.",de:"Serverless-Job: nur <code>availableNow</code> oder <code>once</code>. Dauerhaft: Pipeline."}}],
sources:["https://docs.databricks.com/aws/en/data-engineering/choose-etl-approach",
"https://docs.databricks.com/aws/en/data-engineering/procedural-vs-declarative",
"https://docs.databricks.com/aws/en/ldp/concepts/spark-declarative-pipelines",
"https://docs.databricks.com/aws/en/ldp/best-practices/processing-guarantees",
"https://docs.databricks.com/aws/en/ldp/real-time",
"https://docs.databricks.com/aws/en/structured-streaming/production",
"https://docs.databricks.com/aws/en/structured-streaming/foreach",
"https://docs.databricks.com/aws/en/structured-streaming/delta-lake"]},

{id:"cdctarget",w:"0-1 1-2g 1-3h",
ru:{g:"Потоки и трансформации",t:"CDC в таблицы Delta и Iceberg",s:"db 0 0 n источник;log 1 0 h изменения;file 2 0 g Delta: AUTO CDC;file 2 1 h Iceberg: MERGE",
f:["CDC-запись это ключ, операция, значения и номер порядка. Без номера порядка поздние события портят данные",
"Цель Delta: <code>AUTO CDC</code> в streaming table. Он сам решает порядок и удаления",
"Цель managed Iceberg: AUTO CDC не поддерживается. Пишите <code>MERGE</code> внутри <code>foreachBatch</code>",
"Источник без CDC, только полные выгрузки: <code>AUTO CDC FROM SNAPSHOT</code> сравнит их сам"],
e:[["Delta: AUTO CDC",
`id  city  op      seq
1   Graz  INSERT  1
2   Linz  INSERT  1
1   Wien  UPDATE  3
1   Bonn  UPDATE  2
2   null  DELETE  4`,
`CREATE OR REFRESH STREAMING TABLE customers;

CREATE FLOW customers_cdc AS
AUTO CDC INTO customers
FROM STREAM(customers_changes)
KEYS (id)
APPLY AS DELETE WHEN op = 'DELETE'
SEQUENCE BY seq
COLUMNS * EXCEPT (op, seq)
STORED AS SCD TYPE 1;`,
`id  city
1   Wien
Bonn пришёл позже, но seq 2 меньше 3
строка 2 удалена
повтор тех же событий ничего не изменит`],
["Iceberg: MERGE в каждом batch",
`main.ice.customers: USING ICEBERG
в одном batch два события для id 1:
seq 2 Bonn, seq 3 Wien`,
`def upsert(batch, batch_id):
    w = Window.partitionBy("id").orderBy(
        F.col("seq").desc())
    (batch.withColumn("rn", F.row_number().over(w))
       .where("rn = 1").drop("rn")
       .createOrReplaceTempView("ch"))
    batch.sparkSession.sql("""
      MERGE INTO main.ice.customers t
      USING ch s ON t.id = s.id
      WHEN MATCHED AND s.seq > t.seq
        THEN UPDATE SET *
      WHEN NOT MATCHED THEN INSERT *""")

(changes.writeStream.foreachBatch(upsert)
  .option("checkpointLocation", ckpt)
  .trigger(availableNow=True).start())`,
`id 1: Wien, seq 3
без шага rn = 1 MERGE упал бы:
две строки источника на одну строку цели
повтор batch безопасен: seq 3 не больше 3
Trino или Flink читают таблицу напрямую`],
["Удаление и позднее событие",
`batch 1: id 7 DELETE, seq 12
batch 2: id 7 UPDATE Graz, seq 11 (опоздал)
в потоке есть колонка deleted`,
`MERGE INTO main.ice.customers t
USING ch s ON t.id = s.id
WHEN MATCHED AND s.seq > t.seq
  THEN UPDATE SET *
WHEN NOT MATCHED THEN INSERT *;

CREATE OR REPLACE VIEW main.ice.customers_live AS
SELECT * EXCEPT (deleted, seq)
FROM main.ice.customers
WHERE NOT deleted;`,
`после batch 1: id 7, seq 12, deleted = true
после batch 2: без изменений, 11 меньше 12
с WHEN MATCHED THEN DELETE строки бы не было,
и batch 2 вставил бы клиента 7 снова
старые метки deleted чистит отдельный job`]],
z:["AUTO CDC хранит метку удаления два дня. События могут опаздывать дольше: увеличьте <code>pipelines.cdc.tombstoneGCThresholdInSeconds</code>",
"Full refresh цели AUTO CDC теряет историю, если источник хранит изменения только несколько дней",
"Внешние Iceberg-клиенты не видят change data feed. Его читает только Databricks"]},
en:{g:"Streaming and transformations",t:"CDC into Delta and Iceberg tables",s:"db 0 0 n source;log 1 0 h changes;file 2 0 g Delta: AUTO CDC;file 2 1 h Iceberg: MERGE",
f:["A CDC record is a key, an operation, values and a sequence number. Without the sequence late events corrupt data",
"Delta target: <code>AUTO CDC</code> into a streaming table. It handles order and deletes itself",
"Managed Iceberg target: AUTO CDC is not supported. Write a <code>MERGE</code> inside <code>foreachBatch</code>",
"Source without CDC, only full exports: <code>AUTO CDC FROM SNAPSHOT</code> compares them for you"],
e:[["Delta: AUTO CDC",
`id  city  op      seq
1   Graz  INSERT  1
2   Linz  INSERT  1
1   Wien  UPDATE  3
1   Bonn  UPDATE  2
2   null  DELETE  4`,
`CREATE OR REFRESH STREAMING TABLE customers;

CREATE FLOW customers_cdc AS
AUTO CDC INTO customers
FROM STREAM(customers_changes)
KEYS (id)
APPLY AS DELETE WHEN op = 'DELETE'
SEQUENCE BY seq
COLUMNS * EXCEPT (op, seq)
STORED AS SCD TYPE 1;`,
`id  city
1   Wien
Bonn arrived later, but seq 2 is below 3
row 2 is deleted
replaying the same events changes nothing`],
["Iceberg: MERGE in every batch",
`main.ice.customers: USING ICEBERG
one batch has two events for id 1:
seq 2 Bonn, seq 3 Wien`,
`def upsert(batch, batch_id):
    w = Window.partitionBy("id").orderBy(
        F.col("seq").desc())
    (batch.withColumn("rn", F.row_number().over(w))
       .where("rn = 1").drop("rn")
       .createOrReplaceTempView("ch"))
    batch.sparkSession.sql("""
      MERGE INTO main.ice.customers t
      USING ch s ON t.id = s.id
      WHEN MATCHED AND s.seq > t.seq
        THEN UPDATE SET *
      WHEN NOT MATCHED THEN INSERT *""")

(changes.writeStream.foreachBatch(upsert)
  .option("checkpointLocation", ckpt)
  .trigger(availableNow=True).start())`,
`id 1: Wien, seq 3
without the rn = 1 step MERGE would fail:
two source rows for one target row
retrying a batch is safe: 3 is not above 3
Trino or Flink read the table directly`],
["A delete and a late event",
`batch 1: id 7 DELETE, seq 12
batch 2: id 7 UPDATE Graz, seq 11 (late)
the stream has a column deleted`,
`MERGE INTO main.ice.customers t
USING ch s ON t.id = s.id
WHEN MATCHED AND s.seq > t.seq
  THEN UPDATE SET *
WHEN NOT MATCHED THEN INSERT *;

CREATE OR REPLACE VIEW main.ice.customers_live AS
SELECT * EXCEPT (deleted, seq)
FROM main.ice.customers
WHERE NOT deleted;`,
`after batch 1: id 7, seq 12, deleted = true
after batch 2: no change, 11 is below 12
with WHEN MATCHED THEN DELETE the row is gone
and batch 2 would insert customer 7 again
a separate job removes old deleted marks`]],
z:["AUTO CDC keeps a delete marker for two days. If events can be later, raise <code>pipelines.cdc.tombstoneGCThresholdInSeconds</code>",
"A full refresh of an AUTO CDC target loses history if the source keeps changes only for some days",
"External Iceberg clients cannot read the change data feed. Only Databricks reads it"]},
de:{g:"Streaming und Transformationen",t:"CDC in Delta- und Iceberg-Tabellen",s:"db 0 0 n Quelle;log 1 0 h Änderungen;file 2 0 g Delta: AUTO CDC;file 2 1 h Iceberg: MERGE",
f:["Ein CDC-Satz besteht aus Key, Operation, Werten und Sequenznummer. Ohne Sequenz verfälschen späte Events die Daten",
"Ziel Delta: <code>AUTO CDC</code> in eine Streaming Table. Reihenfolge und Deletes regelt es selbst",
"Ziel Managed Iceberg: AUTO CDC wird nicht unterstützt. Schreiben Sie <code>MERGE</code> in <code>foreachBatch</code>",
"Quelle ohne CDC, nur Vollexporte: <code>AUTO CDC FROM SNAPSHOT</code> vergleicht sie selbst"],
e:[["Delta: AUTO CDC",
`id  city  op      seq
1   Graz  INSERT  1
2   Linz  INSERT  1
1   Wien  UPDATE  3
1   Bonn  UPDATE  2
2   null  DELETE  4`,
`CREATE OR REFRESH STREAMING TABLE customers;

CREATE FLOW customers_cdc AS
AUTO CDC INTO customers
FROM STREAM(customers_changes)
KEYS (id)
APPLY AS DELETE WHEN op = 'DELETE'
SEQUENCE BY seq
COLUMNS * EXCEPT (op, seq)
STORED AS SCD TYPE 1;`,
`id  city
1   Wien
Bonn kam später, aber seq 2 ist kleiner als 3
Zeile 2 ist gelöscht
dieselben Events erneut: keine Änderung`],
["Iceberg: MERGE in jedem Batch",
`main.ice.customers: USING ICEBERG
ein Batch hat zwei Events für id 1:
seq 2 Bonn, seq 3 Wien`,
`def upsert(batch, batch_id):
    w = Window.partitionBy("id").orderBy(
        F.col("seq").desc())
    (batch.withColumn("rn", F.row_number().over(w))
       .where("rn = 1").drop("rn")
       .createOrReplaceTempView("ch"))
    batch.sparkSession.sql("""
      MERGE INTO main.ice.customers t
      USING ch s ON t.id = s.id
      WHEN MATCHED AND s.seq > t.seq
        THEN UPDATE SET *
      WHEN NOT MATCHED THEN INSERT *""")

(changes.writeStream.foreachBatch(upsert)
  .option("checkpointLocation", ckpt)
  .trigger(availableNow=True).start())`,
`id 1: Wien, seq 3
ohne den Schritt rn = 1 scheitert MERGE:
zwei Quellzeilen für eine Zielzeile
Batch-Retry ist sicher: 3 ist nicht größer als 3
Trino oder Flink lesen die Tabelle direkt`],
["Löschung und spätes Event",
`Batch 1: id 7 DELETE, seq 12
Batch 2: id 7 UPDATE Graz, seq 11 (verspätet)
der Stream hat eine Spalte deleted`,
`MERGE INTO main.ice.customers t
USING ch s ON t.id = s.id
WHEN MATCHED AND s.seq > t.seq
  THEN UPDATE SET *
WHEN NOT MATCHED THEN INSERT *;

CREATE OR REPLACE VIEW main.ice.customers_live AS
SELECT * EXCEPT (deleted, seq)
FROM main.ice.customers
WHERE NOT deleted;`,
`nach Batch 1: id 7, seq 12, deleted = true
nach Batch 2: unverändert, 11 ist kleiner als 12
mit WHEN MATCHED THEN DELETE fehlte die Zeile,
und Batch 2 legte Kunde 7 wieder an
alte deleted-Marken löscht ein eigener Job`]],
z:["AUTO CDC behält Löschmarken zwei Tage. Kommen Events später, erhöhen Sie <code>pipelines.cdc.tombstoneGCThresholdInSeconds</code>",
"Full Refresh eines AUTO-CDC-Ziels verliert Historie, wenn die Quelle Änderungen nur einige Tage hält",
"Externe Iceberg-Clients sehen den Change Data Feed nicht. Nur Databricks liest ihn"]},
quiz:[{topic:"Data Ingestion & Acquisition",level:3,q:{ru:"CDC-поток надо отдать команде, которая читает данные через Iceberg REST catalog. Какие решения рабочие?",en:"A CDC feed must reach a team that reads through the Iceberg REST catalog. Which solutions work?",de:"Ein CDC-Feed soll zu einem Team, das über den Iceberg REST Catalog liest. Welche Lösungen gehen?"},code:null,options:[
{t:{ru:"AUTO CDC в streaming table с <code>USING ICEBERG</code>",en:"AUTO CDC into a streaming table with <code>USING ICEBERG</code>",de:"AUTO CDC in eine Streaming Table mit <code>USING ICEBERG</code>"},ok:false,why:{ru:"Managed Iceberg в pipelines не поддерживает AUTO CDC.",en:"Managed Iceberg in pipelines does not support AUTO CDC.",de:"Managed Iceberg in Pipelines unterstützt AUTO CDC nicht."}},
{t:{ru:"<code>foreachBatch</code> с MERGE в managed Iceberg",en:"<code>foreachBatch</code> with MERGE into managed Iceberg",de:"<code>foreachBatch</code> mit MERGE in Managed Iceberg"},ok:true,why:{ru:"MERGE работает с Delta и с managed Iceberg.",en:"MERGE works on Delta and on managed Iceberg.",de:"MERGE läuft auf Delta und auf Managed Iceberg."}},
{t:{ru:"AUTO CDC в Delta и external data access",en:"AUTO CDC into Delta plus external data access",de:"AUTO CDC in Delta plus External Data Access"},ok:true,why:{ru:"Клиенты с Iceberg v3 читают streaming table без копии.",en:"Iceberg v3 clients read the streaming table without a copy.",de:"Clients mit Iceberg v3 lesen die Streaming Table ohne Kopie."}},
{t:{ru:"Append flow в Iceberg со всеми событиями",en:"An append flow into Iceberg with all events",de:"Append Flow in Iceberg mit allen Events"},ok:false,why:{ru:"Команда увидит журнал изменений, а не текущие строки.",en:"The team sees a change log, not current rows.",de:"Das Team sieht ein Änderungslog, nicht den aktuellen Stand."}}],
sum:{ru:"Нужна запись извне: managed Iceberg и MERGE. Нужно только чтение: Delta с внешним доступом проще.",en:"Outside writes needed: managed Iceberg and MERGE. Reads only: Delta with external access is simpler.",de:"Schreiben von außen: Managed Iceberg und MERGE. Nur Lesen: Delta mit externem Zugriff ist einfacher."}},
{topic:"Data Ingestion & Acquisition",level:2,q:{ru:"MERGE падает с <code>DELTA_MULTIPLE_SOURCE_ROW_MATCHING_TARGET_ROW_IN_MERGE</code>. Как исправить CDC-загрузку?",en:"MERGE fails with <code>DELTA_MULTIPLE_SOURCE_ROW_MATCHING_TARGET_ROW_IN_MERGE</code>. How to fix the CDC load?",de:"MERGE scheitert mit <code>DELTA_MULTIPLE_SOURCE_ROW_MATCHING_TARGET_ROW_IN_MERGE</code>. Wie repariert man den CDC-Load?"},code:null,options:[
{t:{ru:"Оставить последнее событие на ключ в batch",en:"Keep the latest event per key in the batch",de:"Pro Key nur das letzte Event im Batch behalten"},ok:true,why:{ru:"Тогда каждой строке цели отвечает одна строка источника.",en:"Then each target row has one source row.",de:"Dann passt zu jeder Zielzeile genau eine Quellzeile."}},
{t:{ru:"Убрать дубли через <code>dropDuplicates()</code> по всем колонкам",en:"Use <code>dropDuplicates()</code> over all columns of the batch",de:"<code>dropDuplicates()</code> über alle Spalten im Batch nutzen"},ok:false,why:{ru:"Два события одного ключа различаются и останутся.",en:"Two events of one key differ, so both stay.",de:"Zwei Events eines Keys unterscheiden sich und bleiben."}},
{t:{ru:"Повторить batch, пока MERGE не пройдёт успешно",en:"Retry the batch until the MERGE succeeds",de:"Den Batch wiederholen, bis MERGE erfolgreich ist"},ok:false,why:{ru:"Данные те же, ошибка та же.",en:"Same data, same error.",de:"Gleiche Daten, gleicher Fehler."}},
{t:{ru:"Добавить колонку <code>seq</code> в условие <code>ON</code> у MERGE",en:"Add the column <code>seq</code> to the <code>ON</code> condition of MERGE",de:"Die Spalte <code>seq</code> in die <code>ON</code>-Bedingung aufnehmen"},ok:false,why:{ru:"Новые события не найдут пару и вставятся как дубли.",en:"New events find no match and get inserted as duplicates.",de:"Neue Events finden kein Gegenstück und werden zu Duplikaten."}}],
sum:{ru:"<code>row_number()</code> по ключу, порядок по seq убыванию, взять первую строку.",en:"<code>row_number()</code> per key, ordered by seq descending, take the first row.",de:"<code>row_number()</code> pro Key, seq absteigend, erste Zeile nehmen."}},
{topic:"Data Ingestion & Acquisition",level:2,q:{ru:"Источник без CDC присылает каждую ночь полную таблицу. Удалённых клиентов в ней просто нет. Что выбрать?",en:"A source without CDC sends the full table every night. Deleted customers are simply missing. What to choose?",de:"Eine Quelle ohne CDC schickt nachts die ganze Tabelle. Gelöschte Kunden fehlen einfach. Was wählen?"},code:null,options:[
{t:{ru:"Append flow в streaming table",en:"An append flow into a streaming table",de:"Append Flow in eine Streaming Table"},ok:false,why:{ru:"Каждую ночь появится ещё одна копия всех строк.",en:"Every night adds another copy of all rows.",de:"Jede Nacht käme eine weitere Kopie aller Zeilen dazu."}},
{t:{ru:"AUTO CDC с <code>APPLY AS DELETE WHEN</code>",en:"AUTO CDC with <code>APPLY AS DELETE WHEN</code>",de:"AUTO CDC mit <code>APPLY AS DELETE WHEN</code>"},ok:false,why:{ru:"В выгрузке нет колонки операции.",en:"The export has no operation column.",de:"Der Export hat keine Spalte für die Operation."}},
{t:{ru:"AUTO CDC FROM SNAPSHOT",en:"AUTO CDC FROM SNAPSHOT",de:"AUTO CDC FROM SNAPSHOT"},ok:true,why:{ru:"Он сравнит выгрузки и удалит пропавшие ключи.",en:"It compares the exports and deletes missing keys.",de:"Es vergleicht die Exporte und löscht fehlende Keys."}},
{t:{ru:"MERGE с <code>WHEN NOT MATCHED THEN INSERT</code>",en:"MERGE with <code>WHEN NOT MATCHED THEN INSERT</code>",de:"MERGE mit <code>WHEN NOT MATCHED THEN INSERT</code>"},ok:false,why:{ru:"Удалённые клиенты останутся в цели навсегда.",en:"Deleted customers stay in the target forever.",de:"Gelöschte Kunden bleiben für immer im Ziel."}}],
sum:{ru:"Есть журнал изменений: AUTO CDC. Есть только полные копии: FROM SNAPSHOT.",en:"A change log exists: AUTO CDC. Only full copies: FROM SNAPSHOT.",de:"Änderungslog vorhanden: AUTO CDC. Nur Vollkopien: FROM SNAPSHOT."}},
{topic:"Data Ingestion & Acquisition",level:3,q:{ru:"Из managed Iceberg таблицы нужно брать только изменения для слоя Gold. Что для этого нужно?",en:"Only the changes of a managed Iceberg table should flow to Gold. What is required?",de:"Aus einer Managed-Iceberg-Tabelle sollen nur Änderungen nach Gold. Was ist nötig?"},code:null,options:[
{t:{ru:"Таблица в формате Iceberg v3",en:"The table uses Iceberg v3",de:"Die Tabelle nutzt Iceberg v3"},ok:true,why:{ru:"Automatic change data feed опирается на row lineage из v3.",en:"Automatic change data feed relies on row lineage of v3.",de:"Automatic Change Data Feed nutzt Row Lineage aus v3."}},
{t:{ru:"Databricks Runtime 19 или новее",en:"Databricks Runtime 19 or above",de:"Databricks Runtime 19 oder neuer"},ok:true,why:{ru:"Это требование automatic change data feed.",en:"Automatic change data feed requires it.",de:"Automatic Change Data Feed verlangt das."}},
{t:{ru:"Свойство <code>delta.enableChangeDataFeed</code>",en:"Property <code>delta.enableChangeDataFeed</code>",de:"Property <code>delta.enableChangeDataFeed</code>"},ok:false,why:{ru:"Старый change data feed работает только для Delta.",en:"The legacy change data feed is for Delta only.",de:"Der alte Change Data Feed gilt nur für Delta."}},
{t:{ru:"Чтение с опцией <code>readChangeFeed</code>",en:"Reading with option <code>readChangeFeed</code>",de:"Lesen mit der Option <code>readChangeFeed</code>"},ok:true,why:{ru:"API тот же, что и для Delta.",en:"The API is the same as for Delta.",de:"Die API ist dieselbe wie bei Delta."}}],
sum:{ru:"Iceberg v3, Runtime 19+, <code>readChangeFeed</code> или <code>table_changes()</code>.",en:"Iceberg v3, Runtime 19+, <code>readChangeFeed</code> or <code>table_changes()</code>.",de:"Iceberg v3, Runtime 19+, <code>readChangeFeed</code> oder <code>table_changes()</code>."}}],
sources:["https://docs.databricks.com/aws/en/ldp/cdc",
"https://docs.databricks.com/aws/en/ldp/best-practices/choose-pattern",
"https://docs.databricks.com/aws/en/ldp/best-practices/processing-guarantees",
"https://docs.databricks.com/aws/en/ldp/developer/ldp-python-ref-apply-changes",
"https://docs.databricks.com/aws/en/ldp/managed-iceberg",
"https://docs.databricks.com/aws/en/ldp/external-access",
"https://docs.databricks.com/aws/en/iceberg/",
"https://docs.databricks.com/aws/en/sql/language-manual/delta-merge-into",
"https://docs.databricks.com/aws/en/structured-streaming/foreach",
"https://docs.databricks.com/aws/en/tables/features/change-data-feed"]},

{id:"jobmon",w:"0-1g 1-2 2-3h",
ru:{g:"Пайплайны",t:"Git folders и контроль запусков job",s:"user 0 0 n своя ветка;gate 1 0 h PR и merge;srv 2 0 g prod job;log 2 1 h запуски",
f:["Разработчик работает в своей Git folder и ветке. Production folder меняет только автоматика после merge",
"Databricks советует bundles для CI/CD. Production Git folder подходит, если выкатывать надо только код",
"Jobs UI хранит запуски 60 дней: статус, error code, длительность по фазам",
"Скрипту подходит Jobs API. Для истории и всех workspace в регионе: <code>system.lakeflow</code>, 395 дней"],
e:[["Упавшие запуски за сутки",
`каждое утро нужен список сбоев
с причиной и длительностью`,
`w = WorkspaceClient()
since = int((time.time() - 86400) * 1000)

for r in w.jobs.list_runs(completed_only=True,
                          start_time_from=since):
    end = r.status.termination_details
    if end.code.value != "SUCCESS":
        minutes = (r.end_time - r.start_time) / 60000
        print(r.run_name, end.code.value,
              round(minutes), r.run_page_url)`,
`load_orders RUN_EXECUTION_ERROR 31 https://...
sync_crm LIBRARY_INSTALLATION_ERROR 4 https://...
первый: ошибка в коде, смотреть task output
второй: код не начался, не встал пакет`],
["Merge обновляет production",
`Git folder /Workspace/prod/etl, ветка release
job запускает notebooks из этой папки`,
`on:
  push:
    branches: [release]
permissions:
  id-token: write
  contents: read
jobs:
  sync:
    runs-on: ubuntu-latest
    environment: prod
    env:
      DATABRICKS_AUTH_TYPE: github-oidc
      DATABRICKS_HOST: \${{ vars.DATABRICKS_HOST }}
      DATABRICKS_CLIENT_ID: \${{ vars.CLIENT_ID }}
    steps:
      - uses: databricks/setup-cli@main
      - run: databricks repos update
          /Workspace/prod/etl --branch release`,
`PR проверен и влит в release
service principal обновил папку до commit
следующий запуск job берёт новый код
у людей только Can Run: правок мимо Git нет
секрета нет: вход через OIDC`],
["Какой job стал медленнее",
`нужна история за 90 дней: в UI её уже нет
длинный запуск в таблице разбит по часам`,
`WITH runs AS (
  SELECT job_id, run_id,
    min(period_start_time) AS started,
    timestampdiff(MINUTE, min(period_start_time),
      max(period_end_time)) AS minutes
  FROM system.lakeflow.job_run_timeline
  WHERE period_start_time > now() - INTERVAL 90 DAYS
    AND workspace_id = '123'
  GROUP BY job_id, run_id)
SELECT job_id,
  percentile(minutes, 0.95) FILTER (WHERE
    started < now() - INTERVAL 7 DAYS) AS p95_before,
  percentile(minutes, 0.95) FILTER (WHERE
    started >= now() - INTERVAL 7 DAYS) AS p95_week
FROM runs GROUP BY job_id
ORDER BY p95_week - p95_before DESC`,
`job_id  p95_before  p95_week
811     22          58
640     15          16
811 открываем в Jobs UI, наводим на Duration:
  Waiting for resources 34 из 58 минут
код не виноват: ждали compute`]],
z:["Если task падает и потом проходит при retry, уведомление job о сбое не придёт. Настройте уведомление на task",
"В <code>job_run_timeline</code> колонка <code>run_duration_seconds</code> у обычных job равна 0. Считайте по period или берите таблицу tasks",
"Service principal нужны свои Git credentials. Ваши к нему не переходят"]},
en:{g:"Pipelines",t:"Git folders and watching job runs",s:"user 0 0 n own branch;gate 1 0 h PR and merge;srv 2 0 g prod job;log 2 1 h runs",
f:["A developer works in their own Git folder and branch. Only automation changes the production folder, after a merge",
"Databricks advises bundles for CI/CD. A production Git folder fits when only code is deployed",
"The Jobs UI keeps runs for 60 days: status, error code, duration by phase",
"Scripts use the Jobs API. For history and all workspaces in a region: <code>system.lakeflow</code>, 395 days"],
e:[["Failed runs of the last day",
`every morning a list of failures is needed
with the reason and the duration`,
`w = WorkspaceClient()
since = int((time.time() - 86400) * 1000)

for r in w.jobs.list_runs(completed_only=True,
                          start_time_from=since):
    end = r.status.termination_details
    if end.code.value != "SUCCESS":
        minutes = (r.end_time - r.start_time) / 60000
        print(r.run_name, end.code.value,
              round(minutes), r.run_page_url)`,
`load_orders RUN_EXECUTION_ERROR 31 https://...
sync_crm LIBRARY_INSTALLATION_ERROR 4 https://...
first: an error in the code, see task output
second: code never started, a package failed`],
["A merge updates production",
`Git folder /Workspace/prod/etl, branch release
a job runs notebooks from this folder`,
`on:
  push:
    branches: [release]
permissions:
  id-token: write
  contents: read
jobs:
  sync:
    runs-on: ubuntu-latest
    environment: prod
    env:
      DATABRICKS_AUTH_TYPE: github-oidc
      DATABRICKS_HOST: \${{ vars.DATABRICKS_HOST }}
      DATABRICKS_CLIENT_ID: \${{ vars.CLIENT_ID }}
    steps:
      - uses: databricks/setup-cli@main
      - run: databricks repos update
          /Workspace/prod/etl --branch release`,
`the PR is reviewed and merged into release
a service principal pulled the new commit
the next job run uses the new code
people have Can Run only: no edits past Git
no secret: login through OIDC`],
["Which job became slower",
`90 days of history: no longer in the UI
the table splits a long run into hours`,
`WITH runs AS (
  SELECT job_id, run_id,
    min(period_start_time) AS started,
    timestampdiff(MINUTE, min(period_start_time),
      max(period_end_time)) AS minutes
  FROM system.lakeflow.job_run_timeline
  WHERE period_start_time > now() - INTERVAL 90 DAYS
    AND workspace_id = '123'
  GROUP BY job_id, run_id)
SELECT job_id,
  percentile(minutes, 0.95) FILTER (WHERE
    started < now() - INTERVAL 7 DAYS) AS p95_before,
  percentile(minutes, 0.95) FILTER (WHERE
    started >= now() - INTERVAL 7 DAYS) AS p95_week
FROM runs GROUP BY job_id
ORDER BY p95_week - p95_before DESC`,
`job_id  p95_before  p95_week
811     22          58
640     15          16
open 811 in the Jobs UI, hover over Duration:
  Waiting for resources 34 of 58 minutes
the code is fine: it waited for compute`]],
z:["If a task fails and then passes on retry, no job failure notification is sent. Set one on the task",
"In <code>job_run_timeline</code> the column <code>run_duration_seconds</code> is 0 for normal jobs. Compute from periods or use the task table",
"A service principal needs its own Git credentials. Yours are not shared with it"]},
de:{g:"Pipelines",t:"Git Folders und Kontrolle der Job Runs",s:"user 0 0 n eigener Branch;gate 1 0 h PR und Merge;srv 2 0 g Prod-Job;log 2 1 h Runs",
f:["Entwickler arbeiten in eigener Git Folder und eigenem Branch. Die Production Folder ändert nur die Automatik nach dem Merge",
"Databricks rät zu Bundles für CI/CD. Eine Production Git Folder passt, wenn nur Code ausgerollt wird",
"Die Jobs UI hält Runs 60 Tage: Status, Error Code, Dauer nach Phasen",
"Skripte nutzen die Jobs API. Für Historie und alle Workspaces einer Region: <code>system.lakeflow</code>, 395 Tage"],
e:[["Fehlgeschlagene Runs seit gestern",
`jeden Morgen eine Liste der Fehler
mit Grund und Dauer`,
`w = WorkspaceClient()
since = int((time.time() - 86400) * 1000)

for r in w.jobs.list_runs(completed_only=True,
                          start_time_from=since):
    end = r.status.termination_details
    if end.code.value != "SUCCESS":
        minutes = (r.end_time - r.start_time) / 60000
        print(r.run_name, end.code.value,
              round(minutes), r.run_page_url)`,
`load_orders RUN_EXECUTION_ERROR 31 https://...
sync_crm LIBRARY_INSTALLATION_ERROR 4 https://...
erster: Fehler im Code, Task Output ansehen
zweiter: Code lief nie, ein Paket scheiterte`],
["Ein Merge aktualisiert Produktion",
`Git Folder /Workspace/prod/etl, Branch release
ein Job startet Notebooks aus diesem Ordner`,
`on:
  push:
    branches: [release]
permissions:
  id-token: write
  contents: read
jobs:
  sync:
    runs-on: ubuntu-latest
    environment: prod
    env:
      DATABRICKS_AUTH_TYPE: github-oidc
      DATABRICKS_HOST: \${{ vars.DATABRICKS_HOST }}
      DATABRICKS_CLIENT_ID: \${{ vars.CLIENT_ID }}
    steps:
      - uses: databricks/setup-cli@main
      - run: databricks repos update
          /Workspace/prod/etl --branch release`,
`der PR ist geprüft und in release gemergt
ein Service Principal zog den neuen Commit
der nächste Job Run nutzt den neuen Code
alle haben nur Can Run: nichts an Git vorbei
kein Secret: Login über OIDC`],
["Welcher Job wurde langsamer",
`90 Tage Historie: in der UI nicht mehr da
die Tabelle teilt lange Runs in Stunden`,
`WITH runs AS (
  SELECT job_id, run_id,
    min(period_start_time) AS started,
    timestampdiff(MINUTE, min(period_start_time),
      max(period_end_time)) AS minutes
  FROM system.lakeflow.job_run_timeline
  WHERE period_start_time > now() - INTERVAL 90 DAYS
    AND workspace_id = '123'
  GROUP BY job_id, run_id)
SELECT job_id,
  percentile(minutes, 0.95) FILTER (WHERE
    started < now() - INTERVAL 7 DAYS) AS p95_before,
  percentile(minutes, 0.95) FILTER (WHERE
    started >= now() - INTERVAL 7 DAYS) AS p95_week
FROM runs GROUP BY job_id
ORDER BY p95_week - p95_before DESC`,
`job_id  p95_before  p95_week
811     22          58
640     15          16
811 in der Jobs UI öffnen, Maus auf Duration:
  Waiting for resources 34 von 58 Minuten
der Code ist ok: Er wartete auf Compute`]],
z:["Scheitert ein Task und klappt beim Retry, kommt keine Job-Meldung. Richten Sie sie am Task ein",
"In <code>job_run_timeline</code> ist <code>run_duration_seconds</code> bei normalen Jobs 0. Aus den Perioden rechnen oder die Task-Tabelle nehmen",
"Ein Service Principal braucht eigene Git Credentials. Ihre gelten für ihn nicht"]},
quiz:[{topic:"Monitoring and Alerting",level:2,q:{ru:"Job шёл 20 минут, теперь 45. В Jobs UI у Duration: Queued 0, Waiting for resources 26, Running 19. Что делать?",en:"A job took 20 minutes, now 45. Duration in the Jobs UI: Queued 0, Waiting for resources 26, Running 19. What to do?",de:"Ein Job brauchte 20 Minuten, jetzt 45. Duration in der Jobs UI: Queued 0, Waiting for resources 26, Running 19. Was tun?"},code:null,options:[
{t:{ru:"Переписать самые тяжёлые joins в коде",en:"Rewrite the heaviest joins in the code",de:"Die schwersten Joins im Code umschreiben"},ok:false,why:{ru:"Running почти не изменился, код ни при чём.",en:"Running hardly changed, so the code is not the cause.",de:"Running ist fast gleich, der Code ist nicht schuld."}},
{t:{ru:"Ускорить получение compute: pool или serverless",en:"Get compute faster: a pool or serverless",de:"Compute schneller bekommen: Pool oder Serverless"},ok:true,why:{ru:"Лишнее время ушло на ожидание машин.",en:"The extra time went into waiting for machines.",de:"Die Zusatzzeit ging ins Warten auf Maschinen."}},
{t:{ru:"Увеличить maximum concurrent runs у job",en:"Raise maximum concurrent runs of the job",de:"Maximum concurrent runs des Jobs erhöhen"},ok:false,why:{ru:"Это лечит фазу Queued, а она равна нулю.",en:"That helps the Queued phase, which is zero.",de:"Das hilft bei Queued, und das ist null."}},
{t:{ru:"Убрать лишние библиотеки из настроек task",en:"Remove extra libraries from the task settings",de:"Überflüssige Libraries aus dem Task entfernen"},ok:false,why:{ru:"Это фаза Library installation, её здесь нет.",en:"That is the phase Library installation, absent here.",de:"Das ist die Phase Library installation, hier nicht vorhanden."}}],
sum:{ru:"Сначала найдите фазу, потом лечите её: очередь, compute, библиотеки, код.",en:"Find the phase first, then treat it: queue, compute, libraries, code.",de:"Erst die Phase finden, dann behandeln: Warteschlange, Compute, Libraries, Code."}},
{topic:"Monitoring and Alerting",level:2,q:{ru:"Нужен отчёт о сбоях job за полгода по всем workspace региона. Откуда брать данные?",en:"A report on job failures over six months for all workspaces of a region is needed. Where does the data come from?",de:"Ein Bericht über Job-Fehler von sechs Monaten für alle Workspaces einer Region ist nötig. Woher die Daten?"},code:null,options:[
{t:{ru:"Jobs UI, вкладка Runs с фильтром Failed",en:"Jobs UI, tab Runs with the filter Failed",de:"Jobs UI, Tab Runs mit dem Filter Failed"},ok:false,why:{ru:"Там 60 дней и один workspace.",en:"It holds 60 days and one workspace.",de:"Dort stehen 60 Tage und ein Workspace."}},
{t:{ru:"Jobs API, <code>list_runs</code> в каждом workspace",en:"Jobs API, <code>list_runs</code> in every workspace",de:"Jobs API, <code>list_runs</code> in jedem Workspace"},ok:false,why:{ru:"История запусков та же: 60 дней.",en:"The run history is the same: 60 days.",de:"Die Run-Historie ist dieselbe: 60 Tage."}},
{t:{ru:"Таблица <code>system.lakeflow.job_run_timeline</code>",en:"Table <code>system.lakeflow.job_run_timeline</code>",de:"Tabelle <code>system.lakeflow.job_run_timeline</code>"},ok:true,why:{ru:"Она хранит 395 дней и все workspace региона.",en:"It keeps 395 days and all workspaces of the region.",de:"Sie hält 395 Tage und alle Workspaces der Region."}},
{t:{ru:"Event log всех pipelines этого региона",en:"The event log of all pipelines in the region",de:"Das Event Log aller Pipelines der Region"},ok:false,why:{ru:"Он описывает обновления pipelines, а не jobs.",en:"It describes pipeline updates, not jobs.",de:"Es beschreibt Pipeline-Updates, keine Jobs."}}],
sum:{ru:"Сейчас и почему: UI. Скрипт: API. История и сравнение: system tables с задержкой около часа.",en:"Now and why: UI. Script: API. History and comparison: system tables, about an hour behind.",de:"Jetzt und warum: UI. Skript: API. Historie und Vergleich: System Tables, etwa eine Stunde verzögert."}},
{topic:"Debugging and Deploying",level:2,q:{ru:"Как правильно вести production Git folder?",en:"How should a production Git folder be run?",de:"Wie betreibt man eine Production Git Folder richtig?"},code:null,options:[
{t:{ru:"Обновлять её автоматикой после merge",en:"Update it by automation after a merge",de:"Per Automatik nach dem Merge aktualisieren"},ok:true,why:{ru:"CI или job по расписанию вызывает Repos API.",en:"CI or a scheduled job calls the Repos API.",de:"CI oder ein geplanter Job ruft die Repos API auf."}},
{t:{ru:"Дать большинству людей только Can Run",en:"Give most people Can Run only",de:"Den meisten nur Can Run geben"},ok:true,why:{ru:"Менять её могут admins и service principals.",en:"Admins and service principals can change it.",de:"Ändern dürfen Admins und Service Principals."}},
{t:{ru:"Держать её в папке ведущего разработчика",en:"Keep it in the lead developer's folder",de:"Im Ordner des leitenden Entwicklers halten"},ok:false,why:{ru:"Папки пользователей служат для разработки.",en:"User folders are for development.",de:"Benutzerordner dienen der Entwicklung."}},
{t:{ru:"Чинить срочные ошибки прямо в ней",en:"Fix urgent bugs directly in it",de:"Dringende Fehler direkt darin beheben"},ok:false,why:{ru:"Правка разойдётся с Git. Исправление тоже идёт через PR.",en:"The edit drifts from Git. A fix goes through a PR too.",de:"Die Änderung weicht von Git ab. Auch Fixes laufen über PR."}}],
sum:{ru:"Люди меняют ветку, автоматика меняет production.",en:"People change a branch, automation changes production.",de:"Menschen ändern einen Branch, die Automatik ändert Produktion."}},
{topic:"Debugging and Deploying",level:3,q:{ru:"Job берёт notebooks из remote Git, ветка main. Во время первого task в main попал новый commit. Какой код выполнит второй task?",en:"A job takes notebooks from remote Git, branch main. During the first task a new commit lands in main. Which code does the second task run?",de:"Ein Job holt Notebooks aus Remote Git, Branch main. Während des ersten Tasks kommt ein neuer Commit. Welchen Code nutzt der zweite Task?"},code:null,options:[
{t:{ru:"Тот же commit, что и первый task",en:"The same commit as the first task",de:"Denselben Commit wie der erste Task"},ok:true,why:{ru:"Снимок ветки делают в начале запуска, один на все tasks.",en:"The branch snapshot is taken at the start, one for all tasks.",de:"Der Snapshot entsteht beim Start, einer für alle Tasks."}},
{t:{ru:"Новый commit, потому что указана ветка",en:"The new commit, because a branch is set",de:"Den neuen Commit, weil ein Branch gesetzt ist"},ok:false,why:{ru:"Новый код возьмёт только следующий запуск.",en:"Only the next run takes the new code.",de:"Erst der nächste Run nimmt den neuen Code."}},
{t:{ru:"Никакой: job остановится из-за конфликта",en:"None: the job stops because of a conflict",de:"Keinen: Der Job stoppt wegen eines Konflikts"},ok:false,why:{ru:"Конфликта нет, запуск не следит за веткой.",en:"There is no conflict, the run does not watch the branch.",de:"Es gibt keinen Konflikt, der Run beobachtet den Branch nicht."}},
{t:{ru:"Код из Git folder того, кто создал job",en:"Code from the Git folder of the job creator",de:"Code aus der Git Folder des Job-Erstellers"},ok:false,why:{ru:"Remote Git и Git folder это разные источники.",en:"Remote Git and a Git folder are different sources.",de:"Remote Git und Git Folder sind verschiedene Quellen."}}],
sum:{ru:"Commit SHA запуска виден в Task run details. С bundles источником task остаётся workspace.",en:"The commit SHA of a run is in Task run details. With bundles the task source stays the workspace.",de:"Der Commit SHA steht in Task run details. Mit Bundles bleibt der Workspace die Task-Quelle."}}],
sources:["https://docs.databricks.com/aws/en/jobs/monitor",
"https://docs.databricks.com/aws/en/jobs/diagnose-job-performance",
"https://docs.databricks.com/aws/en/jobs/notifications",
"https://docs.databricks.com/aws/en/admin/system-tables/jobs",
"https://docs.databricks.com/aws/en/repos/ci-cd",
"https://docs.databricks.com/aws/en/repos/automate-with-sp",
"https://docs.databricks.com/aws/en/jobs/git",
"https://docs.databricks.com/aws/en/dev-tools/ci-cd/github",
"https://docs.databricks.com/aws/en/dev-tools/ci-cd/flows",
"https://databricks-sdk-py.readthedocs.io/en/latest/workspace/jobs/jobs.html",
"https://databricks-sdk-py.readthedocs.io/en/latest/dbdataclasses/jobs.html"]}
]);
