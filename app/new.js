// Новое от 25.12: сжатые темы. f факты, e три примера [название, вход, код, выход], z ловушки, s/w сцена
const NEWL = [
{g:'Загрузка',id:'autol',t:'Auto Loader и смена схемы',s:'file 0 0 n a.json;file 0 1 h новая колонка;srv 1 0 g Auto Loader;log 2 0 g bronze;file 2 1 h _rescued_data',w:'0-2 1-2h 2-3g 2-4h',
f:['Учёт файлов в checkpoint, схема в <code>schemaLocation/_schemas</code>','JSON и CSV по умолчанию читаются как STRING, типы включает <code>inferColumnTypes</code>','Режим по умолчанию без своей схемы: <code>addNewColumns</code>, со своей схемой: <code>none</code>'],
e:[['Первая загрузка',`a.json
{"id":1,"amount":"10"}
{"id":2,"amount":"20"}`,`(spark.readStream.format("cloudFiles")
 .option("cloudFiles.format","json")
 .option("cloudFiles.schemaLocation", chk)
 .load("/Volumes/prod/in/")
 .writeStream.option("checkpointLocation", chk)
 .option("mergeSchema","true")
 .trigger(availableNow=True)
 .toTable("bronze.orders"))`,`id   amount  _rescued_data
"1"  "10"    null
"2"  "20"    null
типы: STRING`],
['Пришла новая колонка',`b.json
{"id":3,"amount":"5","city":"Graz"}

режим: addNewColumns`,`# тот же код, job с retry
# запуск 1 -> ошибка, схема дополнена
# запуск 2 -> продолжает`,`1: UnknownFieldException
2: id  amount  city
   "1" "10"    null
   "2" "20"    null
   "3" "5"     "Graz"`],
['Плохой тип не теряется',`c.json
{"id":4,"amount":"abc"}`,`.option("cloudFiles.schemaHints",
        "id BIGINT, amount INT")`,`id  amount  _rescued_data
4   null    {"amount":"abc",
             "_file_path":".../c.json"}`]],
z:['<code>none</code> молча теряет новые колонки','<code>failOnNewColumns</code> стоит, пока вы не измените схему','Мониторьте <code>_rescued_data IS NOT NULL</code>']},

{g:'Загрузка',id:'kafka',t:'Kafka в Bronze и Silver',s:'srv 0 0 n Kafka;log 1 0 g bronze: байты;log 2 0 g silver: колонки;file 1 1 h checkpoint',w:'0-1g 1-2g 0-3h',
f:['<code>key</code> и <code>value</code> приходят как BINARY','Порядок гарантирован только внутри partition','В Bronze пишите сырые байты: сменится схема, пересчитаете'],
e:[['Прочитать topic',`value (bytes): {"id":7,"sum":12.5}
partition 0, offset 991`,`(spark.readStream.format("kafka")
 .option("subscribe","orders")
 .option("startingOffsets","earliest")
 .load()
 .selectExpr("CAST(value AS STRING) v",
             "partition","offset"))`,`v                    partition offset
{"id":7,"sum":12.5}  0         991`],
['Разобрать JSON',`v
{"id":7,"sum":12.5}
{"id":8,"sum":"x"}`,`schema = "id BIGINT, sum DECIMAL(10,2)"
df.select(F.from_json("v", schema)
           .alias("j"), "v").select("j.*","v")`,`id  sum    v
7   12.50  {...}
8   null   {"id":8,"sum":"x"}
сырьё рядом: видно, что сломано`],
['Повтор без дублей',`продюсер отправил e-55 дважды:
offset 991 и offset 992`,`(df.withWatermark("ts","1 hour")
 .dropDuplicatesWithinWatermark(["event_id"]))`,`event_id  offset
e-55      991     <- оставлен
e-55      992     <- отброшен`]],
z:['Offset не заменяет <code>event_id</code>: повтор продюсера получает новый offset','Retention Kafka короче простоя: потеря данных']},

{g:'Загрузка',id:'cdf',t:'Change Data Feed',s:'log 0 0 n silver;file 1 0 h изменения;srv 2 0 g MERGE в gold',w:'0-1h 1-2g',
f:['Строки изменений: <code>insert</code>, <code>update_preimage</code>, <code>update_postimage</code>, <code>delete</code>','Старый способ: свойство <code>delta.enableChangeDataFeed</code>','Новый, Runtime 19+: автоматический CDF из row tracking, без свойства'],
e:[['Прочитать изменения',`v1  INSERT (1,Graz),(2,Wien)
v2  UPDATE id=1 -> Linz
v3  DELETE id=2`,`SELECT id, city, _change_type,
       _commit_version AS v
FROM table_changes('silver.c', 2);`,`id city _change_type      v
1  Graz update_preimage   2
1  Linz update_postimage  2
2  Wien delete            3`],
['Обновить Gold частично',`gold: Graz 1, Wien 1
изменения: v2 и v3`,`WITH k AS (SELECT DISTINCT city
  FROM table_changes('silver.c', 2))
MERGE INTO gold g USING (
  SELECT k.city, count(c.id) n FROM k
  LEFT JOIN silver.c c USING (city)
  GROUP BY k.city) s
ON g.city = s.city
WHEN MATCHED AND s.n = 0 THEN DELETE
WHEN MATCHED THEN UPDATE SET n = s.n
WHEN NOT MATCHED AND s.n > 0 THEN INSERT *;`,`city  n
Linz  1
пересчитаны 3 города, а не вся таблица`],
['Поток с первого запуска',`silver.c: 1 000 000 строк
новый checkpoint`,`(spark.readStream
 .option("readChangeFeed","true")
 # .option("startingVersion", 120)
 .table("silver.c"))`,`без startingVersion:
  1 000 000 строк как insert, потом изменения
startingVersion=120:
  только изменения с v120`]],
z:['Чтение версии до включения CDF это ошибка','VACUUM стирает файлы изменений: CDF не архив','Автоматический CDF не работает на таблицах с фильтрами и масками']},

{g:'Пайплайны',id:'stmv',t:'Streaming table или materialized view',s:'file 0 0 n вставка;file 0 1 h изменение;log 2 0 g ST: раз;log 2 1 g MV: пересчёт',w:'0-2g 1-3h',
f:['ST обрабатывает каждую строку один раз','MV равен результату запроса на момент последнего refresh','Инкрементальный refresh MV требует serverless'],
e:[['Изменился справочник',`orders: (1, EUR, 100)
rates:  EUR 1.0 -> 1.1 (после загрузки)`,`-- ST
SELECT o.*, amt*r.rate usd
FROM STREAM(orders) o JOIN rates r USING(cur)
-- MV
SELECT o.*, amt*r.rate usd
FROM orders o JOIN rates r USING(cur)`,`        до     после
ST      100    100   <- не пересчитан
MV      100    110   <- пересчитан`],
['Проверить инкрементальность',`gold.sales = sum по дням
источник: Delta, row tracking`,`EXPLAIN CREATE MATERIALIZED VIEW gold.sales
AS SELECT d, sum(amt) FROM silver.orders
GROUP BY d;`,`ответ: может ли запрос обновляться
инкрементально, и если нет, почему
(выбор на каждом refresh делает cost model)`],
['Почему всегда full',`amt DOUBLE
1 млрд строк, изменилось 1000`,`-- было
SELECT d, sum(amt) ...
-- стало
CREATE MATERIALIZED VIEW gold.sales
REFRESH POLICY INCREMENTAL AS
SELECT d, sum(CAST(amt AS DECIMAL(18,2))) s
FROM silver.orders GROUP BY d;`,`DOUBLE   full recompute каждый раз
DECIMAL  инкрементально
STRICT-вариант политики упадёт
вместо скрытого full`]],
z:['Источник без истории (Kafka): только ST','<code>CREATE OR REPLACE</code> источника вызывает full recompute MV','Classic compute: MV всегда full']},

{g:'Пайплайны',id:'expect',t:'Expectations: качество данных',s:'file 0 0 n 3 строки;gate 1 0 h EXPECT;log 2 0 g silver;file 2 1 h карантин',w:'0-1 1-2g 1-3h',
f:['Warn (по умолчанию): записать и посчитать','DROP ROW: выбросить и посчитать','FAIL UPDATE: остановить, транзакция откатится'],
e:[['Три реакции на одни данные',`id    amt
1     10
null  5
3     -2`,`CONSTRAINT id_ok EXPECT (id IS NOT NULL)
  ON VIOLATION DROP ROW,
CONSTRAINT amt_ok EXPECT (amt > 0)`,`id  amt
1   10
3   -2    <- warn: записан
метрики: id_ok 1 ошибка, amt_ok 1 ошибка
FAIL UPDATE: 0 строк, обновление упало`],
['Карантин',`те же 3 строки`,`rules = {"id": "id IS NOT NULL",
         "amt": "amt > 0"}
bad = "NOT ({})".format(
  " AND ".join(f"coalesce({r}, false)"
               for r in rules.values()))
# таблица all: колонка is_bad = expr(bad)
# valid: WHERE NOT is_bad
# quarantine: WHERE is_bad`,`valid        quarantine
1  10        null  5
             3    -2
ничего не потеряно`],
['Метрики из event log',`pipeline_id = 'ab12...'
событие flow_progress`,`WITH e AS (SELECT explode(from_json(
  details:flow_progress.data_quality.expectations,
  'array<struct<name string, dataset string,
   passed_records bigint, failed_records bigint>>')) r
 FROM event_log('ab12...')
 WHERE event_type = 'flow_progress')
SELECT r.dataset, r.name, sum(r.failed_records) bad
FROM e GROUP BY ALL;`,`dataset  name    bad
silver   id_ok   1
silver   amt_ok  1`]],
z:['FAIL не пишет метрики: обновление упало','NULL в условии: <code>NULL > 0</code> не true, строка считается нарушением','Группы правил <code>expect_all</code> есть только в Python']},

{g:'Пайплайны',id:'jobsflow',t:'Lakeflow Jobs: ветки, циклы, repair',s:'srv 0 0 g load;gate 1 0 h rows > 0?;srv 2 0 g transform;srv 2 1 n alert',w:'0-1 1-2g 1-3h',
f:['Run if: All succeeded, At least one succeeded, None failed, All done, At least one failed, All failed','If/else сравнивает task values и параметры','Repair запускает только упавшие задачи и всё после них'],
e:[['If/else по числу строк',`task load записал 0 строк`,`# в load
dbutils.jobs.taskValues.set("rows", 0)

# condition task
{{tasks.load.values.rows}} > 0`,`true  -> transform   (skipped)
false -> send_alert  (run)`],
['For each',`inputs: ["AT","DE","CH"]
concurrency: 2`,`for_each_task:
  inputs: '["AT","DE","CH"]'
  concurrency: 2
  task:
    task_key: load_country
    notebook_task:
      notebook_path: ./load.py
      base_parameters: {country: "{{input}}"}`,`t0  AT, DE
t1  CH
3 итерации, одна задача в графе`],
['Repair после сбоя',`A ok -> B failed -> C skipped
     \\-> D ok
исправили параметр day`,`UI: Repair run, day = 2026-12-24
или API jobs/runs/repair
{"run_id": 77,
 "rerun_all_failed_tasks": true}`,`A  не запускается
B  заново, с начала
C  заново
D  не запускается
B писал append до сбоя -> возможны дубли`]],
z:['Одну итерацию For each починить нельзя','У job с одной задачей repair нет: Run now','Удаление ресурсов ставьте с условием <code>All done</code>']},

{g:'Пайплайны',id:'bundle',t:'Bundles: от кода до prod',s:'file 0 0 n Git;srv 1 0 h validate + test;srv 2 0 g dev;srv 2 1 g prod',w:'0-1 1-2g 1-3g',
f:['Declarative Automation Bundles, раньше Asset Bundles','<code>databricks.yml</code>: ресурсы, переменные, targets','<code>development</code> ставит расписания на паузу и добавляет префикс'],
e:[['Структура',`sales/
├── databricks.yml
├── resources/job.yml
├── src/sales/clean.py
└── tests/test_clean.py`,`bundle: {name: sales}
include: [resources/*.yml]
targets:
  dev:  {mode: development, default: true}
  prod: {mode: production}`,`databricks bundle validate
Name: sales
Target: dev
Validation OK!`],
['Переменная на target',`dev  -> sales_dev
prod -> sales`,`variables: {catalog: {default: sales_dev}}
targets:
  prod:
    variables: {catalog: sales}
# resources/job.yml
base_parameters:
  catalog: \${var.catalog}`,`deploy -t dev   [dev user] daily, пауза
                catalog = sales_dev
deploy -t prod  daily, по расписанию
                catalog = sales`],
['CI/CD',`pull request -> проверка
merge в main -> prod`,`# PR
pytest tests/
databricks bundle validate -t prod
# main
databricks bundle deploy -t prod
databricks bundle run daily -t prod \\
  --params day=2026-12-24`,`PR     тесты + validate, ничего не меняет
main   deploy от service principal
откат  git revert -> deploy`]],
z:['Не правьте job в UI: следующий deploy перезапишет','<code>run_as</code> service principal, а не автор']},

{g:'Пайплайны',id:'tests',t:'Тесты и библиотеки',s:'file 0 0 n функция;srv 1 0 h pytest;gate 2 0 g PR',w:'0-1 1-2g',
f:['Логика в функциях DataFrame → DataFrame, notebook только вызывает','<code>assertDataFrameEqual</code> сравнивает схему и строки','Версии библиотек фиксируйте'],
e:[['Unit-тест',`id  email
1   " A@X.AT "`,`def clean(df):
    return df.withColumn("email",
        F.lower(F.trim("email")))

def test_clean(spark):
    got = clean(spark.createDataFrame(
        [(1," A@X.AT ")], "id INT, email STRING"))
    exp = spark.createDataFrame(
        [(1,"a@x.at")], "id INT, email STRING")
    assertDataFrameEqual(got, exp)`,`1 passed`],
['Тест ловит ошибку',`убрали F.lower`,`pytest -q`,`FAILED test_clean
[DIFFERENT_ROWS] Results do not match: ( 100.00000 % )
*** actual ***
! Row(id=1, email='A@X.AT')
*** expected ***
! Row(id=1, email='a@x.at')`],
['Конфликт библиотек',`wheel требует pandas>=2.2
кластер даёт pandas 1.5`,`# notebook, первая ячейка
%pip install pandas==2.2.3 ./dist/sales.whl
dbutils.library.restartPython()

# bundle, serverless job
environments:
  - environment_key: default
    spec:
      environment_version: "4"
      dependencies: ["pandas==2.2.3"]`,`до     ImportError
после  работает только в этом notebook
       или job, соседей не ломает`]],
z:['<code>dbutils.library.restartPython()</code> стирает переменные Python: ставьте библиотеки в первой ячейке. Сам <code>%pip</code> процесс не перезапускает','Интеграционный тест: отдельная схема, маленькие данные, удалить после']},

{g:'Потоки и трансформации',id:'state',t:'Окна, watermark и своё состояние',s:'file 0 0 n события;srv 1 0 h state;file 2 0 g закрытое окно;file 2 1 d опоздавшее',w:'0-1 1-2g 0-3h',
f:['watermark = max(event_time) − порог','Окно в append выходит, когда watermark прошёл его конец','С Runtime 17.3 LTS state store по умолчанию RocksDB'],
e:[['Окно закрывается',`12:01, 12:04, 12:16, потом 12:03
окно 5 минут, watermark 10 минут`,`(ev.withWatermark("ts","10 minutes")
 .groupBy(F.window("ts","5 minutes"))
 .count())`,`после 12:16  watermark = 12:06
окно 12:00–12:05  count 2   <- выпущено
12:03 опоздал: окно закрыто`],
['Join двух потоков',`клики   (u1, 10:00)
покупки (u1, 10:20), (u1, 12:00)`,`c.withWatermark("ct","1 hour").join(
 p.withWatermark("pt","1 hour"),
 F.expr("""cu = pu AND pt >= ct
   AND pt <= ct + INTERVAL 1 HOUR"""))`,`u1  10:00  10:20
12:00 не попал: больше часа
state чистится: условие по времени есть`],
['transformWithState',`(a), (a), (b), (a)`,`class Counter(StatefulProcessor):
  def init(self, h):
    self.n = h.getValueState("n","v INT")
  def handleInputRows(self, key, rows, t):
    old = self.n.get()[0] if self.n.exists() else 0
    new = old + sum(1 for _ in rows)
    self.n.update((new,))
    yield Row(id=key[0], n=new)
  def close(self): pass`,`id  n
a   3
b   1
state переживает батчи и рестарт`]],
z:['TTL удаляет state молча, код на истечение даёт только timer','Join потоков без условия по времени: state растёт вечно']},

{g:'Потоки и трансформации',id:'variant',t:'VARIANT: гибкий JSON',s:'file 0 0 n JSON-строка;log 1 0 g VARIANT;file 2 0 g поля;file 2 1 g строки',w:'0-1g 1-2g 1-3g',
f:['Runtime 15.4 LTS+, <code>parse_json</code> превращает строку в VARIANT','Путь: <code>col:field.sub[0]::type</code>, имена чувствительны к регистру','Нельзя: ключ clustering, GROUP BY, ORDER BY, сравнение'],
e:[['Достать поле',`raw STRING
{"u":{"id":7},"tags":["a","b"]}`,`SELECT v:u.id::BIGINT id,
       v:tags[0]::STRING tag
FROM (SELECT parse_json(raw) v FROM t);`,`id  tag
7   a`],
['Плохой тип',`{"qty":"n/a"}
{"qty":"5"}`,`SELECT v:qty::INT            -- 1
SELECT try_variant_get(v,'$.qty','INT') -- 2`,`1  ошибка INVALID_VARIANT_CAST
2  null
   5`],
['Массив в строки',`{"order":1,"items":[
 {"sku":"A","q":2},{"sku":"B","q":1}]}`,`SELECT v:order::INT o,
       i.value:sku::STRING sku,
       i.value:q::INT q
FROM t, LATERAL variant_explode(v:items) i;`,`o  sku  q
1  A    2
1  B    1`]],
z:['Частый фильтр: вынесите поле в обычную колонку','JSON null и SQL NULL разные: <code>is_variant_null</code>']},

{g:'Потоки и трансформации',id:'udfs',t:'UDF: какой выбрать',s:'gate 0 0 g SQL;gate 1 0 n pandas;gate 2 0 h Python;log 1 1 g Unity Catalog',w:'0-3g 1-3 2-3h',
f:['Порядок: встроенная функция → SQL UDF → pandas UDF → Python UDF','SQL UDF встраивается в план','UC-функция: права, lineage, общий доступ'],
e:[['SQL UDF в Unity Catalog',`net = 100, country = 'AT'`,`CREATE FUNCTION gov.gross(net DECIMAL(18,2), c STRING)
RETURNS DECIMAL(18,2)
RETURN net * CASE c WHEN 'AT' THEN 1.20
             WHEN 'DE' THEN 1.19 ELSE 1 END;
SELECT gov.gross(100,'AT');`,`120.00
в плане обычный CASE, без Python`],
['pandas UDF',`x: 1.0, 2.0, 3.0`,`@F.pandas_udf("double")
def z(x: pd.Series) -> pd.Series:
    return (x - x.mean()) / x.std()`,`-1.0, 0.0, 1.0
внимание: mean считается по пачке Arrow,
а не по всей колонке`],
['Модель на каждую группу',`store  day  qty   (500 магазинов)`,`def fit(pdf):
    m = LinearRegression().fit(pdf[["day"]], pdf.qty)
    return pd.DataFrame({"store":[pdf.store[0]],
                         "slope":[m.coef_[0]]})
df.groupBy("store").applyInPandas(
    fit, "store STRING, slope DOUBLE")`,`store  slope
s1     0.42
500 строк, группы считаются параллельно
вся группа обязана влезть в память`]],
z:['Пример 2 это классическая ошибка: статистику по колонке считайте агрегатом','UDF в WHERE отключает data skipping']},

{g:'Потоки и трансформации',id:'aifn',t:'AI Functions в пайплайне',s:'file 0 0 n текст;srv 1 0 h ai_*;log 2 0 g колонки',w:'0-1h 1-2g',
f:['Вызов модели из SQL: classify, extract, mask, parse_document, query','Нужны Runtime 15.4 LTS+ (с 1 февраля 2027: 17.3 LTS+), classic SQL warehouse не подходит','Платите за каждую строку: обрабатывайте только новые'],
e:[['Классификация',`id  review
1   Посылка шла три недели
2   Экран треснул`,`SELECT id, ai_classify(review,
  '["доставка","качество"]',
  map('version','2.1')
  ):response[0].value::STRING c
FROM reviews;`,`id  c
1   доставка
2   качество
(v2.1 возвращает VARIANT, старая v1.0
с ARRAY возвращает просто STRING)`],
['Маска в тексте',`Звонила Anna, +43 660 1234567`,`SELECT ai_mask(txt,
  ARRAY('person','phone')) FROM calls;`,`Звонила [MASKED], [MASKED]
проверяйте выборку: это модель,
а не гарантия`],
['Только новые строки',`reviews: 5 млн, новых в день 3000`,`CREATE STREAMING TABLE silver.reviews AS
SELECT *, ai_classify(review,
  '["доставка","качество"]',
  map('version','2.1')
  ):response[0].value::STRING c
FROM STREAM(bronze.reviews);`,`MV или overwrite  до 5 000 000 вызовов в день
streaming table        3 000 вызовов в день`]],
z:['Ответ модели может меняться: сохраняйте результат','Есть точное правило (regex, список)? Оно дешевле и надёжнее']},

{g:'Скорость и наблюдение',id:'prof',t:'Query profile: симптом → причина',s:'user 0 0 h медленно;srv 1 0 n profile;gate 2 0 g чтение;gate 2 1 h join',w:'0-1h 1-2g 1-3h',
f:['Смотрите по порядку: прочитано файлов, строк после join, spill, время в Photon','Одна метрика это один диагноз','Меняйте по одной вещи'],
e:[['Читает всё',`files read    10 000
files pruned  0
фильтр: date(ts) = '2026-12-24'`,`-- было
WHERE date(ts) = '2026-12-24'
-- стало
WHERE ts >= '2026-12-24'
  AND ts <  '2026-12-25'
-- и CLUSTER BY (ts)`,`files read    40
files pruned  9 960
прочитано 0,4%`],
['Взрыв строк',`left 1 млн, right 2 млн
после join: 900 млн`,`SELECT k, count(*) FROM right_t
GROUP BY k ORDER BY 2 DESC LIMIT 3;
-- пустая строка '' : 900 раз
-- убрать мусорный ключ до join
... JOIN (SELECT * FROM right_t
          WHERE k <> '') r USING (k)`,`после join: 1,1 млн
время 14 мин -> 20 с`],
['Spill',`peak memory 60 ГБ, spill 300 ГБ
агрегация по 100 колонкам SELECT *`,`-- было
SELECT DISTINCT * FROM big
-- стало
SELECT id, max_by(status, ts) status
FROM big GROUP BY id`,`spill 300 ГБ -> 0
если spill остался:
warehouse на размер больше`]],
z:['Очередь это не медленный запрос: добавляйте кластеры, а не размер','Больше compute не лечит взрыв строк']},

{g:'Скорость и наблюдение',id:'cache',t:'Три кэша',s:'file 0 0 n файлы;srv 1 0 g disk cache;srv 1 1 h Spark cache;user 2 0 g result cache',w:'0-1g 0-2h 1-3g',
f:['Disk cache: копии Parquet на SSD, сам следит за изменениями','Spark cache: DataFrame в памяти, включаете и убираете вы','Result cache на warehouse: готовый ответ'],
e:[['Disk cache',`один и тот же фильтр дважды`,`spark.conf.get(
 "spark.databricks.io.cache.enabled")
df.filter("country='AT'").count()  # x2`,`true
1-й  12 с, из хранилища
2-й   3 с, с SSD
файл изменился -> обновится сам`],
['Spark cache',`тяжёлый join используется 5 раз`,`j = a.join(b,"id").persist()
j.count()          # заполнить
for q in queries: q(j)
j.unpersist()`,`без persist   5 × 90 с
с persist     90 с + 5 × 4 с
serverless: cache и persist работают с environment 5+ (Public Preview)
CACHE TABLE там по-прежнему ошибка`],
['Result cache',`SELECT sum(x) FROM t
SELECT sum(x), now() FROM t`,`-- выполнить каждый дважды`,`1  второй раз мгновенно
2  каждый раз заново: now() меняется
после записи в t оба считаются заново`]],
z:['persist перед одним использованием только замедлит','<code>CACHE SELECT</code> на новых Runtime игнорируется']},

{g:'Скорость и наблюдение',id:'sysmon',t:'System tables и алерты',s:'log 0 0 n lakeflow;log 0 1 n billing;srv 1 0 h SQL;user 2 0 g алерт',w:'0-2 1-2 2-3g',
f:['<code>system.lakeflow</code>: jobs и запуски, <code>system.billing.usage</code>: DBU, <code>system.access.audit</code>: кто что делал','<code>jobs</code> это SCD2: берите последнюю строку','Данные приходят с задержкой: не для секундных алертов'],
e:[['Упавшие jobs за сутки',`job_run_timeline:
job 11  run 1  FAILED
job 11  run 2  SUCCEEDED
job 12  run 9  FAILED`,`SELECT job_id, count(DISTINCT run_id) bad
FROM system.lakeflow.job_run_timeline
WHERE result_state = 'FAILED'
  AND period_end_time > now() - INTERVAL 1 DAY
GROUP BY job_id;`,`job_id  bad
11      1
12      1`],
['Цена job в деньгах',`usage: job 11, 40 DBU
list price: 0.15`,`SELECT u.usage_metadata.job_id job,
 sum(u.usage_quantity * p.pricing.default) usd
FROM system.billing.usage u
JOIN system.billing.list_prices p
  ON u.sku_name = p.sku_name
 AND u.usage_start_time >= p.price_start_time
 AND (p.price_end_time IS NULL OR
      u.usage_start_time < p.price_end_time)
WHERE u.billing_origin_product = 'JOBS'
GROUP BY 1;`,`job  usd
11   6.00
(цена из прайса, без вашей скидки
и без машин classic compute)`],
['Алерт на свежесть',`gold.sales: max(ts) = 06:10
сейчас 09:00, норма 2 часа`,`SELECT timestampdiff(MINUTE,
       max(ts), now()) AS lag_min
FROM gold.sales;
-- SQL alert: lag_min > 120
-- расписание: каждые 15 минут`,`lag_min 170 -> TRIGGERED -> письмо
job при этом может быть «зелёным»`]],
z:['«Job успешен» не значит «данные свежие»','Нет условия по датам цены: строки удвоятся']},

{g:'Защита данных',id:'grants',t:'Права: наследование и минимум',s:'log 0 0 n каталог;log 1 0 n схема;file 2 0 g таблица;user 1 1 h группа',w:'0-1g 1-2g 3-1h',
f:['GRANT сверху наследуется вниз, в том числе будущими таблицами','USE CATALOG и USE SCHEMA не дают читать','BROWSE: видно описание, но не данные'],
e:[['Кто что видит',`GRANT USE CATALOG ON CATALOG prod TO a;
GRANT USE SCHEMA, SELECT
  ON SCHEMA prod.gold TO a;`,`SHOW GRANTS a ON SCHEMA prod.gold;
SELECT * FROM prod.gold.sales;
SELECT * FROM prod.silver.sales;`,`gold.sales      OK
gold.новая      OK, наследование
silver.sales    PERMISSION_DENIED`],
['Сервис загрузки',`service principal пишет только в bronze`,`GRANT USE CATALOG ON CATALOG prod TO sp_load;
GRANT USE SCHEMA, SELECT, MODIFY, CREATE TABLE
  ON SCHEMA prod.bronze TO sp_load;
GRANT READ VOLUME
  ON VOLUME prod.bronze.landing TO sp_load;`,`пишет bronze      да
читает gold       нет
ошибка в коде заденет одну схему`],
['Отозвали, а доступ есть',`REVOKE SELECT ON TABLE prod.gold.sales
FROM a;`,`-- причина: право выдано выше
SHOW GRANTS a ON TABLE prod.gold.sales;`,`principal actionType objectType
a         SELECT     SCHEMA     <- отсюда
решение: REVOKE на схеме,
затем GRANT на нужные таблицы`]],
z:['REVOKE это не запрет: он снимает право только на том уровне, где его выдали','Права группам, не людям']},

{g:'Защита данных',id:'pii',t:'PII: hash, токен, обобщение',s:'file 0 0 h email;srv 1 0 n преобразование;file 2 0 g анализ;gate 2 1 h ключ',w:'0-1 1-2g 1-3h',
f:['Псевдонимизация обратима с ключом: это ещё персональные данные','Анонимизация необратима','Один hash без секрета подбирается по словарю'],
e:[['Hash и его слабость',`anna@x.at`,`SELECT sha2('anna@x.at', 256);
-- атакующий хеширует список адресов
-- и сравнивает

-- лучше: секрет внутри
sha2(concat(secret('pii','pepper'),
     lower(trim(email))), 256)`,`4f1c…  одинаков у всех, кто хеширует
9ab2…  без секрета не подобрать
join по hash работает в обоих случаях`],
['Токены',`email
anna@x.at
ben@x.at`,`-- закрытая схема
CREATE TABLE vault.tok (
  email STRING, token STRING);
INSERT INTO vault.tok
SELECT DISTINCT email, uuid() FROM src;
-- аналитика видит только token`,`token    amt
c0a8…    10
77fe…    20
GDPR: удалили строку в vault,
токен больше ни с кем не связан`],
['Обобщение',`born        zip   illness
1987-03-14  8055  A
1988-07-02  8052  B`,`SELECT floor(year(born)/10)*10 decade,
       left(zip,2) || 'xx' region,
       count(*) n
FROM p GROUP BY ALL HAVING n >= 5;`,`decade  region  n
1980    80xx    12
группы меньше 5 скрыты`]],
z:['uuid() при каждом запуске даёт новый токен: MERGE только новых email','Маска колонки прячет вывод, а не хранение']},

{g:'Защита данных',id:'share',t:'OpenSharing и Clean Rooms',s:'log 0 0 n ваш metastore;gate 1 0 h share;user 2 0 g партнёр;srv 1 1 g clean room',w:'0-1 1-2g 0-3 2-3',
f:['Share только на чтение, без копии','Получатель с Databricks: по ID metastore. Без него: токен или OIDC','Clean room: до 10 участников, сырые данные не видит никто'],
e:[['Отдать часть таблицы',`sales: AT 100 строк, DE 900
партнёр только по AT`,`CREATE SHARE at_share;
ALTER SHARE at_share ADD TABLE gold.sales
  PARTITION (country = 'AT') AS pub.sales;
GRANT SELECT ON SHARE at_share
  TO RECIPIENT partner;`,`партнёр: SELECT count(*) -> 100
(без партиций: отдайте view с WHERE)`],
['Партнёр на pandas',`Databricks у партнёра нет`,`CREATE RECIPIENT acme;  -- ссылка активации

# у партнёра
import delta_sharing
delta_sharing.load_as_pandas(
  "config.share#at_share.pub.sales")`,`DataFrame, 100 строк
файл config.share это пароль:
срок действия и отзыв обязательны`],
['Пересечение клиентов',`банк:    a, b, c   (hash email)
магазин: b, c, d   (hash email)`,`-- notebook в clean room,
-- одобрен обеими сторонами
SELECT count(*) AS both
FROM creator.default.bank b
JOIN collaborator.default.shop s
USING (h);`,`both
2
кто именно b и c, не узнал никто`]],
z:['Таблица с ABAC отдаётся, только если владелец share в EXCEPT','Нового участника в готовую clean room не добавить']},

{g:'Архитектура',id:'ice',t:'Iceberg на Databricks',s:'log 1 0 g Unity Catalog;srv 0 1 n Trino;srv 1 1 n Spark;srv 2 1 n Flink',w:'0-1g 0-2g 0-3g',
f:['Managed Iceberg: пишут и Databricks, и внешние движки через REST Catalog','Foreign Iceberg: чужой каталог, только чтение','Delta с Iceberg reads: пишет Databricks, другие читают как Iceberg'],
e:[['Создать',`нужны записи из Flink и Databricks`,`CREATE TABLE prod.ev.clicks (
  id BIGINT, ts TIMESTAMP)
USING ICEBERG
CLUSTER BY (ts)
TBLPROPERTIES ('format-version' = 3);`,`Iceberg v3: Runtime 18 LTS+
v2: Runtime 16.4 LTS+, но для CLUSTER BY
выключите deletion vectors и row tracking
compaction и снимки ведёт Unity Catalog`],
['Подключить внешний Spark',`Spark вне Databricks`,`spark.sql.catalog.uc =
  org.apache.iceberg.spark.SparkCatalog
spark.sql.catalog.uc.type = rest
spark.sql.catalog.uc.uri =
  https://<host>/api/2.1/unity-catalog/iceberg-rest
spark.sql.catalog.uc.warehouse = prod`,`SELECT count(*) FROM uc.ev.clicks;
доступ к файлам выдаёт каталог
на время запроса`],
['Что выбрать',`A  всё в Databricks
B  Snowflake только читает
C  Trino и Flink пишут
D  таблица уже в Glue`,`-- B
ALTER TABLE gold.sales SET TBLPROPERTIES (
 'delta.columnMapping.mode'='name',
 'delta.enableIcebergCompatV2'='true',
 'delta.universalFormat.enabledFormats'='iceberg');`,`A  managed Delta
B  Delta + Iceberg reads
C  managed Iceberg
D  foreign Iceberg через federation`]],
z:['IcebergCompatV2 несовместим с deletion vectors. IcebergCompatV3 (Runtime 18 LTS+) их поддерживает','У Iceberg на Databricks нет branches и tags']},

{g:'Архитектура',id:'model',t:'Star schema и metric views',s:'log 1 0 g fct_sales;file 0 0 n dim_date;file 2 0 n dim_store;user 1 1 h metric view',w:'1-0 2-0 0-3g',
f:['Факт: события и числа. Измерение: описание','Сначала гранулярность: одна строка это что?','Metric view хранит формулу, а не результат'],
e:[['Star schema',`чек 5: магазин s1, 2 товара`,`fct_sales  гранулярность: строка чека
(date_sk, store_sk, sku_sk, qty, net)
dim_store  (store_sk, name, city, valid_from, valid_to)

SELECT s.city, sum(f.net)
FROM fct_sales f JOIN dim_store s USING (store_sk)
GROUP BY s.city;`,`city  sum
Graz  30.00`],
['Metric view',`gold.receipts:
Graz 3 чека на 30, Wien 5 чеков на 100`,`CREATE VIEW gold.m_sales WITH METRICS
LANGUAGE YAML AS $$
version: 1.1
source: gold.receipts
fields:
  - name: city
    expr: city
measures:
  - name: avg_check
    expr: sum(net) / count(DISTINCT receipt_id)
$$;
SELECT city, MEASURE(avg_check)
FROM gold.m_sales GROUP BY city;`,`city  avg_check
Graz  10
Wien  20`],
['Среднее средних',`Graz 10 (3 чека), Wien 20 (5 чеков)
нужно по всей стране`,`-- неверно: из готовой таблицы
SELECT avg(avg_check) FROM gold.by_city;
-- верно
SELECT MEASURE(avg_check) FROM gold.m_sales;`,`неверно  15.00
верно    16.25   = 130 / 8`]],
z:['Две гранулярности в одной факт-таблице дают двойной счёт','Отношения нельзя усреднять после агрегации']},

{g:'Архитектура',id:'lakeb',t:'Lakebase: OLTP рядом с lakehouse',s:'user 0 0 n приложение;db 1 0 g Lakebase;log 2 0 n Delta',w:'0-1g 1-2 2-1g',
f:['Managed Postgres: миллисекунды на строку, индексы, транзакции','Delta: сканы миллиардов строк','Synced table: Gold → Postgres для чтения приложением'],
e:[['Одна строка',`найти заказ 42 из 100 млн
2000 запросов в секунду`,`-- Postgres
SELECT * FROM orders WHERE id = 42;
-- Delta через warehouse: тот же SQL`,`Lakebase   миллисекунды, индекс по id
Delta      сотни мс и больше, очередь
обратная задача, sum по 100 млн: наоборот`],
['Корзина: upsert',`(user 7, sku A, qty 1)
повтор клика: qty 2`,`INSERT INTO cart VALUES (7,'A',2)
ON CONFLICT (user_id, sku)
DO UPDATE SET qty = EXCLUDED.qty;`,`user sku qty
7    A   2
одна строка, без перезаписи файлов`],
['Витрина в приложении',`gold.scores обновляется раз в час
сайт читает по user_id`,`Gold (Delta)
  -> synced table в Lakebase
  -> SELECT score FROM scores
     WHERE user_id = 7`,`считает lakehouse, отдаёт Postgres
приложение не держит warehouse 24/7`]],
z:['В synced table приложение не пишет: источник Delta','Не стройте отчёты по годам в Postgres']},

{g:'Архитектура',id:'net',t:'Сеть и безопасность платформы',s:'user 0 0 n люди;gate 1 0 h private access;srv 2 0 g compute;log 2 1 g хранилище;gate 1 1 h egress',w:'0-1h 1-2g 2-3g 2-4h',
f:['Три пути: люди → UI, compute → control plane, compute → данные','Для каждого вопроса: через интернет или приватно?','Контроль выхода важнее контроля входа: так утекают данные'],
e:[['Classic, строгий банк',`нет публичных IP
UI только из сети банка`,`workspace в своей сети (VPC)
secure cluster connectivity
Private Link: front-end + back-end
storage: private endpoint
ключи: customer-managed`,`люди → VPN → приватный UI
compute → control plane приватно
compute → storage приватно`],
['Serverless',`compute не в вашей сети,
а storage закрыт firewall`,`network policy: egress только
  в разрешённые домены
private endpoint от serverless
  к storage и базе
ingress policy: IP компании`,`чтение данных     приватно
pip с чужого URL  заблокирован
изменение         без своих подсетей`],
['Аудит утечки',`кто скачал данные ночью?`,`SELECT event_time, user_identity.email,
       action_name, source_ip_address
FROM system.access.audit
WHERE event_date = '2026-12-24'
  AND action_name ILIKE '%download%'
ORDER BY event_time;`,`02:14  x@firma.at  downloadQueryResult
       IP не из офиса
-> отозвать токены, закрыть скачивание`]],
z:['Private Link не заменяет права Unity Catalog','Закрыли интернет: проверьте, откуда ставятся библиотеки']},

{g:'Архитектура',id:'cost',t:'Оценка цены на интервью',s:'gate 0 0 n объём;gate 1 0 n часы;gate 2 0 n ставка;file 1 1 g диапазон',w:'0-3 1-3 2-3g',
f:['Цена = часы × DBU/час × ставка + машины (для classic)','Сначала предположения вслух, потом число','Ставки ниже условные: берите прайс своего региона'],
e:[['Ночной ETL',`2 ч в день, 10 DBU/ч
ставка 0.15, машины 3 $/ч`,`dbu = 2 * 30 * 10 * 0.15
vm  = 2 * 30 * 3
print(dbu, vm, dbu + vm)`,`90.0 180 270.0
машины дороже DBU: это надо сказать`],
['Поток или раз в 10 минут',`поток 24/7
или 144 запуска по 40 с в день`,`h_stream = 24 * 30
h_job = 144 * 40 / 3600 * 30
print(h_stream, h_job, h_stream / h_job)`,`720 48.0 15.0
в 15 раз меньше часов
за задержку до 10 минут`],
['Миграция: честный TCO',`старое 40 т./мес, новое 22 т./мес
проект 120 т., 6 месяцев обе системы`,`extra = 120 + 6 * 22
save  = 40 - 22
print(extra, extra / save)`,`252 14.0
окупится через 14 месяцев
после переключения, то есть на 20-й`]],
z:['Точное число без диапазона это ошибка','Не забудьте период двойных расходов']},

{g:'Загрузка',id:'lfc',t:'Lakeflow Connect: базы и SaaS',s:'db 0 0 n SQL Server;srv 1 0 h gateway;log 2 0 g bronze;file 1 1 n staging volume',w:'0-1h 1-3 3-2g',
f:['Готовые коннекторы: базы (CDC) и SaaS (API)','Для баз два варианта: gateway читает журнал непрерывно, а ingestion pipeline пишет таблицы; или integrated CDC, один pipeline без gateway (Oracle, SQL Server)','Результат: streaming tables в Unity Catalog'],
e:[['Первая загрузка',`SQL Server crm.customers: 48 210 строк
CDC включён в базе`,`# resources/crm.yml
pipelines:
  crm_ingest:
    ingestion_definition:
      ingestion_gateway_id: \${var.gw}
      objects:
        - table:
            source_schema: crm
            source_table: customers
            destination_catalog: prod
            destination_schema: bronze`,`prod.bronze.customers  48 210
1 snapshot, дальше только изменения`],
['UPDATE и DELETE в источнике',`UPDATE id=7 city Graz -> Wien
DELETE id=9`,`# в objects.table
table_configuration:
  scd_type: SCD_TYPE_2`,`id city __START_AT __END_AT
7  Graz 1          5
7  Wien 5          null
9  Linz 1          6
(упрощено: START и END это struct,
позиция в журнале + время изменения)
SCD_TYPE_1 оставил бы одну строку: 7 Wien`],
['Что выбрать',`A  SQL Server, свежесть минуты
B  отчёт раз в квартал из Oracle
C  файлы партнёра в S3
D  события из приложения`,`-- вопрос: что приходит и как часто?`,`A  Lakeflow Connect
B  Lakehouse Federation
C  Auto Loader
D  Kafka или Zerobus Ingest`]],
z:['Журнал базы хранится мало: долгий простой gateway ведёт к полной перезагрузке','Gateway работает постоянно: это classic compute в счёте']},

{g:'Скорость и наблюдение',id:'joins',t:'Join: стратегии, AQE, skew',s:'file 0 0 n большая;file 0 1 h маленькая;srv 1 0 g broadcast;srv 1 1 n shuffle',w:'0-2g 1-2h 0-3 1-3',
f:['Broadcast: маленькая таблица едет на каждый executor, shuffle нет','Sort-merge: обе таблицы через shuffle, Photon берёт shuffled hash','AQE меняет план по реальным размерам и делит большие partitions'],
e:[['Broadcast',`orders 1 ТБ, country 5 КБ`,`o.join(F.broadcast(c), "cc").explain()`,`BroadcastHashJoin
+- FileScan orders        без Exchange
+- BroadcastExchange
     +- FileScan country`],
['Skew',`ключ cust = 0 : 200 млн строк
остальные     : до 10 тыс.`,`-- 1. AQE включён по умолчанию
SET spark.sql.adaptive.skewJoin.enabled;
-- 2. мусорный ключ не соединять
SELECT o.*, c.name FROM orders o
LEFT JOIN cust c ON o.cust = c.id
WHERE o.cust <> 0 OR o.cust IS NULL
UNION ALL
SELECT o.*, CAST(NULL AS STRING)
FROM orders o WHERE o.cust = 0;`,`до     199 задач по 20 с, одна 40 мин
после  200 задач по 20–30 с
LEFT JOIN: строки с 0 остались, name = null`],
['Semi и anti',`customers: 1, 2, 3
orders: (cust 1), (cust 1), (cust 2)`,`SELECT id FROM customers c
JOIN orders o ON o.cust = c.id;        -- A
SELECT id FROM customers c
LEFT SEMI JOIN orders o ON o.cust = c.id; -- B
SELECT id FROM customers c
LEFT ANTI JOIN orders o ON o.cust = c.id; -- C`,`A  1, 1, 2   дубли
B  1, 2      у кого есть заказ
C  3         у кого нет
NOT IN при одном NULL в orders вернёт 0 строк`]],
z:['Broadcast больших таблиц убивает driver','AQE skew join не помогает агрегации по тому же ключу']},

{g:'Пайплайны',id:'api',t:'CLI, REST и SDK',s:'user 0 0 n скрипт;gate 1 0 h OAuth;srv 2 0 g Jobs API',w:'0-1h 1-2g',
f:['CLI для человека и CI, SDK для кода, REST для чужих систем','Вход: OAuth service principal, а не личный токен','Запуск асинхронный: ответ это <code>run_id</code>, а не результат'],
e:[['CLI',`job 11, нужен последний статус`,`databricks jobs list-runs --job-id 11 \\
  --limit 1 -o json \\
  | jq -r '.[0].state.result_state'`,`FAILED`],
['REST',`внешний планировщик запускает job 11
с параметром day`,`curl -X POST $HOST/api/2.2/jobs/run-now \\
 -H "Authorization: Bearer $TOKEN" \\
 -d '{"job_id": 11,
      "idempotency_token": "daily-2026-12-24",
      "job_parameters": {"day":"2026-12-24"}}'`,`{"run_id": 7781, ...}
повтор с тем же токеном:
тот же run_id, второго запуска нет`],
['SDK: дождаться результата',`запустить и упасть, если job упал`,`from databricks.sdk import WorkspaceClient
w = WorkspaceClient()
run = w.jobs.run_now(job_id=11,
  job_parameters={"day": "2026-12-24"}).result()
state = run.state.result_state
print(state)
if state is None or state.value != "SUCCESS":
    raise SystemExit(1)`,`RunResultState.SUCCESS
при FAILED исключения нет: проверяем сами
OperationFailed только при INTERNAL_ERROR
ждёт 20 минут, потом TimeoutError`]],
z:['HTTP 200 от run-now не значит, что job успешен','HTTP 429: повтор с растущей паузой']},

{g:'Архитектура',id:'migr',t:'Миграция: Hive metastore и warehouse',s:'db 0 0 d старое;srv 1 0 h две системы;log 2 0 g Unity Catalog;gate 1 1 n сверка',w:'0-1 1-2g 0-3h 2-3h',
f:['Порядок: инвентаризация → пилот → волны → параллельная работа → выключение','External Hive-таблица: <code>SYNC</code>, файлы на месте','Managed Hive-таблица: копия через <code>DEEP CLONE</code>'],
e:[['Hive → Unity Catalog',`hive_metastore.sales:
orders    external, S3
returns   managed`,`SYNC SCHEMA prod.sales
FROM hive_metastore.sales DRY RUN;

CREATE TABLE prod.sales.returns
DEEP CLONE hive_metastore.sales.returns;`,`orders   DRY_RUN_SUCCESS
returns  SYNC не подходит -> clone
права переносятся отдельно: GRANT заново`],
['Сверка двух систем',`old: 3 строки, сумма 60
new: 3 строки, сумма 60, но id 2 другой`,`SELECT count(*), sum(amt) FROM old_t;
SELECT count(*), sum(amt) FROM new_t;
-- мало! сравнить строки
SELECT * FROM old_t EXCEPT ALL
SELECT * FROM new_t;`,`3  60
3  60      <- суммы совпали
2  AT  20  <- а строка отличается`],
['Поток почти без простоя',`старый job читает Kafka,
новый должен его сменить`,`1 новый поток, свой checkpoint,
  startingOffsets = earliest
2 пишет в silver_v2 через MERGE
3 lag = 0, сверка прошла
4 CREATE OR REPLACE VIEW gold.orders
  AS SELECT * FROM silver_v2;
5 старый поток ещё 7 дней`,`простой для читателей: секунды
откат: вернуть view на старую таблицу
checkpoint старого потока не переносится`]],
z:['Перенос «один в один» переносит и старые ошибки: сначала удалите неиспользуемое','Нет плана отката значит нет плана миграции']}
];
// Вход для трёх примеров в прежних 18 уроках
const INP = {
acid:['accounts: 2 строки, сумма 500 000, версия 1','строки (7, 100) и (8, -5), правило balance >= 0','sales версии 10; параллельно MERGE и DELETE'],
dv:['две таблицы по 10 млн строк, DV off и on','таблица sales, созданная два года назад','t_on после DELETE id = 42'],
iso:['checks пустая, две кассы пишут сразу','t v0: (1, old), (2, old)','invoices: max(id) = 10, два job'],
rlc:['таблица без настроек','customers: id 41 и 43 в одном файле','s: изменения; active: страны AT, DE'],
maint:['orders v11, 200 мелких файлов','orders v11, ZORDER запущен во время MERGE','orders, поток пишет append'],
ident:['имена Anna, Ben, Cem без ключа','legacy: ключи 5, 9, 77','два job грузят клиентов параллельно'],
layout:['orders 50 ГБ, 1 млн клиентов','events 5 ТБ, фильтры: дата, устройство','logs 300 ТБ, хранить 90 дней'],
po:['каталог prod, схема sandbox','операции за последние 7 дней','таблица legacy: 40 000 мелких файлов'],
undrop:['orders удалена 2 часа назад','orders удалена дважды, имя уже занято','четыре разные аварии'],
tags:['customers без тегов','колонки contact, notes','таблицы leads, newsletter'],
abac:['orders: 1 AT, 2 DE, 3 AT; Анна в sales_at','те же 3 строки, политика по тегу geo','те же 3 строки, плюс тег pii=email'],
regions:['gold.sales в EU, команда в US','500 чтений в день, данные меняются раз в час','один Git-репозиторий, два workspace'],
fed:['Postgres crm, таблица customers','customers: 9 млн строк, 27 стран','view смотрит прямо в CRM'],
feb:['3 файла: 1000, 1000, 340 строк','(7,1,Graz) (7,3,Wien) (7,2,Linz)','batch 5: 100 хороших, 5 плохих'],
logpos:['(7, Wein, 101), (7, Wien, 102)','те же события с одинаковым временем','LSN текстом: A/9 и A/10'],
srvstream:['поток с processingTime = 1 minute','нужна задержка в секунды','секунды и без своих машин'],
jvm:['колонка city STRING','та же колонка, своя функция','executor 32 ГБ, три разных сбоя'],
rdd:['строки "a b", "b c b"','(AT,1)×3 | (AT,1),(DE,1)','orders 100 колонок, фильтр по городу']};
