// Уроки: g группа, id, t название, d подзаголовок, x шаги
// шаг: n короткое имя, k тип, h заголовок, p текст, c код, r результат, i ключевая мысль, s сцена, w связи
// сцена: "вид колонка ряд состояние подпись" через ";"  состояния: n обычный, h важно, g хорошо, d мёртвый
const LESSONS = [
{g:'Delta изнутри',id:'acid',t:'Delta и ACID с нуля',d:'Почему папка с файлами не база данных и что добавляет журнал.',x:[
{n:'Проблема',k:'Проблема',h:'Job упал на середине записи',p:'Обычная папка с Parquet не знает, что запись не закончена. Job записал 2 файла из 4 и упал. Читатель делает листинг папки и видит половину данных. Ошибки нет, отчёт просто неверный.',c:`spark.read.parquet("/data/sales").count()`,r:`до записи        1 000 000
во время сбоя    1 500 000   <- половина новых строк
ожидали          2 000 000`,i:'Папка с файлами не умеет сказать «готово» или «не готово».',s:'srv 0 0 h job упал;file 1 0 n part-1;file 2 0 n part-2;user 1 1 h видит половину',w:'0-1 0-2 1-3 2-3'},
{n:'Журнал',k:'Механизм',h:'Коммит это один новый файл в журнале',p:'Delta сначала пишет Parquet, потом создаёт <code>000…02.json</code>. Файл с таким номером может создать только один писатель. Читатель смотрит в журнал, а не в папку. Нет записи в журнале, значит, файлов для него не существует.',c:`sales/
├── _delta_log/
│   ├── 00000000000000000000.json
│   └── 00000000000000000001.json   <- v1, последний коммит
├── part-1.parquet      в журнале
└── part-9.parquet      НЕ в журнале: след упавшего job`,i:'Все четыре буквы ACID держатся на журнале.',s:'srv 0 0 n job;file 1 0 n parquet;log 2 0 g _delta_log;user 2 1 n читатель',w:'0-1 1-2h 2-3g'},
{n:'A',k:'Пример 1 · просто',h:'Atomicity: всё или ничего',p:'Запускаем UPDATE и убиваем кластер на 70%. В истории нет новой версии, таблица осталась прежней. Лишние файлы позже уберёт VACUUM.',c:`UPDATE accounts SET balance = balance * 1.01;   -- кластер убит на 70%
DESCRIBE HISTORY accounts;
SELECT sum(balance) FROM accounts;`,r:`version  operation
0        CREATE TABLE
1        WRITE              <- UPDATE здесь нет

sum(balance)
500 000.00                  <- старая сумма, а не «почти новая»`,i:'Частично применённых изменений не бывает.',s:'srv 0 0 d UPDATE;file 1 0 d новые файлы;log 2 0 n v1;user 2 1 g старая сумма',w:'0-1 2-3g'},
{n:'C',k:'Пример 2 · средне',h:'Consistency: правила таблицы выполнены',p:'Delta проверяет схему, NOT NULL и CHECK при каждой записи. Одна плохая строка отменяет всю транзакцию. А вот PRIMARY KEY в Unity Catalog только подсказка: дубли он не остановит.',c:`ALTER TABLE accounts ADD CONSTRAINT no_debt CHECK (balance >= 0);

INSERT INTO accounts VALUES (7, 100), (8, -5);`,r:`[DELTA_VIOLATE_CONSTRAINT_WITH_VALUES]
CHECK constraint no_debt (balance >= 0) violated

SELECT count(*) FROM accounts WHERE id IN (7, 8);   -> 0
строка 7 тоже не вставлена`,i:'Проверяются: схема, NOT NULL, CHECK. Не проверяются: PRIMARY KEY, FOREIGN KEY.',s:'file 0 0 n 7 и 8;gate 1 0 h CHECK;log 2 0 n без изменений',w:'0-1h'},
{n:'I и D',k:'Пример 3 · сложно',h:'Isolation и Durability: отчёт на 40 минут',p:'Отчёт начал читать v10. Через минуту MERGE создал v11 и v12. Отчёт до конца видит v10: у него свой снимок. После коммита данные лежат в объектном хранилище, и смерть кластера их не тронет.',c:`-- 10:00 отчёт стартует, снимок v10
SELECT region, sum(amount) FROM sales GROUP BY region;
-- 10:01 MERGE  -> v11
-- 10:20 DELETE -> v12
-- 10:40 отчёт закончен

SELECT count(*) FROM sales VERSION AS OF 10;`,r:`отчёт 10:00–10:40   считает по v10
новый запрос 10:21  считает по v12
никто никого не ждал, блокировок чтения нет`,i:'Читатель не мешает писателю, писатель не мешает читателю.',s:'log 1 0 n v10 v11 v12;user 0 1 n отчёт: v10;user 2 1 g новый: v12',w:'0-1 0-2g'},
{n:'Итог',k:'Ловушка экзамена',h:'Что ACID в Delta не обещает',p:'<ul><li>Конфликт двух писателей не исчезает: один получит ошибку и должен повторить.</li><li>По умолчанию транзакция охватывает одну таблицу. Два INSERT в две таблицы это два независимых коммита.</li><li>ACID не ловит бизнес-ошибку: неверный курс валюты запишется очень надёжно.</li></ul>',c:`INSERT INTO orders ...;        -- коммит 1 прошёл
INSERT INTO order_items ...;   -- упал: заказ без товаров`,i:'Слово «транзакция» всегда продолжайте вопросом: какой таблицы?',s:'log 0 0 g orders;log 2 0 d order_items;user 1 1 h заказ без товаров',w:'0-2'}]},

{g:'Delta изнутри',id:'dv',t:'Deletion vectors и bitmap',d:'Как удалить строку, не переписывая файл. И почему это включено не всегда.',x:[
{n:'Проблема',k:'Проблема',h:'Одна строка стоит целого файла',p:'Parquet нельзя изменить на месте. Чтобы удалить одну строку из файла на 1 ГБ, Delta пишет новый файл на 1 ГБ без неё. Тысяча разбросанных строк легко заденет всю таблицу.',c:`DELETE FROM events WHERE id = 42;   -- deletion vectors выключены`,r:`numDeletedRows      1
numRemovedFiles     1
numAddedFiles       1
numCopiedRows       9 999 999   <- переписаны ради одной строки`,i:'Copy-on-write: мало меняем, много пишем.',s:'file 0 0 d старый 1 ГБ;srv 1 0 h копирует;file 2 0 n новый 1 ГБ',w:'0-1h 1-2h'},
{n:'Bitmap',k:'Механизм',h:'Что такое bitmap',p:'Bitmap это ряд битов: один бит на строку файла. 0 значит «строка жива», 1 значит «удалена». Номер бита это номер строки. На диске Delta хранит его в сжатом виде (Roaring bitmap), поэтому тысяча пометок занимает килобайты.',c:`строка   0  1  2  3  4  5  6  7
id      41 42 43 44 45 46 47 48
bitmap   0  1  0  0  0  1  0  0

удалены позиции {1, 5}, то есть id 42 и 46`,i:'Deletion vector это bitmap удалённых строк для одного файла.',s:'file 0 0 n 8 строк;bits 1 0 h 01000100 bitmap;user 2 0 g видит 6 строк',w:'0-1 1-2g'},
{n:'Без и с DV',k:'Пример 1 · просто',h:'Один DELETE в двух таблицах',p:'Создаём две одинаковые таблицы: в одной DV выключены, в другой включены. Числа ниже показывают типичную картину, у вас они будут свои.',c:`CREATE TABLE t_off TBLPROPERTIES ('delta.enableDeletionVectors'='false')
AS SELECT id, id % 10 AS g FROM range(10000000);
CREATE TABLE t_on  TBLPROPERTIES ('delta.enableDeletionVectors'='true')
AS SELECT id, id % 10 AS g FROM range(10000000);

DELETE FROM t_off WHERE id = 42;
DELETE FROM t_on  WHERE id = 42;
DESCRIBE HISTORY t_on;   -- колонка operationMetrics`,r:`                       t_off       t_on
numDeletedRows              1          1
numCopiedRows       1 249 999          0
numDeletionVectorsAdded     0          1
переписан Parquet          да        нет`,i:'Результат SELECT одинаковый, работа на диске разная.',s:'file 0 0 d t_off: файл;file 0 1 g t_on: файл;file 2 0 h новая копия;bits 2 1 g 0010 +bitmap',w:'0-2h 1-3g'},
{n:'Не из коробки',k:'Пример 2 · средне',h:'Почему у вас они могут не работать',p:'Вы правы: рассчитывать на «включено само» нельзя. Для новых Delta-таблиц решает настройка workspace, и её значение зависит от региона. Старые таблицы сами не меняются. Включение повышает протокол: клиент без поддержки таблицу уже не прочитает.',c:`-- 1. проверить
SHOW TBLPROPERTIES sales ('delta.enableDeletionVectors');

-- 2. включить на существующей таблице
ALTER TABLE sales SET TBLPROPERTIES ('delta.enableDeletionVectors' = true);

-- 3. что стало с протоколом
DESCRIBE DETAIL sales;`,r:`1.  Table does not have property delta.enableDeletionVectors
2.  OK
3.  tableFeatures: [..., deletionVectors]

старые файлы не изменились: DV появится при следующем DELETE`,i:'Проверяйте свойство таблицы, а не предполагайте.',s:'gate 0 0 h workspace;file 1 0 g новая таблица;file 1 1 d старая таблица;srv 2 1 n ALTER TABLE',w:'0-1g 3-2h'},
{n:'Полный цикл',k:'Пример 3 · сложно',h:'UPDATE, чтение, уборка',p:'UPDATE с DV это две записи: пометка старой строки и маленький файл с новой. Каждое чтение накладывает bitmap. Когда пометок много, чтение дорожает, и файлы пора переписать.',c:`UPDATE t_on SET g = 99 WHERE id IN (7, 8);

-- журнал, версия 2:
-- remove part-0  (без DV)
-- add    part-0  deletionVector{cardinality: 3}   id 7, 8 и 42
-- add    part-1  numRecords: 2                    новые 7 и 8

REORG TABLE t_on APPLY (PURGE);   -- переписать файлы с DV
VACUUM t_on;                      -- стереть старые после срока`,r:`              файлов  DV  строк видно
после DELETE       1   1    9 999 999
после UPDATE       2   1    9 999 999
после PURGE        2   0    9 999 999
part-0 на диске: до VACUUM, через 7 дней`,i:'DV откладывает переписывание, а не отменяет его.',s:'file 0 0 n part-0;bits 1 0 h 0110 DV;file 2 0 g part-1;srv 1 1 n PURGE;file 2 1 g чистый файл',w:'0-1 1-3 2-3 3-4g'},
{n:'Когда мешают',k:'Ловушка экзамена',h:'Когда DV не помогут',p:'<ul><li>Вы меняете большую часть строк: дешевле переписать файл.</li><li>Таблицу читает старый внешний клиент.</li><li>Партиционированная таблица с мелкими файлами: MERGE может переписать их целиком.</li><li>Нужно стереть данные физически: DELETE только пометил.</li><li>OPTIMIZE не гарантирует, что применит каждый DV. Гарантию даёт PURGE.</li></ul>',i:'DELETE с DV скрывает данные, но не стирает их.',s:'bits 0 0 h 0100 скрыто;file 1 0 n данные в файле;gate 2 0 d GDPR: не стёрто',w:'0-1 1-2h'}]},

{g:'Delta изнутри',id:'iso',t:'Serializable простыми словами',d:'Два уровня изоляции на одном примере с двумя кассирами.',x:[
{n:'Идея',k:'Проблема',h:'Что вообще значит serializable',p:'Две операции шли одновременно. Результат называют сериализуемым, если его можно получить, выполнив их по очереди: сначала A, потом B, или наоборот. Если ни одна очередь не даёт такой итог, изоляция нарушена.',c:`старт: x = 10
A: x = x + 5
B: x = x * 2

A потом B  = 30
B потом A  = 25
получили 15 или 20 -> потерянное обновление, не сериализуемо`,i:'Serializable: «как будто по одному».',s:'user 0 0 n A;user 0 1 n B;log 1 0 h x;user 2 0 g 30 или 25',w:'0-2 1-2 2-3g'},
{n:'Два уровня',k:'Механизм',h:'В чём разница двух уровней Delta',p:'<b>Serializable:</b> очередь существует и совпадает с порядком версий в журнале. <b>WriteSerializable</b> (по умолчанию): очередь существует, но может не совпадать с журналом. Зато меньше конфликтов.',c:`                     есть очередь?   очередь = журнал?
Serializable              да                да
WriteSerializable         да            не обязательно`,i:'Разница только в том, можно ли верить порядку версий.',s:'log 0 0 g Serializable;log 2 0 h WriteSerializable;user 1 1 n порядок версий',w:'0-2g 1-2h'},
{n:'Два INSERT',k:'Пример 1 · просто',h:'Слепые вставки не спорят никогда',p:'Две кассы добавляют чеки. Ни одна не читает таблицу. Любой порядок даёт тот же набор строк, поэтому оба уровня пропускают оба коммита.',c:`-- касса 1
INSERT INTO checks VALUES (1, 100);
-- касса 2 в ту же секунду
INSERT INTO checks VALUES (2, 200);`,r:`WriteSerializable   v1, v2   обе прошли
Serializable        v1, v2   обе прошли
итог: 2 строки, 300`,i:'Не читал таблицу, значит, спорить не о чем.',s:'user 0 0 g касса 1;user 0 1 g касса 2;log 2 0 g v1 и v2',w:'0-2g 1-2g'},
{n:'DELETE и INSERT',k:'Пример 2 · средне',h:'Здесь уровни расходятся',p:'DELETE убирает все строки со статусом old и работает 10 минут. За это время кто-то вставил новую строку old. DELETE её не видел: он читал v0.',c:`-- v0: две строки old
-- 10:00 DELETE FROM t WHERE status = 'old'   читает v0
-- 10:05 INSERT INTO t VALUES (3, 'old')      коммит v1
-- 10:10 DELETE пробует коммит v2`,r:`WriteSerializable   DELETE проходит, строка 3 остаётся
                    очередь: DELETE, INSERT (журнал наоборот)

Serializable        ConcurrentAppendException у DELETE
                    после повтора строка 3 тоже удалена`,i:'Падает DELETE, а не INSERT.',s:'user 0 0 g INSERT v1;user 0 1 h DELETE;log 1 0 n t;user 2 0 g остаётся 3;user 2 1 h конфликт',w:'0-2g 1-2h 2-3g 2-4h'},
{n:'INSERT читает',k:'Пример 3 · сложно',h:'INSERT, который читает таблицу',p:'Два job берут следующий номер через max(id). Оба прочли 10 и хотят записать 11. Такой INSERT не слепой, и Delta обращается с ним как с MERGE.',c:`INSERT INTO invoices
SELECT max(id) + 1, 'AT', 500 FROM invoices;   -- job A и job B

-- повтор, если проиграли
for attempt in range(5):
    try:
        spark.sql(stmt); break
    except DeltaConcurrentModificationException:
        time.sleep(2 ** attempt)`,r:`job A   v11, id 11
job B   конфликт -> повтор -> читает max = 11 -> v12, id 12

без проверки было бы: 11 и 11`,i:'Смотрите не на слово INSERT, а на то, читает ли запрос таблицу.',s:'srv 0 0 g job A;srv 0 1 h job B;log 1 0 n max = 10;file 2 0 g id 11;file 2 1 h повтор: 12',w:'0-2g 1-2h 2-3g 2-4h'},
{n:'Что выбрать',k:'Ловушка экзамена',h:'Когда менять настройку',p:'<ul><li>Оставляйте WriteSerializable для ETL, потоков и MERGE.</li><li>Serializable нужен, если результат обязан соответствовать порядку версий: аудит, повтор истории, DELETE «всего, что есть».</li><li>Чтение на обоих уровнях видит цельный снимок. «WriteSerializable допускает грязное чтение» это неверный вариант ответа.</li></ul>',c:`ALTER TABLE audit_log
SET TBLPROPERTIES ('delta.isolationLevel' = 'Serializable');`,i:'Строже не значит лучше: больше конфликтов и повторов.',s:'gate 0 0 n ETL;log 1 0 g Write-|Serializable;gate 0 1 n аудит;log 1 1 h Serializable',w:'0-1g 2-3h'}]},

{g:'Delta изнутри',id:'rlc',t:'Row-level concurrency',d:'Почему два MERGE в одном файле иногда спорят, а иногда нет.',x:[
{n:'Проблема',k:'Проблема',h:'Соседи по файлу мешают друг другу',p:'Команда AT обновляет строку 41, команда DE строку 43. Строки разные, но лежат в одном Parquet. Если Delta сравнивает файлы, второй job падает, хотя логического спора нет.',r:`job AT   MERGE  part-1   -> v5
job DE   MERGE  part-1   -> ConcurrentModification…`,i:'Конфликт по файлу это часто ложная тревога.',s:'user 0 0 g AT: 41;user 0 1 h DE: 43;file 1 0 n part-1;gate 2 1 h конфликт',w:'0-2g 1-2h 2-3h'},
{n:'Механизм',k:'Механизм',h:'Сравнивать строки, а не файлы',p:'Каждый MERGE оставляет свой bitmap для part-1. При коммите второй писатель видит, что пометки не пересекаются, и объединяет их.',c:`AT      0 1 0 0      позиция 1
DE      0 0 0 1      позиция 3
итог    0 1 0 1      объединение без спора`,i:'Поэтому без deletion vectors эта проверка невозможна.',s:'bits 0 0 g 0100 AT;bits 0 1 g 0001 DE;bits 2 0 h 0101 вместе',w:'0-2g 1-2g'},
{n:'Включаем',k:'Пример 1 · просто',h:'Три условия и проверка',p:'Отдельной кнопки нет. Режим включается сам, если выполнены все три условия.',c:`-- 1. Runtime 14.3 LTS или новее, либо SQL warehouse
-- 2. deletion vectors
-- 3. нет партиций (liquid clustering можно)
CREATE TABLE customers (id BIGINT, country STRING, city STRING)
CLUSTER BY (id)
TBLPROPERTIES ('delta.enableDeletionVectors' = true);`,r:`партиции   DV    Runtime   проверка
нет        да    16.4      по строкам
да         да    16.4      по файлам
нет        нет   16.4      по файлам
нет        да    13.3      по файлам`,i:'Одно условие не выполнено, и вы снова на уровне файлов.',s:'gate 0 0 g Runtime 14.3+;gate 1 0 g DV включены;gate 2 0 g без партиций;log 1 1 g по строкам',w:'0-3g 1-3g 2-3g'},
{n:'Разные строки',k:'Пример 2 · средне',h:'Одна строка против разных',p:'Запускаем два UPDATE одновременно из двух notebooks. Меняется только WHERE.',c:`-- случай A
UPDATE customers SET city = 'Graz'   WHERE id = 41;
UPDATE customers SET city = 'Berlin' WHERE id = 43;

-- случай B
UPDATE customers SET city = 'Graz' WHERE id = 41;
UPDATE customers SET city = 'Linz' WHERE id = 41;`,r:`A   оба прошли, v6 и v7
B   первый прошёл, второй получил конфликт
    после повтора: city = 'Linz'`,i:'Настоящий спор за одну строку остаётся конфликтом.',s:'user 0 0 g id 41;user 0 1 g id 43;file 1 0 g A: прошли;user 2 1 h оба id 41;file 2 0 h B: конфликт',w:'0-2g 1-2g 3-4h'},
{n:'Откат к файлам',k:'Пример 3 · сложно',h:'Три условия есть, а конфликт остался',p:'Подзапрос, struct, array или недетерминированная функция в условии возвращают проверку на уровень файлов. Лечится переносом вычисления в источник.',c:`-- плохо: подзапрос в условии
MERGE INTO customers t USING s ON t.id = s.id
WHEN MATCHED AND t.country IN (SELECT country FROM active)
THEN UPDATE SET *;

-- хорошо: признак посчитан заранее
MERGE INTO customers t USING (
  SELECT s.*, a.country IS NOT NULL AS is_active
  FROM s LEFT JOIN active a ON a.country = s.country) x
ON t.id = x.id
WHEN MATCHED AND x.is_active
THEN UPDATE SET t.city = x.city;`,r:`плохо    проверка по файлам, конфликты под нагрузкой
хорошо   проверка по строкам`,i:'Держите условие MERGE простым.',s:'gate 0 0 h подзапрос;file 1 0 d по файлам;gate 0 1 g готовый флаг;bits 1 1 g 0101 по строкам',w:'0-1h 2-3g'},
{n:'Итог',k:'Ловушка экзамена',h:'Три частых неверных ответа',p:'<ul><li>«Нужно партиционировать таблицу»: наоборот, партиции отключат режим.</li><li>«Нужен Serializable»: он только добавит конфликтов.</li><li>«Конфликтов больше не будет»: будут, если строка одна или таблица имеет IDENTITY-колонку без параллельного режима.</li></ul>',i:'Код повтора нужен всегда.',s:'file 0 0 d партиции;log 1 0 d Serializable;srv 2 0 g retry',w:''}]},

{g:'Delta изнутри',id:'maint',t:'MERGE и обслуживание сразу',d:'Разбор вопроса «что безопаснее при включённых deletion vectors?»',x:[
{n:'Вопрос',k:'Проблема',h:'Ночной MERGE встретился с уборкой',p:'MERGE идёт 30 минут. В это время кто-то запускает обслуживание таблицы. Варианты: OPTIMIZE, OPTIMIZE ZORDER, ALTER TABLE, REORG с апгрейдом протокола. Верный ответ: <b>обычный OPTIMIZE</b>. Разберём почему.',i:'Спросите про каждую операцию: меняет ли она смысл данных или только их раскладку?',s:'srv 0 0 n MERGE;log 1 0 n orders;srv 2 0 h OPTIMIZE;srv 2 1 h ALTER',w:'0-1 2-1h 3-1h'},
{n:'Почему',k:'Механизм',h:'OPTIMIZE не меняет ни одной строки',p:'OPTIMIZE склеивает мелкие файлы. Строки те же. С deletion vectors Delta умеет сопоставить пометки MERGE с новыми файлами. ZORDER же пересортировывает строки между файлами, и простое сопоставление не работает.',c:`OPTIMIZE           [a][b][c]  -> [abc]        порядок сохранён
OPTIMIZE ZORDER    [a][b][c]  -> [c1 a2][b1]  строки перемешаны`,i:'Переложить легко, пересортировать под чужими изменениями трудно.',s:'file 0 0 n a;file 0 1 n b;srv 1 0 g OPTIMIZE;file 2 0 g ab',w:'0-2g 1-2g 2-3g'},
{n:'OPTIMIZE',k:'Пример 1 · просто',h:'Обычный OPTIMIZE проходит',p:'DV включены, таблица без партиций. Обе операции коммитят.',c:`-- notebook 1
MERGE INTO orders t USING updates s ON t.id = s.id
WHEN MATCHED THEN UPDATE SET *;
-- notebook 2, одновременно
OPTIMIZE orders;`,r:`version  operation
12       OPTIMIZE
13       MERGE        конфликта нет`,i:'Без DV тот же OPTIMIZE мог бы уронить MERGE.',s:'srv 0 0 g MERGE;srv 0 1 g OPTIMIZE;log 2 0 g v12 и v13',w:'0-2g 1-2g'},
{n:'ZORDER',k:'Пример 2 · средне',h:'ZORDER может проиграть или победить',p:'Кто закоммитил первым, тот прав. Второй получает исключение. Если побеждает ZORDER, падает ваш MERGE. Row tracking снимает и этот конфликт.',c:`OPTIMIZE orders ZORDER BY (customer_id);

-- помогает включённый row tracking
ALTER TABLE orders
SET TBLPROPERTIES ('delta.enableRowTracking' = true);`,r:`параллельно с MERGE   DV        DV + row tracking
OPTIMIZE             нет          нет
OPTIMIZE ZORDER      возможен     решается сам`,i:'Для новых таблиц берите liquid clustering: ZORDER не нужен.',s:'srv 0 0 h ZORDER;srv 0 1 n MERGE;log 1 0 h спор;gate 2 0 g row tracking',w:'0-2h 1-2h 2-3g'},
{n:'ALTER',k:'Пример 3 · сложно',h:'ALTER роняет даже слепой INSERT',p:'Метаданные одни на всю таблицу. Любая запись проверяет, что схема не изменилась с момента старта. Поэтому ALTER опасен всем, включая потоки.',c:`-- 02:00 поток пишет append в orders
-- 02:01
ALTER TABLE orders ADD COLUMN channel STRING;`,r:`поток  MetadataChangedException: The metadata of the Delta table
       has been changed by a concurrent update.

план:  1 пауза job   2 ALTER   3 запуск с тем же checkpoint`,i:'Изменения схемы и протокола планируйте как релиз.',s:'srv 0 0 h ALTER;log 1 0 h метаданные;srv 2 0 d поток;srv 2 1 d MERGE',w:'0-1h 1-2h 1-3h'},
{n:'Матрица',k:'Ловушка экзамена',h:'Вся матрица на одном экране',p:'Для WriteSerializable, DV включены, партиций нет.',r:`                 INSERT   MERGE/UPD/DEL   OPTIMIZE
INSERT            нет          нет            нет
MERGE/UPD/DEL     нет     та же строка    только ZORDER
OPTIMIZE          нет     только ZORDER   только ZORDER

ALTER TABLE, апгрейд протокола: возможен со всеми`,i:'Запомните два слова-маркера: «ZORDER» и «ALTER».',s:'log 1 0 g таблица;srv 0 0 g INSERT;srv 0 1 g OPTIMIZE;srv 2 0 h ZORDER;srv 2 1 h ALTER',w:'1-0g 2-0g 3-0h 4-0h'}]},

{g:'Delta изнутри',id:'ident',t:'GENERATED ALWAYS AS IDENTITY',d:'Автономер строки: удобно, но с ценой, о которой редко говорят.',x:[
{n:'Проблема',k:'Проблема',h:'Нужен номер, а его никто не дал',p:'Витрине нужен короткий числовой ключ. Считать <code>max(id)+1</code> опасно: два job возьмут одно число. IDENTITY поручает выдачу номеров самой таблице.',i:'Identity это колонка, которую заполняет Delta, а не ваш код.',s:'srv 0 0 h job A: 11;srv 0 1 h job B: 11;log 2 0 h два раза 11',w:'0-2h 1-2h'},
{n:'Как работает',k:'Механизм',h:'Таблица раздаёт номера пачками',p:'Каждая task получает свой диапазон, чтобы не ждать других. Поэтому номера уникальны, но идут с пропусками. Верхняя граница хранится в метаданных таблицы.',c:`task 1:  1, 2, 3
task 2:  1001, 1002
task 3:  2001
следующий запуск начнёт после 2001`,i:'Уникально: да. Подряд: нет. По порядку записи: не полагайтесь.',s:'log 1 0 n счётчик;srv 0 1 g 1–3;srv 1 1 g 1001–1002;srv 2 1 g 2001',w:'0-1g 0-2g 0-3g'},
{n:'Создаём',k:'Пример 1 · просто',h:'Вставка без номера',p:'Колонку id в INSERT не указываем. Тип всегда BIGINT.',c:`CREATE TABLE dim_customer (
  customer_sk BIGINT GENERATED ALWAYS AS IDENTITY,
  name STRING);

INSERT INTO dim_customer (name) VALUES ('Anna'), ('Ben');
INSERT INTO dim_customer (name) VALUES ('Cem');
SELECT * FROM dim_customer ORDER BY customer_sk;`,r:`customer_sk  name
1            Anna
2            Ben
3            Cem      <- могло быть и 5: пропуски нормальны`,i:'ALTER TABLE не добавит identity в готовую таблицу.',s:'user 0 0 n Anna Ben;log 1 0 g +номер;file 2 0 g 1 2 3',w:'0-1 1-2g'},
{n:'ALWAYS и DEFAULT',k:'Пример 2 · средне',h:'Свои значения: запретить или разрешить',p:'<b>ALWAYS</b> не даёт вставить номер руками. <b>BY DEFAULT</b> разрешает, и это нужно при миграции старых ключей. Но тогда за дубли отвечаете вы.',c:`INSERT INTO dim_customer (customer_sk, name) VALUES (77, 'Dana');

CREATE TABLE dim_new (
  sk BIGINT GENERATED BY DEFAULT AS IDENTITY (START WITH 1 INCREMENT BY 1),
  name STRING);
INSERT INTO dim_new (sk, name) SELECT old_id, name FROM legacy;
ALTER TABLE dim_new ALTER COLUMN sk SYNC IDENTITY;`,r:`ALWAYS       ошибка: нельзя задать значение для identity-колонки
BY DEFAULT   строки приняты со старыми ключами
SYNC         следующий номер будет больше max(sk)`,i:'После ручной вставки не забудьте SYNC IDENTITY.',s:'user 0 0 n sk = 77;gate 1 0 h ALWAYS;gate 1 1 g BY DEFAULT;file 2 1 g принято',w:'0-1h 0-2g 2-3g'},
{n:'Цена',k:'Пример 3 · сложно',h:'Identity отключает параллельную запись',p:'По умолчанию таблица с identity не поддерживает параллельные транзакции: два INSERT, которые обычно не спорят, здесь конфликтуют. Режим concurrent identity есть в Beta для Runtime 19+. Проверенная альтернатива: hash бизнес-ключа.',c:`-- ключ считается одинаково в любом job и при любом повторе
SELECT xxhash64(source_system, customer_no) AS customer_sk, name
FROM bronze.customers;

-- или строка sha2, если нужен запас от коллизий
sha2(concat_ws('||', source_system, customer_no), 256)`,r:`                 identity      hash
два INSERT сразу конфликт      проходят
перезапуск job   новые номера  те же ключи
размер           8 байт        8 байт (xxhash64), 64 символа (sha2)
читаемость       1, 2, 3       -7046029254386353131`,i:'В прошлом тесте я советовал identity без этой оговорки. Для параллельной загрузки берите hash.',s:'srv 0 0 h INSERT A;srv 0 1 h INSERT B;log 1 0 h identity;log 1 1 g hash;gate 2 0 h конфликт;file 2 1 g оба прошли',w:'0-2h 1-2h 2-4h 0-3g 1-3g 3-5g'},
{n:'Итог',k:'Ловушка экзамена',h:'Что спрашивают',p:'<ul><li>Только BIGINT, шаг не может быть 0.</li><li>Обновить значение нельзя: удалить строку и вставить заново.</li><li>Нельзя партиционировать по identity.</li><li>Нельзя определить в CREATE TABLE AS SELECT: сначала таблица, потом INSERT.</li><li>Не используйте как порядок событий.</li></ul>',i:'Identity это имя строки, а не время и не порядок.',s:'log 1 0 n identity;gate 0 0 g уникален;gate 2 0 h не порядок;gate 1 1 h с пропусками',w:'0-1g 0-2h 0-3h'}]},

{g:'Раскладка и уборка',id:'layout',t:'Liquid clustering или партиции',d:'Дерево решения и три размера таблиц.',x:[
{n:'Проблема',k:'Проблема',h:'Найти одного клиента среди 10 000 файлов',p:'Delta хранит min и max каждой колонки для каждого файла. Если клиент 42 может оказаться в любом файле, читать придётся все. Раскладка собирает похожие строки вместе.',i:'Быстрый запрос это не быстрый кластер, а непрочитанные файлы.',s:'file 0 0 h 1…999;file 1 0 h 1…999;file 2 0 h 1…999;user 1 1 h id = 42',w:'3-0h 3-1h 3-2h'},
{n:'Два способа',k:'Механизм',h:'Папки против гибких границ',p:'<b>Партиция:</b> одна папка на значение, граница жёсткая. <b>Liquid clustering:</b> строки сортируются по многомерной кривой и режутся на файлы нормального размера, границы живут в журнале.',c:`партиции                clustering
country=AT/  3 файла     part-1  id 1…300
country=DE/ 90 файлов    part-2  id 301…600
country=LI/  1 файл 2 КБ part-3  id 601…900`,i:'Партиция зависит от перекоса данных, clustering его сглаживает.',s:'file 0 0 h LI 2 КБ;file 0 1 n DE 90 ГБ;file 2 0 g 1 ГБ;file 2 1 g 1 ГБ',w:''},
{n:'50 ГБ',k:'Пример 1 · просто',h:'Таблица 50 ГБ, фильтр по клиенту',p:'Меньше 1 ТБ: партиции не нужны. По customer_id их было бы миллион.',c:`CREATE TABLE orders (order_id BIGINT, customer_id BIGINT, order_date DATE)
CLUSTER BY (customer_id);

SELECT * FROM orders WHERE customer_id = 42;`,r:`                        файлов прочитано
без раскладки               400 из 400
PARTITIONED BY customer     1, но всего 1 000 000 файлов по 50 КБ
CLUSTER BY customer         1–2 из 50`,i:'Высокая кардинальность: только clustering.',s:'user 0 0 n id = 42;file 1 0 g 1…900;file 2 0 n 901…;file 2 1 n 1801…',w:'0-1g'},
{n:'5 ТБ',k:'Пример 2 · средне',h:'5 ТБ событий, фильтры по дате и устройству',p:'От 1 до 100 ТБ документация советует clustering. Берём два ключа из самых частых фильтров. Ключ можно сменить, но старые данные сами не переедут.',c:`ALTER TABLE events CLUSTER BY (event_date, device_id);
OPTIMIZE events;        -- новые и неразложенные данные
OPTIMIZE events FULL;   -- всё, после смены ключа

-- не знаете ключи
ALTER TABLE events CLUSTER BY AUTO;`,r:`WHERE event_date = …                 читает ~1%
WHERE device_id = …                  читает ~3%
WHERE event_date = … AND device_id   читает ~0,1%
(порядок величин, у вас замерьте в query profile)`,i:'До четырёх ключей, но обычно хватает одного-двух.',s:'gate 0 0 n дата;gate 0 1 n устройство;log 1 0 g CLUSTER BY;file 2 0 g 0,1%',w:'0-2g 1-2g 2-3g'},
{n:'300 ТБ',k:'Пример 3 · сложно',h:'Когда партиции ещё оправданы',p:'300 ТБ логов, данные старше 90 дней удаляют каждую ночь, все запросы содержат дату. Партиция на день больше 3 ТБ. Удаление целой партиции это только запись в журнале. Но сначала проверьте clustering на копии.',c:`CREATE TABLE logs (...) PARTITIONED BY (log_date);
DELETE FROM logs WHERE log_date < current_date() - INTERVAL 90 DAYS;

-- перевод старой таблицы, если партиции мешают
-- Databricks Runtime 18.1+
ALTER TABLE logs REPLACE PARTITIONED BY WITH CLUSTER BY (log_date, host);`,r:`                         партиции   clustering
удалить день             метаданные  часть файлов на границе
два MERGE в один день    конфликт    по строкам
сменить ключ             переписать  одна команда
новая колонка в фильтре  не поможет  добавить ключ`,i:'Партиции: больше 100 ТБ, мало значений, от 1 ГБ в каждой.',s:'file 0 0 d день −91;file 1 0 g день −1;file 2 0 g сегодня;srv 0 1 n DELETE',w:'3-0h'},
{n:'Решение',k:'Ловушка экзамена',h:'Четыре вопроса подряд',p:'<ol><li>Меньше 1 ТБ? Без партиций, clustering по частому фильтру.</li><li>Много значений в колонке? Clustering.</li><li>Параллельные MERGE? Clustering, иначе нет row-level concurrency.</li><li>Больше 100 ТБ и всегда фильтр по дате? Сравните оба варианта замером.</li></ol>',i:'Вместе clustering и партиции не работают. ZORDER с clustering тоже.',s:'gate 0 0 n < 1 ТБ;gate 1 0 n 1–100 ТБ;gate 2 0 n > 100 ТБ;log 0 1 g clustering;log 1 1 g clustering;log 2 1 h замер',w:'0-3g 1-4g 2-5h'}]},

{g:'Раскладка и уборка',id:'po',t:'Predictive optimization',d:'Кто убирает за таблицами, если вы этого не делаете.',x:[
{n:'Проблема',k:'Проблема',h:'500 таблиц и ночной job уборки',p:'Кто-то написал цикл OPTIMIZE и VACUUM по всем таблицам. Половине уборка не нужна, а важную новую таблицу в список не добавили.',i:'Уборка по расписанию не знает, где грязно.',s:'srv 0 0 h ночной job;file 1 0 n чистая;file 1 1 n чистая;file 2 0 d забытая',w:'0-1h 0-2h'},
{n:'Механизм',k:'Механизм',h:'Databricks решает сам, что и когда',p:'Predictive optimization смотрит на записи и запросы к таблице и запускает OPTIMIZE, VACUUM и ANALYZE там, где это окупается. Работает на serverless и появляется в счёте отдельной строкой. Только для managed-таблиц Unity Catalog.',c:`наблюдает: сколько мелких файлов, какие фильтры, сколько мусора
решает:    выгода больше цены?
делает:    OPTIMIZE (и clustering) | VACUUM | ANALYZE`,i:'Это автопилот обслуживания, а не ускоритель запросов.',s:'file 0 0 n таблица;srv 1 0 h выгодно?;srv 2 0 g OPTIMIZE;srv 2 1 g VACUUM',w:'0-1 1-2g 1-3g'},
{n:'Включить',k:'Пример 1 · просто',h:'Проверить и включить',p:'По умолчанию включено на уровне аккаунта, но кто-то мог выключить. Каталоги, схемы и таблицы наследуют настройку.',c:`DESCRIBE CATALOG EXTENDED prod;
ALTER CATALOG prod ENABLE PREDICTIVE OPTIMIZATION;
ALTER SCHEMA prod.sandbox DISABLE PREDICTIVE OPTIMIZATION;
ALTER TABLE prod.sales.orders INHERIT PREDICTIVE OPTIMIZATION;`,r:`prod            ENABLE
prod.sales      ENABLE (наследует prod)
prod.sandbox    DISABLE`,i:'Нижний уровень может переопределить верхний.',s:'log 1 0 g каталог;file 0 1 g sales;file 2 1 d sandbox',w:'0-1g 0-2h'},
{n:'Что сделано',k:'Пример 2 · средне',h:'Посмотреть, что оно делало и сколько стоило',p:'Системная таблица хранит каждую операцию. Это же ответ на вопрос «за что serverless в счёте?»',c:`SELECT table_name, operation_type, operation_status,
       sum(usage_quantity) AS dbu
FROM system.storage.predictive_optimization_operations_history
WHERE start_time >= current_date() - INTERVAL 7 DAYS
GROUP BY ALL ORDER BY dbu DESC;`,r:`table_name  operation_type  operation_status  dbu
orders      CLUSTERING      SUCCESSFUL        4.2
events      COMPACTION      SUCCESSFUL        1.8
orders      VACUUM          SUCCESSFUL        0.3
(пример вывода)`,i:'Автоматика без наблюдения это просто неизвестные расходы.',s:'log 0 0 n system table;user 1 0 g отчёт;file 2 0 n DBU по таблицам',w:'0-1g 1-2'},
{n:'Почему молчит',k:'Пример 3 · сложно',h:'Таблица грязная, а автопилот молчит',p:'Проверяйте по порядку. Самая частая причина: таблица external.',c:`DESCRIBE TABLE EXTENDED prod.sales.legacy;`,r:`симптом                        причина и решение
Type: EXTERNAL                 не поддерживается -> перевести в managed
раскладка через ZORDER         ZORDER не запускается -> CLUSTER BY
давно нет записей              нужен новый коммит, один раз VACUUM
регион или тариф               нет поддержки -> свой job
настройка DISABLE              ALTER … ENABLE`,i:'Managed плюс clustering плюс predictive optimization работают как комплект.',s:'file 0 0 d external;file 0 1 g managed;srv 2 0 h свой job;srv 2 1 g автопилот',w:'0-2h 1-3g'},
{n:'Итог',k:'Ловушка экзамена',h:'Чего оно не делает',p:'<ul><li>Не создаёт ключи clustering сам, пока вы не выбрали <code>CLUSTER BY AUTO</code>.</li><li>Не чинит плохой SQL и skew.</li><li>Не ускоряет VACUUM ради GDPR: для срока закона нужен собственный job с проверкой.</li><li>Не отменяет ручной OPTIMIZE FULL после смены ключа.</li></ul>',i:'Уберите дублирующий ночной job, иначе платите дважды.',s:'srv 0 0 d ночной job;srv 1 0 g автопилот;gate 2 0 h GDPR: свой job',w:''}]},

{g:'Раскладка и уборка',id:'undrop',t:'UNDROP и его соседи',d:'Вернуть удалённую таблицу и не перепутать с RESTORE.',x:[
{n:'Проблема',k:'Проблема',h:'DROP TABLE не в том окне',p:'Вы хотели удалить dev.orders, а были в prod. Таблицы нет, дашборды красные. У вас есть 7 дней.',c:`DROP TABLE prod.sales.orders;
SELECT * FROM prod.sales.orders;`,r:`[TABLE_OR_VIEW_NOT_FOUND]`,i:'Первое правило: не создавайте на этом месте новую таблицу.',s:'user 0 0 h DROP;file 1 0 d orders;user 2 0 h дашборд',w:'0-1h 1-2h'},
{n:'Механизм',k:'Механизм',h:'DROP убирает имя, файлы ждут',p:'Unity Catalog помечает таблицу удалённой. Метаданные и файлы managed-таблицы живут до конца срока восстановления, по умолчанию 7 дней. UNDROP возвращает имя.',c:`DROP      имя скрыто, файлы на месте
UNDROP    имя снова указывает на те же файлы
> 7 дней  файлы стираются, UNDROP невозможен`,i:'UNDROP это восстановление ссылки, а не копирование данных.',s:'log 0 0 d имя;file 1 0 n файлы 7 дней;log 2 0 g UNDROP',w:'0-1 1-2g'},
{n:'Вернуть',k:'Пример 1 · просто',h:'Одна команда',p:'Возвращаются данные, права на таблицу, свойства и описание колонок. PRIMARY KEY и FOREIGN KEY нужно добавить заново.',c:`UNDROP TABLE prod.sales.orders;
SELECT count(*) FROM prod.sales.orders;`,r:`OK
1 204 566      <- столько же, сколько до DROP`,i:'После UNDROP проверьте ограничения ключей.',s:'log 0 0 d orders;srv 1 0 n UNDROP;log 2 0 g orders + права',w:'0-1 1-2g'},
{n:'Имя занято',k:'Пример 2 · средне',h:'Кто-то уже создал новую orders',p:'UNDROP упрётся в занятое имя. А если таблицу удаляли несколько раз, нужен точный id.',c:`SHOW TABLES DROPPED IN prod.sales;

ALTER TABLE prod.sales.orders RENAME TO prod.sales.orders_new;
UNDROP TABLE WITH ID '3f2a1c9e-…';`,r:`tableName  tableId     deletedAt
orders     3f2a1c9e-…  2026-12-25 10:02
orders     81bd04aa-…  2026-12-20 09:15   <- старая, не эта

orders      1 204 566 строк
orders_new  37 строк`,i:'Без id вернётся последняя удалённая таблица с этим именем.',s:'log 0 0 h новая orders;srv 1 0 n RENAME;log 0 1 d id 3f2a;log 2 1 g orders',w:'0-1h 2-3g'},
{n:'Что выбрать',k:'Пример 3 · сложно',h:'Четыре аварии, четыре инструмента',p:'На интервью дают симптом и ждут правильный инструмент.',c:`UNDROP TABLE t;                              -- удалили таблицу
RESTORE TABLE t TO VERSION AS OF 41;         -- испортили данные
INSERT INTO t SELECT * FROM t VERSION AS OF 41
  WHERE order_date = '2026-12-24';           -- пропал один день
CREATE TABLE t2 DEEP CLONE backup.t;         -- прошло 30 дней`,r:`авария                       инструмент
DROP TABLE, 2 дня назад      UNDROP
UPDATE без WHERE             RESTORE
удалён один день             time travel + INSERT
DROP TABLE, 30 дней назад    только своя копия`,i:'UNDROP для имени, RESTORE для содержимого.',s:'gate 0 0 n DROP;gate 0 1 n UPDATE;srv 2 0 g UNDROP;srv 2 1 g RESTORE',w:'0-2g 1-3g'},
{n:'Итог',k:'Ловушка экзамена',h:'Детали, на которых ловят',p:'<ul><li>Срок настраивают на каталоге или схеме.</li><li>External-таблицу тоже можно вернуть: файлы и так не удалялись.</li><li>Временную таблицу вернуть нельзя.</li><li>Команда работает в Unity Catalog, старый Hive metastore её не знает.</li></ul>',i:'UNDROP не заменяет бэкап: он не переживёт срок и потерю региона.',s:'log 0 0 g managed;log 1 0 g external;log 2 0 d temp',w:''}]},

{g:'Доступ и регионы',id:'tags',t:'Теги: что это и где живут',d:'Наклейка на таблице, по которой ищут, считают деньги и закрывают доступ.',x:[
{n:'Проблема',k:'Проблема',h:'Где у нас персональные данные?',p:'В каталоге 4000 таблиц. Email называется email, mail, e_mail и contact. По именам колонок ответить нельзя. Нужна метка, которая не зависит от имени.',i:'Тег отделяет смысл колонки от её названия.',s:'file 0 0 n email;file 1 0 n contact;file 2 0 n mail;user 1 1 h где PII?',w:'3-0h 3-1h 3-2h'},
{n:'Как выглядит',k:'Механизм',h:'Пара «ключ = значение»',p:'Тег вешают на каталог, схему, таблицу, колонку или volume. Обычный тег может создать любой с правом APPLY TAG. <b>Governed tag</b> создают заранее на уровне аккаунта: у него список разрешённых значений и право ASSIGN.',c:`таблица  prod.crm.customers     domain = sales
колонка  contact                pii = email
колонка  country                geo = country
         ключ ─────────────┘    └──── значение`,i:'Для политик доступа нужны governed tags.',s:'file 1 0 n customers;tag 0 1 g domain=sales;tag 1 1 h pii=email;tag 2 1 h geo=country',w:'0-1g 0-2h 0-3h'},
{n:'В интерфейсе',k:'Пример 1 · просто',h:'Повесить тег мышкой',p:'Откройте Catalog, выберите таблицу. На странице Overview в блоке Tags нажмите Add tags. Governed-теги отмечены замком.',c:`Catalog → prod → crm → customers → Overview → Tags → Add tags
   ключ:      domain
   значение:  sales

governed tag создаётся в другом месте:
Catalog → значок щита (Govern) → Governed Tags → Create governed tag`,r:`customers   [domain: sales]`,i:'Два места: создать правило тега и повесить тег.',s:'user 0 0 n вы;gate 1 0 n Govern;tag 2 0 g создать;tag 2 1 h повесить',w:'0-1 1-2g 0-3h'},
{n:'В SQL',k:'Пример 2 · средне',h:'То же самое кодом',p:'Так теги попадают в Git и ревью. Ключ чувствителен к регистру: PII и pii это разные теги.',c:`CREATE GOVERNED TAG pii
  DESCRIPTION 'Вид персональных данных'
  VALUES ('email', 'phone', 'iban');

ALTER TABLE prod.crm.customers SET TAGS ('domain' = 'sales');
ALTER TABLE prod.crm.customers
  ALTER COLUMN contact SET TAGS ('pii' = 'email');
ALTER TABLE prod.crm.customers
  ALTER COLUMN notes SET TAGS ('pii' = 'secret');`,r:`OK
OK
OK
ошибка: 'secret' нет в списке разрешённых значений`,i:'Список значений защищает от pii=Email, pii=e-mail и pii=yes.',s:'gate 0 0 n VALUES;tag 1 0 g pii=email;tag 1 1 d pii=secret;file 2 0 g customers',w:'0-1g 0-2h 1-3g'},
{n:'Искать дыры',k:'Пример 3 · сложно',h:'Найти колонки, которые забыли пометить',p:'Теги лежат в information_schema. Сравниваем подозрительные имена с тем, что помечено. Такой запрос ставят в CI: нашлась строка, деплой остановлен.',c:`SELECT c.table_name, c.column_name
FROM prod.information_schema.columns c
LEFT ANTI JOIN prod.information_schema.column_tags t
  ON  t.schema_name = c.table_schema
  AND t.table_name  = c.table_name
  AND t.column_name = c.column_name
  AND t.tag_name    = 'pii'
WHERE c.column_name RLIKE '(?i)mail|phone|iban|contact';`,r:`table_name   column_name
leads        contact
newsletter   e_mail
2 строки -> деплой остановлен`,i:'Тег, который никто не проверяет, защищает только на бумаге.',s:'log 0 0 n columns;log 0 1 n column_tags;srv 1 0 h сравнить;gate 2 0 h стоп CI',w:'0-2 1-2 2-3h'},
{n:'Итог',k:'Ловушка экзамена',h:'Мелочи, которые решают вопрос',p:'<ul><li>Governed-теги с каталога и схемы наследуются таблицами, но <b>не колонками</b>.</li><li>DEEP и SHALLOW CLONE теги не копируют.</li><li>Не пишите в тег личные данные: теги хранятся открытым текстом.</li><li>Теги compute и jobs для учёта затрат это другой механизм.</li></ul>',i:'Наследование до таблицы есть, до колонки нет.',s:'log 1 0 g каталог;file 1 1 g таблица;tag 0 1 d колонка;file 2 1 d клон',w:'0-1g 1-2h 1-3h'}]},

{g:'Доступ и регионы',id:'abac',t:'RBAC и ABAC на практике',d:'Один и тот же запрос, два механизма, видно каждый шаг.',x:[
{n:'Проблема',k:'Проблема',h:'20 стран, 300 таблиц',p:'Анна из группы sales_at должна видеть только Австрию, и только без email. RBAC умеет открыть или закрыть таблицу. Но ей нужна часть строк и часть колонок.',i:'RBAC отвечает «можно ли войти». ABAC отвечает «что внутри видно».',s:'user 0 0 n Анна;gate 1 0 g RBAC: вход;gate 2 0 h ABAC: что видно',w:'0-1g 1-2h'},
{n:'Два пути',k:'Механизм',h:'По чему принимается решение',p:'<b>RBAC</b>, role-based: смотрим, в какой группе пользователь и что ей выдано через GRANT. <b>ABAC</b>, attribute-based: смотрим на теги данных и группу пользователя, правило срабатывает само на всём, что совпало.',c:`RBAC   кто (группа)  +  объект (таблица)       -> да / нет
ABAC   кто (группа)  +  атрибут (тег geo)      -> фильтр или маска

правил для 300 таблиц:   RBAC + row filter  300
                         ABAC                 1`,i:'Они не соперники: в Unity Catalog работают оба, по очереди.',s:'user 0 0 n группа;log 1 0 n таблица;tag 1 1 h тег;gate 2 0 g GRANT;gate 2 1 h POLICY',w:'0-1 1-3g 0-2 2-4h'},
{n:'Только RBAC',k:'Пример 1 · просто',h:'GRANT: дверь открыта',p:'Три права нужны, чтобы пройти до таблицы. Анна видит всё, что внутри.',c:`GRANT USE CATALOG ON CATALOG prod TO sales_at;
GRANT USE SCHEMA, SELECT ON SCHEMA prod.sales TO sales_at;

-- Анна
SELECT id, country, email FROM prod.sales.orders;`,r:`id  country  email
1   AT       eva@firma.at
2   DE       max@firma.de     <- лишнее
3   AT       jan@firma.at`,i:'RBAC не умеет делить таблицу на строки.',s:'user 0 0 n Анна;gate 1 0 g GRANT;file 2 0 h все строки',w:'0-1g 1-2h'},
{n:'Плюс фильтр',k:'Пример 2 · средне',h:'ABAC: фильтр по тегу',p:'Функция описывает логику. Политика говорит, где искать колонку: там, где висит geo=country. Тот же запрос Анны теперь даёт другой результат.',c:`CREATE FUNCTION gov.by_country(c STRING) RETURNS BOOLEAN
RETURN is_account_group_member(concat('sales_', lower(c)));

ALTER TABLE prod.sales.orders
  ALTER COLUMN country SET TAGS ('geo' = 'country');

CREATE POLICY country_rows ON SCHEMA prod.sales
ROW FILTER gov.by_country
TO \`account users\` EXCEPT global_sales
FOR TABLES
MATCH COLUMNS has_tag_value('geo', 'country') AS c
USING COLUMNS (c);`,r:`Анна (sales_at)            Борис (global_sales)
id  country  email         id  country
1   AT       eva@firma.at  1   AT
3   AT       jan@firma.at  2   DE
                           3   AT`,i:'Политика стоит на схеме: новая таблица с тегом защищена сразу.',s:'user 0 0 n Анна;tag 1 0 h geo=country;gate 1 1 h POLICY;file 2 0 g только AT',w:'0-2 1-2h 2-3g'},
{n:'Что внутри',k:'Пример 3 · сложно',h:'Что происходит с запросом по шагам',p:'Добавим маску на pii=email и проследим запрос. Unity Catalog переписывает план до выполнения, поэтому обойти правило через JOIN или CTE нельзя.',c:`CREATE FUNCTION gov.hide(v STRING) RETURNS STRING RETURN '***';
CREATE POLICY mask_email ON SCHEMA prod.sales
COLUMN MASK gov.hide
TO \`account users\` EXCEPT privacy_team
FOR TABLES
MATCH COLUMNS has_tag_value('pii', 'email') AS m
ON COLUMN m;

-- что по смыслу выполняется вместо SELECT id, country, email
SELECT id, country, gov.hide(email) AS email
FROM prod.sales.orders
WHERE gov.by_country(country);`,r:`1 RBAC      USE CATALOG, USE SCHEMA, SELECT?   да
2 теги      country: geo, email: pii
3 политики  country_rows и mask_email подходят
4 план      добавлены WHERE и маска
5 ответ     1 AT ***
            3 AT ***`,i:'Сначала RBAC, потом ABAC. Без GRANT до политики дело не дойдёт.',s:'user 0 0 n SELECT;gate 1 0 g 1 RBAC;tag 2 0 n 2 теги;gate 2 1 h 3 политики;srv 1 1 n 4 план;file 0 1 g 5 ответ',w:'0-1g 1-2 2-3h 3-4 4-5g'},
{n:'Дыры',k:'Ловушка экзамена',h:'Четыре способа ошибиться',p:'<ul><li>Новая таблица без тега: политика её не видит, все строки открыты.</li><li>Прямой IAM-доступ к bucket: файлы читают мимо Unity Catalog. Внутри Databricks доступ по пути к таблице с политикой не поддерживается.</li><li>Две разные политики-фильтра на одного человека и одну таблицу: доступ блокируется ошибкой.</li><li>Старый Runtime (до 16.4) вообще не откроет такую таблицу.</li></ul>',i:'ABAC переносит ответственность с GRANT на качество тегов.',s:'file 0 0 d без тега;gate 1 0 h IAM на bucket;gate 2 0 h два фильтра',w:''}]},

{g:'Доступ и регионы',id:'regions',t:'Проект в двух регионах',d:'Зачем второй регион, что делить, а что копировать.',x:[
{n:'Зачем',k:'Проблема',h:'Три причины, и каждая ведёт к другой схеме',p:'<b>Закон:</b> данные ЕС остаются в ЕС. <b>Задержка:</b> команда и источники в США. <b>Авария:</b> регион может стать недоступен. Сначала назовите причину: схемы разные.',i:'Без причины второй регион это двойной счёт и двойная работа.',s:'log 0 0 n EU;log 2 0 n US;gate 1 0 h закон? авария?',w:'0-2 1-2'},
{n:'Устройство',k:'Механизм',h:'Один metastore на регион',p:'Unity Catalog работает в пределах региона: у каждого свой metastore, свои права и свой lineage. Между регионами данные отдают через OpenSharing (раньше Delta Sharing) или копируют. За трафик между регионами платят.',c:`аккаунт Databricks
├── eu-central-1   metastore_eu   workspaces: dev, prod
└── us-east-1      metastore_us   workspaces: prod

общее для аккаунта:   пользователи, группы
своё в регионе:       каталоги, права, lineage, compute`,i:'GRANT в EU ничего не открывает в US.',s:'log 0 0 g metastore EU;log 2 0 g metastore US;user 1 1 n общие группы',w:'2-0 2-1'},
{n:'Поделиться',k:'Пример 1 · просто',h:'US читает таблицу из EU без копии',p:'Подходит для редких запросов: каждое чтение идёт через границу региона и стоит трафика.',c:`-- US: узнать свой адрес
SELECT current_metastore();

-- EU: отдать
CREATE SHARE sales_share;
ALTER SHARE sales_share ADD TABLE prod.gold.sales;
CREATE RECIPIENT us_team USING ID 'aws:us-east-1:19a8…';
GRANT SELECT ON SHARE sales_share TO RECIPIENT us_team;

-- US: принять
CREATE CATALOG eu_sales USING SHARE eu_provider.sales_share;
GRANT USE CATALOG, USE SCHEMA, SELECT ON CATALOG eu_sales TO analysts;`,r:`SELECT count(*) FROM eu_sales.gold.sales;   -> 1 204 566
только чтение, файлы остались в EU`,i:'Права в US выдают заново: из EU они не приходят.',s:'log 0 0 n EU: gold;gate 1 0 h SHARE;user 2 0 g US: чтение',w:'0-1h 1-2g'},
{n:'Копия рядом',k:'Пример 2 · средне',h:'Дашборд в US открывают 500 раз в день',p:'500 чтений через океан дороже одной копии. Раз в час забираем изменения и читаем локально.',c:`-- job в US, каждый час
CREATE OR REPLACE TABLE prod_us.gold.sales
DEEP CLONE eu_sales.gold.sales;`,r:`                 share напрямую     локальная копия
трафик в день    500 × чтение       24 × только изменения
задержка         выше               обычная
свежесть         сразу              до 1 часа + копирование
хранилище        одно               два`,i:'Часто читают: копия. Редко: share.',s:'log 0 0 n EU;srv 1 0 h раз в час;log 2 0 g копия US;user 2 1 g 500 запросов',w:'0-1h 1-2g 2-3g'},
{n:'Один код',k:'Пример 3 · сложно',h:'Один Git-проект, два региона',p:'Код не копируют. Регион это target в bundle: другой host, другой каталог, свои параметры. Платформу обоих регионов описывает Terraform.',c:`# databricks.yml
bundle: {name: sales}
variables:
  catalog: {description: каталог региона}
  countries: {description: какие страны грузить}
targets:
  eu:
    mode: production
    workspace: {host: "https://eu-prod.cloud.databricks.com"}
    variables: {catalog: prod_eu, countries: "AT,DE,FR"}
  us:
    mode: production
    workspace: {host: "https://us-prod.cloud.databricks.com"}
    variables: {catalog: prod_us, countries: "US,CA"}

# CI/CD
databricks bundle deploy -t eu
databricks bundle deploy -t us`,r:`один commit -> два деплоя
EU  job sales_daily  пишет prod_eu  страны AT,DE,FR
US  job sales_daily  пишет prod_us  страны US,CA
персональные данные не пересекают границу
в общий отчёт идут только агрегаты через share`,i:'Общий код, раздельные данные, общие только агрегаты.',s:'srv 1 0 n Git;srv 0 1 g deploy EU;srv 2 1 g deploy US',w:'0-1g 0-2g'},
{n:'Итог',k:'Ловушка экзамена',h:'Что портит такие проекты',p:'<ul><li>Одну external-таблицу зарегистрировали в двух metastore: изменения схемы разойдутся.</li><li>Забыли, что ИИ-функции или модели могут работать в другом регионе.</li><li>Lineage обрывается на границе региона.</li><li>Для аварии мало данных: нужны права, секреты, jobs и учения.</li></ul>',i:'Главный вопрос интервьюера: «Зачем вам второй регион?»',s:'log 0 0 h metastore EU;log 2 0 h metastore US;file 1 1 d одна таблица',w:'0-2h 1-2h'}]},

{g:'Доступ и регионы',id:'fed',t:'Lakehouse Federation',d:'Запрос в чужую базу без загрузки данных.',x:[
{n:'Проблема',k:'Проблема',h:'Нужна одна таблица из Postgres, сегодня',p:'Пайплайн загрузки займёт неделю. А вопрос простой: сколько активных клиентов из CRM есть в наших продажах?',i:'Federation даёт доступ сразу, данные остаются у источника.',s:'log 0 0 n Postgres;user 1 1 h ответ сегодня;log 2 0 n Delta',w:'2-0 2-1'},
{n:'Два вида',k:'Механизм',h:'Query federation и catalog federation',p:'<b>Query federation:</b> Databricks отправляет SQL в базу через JDBC, часть работы делает база. <b>Catalog federation:</b> Databricks читает файлы чужого каталога (Glue, Hive, Snowflake) прямо из хранилища своим compute. Оба только на чтение; исключение: внутренний Hive metastore workspace, туда можно и писать.',c:`query     SELECT -> JDBC -> Postgres считает -> строки обратно
catalog   SELECT -> каталог Glue -> файлы в хранилище -> считает Databricks`,i:'Query нагружает чужую базу. Catalog её не трогает.',s:'user 0 0 n SQL;db 2 0 h Postgres;file 2 1 g файлы Glue',w:'0-1h 0-2g'},
{n:'Подключить',k:'Пример 1 · просто',h:'Connection, foreign catalog, запрос',p:'База становится каталогом в Unity Catalog. Права выдаются как обычно.',c:`CREATE CONNECTION crm_pg TYPE postgresql OPTIONS (
  host 'crm.internal', port '5432',
  user secret('crm', 'user'), password secret('crm', 'pwd'));

CREATE FOREIGN CATALOG crm USING CONNECTION crm_pg
OPTIONS (database 'crm');

GRANT USE CATALOG, USE SCHEMA, SELECT ON CATALOG crm TO analysts;
SELECT count(*) FROM crm.public.customers WHERE active;`,r:`count(*)
48 210          посчитал Postgres, пришла одна строка`,i:'Три шага: connection, catalog, grant.',s:'gate 0 0 n connection;log 1 0 g catalog crm;user 2 0 g SELECT',w:'0-1 1-2g'},
{n:'Pushdown',k:'Пример 2 · средне',h:'Что уходит в базу, а что нет',p:'Фильтры и простые агрегаты обычно уходят в источник. Python UDF и часть функций нет: тогда по сети поедет вся таблица. Смотрите план.',c:`EXPLAIN FORMATTED
SELECT country, count(*) FROM crm.public.customers
WHERE created >= '2026-01-01' GROUP BY country;

-- против
SELECT my_python_udf(country), count(*) FROM crm.public.customers …;`,r:`1) pushed query: SELECT country, count(*) … WHERE … GROUP BY …
   по сети 27 строк

2) pushed query: SELECT country FROM customers
   по сети 9 000 000 строк`,i:'Медленная federation почти всегда означает потерянный pushdown.',s:'db 0 0 g 27 строк;srv 1 0 g фильтр ушёл;db 0 1 h 9 млн строк;srv 1 1 h UDF',w:'0-1g 2-3h'},
{n:'Когда хватит',k:'Пример 3 · сложно',h:'Дашборд убил production-базу',p:'Отчёт понравился, его поставили на обновление каждую минуту. CRM начала тормозить. Здесь federation нужно заменить загрузкой изменений, не меняя SQL пользователей.',c:`-- было: view смотрит в базу
CREATE VIEW gold.customers AS SELECT * FROM crm.public.customers;

-- Lakeflow Connect грузит изменения в bronze.crm_customers
-- стало: тот же view, другой источник
CREATE OR REPLACE VIEW gold.customers AS
SELECT * FROM silver.crm_customers;`,r:`                 federation     загрузка
запуск           минуты         дни
свежесть         сейчас         минуты
нагрузка на базу каждый запрос  чтение журнала
история          нет            есть
лучше для        разведки, редких запросов, миграции
                                дашбордов, ML, больших join`,i:'Начните с federation за view, потом подмените источник.',s:'db 0 0 d CRM;user 2 0 h каждую минуту;log 1 1 g silver;user 2 1 g тот же view',w:'0-1h 0-2 2-3g'},
{n:'Итог',k:'Ловушка экзамена',h:'Признаки в тексте вопроса',p:'<ul><li>«Без перемещения данных», «разово», «проверить гипотезу»: federation.</li><li>«Каждые пять минут», «большие объёмы», «история»: загрузка.</li><li>«Записать обратно в Postgres»: не federation, она только читает.</li><li>«Отдать данные партнёру»: OpenSharing, направление обратное.</li></ul>',i:'Federation: мы читаем чужое. Sharing: чужие читают наше.',s:'log 1 0 n Databricks;db 0 0 g federation;user 2 0 h sharing',w:'1-0g 0-2h'}]},

{g:'Потоки',id:'feb',t:'Что такое foreachBatch',d:'Способ сделать с каждым микробатчем всё, что умеет обычный DataFrame.',x:[
{n:'Проблема',k:'Проблема',h:'Поток умеет добавлять, а нужен MERGE',p:'Поток читает изменения клиентов. writeStream умеет append и complete, а нам надо обновить существующие строки. Прямого «writeStream.merge» нет.',i:'foreachBatch превращает кусок потока в обычный DataFrame.',s:'srv 0 0 n поток;gate 1 0 h MERGE?;log 2 0 n customers',w:'0-1 1-2h'},
{n:'Механизм',k:'Механизм',h:'Функция с двумя аргументами',p:'Spark режет поток на микробатчи. Для каждого вызывает вашу функцию и передаёт <code>batch</code>, обычный DataFrame, и <code>batch_id</code>, номер: 0, 1, 2… После успеха номер попадает в checkpoint. Если упали до этого, тот же номер придёт снова.',c:`поток:  a b c | d e | f g h
вызовы: fn([a,b,c], 0)  fn([d,e], 1)  fn([f,g,h], 2)

сбой после записи, но до checkpoint:
        fn([d,e], 1)  снова тот же batch_id`,i:'Гарантия at-least-once: повтор возможен всегда.',s:'srv 0 0 n поток;file 1 0 n batch 0;file 1 1 h batch 1;srv 2 0 g fn(batch, id)',w:'0-1 0-2 1-3g 2-3g'},
{n:'Hello',k:'Пример 1 · просто',h:'Посмотреть на батчи',p:'Источник отдаёт по одному файлу на батч. Функция только считает строки.',c:`def show_batch(batch, batch_id):
    print(batch_id, batch.count())

(spark.readStream.option("maxFilesPerTrigger", 1).table("bronze.events")
   .writeStream
   .foreachBatch(show_batch)
   .option("checkpointLocation", "/Volumes/dev/chk/hello")
   .trigger(availableNow=True)
   .start())`,r:`0 1000
1 1000
2 340        (на standard compute вывод ищите в логах driver)`,i:'Внутри функции работает любой код для обычного DataFrame.',s:'file 0 0 n 3 файла;srv 1 0 n fn;user 2 0 g 1000 1000 340',w:'0-1 1-2g'},
{n:'MERGE',k:'Пример 2 · средне',h:'Upsert с дедупликацией',p:'Внутри батча у одного клиента может быть три изменения. MERGE требует одну строку на ключ, поэтому сначала берём последнюю.',c:`def upsert(batch, batch_id):
    w = Window.partitionBy("id").orderBy(F.col("seq").desc())
    last = (batch.withColumn("rn", F.row_number().over(w))
                 .filter("rn = 1").drop("rn"))
    (DeltaTable.forName(batch.sparkSession, "silver.customers").alias("t")
       .merge(last.alias("s"), "t.id = s.id")
       .whenMatchedUpdateAll(condition="s.seq > t.seq")
       .whenNotMatchedInsertAll()
       .execute())`,r:`батч:  (7, seq 1, Graz) (7, seq 3, Wien) (7, seq 2, Linz)
last:  (7, seq 3, Wien)
цель:  7  Wien  seq 3
повтор батча: s.seq > t.seq ложно, ничего не меняется`,i:'Условие по seq делает повтор и опоздавшие события безопасными.',s:'file 0 0 n 3 события;srv 1 0 n последняя;srv 1 1 g MERGE;log 2 1 g 1 строка',w:'0-1 1-2g 2-3g'},
{n:'Две таблицы',k:'Пример 3 · сложно',h:'Append в две таблицы без дублей',p:'Первая запись прошла, вторая упала. Повтор удвоит первую. txnAppId и txnVersion говорят Delta: «этот номер уже записан, пропусти».',c:`def route(batch, batch_id):
    batch.persist()
    good = batch.filter("amount > 0")
    bad  = batch.filter("amount <= 0 OR amount IS NULL")
    for df, table in [(good, "silver.orders"), (bad, "silver.orders_dlq")]:
        (df.write.mode("append")
           .option("txnAppId", "orders_route_v1")
           .option("txnVersion", batch_id)
           .saveAsTable(table))
    batch.unpersist()`,r:`                     без txn      с txn
запуск 1: good       100 строк    100
запуск 1: dlq        сбой         сбой
повтор:   good       +100 дубль   пропущено
повтор:   dlq        5            5
итог good            200          100`,i:'Новый checkpoint начинает batch_id с 0: смените txnAppId.',s:'file 0 0 n batch 5;log 2 0 g orders;log 2 1 h dlq: сбой;gate 1 1 g txnVersion=5',w:'0-1g 0-2h 3-1g'},
{n:'Итог',k:'Ловушка экзамена',h:'Когда он не нужен',p:'<ul><li>Простой append в Delta: обычный toTable даёт exactly-once сам.</li><li>CDC с историей: AUTO CDC короче и надёжнее.</li><li>Две независимые таблицы: два отдельных потока быстрее, чем две записи в одной функции.</li><li>Внешний API: batch_id защитит, только если API понимает ключ идемпотентности.</li></ul>',i:'foreachBatch это гибкость в обмен на гарантии.',s:'gate 0 0 g toTable;gate 1 0 g AUTO CDC;gate 2 0 h foreachBatch',w:''}]},

{g:'Потоки',id:'logpos',t:'Что такое log_position',d:'Номер изменения в журнале базы. Имя колонки придумал я, смысл общий.',x:[
{n:'Проблема',k:'Проблема',h:'Два изменения в одну миллисекунду',p:'Клиент сменил город и сразу исправил опечатку. Время одинаковое. Какое изменение последнее? По времени не узнать.',c:`change_ts                city
2026-12-25 10:00:00.123  Wein
2026-12-25 10:00:00.123  Wien`,i:'Время показывает «когда», а нужно «что после чего».',s:'file 0 0 n Wein 10:00;file 0 1 n Wien 10:00;gate 2 0 h кто последний?',w:'0-2h 1-2h'},
{n:'Журнал базы',k:'Механизм',h:'База сама нумерует изменения',p:'Каждая база пишет журнал транзакций: сначала туда, потом в таблицы. У каждой записи есть место, и оно только растёт. CDC-инструмент читает журнал и отдаёт это место вместе со строкой. В своём примере я назвал колонку <code>log_position</code>. Это не ключевое слово Databricks.',r:`база         как называется           пример
PostgreSQL   LSN                      0/16B3748
Oracle       SCN                      8045512
SQL Server   LSN                      0x0000002A…
MySQL        binlog file + position   bin.000042 / 1573
Kafka        offset (внутри partition) 991203`,i:'Больше номер, значит, изменение позже.',s:'db 0 0 n база;log 1 0 h журнал;file 2 0 g pos 101;file 2 1 g pos 102',w:'0-1 1-2g 1-3g'},
{n:'Сортировка',k:'Пример 1 · просто',h:'Последняя версия строки',p:'Сортируем по позиции, а не по времени.',c:`SELECT id, city FROM bronze.changes
QUALIFY row_number() OVER (PARTITION BY id ORDER BY log_position DESC) = 1;`,r:`события: (7, Wein, 101) (7, Wien, 102)
ответ:   7  Wien`,i:'Один источник, одна база: позиции достаточно.',s:'file 0 0 n Wein 101;file 0 1 g Wien 102;user 2 0 g Wien',w:'0-2 1-2g'},
{n:'AUTO CDC',k:'Пример 2 · средне',h:'Позиция в SEQUENCE BY',p:'Struct сравнивается по полям слева направо: сначала время, при равенстве позиция. Если позиция сквозная для всей базы, можно взять её одну.',c:`CREATE FLOW c AS AUTO CDC INTO silver.customers
FROM STREAM(bronze.changes)
KEYS (id)
SEQUENCE BY STRUCT(change_ts, log_position)
STORED AS SCD TYPE 2;`,r:`id  city  __START_AT             __END_AT
7   Wein  {10:00:00.123, 101}    {10:00:00.123, 102}
7   Wien  {10:00:00.123, 102}    null`,i:'NULL в колонке порядка не поддерживается: проверьте источник.',s:'file 0 0 n 101;file 0 1 n 102;srv 1 0 n SEQUENCE BY;log 2 0 g история',w:'0-2 1-2 2-3g'},
{n:'Ловушки',k:'Пример 3 · сложно',h:'Когда позиция обманывает',p:'Позиция верна только внутри своего журнала. Сравнивать номера двух баз или двух partitions Kafka бессмысленно. И текст сортируется не как число.',c:`-- MySQL: файл и позиция, обе части
SEQUENCE BY STRUCT(binlog_file, binlog_pos)

-- PostgreSQL: LSN пришёл строкой 'A/9' и 'A/10'
SELECT max(lsn) FROM VALUES ('A/9'), ('A/10') AS t(lsn);

-- перевести в число: старшая часть * 2^32 + младшая
SELECT conv(split(lsn,'/')[0],16,10) * 4294967296
     + conv(split(lsn,'/')[1],16,10) AS pos`,r:`max строкой    'A/9'      неверно: 9 > 1 посимвольно
max числом     'A/10'     верно

после переезда базы на новый сервер нумерация может начаться заново
-> добавьте номер «эпохи»: STRUCT(epoch, pos)`,i:'Проверьте: тип, источник, смена сервера.',s:'db 0 0 n база A: 900;db 0 1 n база B: 12;gate 1 0 h сравнивать нельзя;log 2 0 g порядок внутри A',w:'0-2h 1-2h 0-3g'},
{n:'Итог',k:'Ловушка экзамена',h:'Хороший и плохой порядок',p:'<ul><li>Хорошо: LSN, SCN, offset внутри partition при ключе по id.</li><li>Терпимо: updated_at из источника плюс второй признак.</li><li>Плохо: current_timestamp() при загрузке, имя файла, monotonically_increasing_id.</li></ul>',i:'Порядок должен родиться там, где родилось изменение.',s:'log 0 0 g LSN;log 1 0 n updated_at;log 2 0 d время загрузки',w:''}]},

{g:'Потоки',id:'srvstream',t:'Почему поток упал на serverless',d:'Один параметр trigger и три рабочих варианта.',x:[
{n:'Симптом',k:'Проблема',h:'На classic работает, на serverless нет',p:'Код тот же, compute другой. Поток падает сразу при старте, данных он даже не читал.',c:`(df.writeStream
   .trigger(processingTime="1 minute")
   .option("checkpointLocation", chk)
   .toTable("silver.events"))`,r:`[INFINITE_STREAMING_TRIGGER_NOT_SUPPORTED]
Trigger type ProcessingTime is not supported for this cluster type`,i:'Причина в trigger, а не в данных и не в правах.',s:'srv 0 0 g classic;srv 2 0 h serverless;gate 1 0 h processingTime',w:'2-0g 2-1h'},
{n:'Причина',k:'Механизм',h:'Бесконечный против конечного',p:'ProcessingTime говорит: «живи вечно, просыпайся каждую минуту». Serverless notebooks и jobs рассчитаны на работу, у которой есть конец: запуск, результат, освобождение машин. Поэтому там разрешён AvailableNow. Если trigger не указать, действует бесконечный по умолчанию, и тоже будет ошибка.',r:`trigger             конец есть?   serverless job
не указан           нет           ошибка
processingTime      нет           ошибка
continuous          нет           ошибка
availableNow        да            работает
once                да            работает, но устарел`,i:'Нужен trigger, который когда-нибудь закончится.',s:'gate 0 0 h вечный;gate 0 1 g конечный;srv 2 0 h ошибка;srv 2 1 g работает',w:'0-2h 1-3g'},
{n:'AvailableNow',k:'Пример 1 · просто',h:'Меняем одну строку',p:'Job по расписанию каждые 10 минут. Каждый запуск берёт всё новое и завершается. Checkpoint прежний: продолжит с того же места.',c:`(df.writeStream
   .trigger(availableNow=True)
   .option("checkpointLocation", chk)
   .toTable("silver.events"))
# job: schedule каждые 10 минут, max_concurrent_runs: 1`,r:`10:00  новых файлов 12  -> 40 с работы -> стоп
10:10  новых файлов 9   -> 35 с работы -> стоп
10:20  новых файлов 0   ->  8 с        -> стоп
задержка до 10 минут, оплата за работу`,i:'Свежесть теперь задаёт расписание job.',s:'srv 0 0 n 10:00;srv 1 0 n 10:10;srv 2 0 n 10:20;log 1 1 g checkpoint',w:'0-3g 1-3g 2-3g'},
{n:'Classic',k:'Пример 2 · средне',h:'Нужна задержка в секунды',p:'Если минуты это долго, оставляем вечный поток, но на classic job compute. Машины работают круглосуточно, это и есть цена.',c:`# databricks.yml
resources:
  jobs:
    events_stream:
      continuous: {pause_status: UNPAUSED}
      tasks:
        - task_key: stream
          notebook_task: {notebook_path: ./src/stream.py}
          new_cluster:
            spark_version: 16.4.x-scala2.12
            num_workers: 2`,r:`задержка        около 1 минуты и меньше
оплата          24 часа в сутки
после сбоя      job continuous перезапустит поток сам`,i:'Выбирайте classic из-за задержки, а не из привычки.',s:'srv 0 0 n classic 24/7;log 1 0 n события;user 2 0 g секунды',w:'1-0 0-2g'},
{n:'Pipeline',k:'Пример 3 · сложно',h:'Вечный поток без своих машин',p:'Lakeflow pipeline на serverless умеет непрерывный режим. Trigger вы не пишете: описываете таблицу, движок запускает сам.',c:`CREATE OR REFRESH STREAMING TABLE silver.events
(CONSTRAINT ok EXPECT (event_id IS NOT NULL) ON VIOLATION DROP ROW)
AS SELECT * FROM STREAM(bronze.events);

-- настройка pipeline: serverless: true, continuous: true`,r:`                    job +          classic      pipeline
                    availableNow   24/7         continuous
задержка            минуты         секунды      секунды
свои машины         нет            да           нет
код trigger         да             да           нет
произвольный код    да             да           ограниченно`,i:'Спросите требуемую задержку, и строка таблицы выберется сама.',s:'gate 0 0 n минуты;gate 1 0 n секунды;gate 2 0 n секунды;srv 0 1 g availableNow;srv 1 1 h classic;srv 2 1 g pipeline',w:'0-3g 1-4h 2-5g'},
{n:'Итог',k:'Ловушка экзамена',h:'Что ещё ломается при переезде',p:'<ul><li>RDD API и <code>spark.sparkContext</code>: нет.</li><li>Большинство spark.conf: не принимаются.</li><li>Init scripts и библиотеки кластера: нет, зависимости задают в environment.</li><li>ANSI mode включён: плохой CAST это ошибка.</li><li>Spark UI недоступен, смотрите query profile.</li></ul>',i:'Прогоните код на serverless в dev до переноса расписания.',s:'gate 0 0 d RDD;gate 1 0 d init script;gate 2 0 h ANSI',w:''}]},

{g:'Spark внутри',id:'jvm',t:'Что такое JVM',d:'Где на самом деле работает ваш PySpark-код.',x:[
{n:'Проблема',k:'Проблема',h:'Пишу на Python, а ошибка на Java',p:'Вы вызвали groupBy в Python, а в логе <code>java.lang.OutOfMemoryError</code>. Откуда Java? Spark написан на Scala и работает внутри JVM, а Python только управляет им.',c:`df.groupBy("country").count().show()`,r:`Py4JJavaError: An error occurred while calling o142.showString
: java.lang.OutOfMemoryError: Java heap space`,i:'PySpark это пульт, двигатель находится в JVM.',s:'user 0 0 n Python;srv 1 0 h JVM: Spark;file 2 0 n данные',w:'0-1 1-2h'},
{n:'Устройство',k:'Механизм',h:'JVM это программа, которая исполняет байткод',p:'Java и Scala компилируются не в команды процессора, а в байткод. Java Virtual Machine исполняет его на любой системе и сама следит за памятью: ненужные объекты убирает garbage collector (GC). Driver и каждый executor это отдельный JVM-процесс.',c:`Scala-код -> байткод -> JVM -> процессор

classic кластер:
driver    JVM  строит план, раздаёт tasks
executor  JVM  heap: объекты, shuffle, кэш
          + процессы Python, только если есть UDF`,i:'Photon пишет часть операций на C++ и работает вне JVM heap.',s:'srv 1 0 h driver JVM;srv 0 1 n executor JVM;srv 2 1 n executor JVM',w:'0-1 0-2'},
{n:'Без UDF',k:'Пример 1 · просто',h:'Встроенная функция: Python данных не видит',p:'Python отправляет описание шага. Все строки обрабатываются в JVM или Photon. Поэтому PySpark здесь не медленнее Scala.',c:`df.select(F.upper("city")).explain()`,r:`== Physical Plan ==
Project [upper(city)]
+- FileScan parquet [city]
никакого Python в плане`,i:'Миф «PySpark медленнее Scala» для встроенных функций неверен.',s:'user 0 0 n описание;srv 1 0 g JVM: upper;file 2 0 g результат',w:'0-1 1-2g'},
{n:'С UDF',k:'Пример 2 · средне',h:'UDF: строки едут в Python и обратно',p:'Каждая строка упаковывается, отправляется в процесс Python, обрабатывается и возвращается. Pandas UDF делает то же пачками через Arrow. С Runtime 19 и обычный Python UDF по умолчанию передаёт данные через Arrow.',c:`@F.udf("string")
def up(s): return s.upper() if s else None

df.select(up("city")).explain()`,r:`== Physical Plan ==
Project
+- BatchEvalPython [up(city)]     <- выезд из JVM (Runtime 19+: ArrowEvalPython)
   +- FileScan parquet [city]

10 млн строк, порядок величин:
F.upper   2 с    pandas UDF  8 с    Python UDF  40 с`,i:'Ищите в плане BatchEvalPython и ArrowEvalPython.',s:'srv 0 0 n JVM;srv 2 0 h Python;file 1 0 h строки туда;file 1 1 h строки обратно',w:'0-2h 2-1h 1-3h 3-0h'},
{n:'Память',k:'Пример 3 · сложно',h:'Три разных «кончилась память»',p:'Важно, где именно она кончилась: лечение разное.',c:`executor на 32 ГБ
├── JVM heap            ~ 22 ГБ   sort, join, кэш, объекты
├── off-heap            Photon, shuffle-буферы
└── memory overhead     процессы Python, сеть`,r:`сообщение                        где           что делать
Java heap space (driver)         driver        убрать collect(), меньше broadcast
Java heap space (executor)       executor heap skew, больше partitions
GC overhead limit exceeded       executor heap меньше объектов: DataFrame вместо RDD
exit code 137, killed            вне heap      Python UDF: меньше пакет, больше overhead`,i:'Сначала найдите процесс, потом меняйте настройку.',s:'srv 0 0 h driver heap;srv 1 0 h executor heap;srv 2 0 h Python: 137',w:''},
{n:'Итог',k:'Ловушка экзамена',h:'Проверьте формулировки',p:'<ul><li>«JVM нужна только для Scala notebooks»: неверно на classic, она работает и под PySpark.</li><li>«GC чистит файлы Delta»: нет, это VACUUM. GC чистит объекты в памяти.</li><li>На serverless ваш код говорит со Spark через Spark Connect: прямого доступа к JVM (<code>_jvm</code>) нет.</li></ul>',i:'GC для памяти, VACUUM для хранилища.',s:'srv 0 0 n GC: память;file 2 0 n VACUUM: файлы',w:''}]},

{g:'Spark внутри',id:'rdd',t:'Что такое RDD',d:'Первый API Spark: полная свобода и никакой помощи.',x:[
{n:'Проблема',k:'Проблема',h:'Старый код с map и reduceByKey',p:'В проекте файл 2016 года: <code>sc.textFile(…).map(…)</code>. Работает медленно, на serverless не запускается. Нужно понять, что это, и решить, переписывать ли.',i:'RDD вы увидите в легаси и на интервью, в новом коде почти никогда.',s:'file 0 0 d код 2016;srv 1 0 n classic;srv 2 0 h serverless: нет',w:'0-1 0-2h'},
{n:'Что это',k:'Механизм',h:'Resilient Distributed Dataset',p:'<b>Distributed:</b> коллекция объектов разрезана на partitions по executors. <b>Resilient:</b> RDD помнит, из чего получен (lineage), и потерянную partition пересчитает. Но содержимое объектов и функций для Spark непрозрачно.',c:`RDD        partition 0: [obj, obj]   partition 1: [obj, obj]
           Spark знает: «применить функцию f»

DataFrame  колонки city STRING, amount DECIMAL
           Spark знает: «сумма amount, где city = Graz»`,i:'DataFrame говорит «что», RDD говорит «как».',s:'srv 0 0 n partition 0;srv 1 0 n partition 1;srv 2 0 h потеряна;log 1 1 g lineage',w:'3-2g'},
{n:'Счёт слов',k:'Пример 1 · просто',h:'Одна задача на двух API',p:'Классический пример. Результат одинаковый.',c:`# RDD, только classic compute в режиме dedicated
(sc.parallelize(["a b", "b c b"])
   .flatMap(lambda s: s.split(" "))
   .map(lambda w: (w, 1))
   .reduceByKey(lambda x, y: x + y).collect())

# DataFrame
(df.select(F.explode(F.split("line", " ")).alias("w"))
   .groupBy("w").count())`,r:`[('a', 1), ('b', 3), ('c', 1)]

w  count
a  1
b  3
c  1`,i:'flatMap ≈ explode, reduceByKey ≈ groupBy + sum.',s:'file 0 0 n строки;srv 1 0 h RDD;srv 1 1 g DataFrame;file 2 0 g a1 b3 c1',w:'0-1h 0-2g 1-3h 2-3g'},
{n:'reduceByKey',k:'Пример 2 · средне',h:'groupByKey против reduceByKey',p:'Любимый вопрос по RDD. reduceByKey складывает внутри partition до shuffle, groupByKey отправляет по сети всё.',c:`pairs.groupByKey().mapValues(sum)      # плохо
pairs.reduceByKey(lambda x, y: x + y)  # хорошо`,r:`partition 0: (AT,1) (AT,1) (AT,1)    partition 1: (AT,1) (DE,1)

                  по сети
groupByKey        5 пар
reduceByKey       (AT,3) (AT,1) (DE,1) = 3 пары

на миллиарде строк: миллиард пар против «ключи × partitions»`,i:'DataFrame groupBy().sum() делает это сам: partial aggregation.',s:'srv 0 0 n AT×3;srv 0 1 n AT, DE;srv 2 0 h group: 5 пар;srv 2 1 g reduce: 3 пары',w:'0-2h 1-2h 0-3g 1-3g'},
{n:'Оптимизатор',k:'Пример 3 · сложно',h:'Почему DataFrame быстрее',p:'Фильтр написан последним. Для DataFrame Catalyst переставит его в начало и прочитает две колонки из ста. Для RDD Spark обязан выполнить всё как написано.',c:`# RDD: прочитать 100 колонок, соединить, потом отфильтровать
(orders.rdd.map(lambda r: (r.cust, r))
   .join(cust.rdd.map(lambda r: (r.id, r)))
   .filter(lambda kv: kv[1][1].city == "Graz"))

# DataFrame: тот же порядок в коде
(orders.join(cust, orders.cust == cust.id)
   .filter("city = 'Graz'").select("order_id", "city"))`,r:`                    RDD          DataFrame
прочитано колонок   100          4
фильтр до join      нет          да
broadcast           нет          выберет сам
Photon              нет          да
AQE                 нет          да
Python на строку    да           нет`,i:'Непрозрачная лямбда лишает вас всех оптимизаций сразу.',s:'gate 0 0 h лямбда;srv 1 0 h RDD: всё;gate 0 1 g city=Graz;srv 1 1 g Catalyst;file 2 1 g 4 колонки',w:'0-1h 2-3g 3-4g'},
{n:'Итог',k:'Ловушка экзамена',h:'Когда RDD ещё оправдан',p:'<ul><li>Данные без схемы, которые нельзя описать колонками.</li><li>Полный контроль над partitioner в старой библиотеке.</li><li>Замены: <code>mapInPandas</code>, <code>applyInPandas</code>, Python Data Source API.</li><li>RDD недоступен на serverless и в режиме standard: нужен dedicated.</li></ul>',i:'Ответ архитектора: «понять можно, писать новое не стоит».',s:'srv 0 0 h dedicated: RDD;srv 1 0 d standard;srv 2 0 d serverless',w:''}]}
];
