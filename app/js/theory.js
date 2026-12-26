window.THEORY = [
{t: `Как выглядит Delta на диске`, h: `<p class="short">Таблица это неизменяемые Parquet-файлы плюс журнал, который говорит, какие из них сейчас живые.</p>
<pre>crm/customers/
├── _delta_log/
│   ├── 00000000000000000009.json          коммит версии 9
│   ├── 00000000000000000010.checkpoint.parquet   снимок состояния на версию 10
│   ├── 00000000000000000010.json
│   └── 00000000000000000011.json          последний коммит
├── part-001.parquet      строки 41, 42, 43
├── part-002.parquet      строки 44, 45, 46
└── deletion_vector_7f3a.bin</pre>
<h3>Что лежит внутри коммита</h3>
<pre>{"commitInfo":{"operation":"WRITE","isolationLevel":"WriteSerializable"}}
{"add":{"path":"part-002.parquet","size":1048576,
        "stats":"{\\"numRecords\\":3,
                  \\"minValues\\":{\\"id\\":44},
                  \\"maxValues\\":{\\"id\\":46}}"}}
{"remove":{"path":"part-000.parquet","deletionTimestamp":1798200000000}}</pre>
<ul><li><b>add</b>: файл вошёл в таблицу. Здесь же min/max для data skipping.</li><li><b>remove</b>: файл логически вышел. Физически он ещё лежит, поэтому работает time travel.</li><li>Читатель берёт последний checkpoint, накладывает JSON после него и получает список живых файлов.</li></ul>
<p class="trap"><b>Ловушка.</b> Parquet никогда не меняется на месте. Любой UPDATE это новые файлы плюс запись в журнале. Из этого одного факта следуют VACUUM, deletion vectors, конфликты и клоны.</p>`},
{t: `Deletion vectors`, h: `<p class="short">Маленькая битовая карта рядом с файлом: «строка номер 1 удалена». Сам Parquet не переписывается.</p>
<h3>UPDATE одной строки в файле на 1 ГБ</h3>
<div class="dg c2"><div class="bx"><b>Без DV: copy-on-write</b>Прочитать 1 ГБ<br>Записать новый 1 ГБ<br>Старый файл: remove</div><div class="bx blu"><b>С DV: merge-on-read</b>Пометить старую строку в bitmap<br>Записать новую строку в маленький файл<br>Старый файл остаётся живым</div></div>
<h3>Что видит читатель</h3>
<div class="dg c3"><div class="bx"><b>part-001.parquet</b>[0] id 41<br>[1] id 42<br>[2] id 43</div><div class="bx hot"><b>deletion vector</b>удалены позиции: {1}</div><div class="bx blu"><b>результат SELECT</b>id 41<br>id 43</div></div>
<h3>Как это записано в журнале</h3>
<pre>{"remove":{"path":"part-001.parquet"}}
{"add":{"path":"part-001.parquet",            &lt;- тот же файл!
        "deletionVector":{"storageType":"u",
                          "sizeInBytes":34,
                          "cardinality":1}}}   &lt;- удалена 1 строка</pre>
<table><tr><th>Выигрыш</th><th>Цена</th></tr><tr><td>Быстрые UPDATE, DELETE, MERGE</td><td>Чтение чуть дороже: надо применить bitmap</td></tr><tr><td>Возможна row-level concurrency</td><td>Старые клиенты без поддержки не прочитают таблицу</td></tr><tr><td>Меньше записи в хранилище</td><td>Удалённые данные физически остаются в файле</td></tr></table>
<pre>ALTER TABLE crm.customers
SET TBLPROPERTIES ('delta.enableDeletionVectors' = 'true');

-- проверить, что произошло на самом деле
DESCRIBE HISTORY crm.customers;
-- operationMetrics: numTargetDeletionVectorsAdded, numTargetRowsCopied</pre>
<p class="trap"><b>Ловушка.</b> OPTIMIZE может применить DV, но не обещает переписать каждый файл. Гарантию даёт только <code>REORG … APPLY (PURGE)</code>.</p>`},
{t: `Удаление по GDPR: три команды`, h: `<p class="short">DELETE прячет строку, REORG выселяет её из живых файлов, VACUUM стирает старый файл.</p>
<div class="sc"><table><tr><th>Шаг</th><th>Живые файлы</th><th>Где ещё лежит id 42</th></tr>
<tr><td>До удаления, v10</td><td>part-001 (41, 42, 43)</td><td>part-001</td></tr>
<tr><td>DELETE, v11</td><td>part-001 + DV {1}</td><td>part-001, просто скрыт</td></tr>
<tr><td>REORG PURGE, v12</td><td>part-009 (41, 43)</td><td>part-001: уже не живой, но доступен через time travel</td></tr>
<tr><td>VACUUM сразу</td><td>part-009</td><td>part-001: ему меньше 7 дней, VACUUM его пропустит</td></tr>
<tr><td>VACUUM через 7+ дней</td><td>part-009</td><td>в файлах данных нигде</td></tr></table></div>
<pre>-- день 0
DELETE FROM crm.customers WHERE id = 42;
REORG TABLE crm.customers APPLY (PURGE);

-- посмотреть, что будет стёрто, ничего не удаляя
VACUUM crm.customers DRY RUN;

-- день 8, отдельным запуском job
VACUUM crm.customers;</pre>
<h3>Где ещё искать данные человека</h3>
<ul><li>Bronze, landing-файлы и Kafka topic</li><li>DEEP CLONE, бэкапы, выгрузки и индекс для поиска ИИ-агента</li><li>Журнал Delta: статистика min/max может содержать само значение, например email. JSON-журнал чистится отдельно, по умолчанию через 30 дней.</li></ul>
<p class="trap"><b>Ловушка.</b> Срок хранения отсчитывается от момента, когда файл вышел из таблицы, то есть от REORG, а не от DELETE. С Runtime 18.0 срок задают свойством <code>delta.deletedFileRetentionDuration</code>, а не параметром в команде.</p>`},
{t: `WriteSerializable и Serializable`, h: `<p class="short">По умолчанию WriteSerializable: строгий порядок гарантирован для записей, но не для того, что записи прочитали.</p>
<h3>Один пример, который всё объясняет</h3>
<pre>время ─────────────────────────────────────────────▶
DELETE WHERE status='old'   читает v0 ...... долго ...... хочет коммит v2
INSERT (строка status='old')     читает v0 → коммит v1</pre>
<div class="dg c2"><div class="bx blu"><b>WriteSerializable</b>DELETE проходит как v2.<br>Вставленная строка «old» остаётся в таблице.<br>Итог равен порядку: сначала DELETE, потом INSERT.</div><div class="bx hot"><b>Serializable</b>DELETE получает конфликт и должен повториться.<br>После повтора строка «old» будет удалена.</div></div>
<p>Почему первый вариант допустим: существует порядок операций, который даёт тот же результат. Но в журнале порядок другой: INSERT v1, DELETE v2. Кто воспроизведёт историю буквально, получит другую таблицу.</p>
<table><tr><th>Уровень</th><th>Когда</th></tr><tr><td>WriteSerializable</td><td>Почти всегда: ETL, append-потоки, MERGE</td></tr><tr><td>Serializable</td><td>DELETE обязан захватить всё, что есть на момент коммита, или кто-то восстанавливает данные по порядку коммитов</td></tr></table>
<p>Чтение на обоих уровнях идёт по снимку: запрос, начатый на v10, до конца видит v10.</p>
<p class="trap"><b>Ловушка.</b> <code>INSERT INTO t SELECT max(id)+1 FROM t</code> это не слепая вставка: она читает саму таблицу. Такие INSERT конфликтуют по тем же правилам, что MERGE.</p>`},
{t: `Два MERGE в одном файле`, h: `<p class="short">Конфликта не будет, если Delta сравнивает строки, а не файлы. Это row-level concurrency.</p>
<div class="dg c2"><div class="bx hot"><b>Проверка по файлам</b>MERGE A: part-001, строка 41<br>MERGE B: part-001, строка 43<br>Файл общий → B падает</div><div class="bx blu"><b>Проверка по строкам</b>A помечает позицию 0<br>B помечает позицию 2<br>Bitmap объединяются → оба проходят</div></div>
<h3>Три условия сразу</h3>
<ol><li>Databricks Runtime 14.3 LTS или новее</li><li>Deletion vectors включены</li><li>Таблица не партиционирована. Liquid clustering подходит.</li></ol>
<h3>Проверьте себя: будет ли конфликт?</h3>
<div class="sim"><label>Первая операция уже закоммичена<select id="s1"><option value="i">INSERT без чтения таблицы</option><option value="m" selected>MERGE, UPDATE или DELETE</option><option value="o">OPTIMIZE</option><option value="z">OPTIMIZE с ZORDER</option><option value="a">ALTER TABLE</option></select></label>
<label>Ваш MERGE трогает<select id="s2"><option value="r">ту же строку</option><option value="f" selected>другую строку в том же файле</option><option value="n">другие файлы, фильтр это гарантирует</option></select></label>
<label>Таблица<select id="s3"><option value="1" selected>DV включены, без партиций</option><option value="p">DV включены, с партициями</option><option value="0">DV выключены</option></select></label>
<label>Изоляция<select id="s4"><option value="w" selected>WriteSerializable</option><option value="s">Serializable</option></select></label>
<p id="simr" aria-live="polite"></p></div>
<h3>Код повтора</h3>
<pre>from delta.exceptions import DeltaConcurrentModificationException
import random, time

for attempt in range(5):
    try:
        spark.sql(merge_sql)
        break
    except DeltaConcurrentModificationException:
        if attempt == 4: raise
        time.sleep(2 ** attempt + random.random())</pre>
<p class="trap"><b>Ловушка.</b> Подзапрос, условие по struct или недетерминированная функция в MERGE возвращают проверку к обычным правилам, даже если все три условия выполнены.</p>`},
{t: `DEEP и SHALLOW CLONE`, h: `<p class="short">Deep копирует файлы. Shallow копирует только список файлов и читает чужие.</p>
<div class="dg c2"><div class="bx"><b>DEEP</b>prod/part-001 → копия dr/part-001<br>prod/part-002 → копия dr/part-002<br>dr/_delta_log свой</div><div class="bx blu"><b>SHALLOW</b>dev/_delta_log свой<br>ссылается на prod/part-001<br>ссылается на prod/part-002<br>новые записи: dev/part-100</div></div>
<div class="sc"><table><tr><th></th><th>DEEP</th><th>SHALLOW</th></tr><tr><td>Время и место</td><td>Как полная копия</td><td>Секунды, почти ноль</td></tr><tr><td>Зависит от источника</td><td>Нет</td><td>Да</td></tr><tr><td>Запись в клон</td><td>Источник не меняется</td><td>Источник не меняется</td></tr><tr><td>История источника</td><td>Не копируется</td><td>Не копируется</td></tr><tr><td>Состояние потоков и COPY INTO</td><td>Копируется</td><td>Нет</td></tr><tr><td>Для чего</td><td>DR, архив, миграция</td><td>Тест на prod-данных, эксперимент</td></tr></table></div>
<pre>-- разработчик проверяет опасный UPDATE на реальных данных
CREATE TABLE dev.sales.orders_test SHALLOW CLONE prod.sales.orders;
UPDATE dev.sales.orders_test SET amount = amount * 1.2;
DROP TABLE dev.sales.orders_test;

-- архив на конец месяца
CREATE TABLE archive.orders_2026_11
DEEP CLONE prod.sales.orders TIMESTAMP AS OF '2026-12-01';

-- повторный запуск копирует только изменения
CREATE OR REPLACE TABLE dr.sales.orders DEEP CLONE prod.sales.orders;</pre>
<p class="trap"><b>Ловушка.</b> Для таблиц вне Unity Catalog VACUUM источника может стереть файлы, на которые смотрит shallow clone: получите FileNotFoundException. И ещё: теги Unity Catalog не копируются. А таблицу с ABAC-политикой может клонировать только тот, кто указан в EXCEPT, и он увидит данные без фильтра.</p>`},
{t: `SEQUENCE BY`, h: `<p class="short">Колонка, по которой движок узнаёт, какое изменение новее, даже если события пришли в беспорядке.</p>
<h3>События по клиенту 7 в порядке прихода</h3>
<table><tr><th>Пришло</th><th>seq</th><th>op</th><th>city</th></tr><tr><td>1-м</td><td>1</td><td>INSERT</td><td>Graz</td></tr><tr><td>2-м</td><td>3</td><td>UPDATE</td><td>Wien</td></tr><tr><td>3-м, опоздало</td><td>2</td><td>UPDATE</td><td>Linz</td></tr></table>
<div class="dg c2"><div class="bx hot"><b>MERGE в порядке прихода</b>Graz → Wien → Linz<br>Итог: Linz. Неверно.</div><div class="bx blu"><b>SEQUENCE BY seq</b>Graz → Linz → Wien<br>Итог: Wien. Верно.</div></div>
<h3>Результат SCD Type 2</h3>
<table><tr><th>city</th><th>__START_AT</th><th>__END_AT</th></tr><tr><td>Graz</td><td>1</td><td>2</td></tr><tr><td>Linz</td><td>2</td><td>3</td></tr><tr><td>Wien</td><td>3</td><td>NULL, текущая</td></tr></table>
<p>Опоздавшая строка Linz встала в середину истории, а интервал Graz исправился сам. Руками это длинный и хрупкий MERGE.</p>
<pre>CREATE OR REFRESH STREAMING TABLE silver.customers_hist;

CREATE FLOW customers_cdc AS AUTO CDC INTO silver.customers_hist
FROM STREAM(bronze.crm_changes)
KEYS (customer_id)
APPLY AS DELETE WHEN op = 'DELETE'
SEQUENCE BY STRUCT(change_ts, log_position)   -- при равном времени решает позиция
COLUMNS * EXCEPT (op, log_position)
STORED AS SCD TYPE 2;</pre>
<p class="trap"><b>Ловушка.</b> Время загрузки в Bronze не годится для SEQUENCE BY: оно отражает порядок прихода, а не порядок изменений. NULL в этой колонке не поддерживается. Лучший выбор это номер позиции в журнале исходной базы.</p>`},
{t: `coalesce и repartition`, h: `<p class="short">repartition перемешивает все строки по сети и даёт ровные части. coalesce склеивает соседние части без полного shuffle.</p>
<h3>Из 8 неровных partitions делаем 2</h3>
<div class="dg c2"><div class="bx"><b>coalesce(2)</b><div id="pc"></div>Дёшево, но перекос остался</div><div class="bx"><b>repartition(2)</b><div id="pr"></div>Shuffle, зато поровну</div></div>
<h3>Как отличить в плане</h3>
<pre>df.coalesce(2).explain()
  Coalesce 2
  +- FileScan ...

df.repartition(2).explain()
  Exchange RoundRobinPartitioning(2)     &lt;- вот он, shuffle
  +- FileScan ...</pre>
<h3>Почему coalesce(1) бывает катастрофой</h3>
<pre># 1000 partitions, тяжёлая обработка
df.withColumn("x", heavy_expr).coalesce(1).write...
# границы stage нет, поэтому heavy_expr тоже выполняет ОДНА task

df.withColumn("x", heavy_expr).repartition(1).write...
# stage 1: 1000 tasks считают параллельно
# stage 2: 1 task только пишет файл</pre>
<table><tr><th>Задача</th><th>Выбор</th></tr><tr><td>После фильтра осталось мало данных, partitions почти пустые</td><td>coalesce</td></tr><tr><td>Увеличить параллелизм или убрать перекос</td><td>repartition(n)</td></tr><tr><td>Собрать одинаковые ключи вместе</td><td>repartition("key")</td></tr><tr><td>Хороший размер файлов в Delta</td><td>Ни то ни другое: optimized writes и OPTIMIZE</td></tr></table>`},
{t: `Liquid clustering и партиции`, h: `<p class="short">Партиции это жёсткие папки. Clustering это гибкая раскладка похожих строк по одним файлам.</p>
<p>Каждый квадрат это файл. Оранжевые придётся прочитать для <code>WHERE customer_id = 42</code>.</p>
<div class="dg c2"><div><b>Без раскладки</b><div class="map" id="m1"></div></div><div><b>CLUSTER BY customer_id</b><div class="map" id="m2"></div></div></div>
<h3>На диске</h3>
<pre>партиции                              liquid clustering
sales/                                sales/
├── order_date=2026-12-24/            ├── part-001   customer 1 … 900
│   └── 400 файлов по 2 МБ            ├── part-002   customer 901 … 1800
└── order_date=2026-12-25/            └── part-003   customer 1801 … 2700
    └── 400 файлов по 2 МБ            границы хранит журнал, папок нет</pre>
<div class="sc"><table><tr><th></th><th>Партиции</th><th>Liquid clustering</th></tr><tr><td>Колонка</td><td>Мало значений: дата, страна</td><td>Любая, включая customer_id</td></tr><tr><td>Сменить ключ</td><td>Переписать таблицу</td><td>Одна команда, новые данные лягут по-новому</td></tr><tr><td>Мелкие файлы</td><td>Частая беда</td><td>Размер под контролем</td></tr><tr><td>Row-level concurrency</td><td>Нет</td><td>Да</td></tr><tr><td>Ключей</td><td>Обычно 1 или 2</td><td>До 4</td></tr></table></div>
<h3>Правило по размеру из документации</h3>
<ul><li>До 1 ТБ: не партиционировать.</li><li>От 1 до 100 ТБ: liquid clustering.</li><li>Больше 100 ТБ: партиции могут помочь, но сначала проверить clustering. В партиции хотя бы 1 ГБ.</li></ul>
<pre>-- новая таблица
CREATE TABLE sales (...) CLUSTER BY (customer_id, order_date);

-- перевод партиционированной таблицы
ALTER TABLE sales REPLACE PARTITIONED BY WITH CLUSTER BY (customer_id);

-- смена ключа сама ничего не переписывает
ALTER TABLE sales CLUSTER BY (order_date);
OPTIMIZE sales FULL;   -- переложить уже существующие данные</pre>
<p class="trap"><b>Ловушка.</b> Если включить clustering и не запускать OPTIMIZE, мелкие вставки останутся неразложенными: при записи кластеризуются только достаточно большие порции. Для managed-таблиц это берёт на себя predictive optimization.</p>`},
{t: `ABAC и строки своей страны`, h: `<p class="short">Одно правило вешается на каталог или схему, а к каким таблицам и колонкам его применить, решают теги.</p>
<div class="dg c3"><div class="bx"><b>1. Тег</b>Колонка country помечена geo = country</div><div class="bx hot"><b>2. Политика на схеме</b>«Где есть geo = country, фильтруй»</div><div class="bx blu"><b>3. Запрос</b>SELECT * FROM orders → только AT</div></div>
<div class="sc"><table><tr><th>Способ</th><th>300 таблиц, 20 стран</th><th>Новая таблица</th></tr><tr><td>Копии по странам</td><td>6000 таблиц</td><td>Ещё 20 копий</td></tr><tr><td>Views</td><td>300 динамических views или 6000 отдельных</td><td>Кто-то должен вспомнить</td></tr><tr><td>Row filter на таблице</td><td>300 команд ALTER</td><td>Кто-то должен вспомнить</td></tr><tr><td>ABAC</td><td>1 политика</td><td>Нужен только тег</td></tr></table></div>
<pre>-- 1. логика: группа sales_at видит AT, sales_de видит DE
CREATE FUNCTION gov.by_country(c STRING) RETURNS BOOLEAN
RETURN is_account_group_member(concat('sales_', lower(c)));

-- 2. пометить колонку (тег geo заранее создан как governed tag)
ALTER TABLE prod.sales.orders
  ALTER COLUMN country SET TAGS ('geo' = 'country');

-- 3. одна политика на всю схему
CREATE POLICY country_rows ON SCHEMA prod.sales
ROW FILTER gov.by_country
TO \`account users\` EXCEPT \`global_sales\`
FOR TABLES
MATCH COLUMNS has_tag_value('geo', 'country') AS c
USING COLUMNS (c);</pre>
<p><b>RBAC и ABAC вместе.</b> GRANT отвечает на вопрос «можно ли вообще открыть таблицу». ABAC решает, какие строки и колонки внутри неё видны.</p>
<p class="trap"><b>Ловушка.</b> Нет тега, нет и фильтра: новая таблица без тега открыта целиком всем, у кого есть SELECT. Поэтому нужна автоматическая проверка: таблица с колонкой country без тега не проходит в prod.</p>`},
{t: `Типы compute`, h: `<p class="short">Выбирайте по тому, кто запускает: человек, расписание или BI-инструмент.</p>
<div class="sc"><table><tr><th>Тип</th><th>Для чего</th><th>Чего не делать</th></tr>
<tr><td>Serverless notebooks и jobs</td><td>Большинство новых Python- и SQL-задач, короткие и неровные нагрузки</td><td>RDD, свои init scripts, поток с ProcessingTime</td></tr>
<tr><td>Classic all-purpose</td><td>Разработка в notebook несколькими людьми</td><td>Production по расписанию</td></tr>
<tr><td>Classic job compute</td><td>Production с особыми настройками. Создаётся под запуск и удаляется</td><td>Десятки задач по 30 секунд, каждая со своим кластером</td></tr>
<tr><td>SQL warehouse</td><td>BI, дашборды, SQL, dbt</td><td>Произвольный PySpark</td></tr>
<tr><td>Pipeline compute</td><td>Lakeflow pipelines: таблицы, зависимости и качество данных</td><td>Код с побочными эффектами</td></tr>
<tr><td>Model Serving</td><td>Модели и агенты через API</td><td>Пакетная обработка</td></tr>
<tr><td>Instance pool</td><td>Не compute, а запас готовых машин для быстрого старта classic</td><td>Держать большим без нагрузки</td></tr></table></div>
<h3>Режим доступа у classic</h3>
<ul><li><b>Standard:</b> много пользователей на одном кластере, их код изолирован. Выбор по умолчанию.</li><li><b>Dedicated:</b> кластер одного человека или группы. Нужен для RDD, части ML-библиотек и низкоуровневых возможностей.</li></ul>`},
{t: `Где обрабатываются данные`, h: `<p class="short">Управление всегда у Databricks. Вопрос только в том, в чьём облачном аккаунте крутятся машины с данными.</p>
<div class="bx"><b>Аккаунт Databricks: control plane</b>Веб-интерфейс, планировщик jobs, Unity Catalog, API. Команды, а не ваши терабайты.</div>
<div class="dg c2"><div class="bx blu"><b>Serverless compute plane</b>Аккаунт Databricks, регион workspace<br>Изолированная сеть на workspace<br>Старт за секунды<br>Машины выбирает Databricks</div><div class="bx hot"><b>Classic compute plane</b>Ваш облачный аккаунт, ваша сеть<br>Старт за минуты<br>Машины выбираете и оплачиваете вы</div></div>
<div class="bx"><b>Хранилище с Delta-файлами</b>В classic workspace это ваш аккаунт. Оба вида compute приходят сюда с временным доступом от Unity Catalog. В serverless workspace есть и хранилище под управлением Databricks.</div>
<h3>Когда classic всё ещё нужен</h3>
<ul><li>Политика требует, чтобы обработка шла только в вашем аккаунте.</li><li>Постоянный поток с триггером ProcessingTime: в serverless notebooks и jobs работает AvailableNow.</li><li>RDD API, notebooks на Scala или R, init scripts, свои контейнеры, особые настройки Spark.</li><li>Доступ к внутренним системам через уже настроенную сеть, если приватное подключение для serverless невозможно.</li><li>Ровная круглосуточная нагрузка на машинах со скидкой за резерв. Здесь только замер.</li></ul>
<p><b>Как ответить на интервью:</b> «Начинаю с serverless, перехожу на classic при конкретном ограничении и называю его». Это сильнее, чем «classic устарел».</p>
<p class="trap"><b>Ловушка.</b> «При classic данные никогда не покидают наш аккаунт» слишком сильное обещание. Проверьте, где хранятся результаты запросов, и куда уходят вызовы ИИ-функций.</p>`},
{t: `RPO и RTO`, h: `<p class="short">RPO: сколько данных можно потерять. RTO: сколько времени можно не работать.</p>
<pre>последняя копия          авария                      снова работаем
      │                     │                              │
──────●─────────────────────✕──────────────────────────────●────▶
      │◀── RPO: до 1 часа ─▶│◀──────── RTO: до 4 часов ───▶│
          потеряно                    простой</pre>
<h3>Почему «копия раз в час» не даёт RPO 1 час</h3>
<pre>копия стартует 12:00, снимок 12:00, готова 12:20
следующая      13:00, снимок 13:00, готова 13:20
авария в 13:19 → есть только снимок 12:00 → потеряно 79 минут

худшая потеря = интервал + длительность копирования
для RPO 60 минут при копировании 20 минут: запуск каждые 30 минут → 50</pre>
<h3>Дизайн</h3>
<div class="dg c2"><div class="bx blu"><b>Регион A, активный</b>Источники → pipelines → Delta<br>Каждые 30 минут: DEEP CLONE изменений</div><div class="bx"><b>Регион B, тёплый</b>Свой metastore и workspace из Terraform<br>Копии таблиц<br>Jobs развёрнуты, но на паузе</div></div>
<pre># job "dr_sync", каждые 30 минут, таблицы по важности
for t in critical_tables:
    spark.sql(f"""CREATE OR REPLACE TABLE dr.{t}
                  DEEP CLONE prod.{t}""")</pre>
<h3>Переключение за 4 часа</h3>
<ol><li>Решение об аварии: кто его принимает, записано заранее. До 30 минут.</li><li>Остановить запись в A, если он ещё жив, иначе получите два расходящихся мира.</li><li>Проверить копии: версии, число строк, контрольные суммы.</li><li>Снять jobs в B с паузы, переключить источники и BI.</li><li>Догрузить потерянное окно из источников, если они хранят историю.</li></ol>
<p class="trap"><b>Ловушка.</b> Самое долгое это не данные, а права, секреты, сеть и checkpoints потоков. Без учений хотя бы раз в полгода RTO это предположение.</p>`}
];
