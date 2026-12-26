# Что дали видео: выводы для подготовки

Источники: 5 транскриптов (интервью, 2 курса DE Professional, 2 курса GenAI Associate). Остальные 7 роликов без транскрипта.
Это пересказ. Авторы видео не являются официальным источником. Факты перед интервью проверяйте по docs.

Метки: IV = интервью-видео, DE3 = курс 3 часа, DE10 = курс 10 часов, GA2 = курс 2 часа, GA9 = курс 9 часов.

## 1. Что называют самым частым

Важно: курсы почти не говорят «это спрашивают чаще всего». Они опираются на веса exam guide.

По словам автора интервью-видео:
- Основное время интервью уходит на модули 3-12: Spark, coding, Delta, ingestion, streaming, pipelines, UC, cost, CI/CD [IV 1:04](https://youtu.be/6bxHjysapG8?t=64).
- Spark решает большинство интервью [IV 23:12](https://youtu.be/6bxHjysapG8?t=1392). Главная идея: shuffle [IV 25:49](https://youtu.be/6bxHjysapG8?t=1549).
- Data skew: обычный ответ на вопрос «почему pipeline вдруг идет 2 часа» [IV 28:23](https://youtu.be/6bxHjysapG8?t=1703).
- Delta спрашивают почти на каждом интервью [IV 46:46](https://youtu.be/6bxHjysapG8?t=2806).
- Checkpoint: самое важное в streaming [IV 1:14:18](https://youtu.be/6bxHjysapG8?t=4458). Watermark путают почти все [IV 1:15:20](https://youtu.be/6bxHjysapG8?t=4520).
- Ошибка прав в UC: частый провал новичков [IV 1:30:08](https://youtu.be/6bxHjysapG8?t=5408).
- Security и AI спрашивают почти на каждом senior-интервью [IV 1:53:06](https://youtu.be/6bxHjysapG8?t=6786).

Веса DE Professional (для времени на повторение): code 23%, cost и performance 15%, ingestion 12%, manipulation 12% [DE3 0:34](https://youtu.be/KIA0qCsTYzg?t=34).
Веса GenAI Associate: application development 30%, deployment 22% [GA2 1:33](https://youtu.be/OgR8aa8FNLY?t=93).

Повторяющиеся акценты DE10:
- Зависимости в pipeline задают в environment pipeline, не через %pip в одном файле [DE10 21:30](https://youtu.be/gqQuGTJdu9o?t=1290).
- Dedup: row_number + tie-breaker, иначе результат недетерминирован [DE10 3:18:22](https://youtu.be/gqQuGTJdu9o?t=11902).
- Federation против копирования данных [DE10 3:07:00](https://youtu.be/gqQuGTJdu9o?t=11220).
- Какая system table отвечает на какой вопрос [DE10 4:11:53](https://youtu.be/gqQuGTJdu9o?t=15113).

## 2. Пары для путаницы

### Data Engineering

| Пара | Как различить | Где |
|---|---|---|
| OPTIMIZE / VACUUM | OPTIMIZE склеивает мелкие файлы. VACUUM удаляет файлы вне таблицы. | [DE10 7:43:33](https://youtu.be/gqQuGTJdu9o?t=27813) |
| log retention / deleted file retention | История 30 дней, файлы 7 дней. Time travel нужны оба. | [DE10 7:43:33](https://youtu.be/gqQuGTJdu9o?t=27813) |
| deep clone / shallow clone | Deep копирует данные. Shallow ссылается на файлы источника. | [DE10 7:44:05](https://youtu.be/gqQuGTJdu9o?t=27845) |
| REORG PURGE / VACUUM | REORG переписывает файлы без удаленных строк. VACUUM удаляет старые файлы. | [DE3 2:23:05](https://youtu.be/KIA0qCsTYzg?t=8585) |
| streaming table / materialized view | ST читает строку один раз. MV всегда согласована с источником. | [DE3 35:47](https://youtu.be/KIA0qCsTYzg?t=2147) |
| skipChangeCommits / full refresh | Первое пропускает не-insert. Второе перечитывает всё и может потерять старые данные. | [DE10 7:44:05](https://youtu.be/gqQuGTJdu9o?t=27845) |
| SCD type 1 / type 2 | Type 1 перезаписывает. Type 2 хранит версии start/end. | [DE3 41:41](https://youtu.be/KIA0qCsTYzg?t=2501) |
| AUTO CDC / AUTO CDC FROM SNAPSHOT | Есть change feed или только полные снимки. | [DE3 40:39](https://youtu.be/KIA0qCsTYzg?t=2439) |
| triggered / continuous pipeline | Обработал и остановился, или работает всё время. | [DE3 34:08](https://youtu.be/KIA0qCsTYzg?t=2048) |
| append / update / complete | Только финальные строки, измененные строки, весь результат. | [IV 1:13:17](https://youtu.be/6bxHjysapG8?t=4397) |
| repair run / run now | Repair повторяет упавшие и зависимые. Одна task: только run now. | [DE10 7:46:09](https://youtu.be/gqQuGTJdu9o?t=27969) |
| bundle deploy / bundle run | Deploy создает ресурсы. Run запускает один ресурс. | [DE10 7:46:09](https://youtu.be/gqQuGTJdu9o?t=27969) |
| development / production mode | Dev: префикс и пауза расписаний. Prod: дополнительные проверки. | [DE3 2:42:17](https://youtu.be/KIA0qCsTYzg?t=9737) |
| disk cache / result cache | Повторное чтение файлов против повторного запроса. | [DE10 7:44:37](https://youtu.be/gqQuGTJdu9o?t=27877) |
| performance optimized / standard | Быстрый старт против 4-6 минут и меньше DBU. | [DE10 7:45:07](https://youtu.be/gqQuGTJdu9o?t=27907) |
| Spark UI / query profile | Classic cluster против SQL warehouse и serverless. | [DE10 7:45:07](https://youtu.be/gqQuGTJdu9o?t=27907) |
| BROWSE / USE CATALOG | Видеть metadata против пути к данным. | [DE10 7:45:07](https://youtu.be/gqQuGTJdu9o?t=27907) |
| row filter или mask на таблице / ABAC | Table-level управляет owner. ABAC по tag owner не отменяет. | [DE10 7:45:38](https://youtu.be/gqQuGTJdu9o?t=27938) |
| rank / dense_rank / row_number | С пропуском, без пропуска, уникальный номер. | [DE3 1:21:38](https://youtu.be/KIA0qCsTYzg?t=4898) |
| OpenSharing D2D / Databricks-to-Open | Sharing identifier metastore против token или OIDC. | [DE3 1:15:46](https://youtu.be/KIA0qCsTYzg?t=4546) |
| OpenSharing / Clean Room | Получатель читает данные. В clean room строки друг друга не видны. | [DE3 1:16:51](https://youtu.be/KIA0qCsTYzg?t=4611) |

### GenAI

| Пара | Как различить | Где |
|---|---|---|
| chain / agent | Можно ли нарисовать шаги до прихода запроса. | [GA9 7:34:26](https://youtu.be/-1Cpj9-jx0w?t=27266) |
| retrieval / fine-tuning | Не хватает знаний или нужно другое поведение. | [GA9 7:34:57](https://youtu.be/-1Cpj9-jx0w?t=27297) |
| tool lookup / retrieval | Значение в системе против абзаца в документе. | [GA9 7:34:57](https://youtu.be/-1Cpj9-jx0w?t=27297) |
| окно embedding / окно LLM | Лимит на один chunk против k chunks + prompt + ответ. | [GA9 7:35:27](https://youtu.be/-1Cpj9-jx0w?t=27327) |
| recall / precision | Chunk не найден против найден, но низко. | [GA9 7:35:27](https://youtu.be/-1Cpj9-jx0w?t=27327) |
| reranker вкл / выкл | Качество против ответа быстрее 100 мс. | [GA2 31:18](https://youtu.be/OgR8aa8FNLY?t=1878) |
| Standard / Storage-Optimized endpoint | Latency против объема и цены. Storage-Optimized: только triggered sync. | [GA2 1:23:42](https://youtu.be/OgR8aa8FNLY?t=5022) |
| system prompt / guardrail | Просьба о поведении против принудительного правила. | [GA9 7:36:31](https://youtu.be/-1Cpj9-jx0w?t=27391) |
| Delta Sync / Direct Vector Access | Данные из таблицы против записи вашим кодом. | [GA9 7:37:34](https://youtu.be/-1Cpj9-jx0w?t=27454) |
| pay-per-token / provisioned throughput | Простой старт против гарантированной мощности. | [GA2 1:28:02](https://youtu.be/OgR8aa8FNLY?t=5282) |
| passthrough / on-behalf-of-user | Одинаковый доступ всем против прав конкретного пользователя. | [GA9 7:38:06](https://youtu.be/-1Cpj9-jx0w?t=27486) |
| evaluation / monitoring | Изменение лучше? против как работает live-приложение. | [GA9 7:38:37](https://youtu.be/-1Cpj9-jx0w?t=27517) |
| budget alert / rate limit | Предупредить против остановить. | [GA9 7:38:37](https://youtu.be/-1Cpj9-jx0w?t=27517) |
| session / memory | Один разговор против фактов между разговорами. | [GA2 1:33:59](https://youtu.be/OgR8aa8FNLY?t=5639) |

## 3. Вопросы из интервью-видео и ядро ответа

### Основы и платформа
- OLTP против OLAP. Ядро: мелкие записи против больших чтений, отчеты не на боевой базе [IV 2:06](https://youtu.be/6bxHjysapG8?t=126).
- Lakehouse. Ядро: дешевое открытое хранилище + транзакции и схема от Delta [IV 3:41](https://youtu.be/6bxHjysapG8?t=221).
- ETL против ELT. Ядро: сначала raw, потом можно переиграть. ETL: если PII нельзя приземлять [IV 5:13](https://youtu.be/6bxHjysapG8?t=313).
- Batch или streaming. Ядро: сначала спросить нужную свежесть [IV 8:24](https://youtu.be/6bxHjysapG8?t=504).
- Idempotency. Ядро: rerun не меняет результат; MERGE по business key или overwrite [IV 11:32](https://youtu.be/6bxHjysapG8?t=692).
- Control plane / compute plane. Ядро: интерфейс и orchestration у Databricks, обработка в classic или serverless [IV 15:43](https://youtu.be/6bxHjysapG8?t=943).
- Типы compute. Ядро: job compute для prod, all-purpose для разработки, SQL warehouse для BI [IV 17:17](https://youtu.be/6bxHjysapG8?t=1037).
- Photon. Ядро: быстрее scans, joins, aggregations; Python UDF не ускоряет [IV 18:56](https://youtu.be/6bxHjysapG8?t=1136).
- Контроль cost. Ядро: cluster policy, auto-termination, обязательные tags [IV 19:29](https://youtu.be/6bxHjysapG8?t=1169).

### Spark и coding
- Lazy evaluation. Ядро: план строится целиком и оптимизируется до action [IV 24:46](https://youtu.be/6bxHjysapG8?t=1486).
- Shuffle. Ядро: передача по сети и диску, граница stage [IV 25:49](https://youtu.be/6bxHjysapG8?t=1549).
- Join большой и маленькой таблицы. Ядро: broadcast, фильтр и колонки до join [IV 27:22](https://youtu.be/6bxHjysapG8?t=1642).
- Skew. Ядро: проверить распределение ключа; AQE, salting, broadcast [IV 28:23](https://youtu.be/6bxHjysapG8?t=1703).
- Python UDF. Ядро: сначала built-in, затем pandas UDF [IV 31:31](https://youtu.be/6bxHjysapG8?t=1891).
- Spill. Ядро: partition не влезает в память; больше partitions или памяти [IV 32:34](https://youtu.be/6bxHjysapG8?t=1954).
- cache, collect, repartition/coalesce. Ядро: cache только при повторном использовании [IV 33:37](https://youtu.be/6bxHjysapG8?t=2017).
- «Вчера 20 минут, сегодня 2 часа». Ядро: что изменилось в данных, затем query profile, straggler, файлы [IV 35:41](https://youtu.be/6bxHjysapG8?t=2141).
- Coding: dedup, top-N, lag и running total, anti-join, PySpark-вариант, MERGE [IV 36:45](https://youtu.be/6bxHjysapG8?t=2205).
  Ядро: назвать допущения про ties и NULL, проверить счетчики строк.
- NOT IN с NULL. Ядро: вернет пусто; нужен left anti join или NOT EXISTS [IV 43:07](https://youtu.be/6bxHjysapG8?t=2587).

### Delta, ingestion, streaming
- Что такое Delta. Ядро: Parquet + transaction log; ACID, time travel, schema enforcement [IV 47:48](https://youtu.be/6bxHjysapG8?t=2868).
- Два писателя. Ядро: optimistic concurrency, при конфликте retry [IV 50:54](https://youtu.be/6bxHjysapG8?t=3054).
- Случайный DELETE. Ядро: DESCRIBE HISTORY, проверить версию, RESTORE; VACUUM ограничивает [IV 51:25](https://youtu.be/6bxHjysapG8?t=3085).
- Много мелких файлов. Ядро: OPTIMIZE, auto compaction, реже commits [IV 54:01](https://youtu.be/6bxHjysapG8?t=3241).
- Partitioning против liquid clustering. Ядро: для новых таблиц clustering, ключи можно менять [IV 55:34](https://youtu.be/6bxHjysapG8?t=3334).
- Новые файлы без дублей. Ядро: Auto Loader и checkpoint [IV 1:02:23](https://youtu.be/6bxHjysapG8?t=3743).
- Новая колонка в источнике. Ядро: rescued data, потом осознанно добавить и настроить alert [IV 1:05:57](https://youtu.be/6bxHjysapG8?t=3957).
- Auto Loader, COPY INTO, Lakeflow Connect, JDBC. Ядро: выбор по объему и типу источника [IV 1:07:32](https://youtu.be/6bxHjysapG8?t=4052).
- Параллельный JDBC. Ядро: partition column, bounds, numPartitions; не перегрузить источник [IV 1:08:33](https://youtu.be/6bxHjysapG8?t=4113).
- Exactly-once. Ядро: replayable source + checkpoint + idempotent sink [IV 1:17:58](https://youtu.be/6bxHjysapG8?t=4678).
- foreachBatch + MERGE. Ядро: dedup внутри batch, batch ID для idempotency [IV 1:16:54](https://youtu.be/6bxHjysapG8?t=4614).

### Pipelines, модель, governance, CI/CD
- Declarative pipelines. Ядро: объявляете таблицы, система строит порядок и retries [IV 1:18:30](https://youtu.be/6bxHjysapG8?t=4710).
- Pipeline или Job. Ядро: pipeline преобразует, job оркестрирует [IV 1:23:12](https://youtu.be/6bxHjysapG8?t=4992).
- Fact grain и SCD2. Ядро: сначала grain; ровно одна current-строка на ключ [IV 1:25:21](https://youtu.be/6bxHjysapG8?t=5121).
- Finance и marketing видят разную выручку. Ядро: одно определение в metric view [IV 1:27:27](https://youtu.be/6bxHjysapG8?t=5247).
- SELECT есть, доступа нет. Ядро: нужны USE CATALOG и USE SCHEMA; права группам [IV 1:30:08](https://youtu.be/6bxHjysapG8?t=5408).
- PII для разных ролей. Ядро: column mask или ABAC, row filter, audit [IV 1:30:40](https://youtu.be/6bxHjysapG8?t=5440).
- Счет удвоился. Ядро: найти рост по usage, затем layout, plan, compute, расписание [IV 1:34:47](https://youtu.be/6bxHjysapG8?t=5687).
- Плохой релиз. Ядро: откатить код из Git И восстановить данные [IV 1:44:44](https://youtu.be/6bxHjysapG8?t=6284).
- Service principal в prod. Ядро: job не зависит от человека [IV 1:44:14](https://youtu.be/6bxHjysapG8?t=6254).
- Здоровье pipeline. Ядро: alerts, freshness, expectations, runbook [IV 1:45:14](https://youtu.be/6bxHjysapG8?t=6314).
- «Почему Databricks, а не Snowflake». Ядро: не называть победителя; workload, навыки, открытые форматы, cost [IV 1:51:29](https://youtu.be/6bxHjysapG8?t=6689).
- RAG: роль data engineer. Ядро: parsing, chunking, sync с удалениями, права [IV 1:56:43](https://youtu.be/6bxHjysapG8?t=7003).

### System design и behavioral
- Каркас из 7 шагов: вопросы, поток, инструменты, сбои, governance, эксплуатация, trade-offs [IV 2:01:18](https://youtu.be/6bxHjysapG8?t=7278).
- 500 GB файлов в день: Auto Loader, available now, MERGE в silver, freshness alert [IV 2:02:53](https://youtu.be/6bxHjysapG8?t=7373).
- CDC из OLTP: initial snapshot, AUTO CDC, reconciliation [IV 2:03:24](https://youtu.be/6bxHjysapG8?t=7404).
- Near real-time dashboard: сначала «насколько свежо» [IV 2:04:28](https://youtu.be/6bxHjysapG8?t=7468).
- Еще разобраны: multi-team платформа, миграция, удаление PII, DR (RTO/RPO), backfill, смена схемы [IV 2:05:00](https://youtu.be/6bxHjysapG8?t=7500).
- Behavioral: STAR с цифрой в результате [IV 2:07:38](https://youtu.be/6bxHjysapG8?t=7658).

## 4. Устаревшее, спорное или неточное

1. Supervisor Agent. GA9 называет его generally available и не затронутым [GA9 7:32:22](https://youtu.be/-1Cpj9-jx0w?t=27142). GA2 называет legacy [GA2 13:23](https://youtu.be/OgR8aa8FNLY?t=803).
   Прав GA2: docs сейчас пишут «legacy offering» (проверено 26.12.2026):
   https://docs.databricks.com/aws/en/generative-ai/agent-bricks/multi-agent-supervisor
2. Knowledge Assistant тоже legacy. Для нового low-code агента docs советуют Genie Agents [GA2 13:23](https://youtu.be/OgR8aa8FNLY?t=803).
   https://docs.databricks.com/aws/en/generative-ai/agent-bricks/knowledge-assistant
   GA9 в задаче советует Knowledge Assistant без этой оговорки [GA9 7:55:54](https://youtu.be/-1Cpj9-jx0w?t=28554). На экзамене он возможен, на интервью скажите «legacy».
3. Delta Sharing в IV звучит под старым именем. Новое имя: OpenSharing [IV 1:31:41](https://youtu.be/6bxHjysapG8?t=5501).
4. IV путает порядок имен bundles. Верно: Databricks Asset Bundles -> Declarative Automation Bundles [IV 1:40:05](https://youtu.be/6bxHjysapG8?t=6005).
5. IV: «данные всегда остаются в storage клиента». Это упрощение: есть и default storage у Databricks. Проверьте по docs [IV 16:14](https://youtu.be/6bxHjysapG8?t=974).
6. IV: «Python UDF медленный». Автор не упоминает Arrow-optimized Python UDF. Проверьте по docs [IV 31:31](https://youtu.be/6bxHjysapG8?t=1891).
7. IV показывает замеры salting на маленьких данных. Ускорения там нет. Не обещайте цифры [IV 30:27](https://youtu.be/6bxHjysapG8?t=1827).
8. IV: top-3 через dense_rank может вернуть больше 3 строк. Скажите это вслух [IV 40:29](https://youtu.be/6bxHjysapG8?t=2429).
9. GA9: дата конца Supervisor API (30.09.2026) не проверена по changelog [GA9 7:32:22](https://youtu.be/-1Cpj9-jx0w?t=27142).
10. GA-курсы: экзамен идет по guide от марта 2026. В нем старые имена (Vector Search, AI Gateway). Это не ошибка варианта [GA9 7:28:45](https://youtu.be/-1Cpj9-jx0w?t=26925).
11. Цифры из курсов (около +15% от reranker, объемы endpoints, 4-6 минут старта) меняются. Перед ответом проверьте docs [GA2 30:46](https://youtu.be/OgR8aa8FNLY?t=1846).
12. Choose-two на DE Professional не подтвержден официальными sample questions: они с одним ответом [DE10 7:54:35](https://youtu.be/gqQuGTJdu9o?t=28475).
13. Распознавание речи искажает термины в транскриптах (например, Repos и ABAC). Цитируйте docs, не транскрипт.

## 5. Чего нет в наших уроках

Проверено по app/lessons.js и app/new.js. Файлы lessons-data.js, lessons-genai.js, lessons-ml.js на момент проверки отсутствовали.
После их появления сверить список снова.

### Data Engineering (важно для интервью)

| Тема | Что есть рядом | Где смотреть |
|---|---|---|
| Spark execution: lazy, stages, shuffle, partitions | joins, rdd, jvm | [IV 23:44](https://youtu.be/6bxHjysapG8?t=1424) |
| Cache в Spark, collect, repartition/coalesce | cache (про три кэша) | [IV 33:37](https://youtu.be/6bxHjysapG8?t=2017) |
| Coding: window functions, dedup, top-N, anti-join, NULL | нет | [IV 36:45](https://youtu.be/6bxHjysapG8?t=2205) |
| AUTO CDC и SCD 1/2 отдельным уроком | cdf, model | [DE3 40:06](https://youtu.be/KIA0qCsTYzg?t=2406) |
| Idempotency, medallion, ETL/ELT | feb | [IV 11:32](https://youtu.be/6bxHjysapG8?t=692) |
| COPY INTO и параллельный JDBC | autol, lfc | [IV 1:07:32](https://youtu.be/6bxHjysapG8?t=4052) |
| Serverless environments, performance mode, ограничения | bundle, tests | [DE3 4:12](https://youtu.be/KIA0qCsTYzg?t=252) |
| Типы compute, Photon, cluster policies | cost | [IV 17:17](https://youtu.be/6bxHjysapG8?t=1037) |
| Git folders и CI/CD flow, service principal | bundle | [DE3 2:43:24](https://youtu.be/KIA0qCsTYzg?t=9804) |
| Delta time travel, RESTORE, retention | undrop, maint | [IV 51:25](https://youtu.be/6bxHjysapG8?t=3085) |
| Secrets и dbutils | net | [IV 1:55:41](https://youtu.be/6bxHjysapG8?t=6941) |
| Data profiling и anomaly detection | sysmon, expect | [DE10 4:42:45](https://youtu.be/gqQuGTJdu9o?t=16965) |
| Каркас system design и behavioral STAR | cost | [IV 2:01:18](https://youtu.be/6bxHjysapG8?t=7278) |

### GenAI (в lessons.js и new.js нет уроков, кроме aifn и lakeb)

| Тема | Где смотреть |
|---|---|
| Model tasks, prompts, structured output | [GA2 3:07](https://youtu.be/OgR8aa8FNLY?t=187) |
| Chains, tools, agents, Agent Bricks | [GA2 8:49](https://youtu.be/OgR8aa8FNLY?t=529) |
| Parsing и очистка документов | [GA2 15:18](https://youtu.be/OgR8aa8FNLY?t=918) |
| Chunking | [GA2 21:08](https://youtu.be/OgR8aa8FNLY?t=1268) |
| Retrieval metrics, hybrid, reranking | [GA2 27:03](https://youtu.be/OgR8aa8FNLY?t=1623) |
| Выбор LLM и embedding model, model card | [GA2 49:20](https://youtu.be/OgR8aa8FNLY?t=2960) |
| Guardrails, prompt injection, PII, лицензии | [GA2 55:15](https://youtu.be/OgR8aa8FNLY?t=3315) |
| AI Search: индексы и endpoints | [GA2 1:21:26](https://youtu.be/OgR8aa8FNLY?t=4886) |
| pyfunc, signature, UC aliases | [GA2 1:15:40](https://youtu.be/OgR8aa8FNLY?t=4540) |
| Model Serving, права, аутентификация агента | [GA2 1:27:24](https://youtu.be/OgR8aa8FNLY?t=5244) |
| Memory, MCP, Apps | [GA2 1:33:26](https://youtu.be/OgR8aa8FNLY?t=5606) |
| Prompt Registry и promotion | [GA2 1:39:25](https://youtu.be/OgR8aa8FNLY?t=5965) |
| MLflow Tracing, judges, scorers, SME | [GA2 2:01:10](https://youtu.be/OgR8aa8FNLY?t=7270) |
| Production monitoring, rate limits, budgets | [GA2 2:07:01](https://youtu.be/OgR8aa8FNLY?t=7621) |
