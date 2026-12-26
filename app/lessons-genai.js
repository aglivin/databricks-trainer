window.MORE_LESSONS = (window.MORE_LESSONS || []).concat([
  {
    id: 'ragprep',
    w: '0-1g 1-2g 2-3g 3-4g',
    ru: {
      g: 'GenAI',
      t: 'Подготовка данных для RAG',
      s: 'file 0 0 n PDF, DOCX, HTML;srv 1 0 g разбор;bits 2 0 h чанки;log 3 0 g Delta-таблица;srv 3 1 n индекс',
      f: [
        'Порядок шагов: сырые файлы, разбор, очистка и метаданные, чанкинг, embeddings, индекс',
        '<code>ai_parse_document</code> читает PDF, DOCX, PPTX и картинки и возвращает VARIANT с элементами: text, table, title, page_footer. Нужен Runtime 17.3+',
        '<code>ai_prep_search</code> (Beta, Runtime 18.2+) режет документ на чанки. <code>chunk_to_embed</code> содержит заголовки и контекст, <code>chunk_to_retrieve</code> исходный текст',
        'Мелкий чанк ищется точнее, но теряет контекст. Крупный хранит контекст, но добавляет шум',
      ],
      e: [
        [
          'Чанки с перекрытием',
          `Returns are free within 30 days after
delivery of goods

size = 5, overlap = 2`,
          `w = text.split()
size, overlap = 5, 2
step = size - overlap
chunks = [" ".join(w[i:i + size])
  for i in range(0, len(w) - overlap, step)]`,
          `Returns are free within 30
within 30 days after delivery
after delivery of goods`,
        ],
        [
          'Разобрать PDF в SQL',
          `/Volumes/main/kb/docs/returns.pdf
2 страницы: заголовок, текст, таблица`,
          `WITH p AS (
  SELECT path,
    ai_parse_document(content) AS d
  FROM READ_FILES('/Volumes/main/kb/docs/',
    format => 'binaryFile'))
SELECT e.value:type::STRING AS type,
       e.value:content::STRING AS content
FROM p, LATERAL
  variant_explode(d:document.elements) AS e
WHERE e.value:type::STRING NOT IN
  ('page_header','page_footer','page_number')`,
          `пример:
type   content
title  Returns policy
text   Returns are free within 30 days
table  <table><tr><td>EU</td>...`,
        ],
        [
          'Таблица чанков для индекса',
          `папка с PDF
цель: таблица, из которой
индекс берёт только изменения`,
          `CREATE OR REPLACE TABLE main.kb.chunks
TBLPROPERTIES (delta.enableRowTracking = true)
AS WITH p AS (
  SELECT path,
    ai_parse_document(content) AS d
  FROM READ_FILES('/Volumes/main/kb/docs/',
    format => 'binaryFile')),
r AS (SELECT path,
        ai_prep_search(d) AS x FROM p)
SELECT
  c.value:chunk_id::STRING AS chunk_id,
  c.value:chunk_to_embed::STRING AS embed,
  c.value:chunk_to_retrieve::STRING AS text,
  r.path AS source
FROM r, LATERAL
  variant_explode(r.x:document.contents) AS c`,
          `пример:
chunk_id  embed             text
c-01      Returns policy >  Returns are
          EU > Returns ...  free within...
по embed ищем, text отдаём модели`,
        ],
      ],
      z: [
        'PDF длиннее 500 страниц без <code>pageRange</code> сразу даёт ошибку',
        'Чанк длиннее окна embedding-модели обрезается, и хвост не попадает в вектор',
        'Устаревшие версии и дубли вытесняют верный ответ из результатов поиска',
      ],
    },
    en: {
      g: 'GenAI',
      t: 'Preparing data for RAG',
      s: 'file 0 0 n PDF, DOCX, HTML;srv 1 0 g parse;bits 2 0 h chunks;log 3 0 g Delta table;srv 3 1 n index',
      f: [
        'Order of steps: raw files, parsing, cleanup and metadata, chunking, embeddings, index',
        '<code>ai_parse_document</code> reads PDF, DOCX, PPTX and images and returns a VARIANT with elements: text, table, title, page_footer. It needs Runtime 17.3+',
        '<code>ai_prep_search</code> (Beta, Runtime 18.2+) splits a document into chunks. <code>chunk_to_embed</code> carries headings and context, <code>chunk_to_retrieve</code> the raw text',
        'A small chunk is matched more precisely but loses context. A large one keeps context but adds noise',
      ],
      e: [
        [
          'Chunks with overlap',
          `Returns are free within 30 days after
delivery of goods

size = 5, overlap = 2`,
          `w = text.split()
size, overlap = 5, 2
step = size - overlap
chunks = [" ".join(w[i:i + size])
  for i in range(0, len(w) - overlap, step)]`,
          `Returns are free within 30
within 30 days after delivery
after delivery of goods`,
        ],
        [
          'Parse a PDF in SQL',
          `/Volumes/main/kb/docs/returns.pdf
2 pages: title, text, table`,
          `WITH p AS (
  SELECT path,
    ai_parse_document(content) AS d
  FROM READ_FILES('/Volumes/main/kb/docs/',
    format => 'binaryFile'))
SELECT e.value:type::STRING AS type,
       e.value:content::STRING AS content
FROM p, LATERAL
  variant_explode(d:document.elements) AS e
WHERE e.value:type::STRING NOT IN
  ('page_header','page_footer','page_number')`,
          `example:
type   content
title  Returns policy
text   Returns are free within 30 days
table  <table><tr><td>EU</td>...`,
        ],
        [
          'Chunk table for the index',
          `folder of PDFs
goal: a table from which
the index reads only changes`,
          `CREATE OR REPLACE TABLE main.kb.chunks
TBLPROPERTIES (delta.enableRowTracking = true)
AS WITH p AS (
  SELECT path,
    ai_parse_document(content) AS d
  FROM READ_FILES('/Volumes/main/kb/docs/',
    format => 'binaryFile')),
r AS (SELECT path,
        ai_prep_search(d) AS x FROM p)
SELECT
  c.value:chunk_id::STRING AS chunk_id,
  c.value:chunk_to_embed::STRING AS embed,
  c.value:chunk_to_retrieve::STRING AS text,
  r.path AS source
FROM r, LATERAL
  variant_explode(r.x:document.contents) AS c`,
          `example:
chunk_id  embed             text
c-01      Returns policy >  Returns are
          EU > Returns ...  free within...
search on embed, pass text to the model`,
        ],
      ],
      z: [
        'A PDF above 500 pages fails at once unless you set <code>pageRange</code>',
        'A chunk longer than the embedding window is truncated, so its tail never reaches the vector',
        'Outdated versions and duplicates push the right answer out of the search results',
      ],
    },
    de: {
      g: 'GenAI',
      t: 'Daten für RAG vorbereiten',
      s: 'file 0 0 n PDF, DOCX, HTML;srv 1 0 g Parsing;bits 2 0 h Chunks;log 3 0 g Delta-Tabelle;srv 3 1 n Index',
      f: [
        'Reihenfolge: Rohdateien, Parsing, Bereinigung und Metadaten, Chunking, Embeddings, Index',
        '<code>ai_parse_document</code> liest PDF, DOCX, PPTX und Bilder und liefert ein VARIANT mit Elementen: text, table, title, page_footer. Nötig ist Runtime 17.3+',
        '<code>ai_prep_search</code> (Beta, Runtime 18.2+) zerlegt ein Dokument in Chunks. <code>chunk_to_embed</code> enthält Überschriften und Kontext, <code>chunk_to_retrieve</code> den Originaltext',
        'Ein kleiner Chunk wird genauer gefunden, verliert aber Kontext. Ein großer behält Kontext, bringt aber Rauschen mit',
      ],
      e: [
        [
          'Chunks mit Überlappung',
          `Returns are free within 30 days after
delivery of goods

size = 5, overlap = 2`,
          `w = text.split()
size, overlap = 5, 2
step = size - overlap
chunks = [" ".join(w[i:i + size])
  for i in range(0, len(w) - overlap, step)]`,
          `Returns are free within 30
within 30 days after delivery
after delivery of goods`,
        ],
        [
          'PDF in SQL parsen',
          `/Volumes/main/kb/docs/returns.pdf
2 Seiten: Titel, Text, Tabelle`,
          `WITH p AS (
  SELECT path,
    ai_parse_document(content) AS d
  FROM READ_FILES('/Volumes/main/kb/docs/',
    format => 'binaryFile'))
SELECT e.value:type::STRING AS type,
       e.value:content::STRING AS content
FROM p, LATERAL
  variant_explode(d:document.elements) AS e
WHERE e.value:type::STRING NOT IN
  ('page_header','page_footer','page_number')`,
          `Beispiel:
type   content
title  Returns policy
text   Returns are free within 30 days
table  <table><tr><td>EU</td>...`,
        ],
        [
          'Chunk-Tabelle für den Index',
          `Ordner mit PDFs
Ziel: eine Tabelle, aus der
der Index nur Änderungen liest`,
          `CREATE OR REPLACE TABLE main.kb.chunks
TBLPROPERTIES (delta.enableRowTracking = true)
AS WITH p AS (
  SELECT path,
    ai_parse_document(content) AS d
  FROM READ_FILES('/Volumes/main/kb/docs/',
    format => 'binaryFile')),
r AS (SELECT path,
        ai_prep_search(d) AS x FROM p)
SELECT
  c.value:chunk_id::STRING AS chunk_id,
  c.value:chunk_to_embed::STRING AS embed,
  c.value:chunk_to_retrieve::STRING AS text,
  r.path AS source
FROM r, LATERAL
  variant_explode(r.x:document.contents) AS c`,
          `Beispiel:
chunk_id  embed             text
c-01      Returns policy >  Returns are
          EU > Returns ...  free within...
Suche über embed, text geht ans Modell`,
        ],
      ],
      z: [
        'Ein PDF über 500 Seiten schlägt ohne <code>pageRange</code> sofort fehl',
        'Ein Chunk über dem Embedding-Fenster wird abgeschnitten, das Ende fehlt im Vektor',
        'Veraltete Versionen und Duplikate verdrängen die richtige Antwort aus den Treffern',
      ],
    },
    quiz: [
      {
        topic: 'GenAI',
        level: 1,
        q: {
          ru: 'Документация в Markdown нарезана по 500 символов. Чанки теряют раздел, к которому относятся. Что поможет?',
          en: 'Markdown documentation is cut every 500 characters. Chunks lose the section they belong to. What helps?',
          de: 'Markdown-Dokumentation ist alle 500 Zeichen geschnitten. Chunks verlieren ihren Abschnitt. Was hilft?',
        },
        code: null,
        options: [
          {
            t: {
              ru: 'Резать по заголовкам через MarkdownHeaderTextSplitter',
              en: 'Split on headings with MarkdownHeaderTextSplitter',
              de: 'An Überschriften trennen, mit MarkdownHeaderTextSplitter',
            },
            ok: true,
            why: {
              ru: 'Splitter знает структуру формата и сохраняет границы разделов.',
              en: 'The splitter knows the format and keeps section boundaries.',
              de: 'Der Splitter kennt das Format und erhält die Abschnittsgrenzen.',
            },
          },
          {
            t: {
              ru: 'Передать текст в ai_prep_search и искать по chunk_to_embed',
              en: 'Pass the text to ai_prep_search and search on chunk_to_embed',
              de: 'Text an ai_prep_search geben und über chunk_to_embed suchen',
            },
            ok: true,
            why: {
              ru: 'Функция принимает Markdown и добавляет в поле заголовки и контекст.',
              en: 'The function accepts Markdown and adds headings and context to that field.',
              de: 'Die Funktion nimmt Markdown an und ergänzt Überschriften und Kontext.',
            },
          },
          {
            t: {
              ru: 'Уменьшить размер чанка с 500 до 100 символов',
              en: 'Reduce the chunk size from 500 to 100 characters',
              de: 'Die Chunk-Größe von 500 auf 100 Zeichen senken',
            },
            ok: false,
            why: { ru: 'Контекста станет ещё меньше.', en: 'Even less context remains.', de: 'Es bleibt noch weniger Kontext.' },
          },
          {
            t: {
              ru: 'Взять для вопросов другую embedding-модель, чем для чанков',
              en: 'Use a different embedding model for queries than for chunks',
              de: 'Für Fragen ein anderes Embedding-Modell als für Chunks nehmen',
            },
            ok: false,
            why: {
              ru: 'Векторы разных моделей несравнимы.',
              en: 'Vectors from different models are not comparable.',
              de: 'Vektoren verschiedener Modelle sind nicht vergleichbar.',
            },
          },
        ],
        sum: {
          ru: 'Границы чанка берите из структуры документа, а не из числа символов.',
          en: 'Take chunk boundaries from the document structure, not from a character count.',
          de: 'Chunk-Grenzen kommen aus der Dokumentstruktur, nicht aus der Zeichenzahl.',
        },
      },
      {
        topic: 'GenAI',
        level: 2,
        q: {
          ru: 'Чанки по 900 токенов кодирует bge-large-en с окном 512 токенов. Какие утверждения верны?',
          en: 'Chunks of 900 tokens are embedded by bge-large-en with a 512-token window. Which statements are true?',
          de: 'Chunks mit 900 Token werden mit bge-large-en und 512-Token-Fenster eingebettet. Was stimmt?',
        },
        code: null,
        options: [
          {
            t: {
              ru: 'Конец чанка не влияет на вектор, поиск его не видит',
              en: 'The end of the chunk does not affect the vector, search misses it',
              de: 'Das Chunk-Ende wirkt nicht auf den Vektor, die Suche sieht es nicht',
            },
            ok: true,
            why: { ru: 'Текст сверх окна обрезается.', en: 'Text beyond the window is truncated.', de: 'Text über dem Fenster wird abgeschnitten.' },
          },
          {
            t: {
              ru: 'Модель сама разделит чанк и сохранит для него два вектора',
              en: 'The model splits the chunk itself and stores two vectors for it',
              de: 'Das Modell teilt den Chunk selbst und speichert zwei Vektoren',
            },
            ok: false,
            why: {
              ru: 'Один вход даёт один вектор. Делить должны вы.',
              en: 'One input gives one vector. Splitting is your job.',
              de: 'Eine Eingabe ergibt einen Vektor. Teilen müssen Sie selbst.',
            },
          },
          {
            t: {
              ru: 'Можно взять gte-large-en, у которой окно 8192 токена',
              en: 'You can switch to gte-large-en, which has a window of 8192 tokens',
              de: 'Man kann gte-large-en nehmen, dessen Fenster 8192 Token fasst',
            },
            ok: true,
            why: {
              ru: 'Чанк поместится целиком. После смены модели пересчитайте все векторы.',
              en: 'The chunk fits. After the change, recompute all vectors.',
              de: 'Der Chunk passt hinein. Danach alle Vektoren neu berechnen.',
            },
          },
          {
            t: {
              ru: 'Потерю компенсирует большее значение num_results в запросе',
              en: 'A larger num_results value in the query makes up for the loss',
              de: 'Ein größerer Wert für num_results im Query gleicht den Verlust aus',
            },
            ok: false,
            why: { ru: 'Потерянного текста нет ни в одном векторе.', en: 'The lost text is in no vector at all.', de: 'Der verlorene Text steckt in keinem Vektor.' },
          },
        ],
        sum: {
          ru: 'Размер чанка выбирают вместе с окном embedding-модели.',
          en: 'Choose the chunk size together with the window of the embedding model.',
          de: 'Chunk-Größe und Fenster des Embedding-Modells gehören zusammen.',
        },
      },
      {
        topic: 'GenAI',
        level: 2,
        q: {
          ru: 'Нужно разобрать PDF на 800 страниц функцией ai_parse_document. Что верно?',
          en: 'You must parse an 800-page PDF with ai_parse_document. What is true?',
          de: 'Ein PDF mit 800 Seiten soll mit ai_parse_document geparst werden. Was stimmt?',
        },
        code: null,
        options: [
          {
            t: {
              ru: 'Функция молча обработает только первые 500 страниц',
              en: 'The function silently processes only the first 500 pages',
              de: 'Die Funktion verarbeitet still nur die ersten 500 Seiten',
            },
            ok: false,
            why: { ru: 'Вызов сразу завершается ошибкой.', en: 'The call fails immediately.', de: 'Der Aufruf schlägt sofort fehl.' },
          },
          {
            t: {
              ru: 'Диапазон страниц надо задать в параметре pageRange',
              en: 'The range of pages must be set in the pageRange option',
              de: 'Der Seitenbereich muss in der Option pageRange stehen',
            },
            ok: true,
            why: {
              ru: 'Документ разбирают частями не больше лимита.',
              en: 'Parse the document in parts within the limit.',
              de: 'Das Dokument wird in Teilen innerhalb des Limits geparst.',
            },
          },
          {
            t: {
              ru: 'На вход подают содержимое файла в виде BINARY',
              en: 'The input is the file content passed as BINARY',
              de: 'Als Eingabe dient der Dateiinhalt als BINARY',
            },
            ok: true,
            why: {
              ru: 'READ_FILES с format binaryFile даёт колонку content.',
              en: 'READ_FILES with format binaryFile gives the content column.',
              de: 'READ_FILES mit format binaryFile liefert die Spalte content.',
            },
          },
          {
            t: {
              ru: 'Результат приходит одной строкой в формате Markdown',
              en: 'The result comes back as one string in Markdown format',
              de: 'Das Ergebnis kommt als ein String im Markdown-Format',
            },
            ok: false,
            why: {
              ru: 'Результат имеет тип VARIANT со списком элементов и страниц.',
              en: 'The result is a VARIANT with elements and pages.',
              de: 'Das Ergebnis ist ein VARIANT mit Elementen und Seiten.',
            },
          },
        ],
        sum: {
          ru: 'Лимит 500 страниц на вызов, дальше pageRange. Результат VARIANT.',
          en: 'The limit is 500 pages per call, then use pageRange. The result is a VARIANT.',
          de: 'Limit 500 Seiten pro Aufruf, danach pageRange. Ergebnis ist ein VARIANT.',
        },
      },
      {
        topic: 'GenAI',
        level: 2,
        q: {
          ru: 'База знаний поддержки. Что стоит убрать до построения индекса?',
          en: 'A support knowledge base. What should be removed before the index is built?',
          de: 'Eine Support-Wissensbasis. Was sollte vor dem Indexaufbau entfernt werden?',
        },
        code: null,
        options: [
          {
            t: {
              ru: 'Отменённые редакции правил возврата за прошлые годы',
              en: 'Withdrawn versions of the returns policy from past years',
              de: 'Aufgehobene Fassungen der Rückgaberegeln aus Vorjahren',
            },
            ok: true,
            why: {
              ru: 'Модель выдаст старое правило как действующее.',
              en: 'The model will present an old rule as current.',
              de: 'Das Modell gibt eine alte Regel als gültig aus.',
            },
          },
          {
            t: {
              ru: 'Почти одинаковые копии одной и той же инструкции',
              en: 'Near-identical copies of one and the same manual',
              de: 'Fast identische Kopien ein und derselben Anleitung',
            },
            ok: true,
            why: {
              ru: 'Копии занимают места в top-k. Для поиска копий подходит MinHash LSH.',
              en: 'Copies take up top-k slots. MinHash LSH finds them.',
              de: 'Kopien belegen Plätze in top-k. MinHash LSH findet sie.',
            },
          },
          {
            t: {
              ru: 'Повторяющиеся колонтитулы и номера страниц из PDF',
              en: 'Repeated headers, footers and page numbers from PDFs',
              de: 'Wiederholte Kopf- und Fußzeilen und Seitenzahlen aus PDFs',
            },
            ok: true,
            why: {
              ru: 'Это шум, он размывает вектор чанка.',
              en: 'This is noise that blurs the chunk vector.',
              de: 'Das ist Rauschen und verwässert den Chunk-Vektor.',
            },
          },
          {
            t: {
              ru: 'Письма клиентов с адресами, не нужные для ответов',
              en: 'Customer letters with addresses not needed for answers',
              de: 'Kundenbriefe mit Adressen, die für Antworten unnötig sind',
            },
            ok: true,
            why: {
              ru: 'PII в индексе может попасть в ответ другому человеку.',
              en: 'PII in the index can surface in an answer to someone else.',
              de: 'PII im Index kann in der Antwort an andere landen.',
            },
          },
        ],
        sum: {
          ru: 'Верны все четыре. Качество RAG начинается с отбора источников.',
          en: 'All four are right. RAG quality starts with source selection.',
          de: 'Alle vier stimmen. RAG-Qualität beginnt mit der Auswahl der Quellen.',
        },
      },
    ],
    sources: [
      'https://docs.databricks.com/aws/en/agents/tutorials/ai-cookbook/quality-data-pipeline-rag',
      'https://docs.databricks.com/aws/en/sql/language-manual/functions/ai_parse_document',
      'https://docs.databricks.com/aws/en/sql/language-manual/functions/ai_prep_search',
      'https://docs.databricks.com/aws/en/agents/retrieval-augmented-generation',
      'https://docs.databricks.com/aws/en/machine-learning/foundation-model-apis/supported-models',
    ],
  },
  {
    id: 'aisearch',
    w: '0-1g 1-2g 3-2h 2-4g',
    ru: {
      g: 'GenAI',
      t: 'AI Search и векторные индексы',
      s: 'log 0 0 n Delta-таблица;srv 1 0 g sync;bits 2 0 g индекс;user 1 1 h вопрос;file 3 0 g top-k чанков',
      f: [
        'AI Search раньше назывался Vector Search. SDK: <code>databricks-ai-search</code>, REST путь остался <code>/vector-search/</code>',
        'Delta Sync Index сам следит за таблицей: embeddings считает Databricks или вы. Direct Vector Access Index вы обновляете сами',
        'Standard: до 320 млн векторов (768), ответ 20–50 мс. Storage-optimized: до 1 млрд, 300–500 мс, до 7 раз дешевле за вектор',
        'ANN ищет по смыслу (HNSW), full-text по словам (BM25), hybrid объединяет оба списка через RRF',
      ],
      e: [
        [
          'Создать индекс',
          `main.kb.chunks
chunk_id | text | source | lang
включён row tracking`,
          `from databricks.ai_search.client import (
    AISearchClient)
client = AISearchClient()
client.create_endpoint(
  name="kb", endpoint_type="STANDARD")
index = client.create_delta_sync_index(
  endpoint_name="kb",
  source_table_name="main.kb.chunks",
  index_name="main.kb.chunks_ix",
  pipeline_type="TRIGGERED",
  primary_key="chunk_id",
  embedding_source_column="text",
  embedding_model_endpoint_name=
    "databricks-qwen3-embedding-0-6b")`,
          `индекс main.kb.chunks_ix в Unity Catalog
новые строки попадут в него
после index.sync()`,
        ],
        [
          'Hybrid-поиск с фильтром',
          `вопрос: "error E-4711 on login"
код ошибки: точное слово
описание: смысл`,
          `r = index.similarity_search(
  query_text="error E-4711 on login",
  columns=["chunk_id", "text"],
  filters={"lang": "en"},
  query_type="hybrid",
  num_results=3)`,
          `пример:
c-88  E-4711: the session has expired
c-12  Login fails after password reset
c-40  List of login error codes`,
        ],
        [
          'Выбрать тип endpoint',
          `A: 500 млн векторов, архив, ответ до 1 с
B: 20 млн векторов, чат, ответ до 100 мс
C: 20 млн, новые данные за секунды`,
          `def pick(vectors_m, max_ms, fresh_sec):
  if vectors_m > 320:
    kind = "STORAGE_OPTIMIZED"
  elif max_ms < 300 or fresh_sec < 60:
    kind = "STANDARD"
  else:
    kind = "STORAGE_OPTIMIZED"
  live = (kind == "STANDARD"
          and fresh_sec < 60)
  return kind, ("CONTINUOUS" if live
                else "TRIGGERED")

pick(500, 1000, 86400)
pick(20, 100, 3600)
pick(20, 100, 5)`,
          `A  STORAGE_OPTIMIZED  TRIGGERED
B  STANDARD           TRIGGERED
C  STANDARD           CONTINUOUS`,
        ],
      ],
      z: [
        'Row filters таблицы не действуют на индекс. Права на строки проверяет ваш фильтр в запросе',
        'CONTINUOUS держит compute включённым всегда и стоит дороже TRIGGERED',
        'Storage-optimized фильтрует после поиска: при узком фильтре результат может быть пустым',
      ],
    },
    en: {
      g: 'GenAI',
      t: 'AI Search and vector indexes',
      s: 'log 0 0 n Delta table;srv 1 0 g sync;bits 2 0 g index;user 1 1 h question;file 3 0 g top-k chunks',
      f: [
        'AI Search used to be called Vector Search. SDK: <code>databricks-ai-search</code>, the REST path is still <code>/vector-search/</code>',
        'A Delta Sync Index follows the table: Databricks or you compute the embeddings. A Direct Vector Access Index is updated by you',
        'Standard: up to 320M vectors (768), 20–50 ms. Storage-optimized: up to 1B, 300–500 ms, up to 7x cheaper per vector',
        'ANN searches by meaning (HNSW), full-text by words (BM25), hybrid merges both lists with RRF',
      ],
      e: [
        [
          'Create an index',
          `main.kb.chunks
chunk_id | text | source | lang
row tracking is on`,
          `from databricks.ai_search.client import (
    AISearchClient)
client = AISearchClient()
client.create_endpoint(
  name="kb", endpoint_type="STANDARD")
index = client.create_delta_sync_index(
  endpoint_name="kb",
  source_table_name="main.kb.chunks",
  index_name="main.kb.chunks_ix",
  pipeline_type="TRIGGERED",
  primary_key="chunk_id",
  embedding_source_column="text",
  embedding_model_endpoint_name=
    "databricks-qwen3-embedding-0-6b")`,
          `index main.kb.chunks_ix in Unity Catalog
new rows reach it
after index.sync()`,
        ],
        [
          'Hybrid search with a filter',
          `question: "error E-4711 on login"
error code: exact word
description: meaning`,
          `r = index.similarity_search(
  query_text="error E-4711 on login",
  columns=["chunk_id", "text"],
  filters={"lang": "en"},
  query_type="hybrid",
  num_results=3)`,
          `example:
c-88  E-4711: the session has expired
c-12  Login fails after password reset
c-40  List of login error codes`,
        ],
        [
          'Choose the endpoint type',
          `A: 500M vectors, archive, under 1 s
B: 20M vectors, chat, under 100 ms
C: 20M vectors, new data in seconds`,
          `def pick(vectors_m, max_ms, fresh_sec):
  if vectors_m > 320:
    kind = "STORAGE_OPTIMIZED"
  elif max_ms < 300 or fresh_sec < 60:
    kind = "STANDARD"
  else:
    kind = "STORAGE_OPTIMIZED"
  live = (kind == "STANDARD"
          and fresh_sec < 60)
  return kind, ("CONTINUOUS" if live
                else "TRIGGERED")

pick(500, 1000, 86400)
pick(20, 100, 3600)
pick(20, 100, 5)`,
          `A  STORAGE_OPTIMIZED  TRIGGERED
B  STANDARD           TRIGGERED
C  STANDARD           CONTINUOUS`,
        ],
      ],
      z: [
        'Table row filters do not apply to the index. Your query filter must enforce row access',
        'CONTINUOUS keeps compute running all the time and costs more than TRIGGERED',
        'Storage-optimized filters after the search: a narrow filter can return nothing',
      ],
    },
    de: {
      g: 'GenAI',
      t: 'AI Search und Vektorindizes',
      s: 'log 0 0 n Delta-Tabelle;srv 1 0 g Sync;bits 2 0 g Index;user 1 1 h Frage;file 3 0 g Top-k-Chunks',
      f: [
        'AI Search hieß früher Vector Search. SDK: <code>databricks-ai-search</code>, der REST-Pfad heißt weiter <code>/vector-search/</code>',
        'Ein Delta Sync Index folgt der Tabelle, Embeddings berechnet Databricks oder Sie. Einen Direct Vector Access Index pflegen Sie selbst',
        'Standard: bis 320 Mio. Vektoren (768), 20–50 ms. Storage-optimized: bis 1 Mrd., 300–500 ms, bis zu 7-mal günstiger pro Vektor',
        'ANN sucht nach Bedeutung (HNSW), Full-Text nach Wörtern (BM25), Hybrid verbindet beide Listen per RRF',
      ],
      e: [
        [
          'Index anlegen',
          `main.kb.chunks
chunk_id | text | source | lang
Row Tracking ist aktiv`,
          `from databricks.ai_search.client import (
    AISearchClient)
client = AISearchClient()
client.create_endpoint(
  name="kb", endpoint_type="STANDARD")
index = client.create_delta_sync_index(
  endpoint_name="kb",
  source_table_name="main.kb.chunks",
  index_name="main.kb.chunks_ix",
  pipeline_type="TRIGGERED",
  primary_key="chunk_id",
  embedding_source_column="text",
  embedding_model_endpoint_name=
    "databricks-qwen3-embedding-0-6b")`,
          `Index main.kb.chunks_ix in Unity Catalog
neue Zeilen kommen hinein
nach index.sync()`,
        ],
        [
          'Hybrid-Suche mit Filter',
          `Frage: "error E-4711 on login"
Fehlercode: exaktes Wort
Beschreibung: Bedeutung`,
          `r = index.similarity_search(
  query_text="error E-4711 on login",
  columns=["chunk_id", "text"],
  filters={"lang": "en"},
  query_type="hybrid",
  num_results=3)`,
          `Beispiel:
c-88  E-4711: the session has expired
c-12  Login fails after password reset
c-40  List of login error codes`,
        ],
        [
          'Endpoint-Typ wählen',
          `A: 500 Mio. Vektoren, Archiv, unter 1 s
B: 20 Mio. Vektoren, Chat, unter 100 ms
C: 20 Mio., neue Daten in Sekunden`,
          `def pick(vectors_m, max_ms, fresh_sec):
  if vectors_m > 320:
    kind = "STORAGE_OPTIMIZED"
  elif max_ms < 300 or fresh_sec < 60:
    kind = "STANDARD"
  else:
    kind = "STORAGE_OPTIMIZED"
  live = (kind == "STANDARD"
          and fresh_sec < 60)
  return kind, ("CONTINUOUS" if live
                else "TRIGGERED")

pick(500, 1000, 86400)
pick(20, 100, 3600)
pick(20, 100, 5)`,
          `A  STORAGE_OPTIMIZED  TRIGGERED
B  STANDARD           TRIGGERED
C  STANDARD           CONTINUOUS`,
        ],
      ],
      z: [
        'Row Filters der Tabelle gelten nicht für den Index. Zeilenrechte setzt Ihr Filter in der Abfrage durch',
        'CONTINUOUS hält Compute dauerhaft an und kostet mehr als TRIGGERED',
        'Storage-optimized filtert nach der Suche: ein enger Filter kann leer ausgehen',
      ],
    },
    quiz: [
      {
        topic: 'GenAI',
        level: 1,
        q: {
          ru: 'Индекс Delta Sync в режиме TRIGGERED. Утром в таблицу добавили строки, но поиск их не находит. Что верно?',
          en: 'A Delta Sync index runs in TRIGGERED mode. Rows were added this morning, but search misses them. What is true?',
          de: 'Ein Delta-Sync-Index läuft im Modus TRIGGERED. Neue Zeilen von heute früh fehlen in der Suche. Was stimmt?',
        },
        code: null,
        options: [
          {
            t: {
              ru: 'Нужно вызвать index.sync(), например в конце job',
              en: 'You need to call index.sync(), for example at the end of the job',
              de: 'index.sync() muss laufen, zum Beispiel am Ende des Jobs',
            },
            ok: true,
            why: {
              ru: 'TRIGGERED обновляет индекс только по команде.',
              en: 'TRIGGERED updates the index only on request.',
              de: 'TRIGGERED aktualisiert den Index nur auf Anforderung.',
            },
          },
          {
            t: {
              ru: 'CONTINUOUS даст свежесть в секунды, но дороже',
              en: 'CONTINUOUS gives freshness in seconds but costs more',
              de: 'CONTINUOUS bringt Aktualität in Sekunden, kostet aber mehr',
            },
            ok: true,
            why: { ru: 'Compute для синхронизации работает постоянно.', en: 'The sync compute runs all the time.', de: 'Das Compute für den Sync läuft ständig.' },
          },
          {
            t: {
              ru: 'Индекс обновится сам при следующем запросе',
              en: 'The index refreshes itself at the next query',
              de: 'Der Index aktualisiert sich bei der nächsten Abfrage',
            },
            ok: false,
            why: {
              ru: 'Запрос читает готовый индекс и ничего не запускает.',
              en: 'A query reads the existing index and starts nothing.',
              de: 'Eine Abfrage liest den Index und startet nichts.',
            },
          },
          {
            t: {
              ru: 'Endpoint надо удалить и создать заново',
              en: 'The endpoint must be deleted and created again',
              de: 'Der Endpoint muss gelöscht und neu angelegt werden',
            },
            ok: false,
            why: { ru: 'Синхронизация идёт на уровне индекса.', en: 'Sync works at index level.', de: 'Der Sync läuft auf Indexebene.' },
          },
        ],
        sum: {
          ru: 'TRIGGERED дешевле, если свежести раз в job достаточно.',
          en: 'TRIGGERED is cheaper when freshness once per job is enough.',
          de: 'TRIGGERED ist günstiger, wenn Aktualität pro Joblauf reicht.',
        },
      },
      {
        topic: 'GenAI',
        level: 2,
        q: {
          ru: 'Архив: 500 млн векторов размерности 768. Допустимая задержка 1 секунда, бюджет мал. Что верно?',
          en: 'An archive: 500M vectors of dimension 768. One second latency is fine, the budget is small. What is true?',
          de: 'Ein Archiv: 500 Mio. Vektoren, Dimension 768. Eine Sekunde Latenz ist ok, das Budget klein. Was stimmt?',
        },
        code: null,
        options: [
          {
            t: {
              ru: 'Подходит storage-optimized endpoint: объём и цена',
              en: 'A storage-optimized endpoint fits: volume and price',
              de: 'Ein Storage-optimized Endpoint passt: Menge und Preis',
            },
            ok: true,
            why: { ru: 'До 1 млрд векторов при 300–500 мс.', en: 'Up to 1B vectors at 300–500 ms.', de: 'Bis 1 Mrd. Vektoren bei 300–500 ms.' },
          },
          {
            t: {
              ru: 'Хватит одного standard endpoint, он ещё и быстрее',
              en: 'One standard endpoint is enough and is also faster',
              de: 'Ein Standard Endpoint reicht und ist zudem schneller',
            },
            ok: false,
            why: {
              ru: 'Предел standard около 320 млн векторов этой размерности.',
              en: 'Standard ends at about 320M vectors of this dimension.',
              de: 'Standard endet bei etwa 320 Mio. Vektoren dieser Dimension.',
            },
          },
          {
            t: {
              ru: 'Фильтры там пишут строкой в синтаксисе SQL',
              en: 'Filters there are written as a string in SQL syntax',
              de: 'Filter schreibt man dort als String in SQL-Syntax',
            },
            ok: true,
            why: { ru: 'У standard фильтр задают словарём.', en: 'Standard takes a dictionary filter.', de: 'Bei Standard ist der Filter ein Dictionary.' },
          },
          {
            t: {
              ru: 'Индекс там можно обновлять в режиме CONTINUOUS',
              en: 'The index there can be updated in CONTINUOUS mode',
              de: 'Der Index läuft dort auch im Modus CONTINUOUS',
            },
            ok: false,
            why: {
              ru: 'Storage-optimized поддерживает только TRIGGERED.',
              en: 'Storage-optimized supports only TRIGGERED.',
              de: 'Storage-optimized unterstützt nur TRIGGERED.',
            },
          },
        ],
        sum: {
          ru: 'Тип endpoint выбирают по объёму, задержке и свежести данных.',
          en: 'Choose the endpoint type by volume, latency and data freshness.',
          de: 'Den Endpoint-Typ bestimmen Menge, Latenz und Aktualität.',
        },
      },
      {
        topic: 'GenAI',
        level: 3,
        q: {
          ru: 'Филиалы не должны видеть чужие документы. На исходной таблице есть row filter. Что верно для индекса?',
          en: 'Branches must not see each other’s documents. The source table has a row filter. What is true for the index?',
          de: 'Filialen dürfen fremde Dokumente nicht sehen. Die Quelltabelle hat einen Row Filter. Was gilt für den Index?',
        },
        code: null,
        options: [
          {
            t: {
              ru: 'Row filter таблицы сам сработает и при поиске по индексу',
              en: 'The table row filter also applies when the index is searched',
              de: 'Der Row Filter der Tabelle wirkt auch bei der Indexsuche',
            },
            ok: false,
            why: {
              ru: 'Права на уровне строк и колонок индекс не поддерживает.',
              en: 'The index has no row-level or column-level permissions.',
              de: 'Der Index kennt keine Rechte auf Zeilen- oder Spaltenebene.',
            },
          },
          {
            t: {
              ru: 'Приложение должно передавать фильтр по филиалу в запрос',
              en: 'The application must pass a branch filter with each query',
              de: 'Die Anwendung muss den Filialfilter in der Abfrage mitgeben',
            },
            ok: true,
            why: {
              ru: 'Фильтр по колонке заменяет ACL на стороне приложения.',
              en: 'A column filter acts as an application-level ACL.',
              de: 'Ein Spaltenfilter dient als ACL auf Anwendungsebene.',
            },
          },
          {
            t: {
              ru: 'Значение филиала для фильтра можно взять из ответа модели',
              en: 'The branch value for the filter can come from the model output',
              de: 'Der Filialwert für den Filter darf aus der Modellantwort kommen',
            },
            ok: false,
            why: {
              ru: 'Модель можно обмануть. Берите значение из входа пользователя.',
              en: 'A model can be tricked. Take it from the signed-in identity.',
              de: 'Ein Modell lässt sich täuschen. Quelle ist die angemeldete Identität.',
            },
          },
          {
            t: {
              ru: 'Право SELECT открывает пользователю весь индекс целиком',
              en: 'The SELECT privilege opens the whole index to the user',
              de: 'Das Recht SELECT öffnet dem Nutzer den gesamten Index',
            },
            ok: true,
            why: {
              ru: 'Поэтому прямой доступ к индексу дают осторожно.',
              en: 'So grant direct index access with care.',
              de: 'Direkten Zugriff auf den Index daher sparsam vergeben.',
            },
          },
        ],
        sum: {
          ru: 'Индекс не наследует построчную защиту. Её строит приложение.',
          en: 'The index does not inherit row-level protection. The application builds it.',
          de: 'Der Index erbt keinen Zeilenschutz. Den baut die Anwendung.',
        },
      },
      {
        topic: 'GenAI',
        level: 2,
        q: {
          ru: 'Score в AI Search равен 1 / (1 + dist²), расстояние L2. Для чанка dist = 1. Что верно?',
          en: 'The AI Search score is 1 / (1 + dist²) with L2 distance. For a chunk dist = 1. What is true?',
          de: 'Der Score in AI Search ist 1 / (1 + dist²) mit L2-Distanz. Für einen Chunk gilt dist = 1. Was stimmt?',
        },
        code: null,
        options: [
          {
            t: {
              ru: 'Score этого чанка равен 0.5, это половина максимума',
              en: 'The score of this chunk is 0.5, half the maximum',
              de: 'Der Score dieses Chunks ist 0.5, die Hälfte des Maximums',
            },
            ok: true,
            why: { ru: '1 / (1 + 1) = 0.5.', en: '1 / (1 + 1) = 0.5.', de: '1 / (1 + 1) = 0.5.' },
          },
          {
            t: {
              ru: 'Score этого чанка равен 1.0, это полное совпадение',
              en: 'The score of this chunk is 1.0, a perfect match',
              de: 'Der Score dieses Chunks ist 1.0, ein perfekter Treffer',
            },
            ok: false,
            why: { ru: '1.0 получится только при dist = 0.', en: '1.0 needs dist = 0.', de: '1.0 gibt es nur bei dist = 0.' },
          },
          {
            t: {
              ru: 'Нормируйте векторы, если нужен порядок как у cosine',
              en: 'Normalize vectors if you need cosine ranking',
              de: 'Vektoren normieren, wenn die Cosine-Reihenfolge nötig ist',
            },
            ok: true,
            why: {
              ru: 'Для векторов длины 1 порядок по L2 и cosine совпадает.',
              en: 'For unit vectors, L2 and cosine give the same order.',
              de: 'Bei Einheitsvektoren sind L2- und Cosine-Reihenfolge gleich.',
            },
          },
          {
            t: {
              ru: 'Score показывает вероятность верного ответа модели',
              en: 'The score is the probability of a correct model answer',
              de: 'Der Score ist die Wahrscheinlichkeit einer richtigen Antwort',
            },
            ok: false,
            why: {
              ru: 'Это близость векторов, а не качество ответа.',
              en: 'It is vector closeness, not answer quality.',
              de: 'Er misst Vektornähe, nicht Antwortqualität.',
            },
          },
        ],
        sum: {
          ru: 'Score годится для сравнения чанков одного запроса, а не как вероятность.',
          en: 'Use the score to compare chunks of one query, not as a probability.',
          de: 'Der Score vergleicht Chunks einer Abfrage und ist keine Wahrscheinlichkeit.',
        },
      },
    ],
    sources: [
      'https://docs.databricks.com/aws/en/ai-search/ai-search',
      'https://docs.databricks.com/aws/en/ai-search/create-ai-search',
      'https://docs.databricks.com/aws/en/ai-search/query-ai-search',
      'https://docs.databricks.com/aws/en/ai-search/best-practices',
    ],
  },
  {
    id: 'rerank',
    w: '0-1g 1-2g 2-3g 3-4g',
    ru: {
      g: 'GenAI',
      t: 'Качество поиска и re-ranking',
      s: 'user 0 0 n вопрос;srv 1 0 g hybrid-поиск;bits 2 0 n кандидаты;srv 2 1 h reranker;file 3 1 g лучшие 3',
      f: [
        'Precision@k: доля полезных среди k найденных. Recall@k: доля найденных среди всех полезных',
        'Databricks советует DCG@10: метрика учитывает и оценку 0–3, и место в списке',
        'Встроенная оценка индекса (Beta) сама пишет вопросы и сравнивает ANN, hybrid и full-text, с reranker и без него',
        'Reranker читает вопрос вместе с текстом кандидата и меняет порядок. Качество растёт примерно на 10%, задержка обычно менее чем на 1 с',
      ],
      e: [
        [
          'Посчитать DCG',
          `оценки результатов по порядку:
A: 3, 2, 0
B: 0, 2, 3`,
          `from math import log2

def dcg(rels):
  return round(sum(
    (2**r - 1) / log2(i + 2)
    for i, r in enumerate(rels)), 2)

dcg([3, 2, 0]), dcg([0, 2, 3])`,
          `A = 8.89
B = 5.39
документы те же, порядок хуже`,
        ],
        [
          'Включить reranker',
          `индекс main.kb.chunks_ix
вопрос: "return a gift without receipt"
нужны 3 лучших чанка`,
          `from databricks.ai_search.reranker import (
    DatabricksReranker)

r = index.similarity_search(
  query_text="return a gift without receipt",
  columns=["chunk_id", "title", "text"],
  query_type="hybrid",
  num_results=3,
  reranker=DatabricksReranker(
    columns_to_rerank=["title", "text"]))`,
          `пример порядка:
без reranker: c-07  c-31  c-19
с reranker:   c-31  c-52  c-07
debug_info: ann_time 29,
            reranker_time 619 (мс)`,
        ],
        [
          'Решение по замерам',
          `пример замеров на 200 вопросах
стратегия       DCG@10  мс
ANN             14.1    30
hybrid          18.9    60
hybrid+rerank   20.8    690`,
          `runs = [("ANN", 14.1, 30),
        ("hybrid", 18.9, 60),
        ("hybrid+rerank", 20.8, 690)]

def best(budget_ms):
  ok = [r for r in runs if r[2] <= budget_ms]
  return max(ok, key=lambda r: r[1])[0]

best(300), best(1500)`,
          `300 мс   -> hybrid
1500 мс  -> hybrid+rerank
сначала бюджет задержки, потом качество`,
        ],
      ],
      z: [
        'Reranker читает только первые 2000 символов. Важную колонку ставьте первой',
        'При сбое reranker ответ приходит без пересортировки и с предупреждением, а не с ошибкой',
        'Низкие оценки у всех стратегий значат, что проблема в данных, а не в поиске',
      ],
    },
    en: {
      g: 'GenAI',
      t: 'Retrieval quality and re-ranking',
      s: 'user 0 0 n question;srv 1 0 g hybrid search;bits 2 0 n candidates;srv 2 1 h reranker;file 3 1 g best 3',
      f: [
        'Precision@k: share of useful items among the k found. Recall@k: share found among all useful items',
        'Databricks recommends DCG@10: it counts both the 0–3 grade and the position in the list',
        'The built-in index evaluation (Beta) writes queries itself and compares ANN, hybrid and full-text, with and without a reranker',
        'The reranker reads the question together with each candidate and reorders them. Quality rises by about 10%, latency usually by less than 1 s',
      ],
      e: [
        [
          'Compute DCG',
          `grades of the results in order:
A: 3, 2, 0
B: 0, 2, 3`,
          `from math import log2

def dcg(rels):
  return round(sum(
    (2**r - 1) / log2(i + 2)
    for i, r in enumerate(rels)), 2)

dcg([3, 2, 0]), dcg([0, 2, 3])`,
          `A = 8.89
B = 5.39
same documents, worse order`,
        ],
        [
          'Turn on the reranker',
          `index main.kb.chunks_ix
question: "return a gift without receipt"
we need the best 3 chunks`,
          `from databricks.ai_search.reranker import (
    DatabricksReranker)

r = index.similarity_search(
  query_text="return a gift without receipt",
  columns=["chunk_id", "title", "text"],
  query_type="hybrid",
  num_results=3,
  reranker=DatabricksReranker(
    columns_to_rerank=["title", "text"]))`,
          `example order:
without reranker: c-07  c-31  c-19
with reranker:    c-31  c-52  c-07
debug_info: ann_time 29,
            reranker_time 619 (ms)`,
        ],
        [
          'Decide from measurements',
          `example measurements, 200 queries
strategy        DCG@10  ms
ANN             14.1    30
hybrid          18.9    60
hybrid+rerank   20.8    690`,
          `runs = [("ANN", 14.1, 30),
        ("hybrid", 18.9, 60),
        ("hybrid+rerank", 20.8, 690)]

def best(budget_ms):
  ok = [r for r in runs if r[2] <= budget_ms]
  return max(ok, key=lambda r: r[1])[0]

best(300), best(1500)`,
          `300 ms   -> hybrid
1500 ms  -> hybrid+rerank
latency budget first, then quality`,
        ],
      ],
      z: [
        'The reranker reads only the first 2000 characters. Put the important column first',
        'If the reranker fails, results come back in the old order with a warning, not an error',
        'Low scores for every strategy point to the data, not to the search',
      ],
    },
    de: {
      g: 'GenAI',
      t: 'Suchqualität und Re-Ranking',
      s: 'user 0 0 n Frage;srv 1 0 g Hybrid-Suche;bits 2 0 n Kandidaten;srv 2 1 h Reranker;file 3 1 g beste 3',
      f: [
        'Precision@k: Anteil nützlicher unter den k Treffern. Recall@k: Anteil gefundener an allen nützlichen',
        'Databricks empfiehlt DCG@10: Die Metrik zählt Note 0–3 und Listenplatz',
        'Die eingebaute Index-Bewertung (Beta) erzeugt Fragen selbst und vergleicht ANN, Hybrid und Full-Text, mit und ohne Reranker',
        'Der Reranker liest Frage und Kandidat zusammen und sortiert neu. Qualität steigt um etwa 10 %, Latenz meist um unter 1 s',
      ],
      e: [
        [
          'DCG berechnen',
          `Noten der Treffer der Reihe nach:
A: 3, 2, 0
B: 0, 2, 3`,
          `from math import log2

def dcg(rels):
  return round(sum(
    (2**r - 1) / log2(i + 2)
    for i, r in enumerate(rels)), 2)

dcg([3, 2, 0]), dcg([0, 2, 3])`,
          `A = 8.89
B = 5.39
gleiche Dokumente, schlechtere Reihenfolge`,
        ],
        [
          'Reranker einschalten',
          `Index main.kb.chunks_ix
Frage: "return a gift without receipt"
gesucht sind die besten 3 Chunks`,
          `from databricks.ai_search.reranker import (
    DatabricksReranker)

r = index.similarity_search(
  query_text="return a gift without receipt",
  columns=["chunk_id", "title", "text"],
  query_type="hybrid",
  num_results=3,
  reranker=DatabricksReranker(
    columns_to_rerank=["title", "text"]))`,
          `Beispiel-Reihenfolge:
ohne Reranker: c-07  c-31  c-19
mit Reranker:  c-31  c-52  c-07
debug_info: ann_time 29,
            reranker_time 619 (ms)`,
        ],
        [
          'Nach Messwerten entscheiden',
          `Beispielmessung mit 200 Fragen
Strategie       DCG@10  ms
ANN             14.1    30
hybrid          18.9    60
hybrid+rerank   20.8    690`,
          `runs = [("ANN", 14.1, 30),
        ("hybrid", 18.9, 60),
        ("hybrid+rerank", 20.8, 690)]

def best(budget_ms):
  ok = [r for r in runs if r[2] <= budget_ms]
  return max(ok, key=lambda r: r[1])[0]

best(300), best(1500)`,
          `300 ms   -> hybrid
1500 ms  -> hybrid+rerank
erst Latenzbudget, dann Qualität`,
        ],
      ],
      z: [
        'Der Reranker liest nur die ersten 2000 Zeichen. Wichtige Spalte zuerst',
        'Fällt der Reranker aus, kommt die alte Reihenfolge mit Warnung statt eines Fehlers',
        'Schlechte Werte bei allen Strategien deuten auf die Daten, nicht auf die Suche',
      ],
    },
    quiz: [
      {
        topic: 'GenAI',
        level: 1,
        q: {
          ru: 'Поиск вернул 5 чанков, полезны 2 из них. Всего в базе 4 полезных чанка. Что верно?',
          en: 'Search returned 5 chunks, 2 of them useful. The base holds 4 useful chunks in total. What is true?',
          de: 'Die Suche liefert 5 Chunks, 2 davon nützlich. Insgesamt gibt es 4 nützliche Chunks. Was stimmt?',
        },
        code: null,
        options: [
          {
            t: { ru: 'Precision@5 = 0.4', en: 'Precision@5 = 0.4', de: 'Precision@5 = 0.4' },
            ok: true,
            why: { ru: '2 полезных из 5 найденных.', en: '2 useful out of 5 found.', de: '2 nützliche von 5 Treffern.' },
          },
          {
            t: { ru: 'Precision@5 = 0.5', en: 'Precision@5 = 0.5', de: 'Precision@5 = 0.5' },
            ok: false,
            why: { ru: '0.5 это recall: 2 из 4.', en: '0.5 is recall: 2 out of 4.', de: '0.5 ist der Recall: 2 von 4.' },
          },
          {
            t: { ru: 'Recall@5 = 0.4', en: 'Recall@5 = 0.4', de: 'Recall@5 = 0.4' },
            ok: false,
            why: { ru: '0.4 это precision: 2 из 5.', en: '0.4 is precision: 2 out of 5.', de: '0.4 ist die Precision: 2 von 5.' },
          },
          {
            t: { ru: 'Recall@5 = 0.5', en: 'Recall@5 = 0.5', de: 'Recall@5 = 0.5' },
            ok: true,
            why: { ru: 'Найдено 2 из 4 полезных.', en: '2 of the 4 useful ones were found.', de: '2 von 4 nützlichen wurden gefunden.' },
          },
        ],
        sum: {
          ru: 'Precision делим на число найденных, recall на число всех полезных.',
          en: 'Divide by the number found for precision, by all useful items for recall.',
          de: 'Precision teilt durch die Treffer, Recall durch alle nützlichen.',
        },
      },
      {
        topic: 'GenAI',
        level: 2,
        q: {
          ru: 'Включён такой reranker. В legal_header всегда 3000 символов. Качество не изменилось. Что верно?',
          en: 'This reranker is on. legal_header always holds 3000 characters. Quality did not change. What is true?',
          de: 'Dieser Reranker ist aktiv. legal_header hat immer 3000 Zeichen. Die Qualität blieb gleich. Was stimmt?',
        },
        code: `DatabricksReranker(columns_to_rerank=
  ["legal_header", "text"])`,
        options: [
          {
            t: { ru: 'До колонки text reranker не доходит', en: 'The reranker never gets to the text column', de: 'Der Reranker erreicht die Spalte text nicht' },
            ok: true,
            why: {
              ru: 'Читаются первые 2000 символов, их занял legal_header.',
              en: 'It reads the first 2000 characters, all taken by legal_header.',
              de: 'Gelesen werden 2000 Zeichen, die belegt legal_header.',
            },
          },
          {
            t: { ru: 'Колонку text надо поставить первой', en: 'The text column should be placed first', de: 'Die Spalte text gehört an die erste Stelle' },
            ok: true,
            why: { ru: 'Порядок колонок в списке важен.', en: 'The order of columns in the list matters.', de: 'Die Reihenfolge der Spalten zählt.' },
          },
          {
            t: { ru: 'Надо увеличить num_results до 100', en: 'num_results should be raised to 100', de: 'num_results sollte auf 100 steigen' },
            ok: false,
            why: {
              ru: 'Reranker по-прежнему увидит только шапку.',
              en: 'The reranker would still see only the header.',
              de: 'Der Reranker sähe weiter nur den Kopftext.',
            },
          },
          {
            t: { ru: 'Reranker не работает с hybrid-поиском', en: 'The reranker does not work with hybrid search', de: 'Der Reranker geht nicht mit Hybrid-Suche' },
            ok: false,
            why: { ru: 'Он работает поверх любого типа поиска.', en: 'It works on top of any query type.', de: 'Er arbeitet über jeder Sucheart.' },
          },
        ],
        sum: {
          ru: 'Reranker видит начало текста. Туда ставят самое важное.',
          en: 'The reranker sees the start of the text. Put what matters there.',
          de: 'Der Reranker sieht den Textanfang. Dorthin gehört das Wichtigste.',
        },
      },
      {
        topic: 'GenAI',
        level: 2,
        q: {
          ru: 'В оценке индекса full-text заметно лучше ANN. Какие выводы верны?',
          en: 'In the index evaluation full-text clearly beats ANN. Which conclusions hold?',
          de: 'In der Index-Bewertung schlägt Full-Text ANN deutlich. Welche Schlüsse stimmen?',
        },
        code: null,
        options: [
          {
            t: {
              ru: 'Embedding-модель плохо знает слова этой области',
              en: 'The embedding model does not know the terms of this domain',
              de: 'Das Embedding-Modell kennt die Begriffe der Domäne schlecht',
            },
            ok: true,
            why: {
              ru: 'Так бывает с кодами, артикулами и жаргоном.',
              en: 'This happens with codes, part numbers and jargon.',
              de: 'Typisch bei Codes, Artikelnummern und Fachjargon.',
            },
          },
          {
            t: {
              ru: 'Стоит сравнить hybrid и другую embedding-модель',
              en: 'It is worth comparing hybrid and another embedding model',
              de: 'Hybrid und ein anderes Embedding-Modell sind einen Test wert',
            },
            ok: true,
            why: { ru: 'Оба шага проверяются той же оценкой.', en: 'The same evaluation can test both.', de: 'Beides prüft dieselbe Bewertung.' },
          },
          {
            t: {
              ru: 'Надо взять LLM побольше для ответа пользователю',
              en: 'A larger LLM is needed for the answer to the user',
              de: 'Für die Antwort braucht es ein größeres LLM',
            },
            ok: false,
            why: {
              ru: 'LLM не исправит чанки, которых нет в контексте.',
              en: 'An LLM cannot fix chunks missing from its context.',
              de: 'Ein LLM ersetzt keine fehlenden Chunks im Kontext.',
            },
          },
          {
            t: {
              ru: 'Индекс повреждён, и его нужно создать заново',
              en: 'The index is corrupt and has to be created again',
              de: 'Der Index ist defekt und muss neu angelegt werden',
            },
            ok: false,
            why: {
              ru: 'Разница стратегий не говорит о поломке.',
              en: 'A gap between strategies is not a sign of damage.',
              de: 'Ein Abstand der Strategien bedeutet keinen Defekt.',
            },
          },
        ],
        sum: {
          ru: 'Разрыв между стратегиями показывает, что именно чинить.',
          en: 'The gap between strategies shows what to fix.',
          de: 'Der Abstand zwischen den Strategien zeigt, was zu tun ist.',
        },
      },
      {
        topic: 'GenAI',
        level: 3,
        q: {
          ru: 'Команда хочет добавить reranker. Какие ожидания верны?',
          en: 'A team wants to add a reranker. Which expectations are right?',
          de: 'Ein Team will einen Reranker einsetzen. Welche Erwartungen stimmen?',
        },
        code: null,
        options: [
          {
            t: {
              ru: 'Он укладывается в общий бюджет ответа 100 мс',
              en: 'It fits into a total response budget of 100 ms',
              de: 'Er passt in ein Antwortbudget von insgesamt 100 ms',
            },
            ok: false,
            why: {
              ru: 'В примере из документации сам reranker занял 619 мс.',
              en: 'In the documentation example the reranker alone took 619 ms.',
              de: 'Im Beispiel der Doku braucht allein der Reranker 619 ms.',
            },
          },
          {
            t: {
              ru: 'Он пересчитает векторы и запишет их в индекс',
              en: 'It recomputes the vectors and writes them to the index',
              de: 'Er berechnet Vektoren neu und schreibt sie in den Index',
            },
            ok: false,
            why: {
              ru: 'Он меняет только порядок в ответе на запрос.',
              en: 'It only changes the order within one response.',
              de: 'Er ändert nur die Reihenfolge einer Antwort.',
            },
          },
          {
            t: {
              ru: 'При его сбое запрос к индексу вернёт ошибку',
              en: 'If it fails, the query to the index returns an error',
              de: 'Fällt er aus, liefert die Indexabfrage einen Fehler',
            },
            ok: false,
            why: {
              ru: 'Вернутся исходные результаты и предупреждение.',
              en: 'You get the original results and a warning.',
              de: 'Es kommen die ursprünglichen Treffer mit Warnung.',
            },
          },
          {
            t: {
              ru: 'Он найдёт документы, которых нет в индексе',
              en: 'It finds documents that are missing from the index',
              de: 'Er findet Dokumente, die im Index gar nicht stehen',
            },
            ok: false,
            why: {
              ru: 'Он сортирует только найденных кандидатов.',
              en: 'It only sorts the candidates already found.',
              de: 'Er sortiert nur bereits gefundene Kandidaten.',
            },
          },
        ],
        sum: {
          ru: 'Неверны все четыре. Reranker улучшает порядок ценой задержки.',
          en: 'None is right. A reranker improves order at the cost of latency.',
          de: 'Keine stimmt. Ein Reranker verbessert die Reihenfolge und kostet Latenz.',
        },
      },
    ],
    sources: [
      'https://docs.databricks.com/aws/en/ai-search/retrieval-quality-eval',
      'https://docs.databricks.com/aws/en/ai-search/query-ai-search',
      'https://docs.databricks.com/aws/en/ai-search/best-practices',
    ],
  },
  {
    id: 'prompts',
    w: '0-1g 1-2g 2-3g 3-4h',
    ru: {
      g: 'GenAI',
      t: 'Промпты, guardrails и выбор модели',
      s: 'log 0 0 n Prompt Registry;gate 1 0 h проверка входа;srv 2 0 g LLM;gate 3 0 h проверка выхода;user 3 1 n ответ',
      f: [
        'Prompt Registry (Beta) хранит промпты в Unity Catalog. Версия неизменна, alias переносится: так делают выпуск и откат без деплоя',
        'Structured outputs: <code>response_format</code> с JSON Schema задаёт поля и типы ответа',
        'Встроенные guardrails (Beta): unsafe content, jailbreak, hallucination и sensitive data. Режим Log только пишет решение, Enforce блокирует',
        'Pay-per-token для старта, provisioned throughput для гарантий скорости, <code>ai_query</code> для batch',
      ],
      e: [
        [
          'Версия промпта и alias',
          `приложение читает alias production
новая версия текста без деплоя`,
          `import mlflow
name = "main.kb.support_prompt"
p = mlflow.genai.register_prompt(
  name=name,
  template="Answer in {{lang}}: {{question}}",
  commit_message="add language")
mlflow.genai.set_prompt_alias(
  name=name, alias="production",
  version=p.version)
cur = mlflow.genai.load_prompt(
  "prompts:/" + name + "@production")
cur.format(lang="German", question="Returns?")`,
          '"Answer in German: Returns?"',
        ],
        [
          'Ответ строго по схеме',
          `"Order 77 arrived broken, I want
my money back"
нужны поля order_id и intent`,
          `schema = {"type": "object", "properties": {
  "order_id": {"type": "integer"},
  "intent": {"type": "string",
    "enum": ["refund", "status", "other"]}},
  "required": ["order_id", "intent"]}
r = client.chat.completions.create(
  model="databricks-gpt-oss-20b",
  messages=[{"role": "user",
             "content": mail}],
  response_format={"type": "json_schema",
    "json_schema": {"name": "ticket",
      "schema": schema, "strict": True}})`,
          `пример:
{"order_id": 77, "intent": "refund"}`,
        ],
        [
          'Guardrail на model service',
          `main.ai.support_chat: чат поддержки
цель: блокировать jailbreak
до вызова модели`,
          `POST /api/2.1/unity-catalog/policies
{"name": "no_jailbreak",
 "on_securable_type": "MODEL_SERVICE",
 "on_securable_fullname":
   "main.ai.support_chat",
 "for_securable_type": "MODEL_SERVICE",
 "policy_type": "POLICY_TYPE_SERVICE",
 "to_principals": ["account users"],
 "service": {
   "builtin": {"llm_judge": {
     "guardrail": "JAILBREAK",
     "model_service_name":
       "model-services/system.ai.gpt-5-2"}},
   "phases": ["PRE_CALL"],
   "mode": "ENFORCE", "rank": 1}}`,
          `обычный вопрос   -> ответ модели
попытка обхода   -> HTTP 200, в тексте
  имя политики, модель не вызвана
сработает примерно через минуту`,
        ],
      ],
      z: [
        'Блокировка в чате приходит как HTTP 200. Проверяйте <code>databricks_service_policy</code>, а не код ответа',
        'Structured outputs не проверяют <code>maxLength</code> и не принимают <code>pattern</code> и <code>anyOf</code>',
        '<code>ai_query</code> к <code>system.ai</code> обходит guardrails, rate limits и fallbacks',
      ],
    },
    en: {
      g: 'GenAI',
      t: 'Prompts, guardrails and model choice',
      s: 'log 0 0 n Prompt Registry;gate 1 0 h input check;srv 2 0 g LLM;gate 3 0 h output check;user 3 1 n answer',
      f: [
        'Prompt Registry (Beta) keeps prompts in Unity Catalog. A version is immutable, an alias moves: that is how you release and roll back without a deploy',
        'Structured outputs: <code>response_format</code> with a JSON Schema fixes the fields and types of the answer',
        'Built-in guardrails (Beta): unsafe content, jailbreak, hallucination and sensitive data. Log mode only records the decision, Enforce blocks',
        'Pay-per-token to start, provisioned throughput for performance guarantees, <code>ai_query</code> for batch',
      ],
      e: [
        [
          'Prompt version and alias',
          `the app reads the alias production
new wording without a deploy`,
          `import mlflow
name = "main.kb.support_prompt"
p = mlflow.genai.register_prompt(
  name=name,
  template="Answer in {{lang}}: {{question}}",
  commit_message="add language")
mlflow.genai.set_prompt_alias(
  name=name, alias="production",
  version=p.version)
cur = mlflow.genai.load_prompt(
  "prompts:/" + name + "@production")
cur.format(lang="German", question="Returns?")`,
          '"Answer in German: Returns?"',
        ],
        [
          'An answer that follows a schema',
          `"Order 77 arrived broken, I want
my money back"
needed fields: order_id and intent`,
          `schema = {"type": "object", "properties": {
  "order_id": {"type": "integer"},
  "intent": {"type": "string",
    "enum": ["refund", "status", "other"]}},
  "required": ["order_id", "intent"]}
r = client.chat.completions.create(
  model="databricks-gpt-oss-20b",
  messages=[{"role": "user",
             "content": mail}],
  response_format={"type": "json_schema",
    "json_schema": {"name": "ticket",
      "schema": schema, "strict": True}})`,
          `example:
{"order_id": 77, "intent": "refund"}`,
        ],
        [
          'A guardrail on a model service',
          `main.ai.support_chat: support chat
goal: block jailbreak attempts
before the model is called`,
          `POST /api/2.1/unity-catalog/policies
{"name": "no_jailbreak",
 "on_securable_type": "MODEL_SERVICE",
 "on_securable_fullname":
   "main.ai.support_chat",
 "for_securable_type": "MODEL_SERVICE",
 "policy_type": "POLICY_TYPE_SERVICE",
 "to_principals": ["account users"],
 "service": {
   "builtin": {"llm_judge": {
     "guardrail": "JAILBREAK",
     "model_service_name":
       "model-services/system.ai.gpt-5-2"}},
   "phases": ["PRE_CALL"],
   "mode": "ENFORCE", "rank": 1}}`,
          `normal question  -> model answer
jailbreak        -> HTTP 200, the text
  names the policy, model not called
takes effect after about a minute`,
        ],
      ],
      z: [
        'A block in a chat API comes back as HTTP 200. Check <code>databricks_service_policy</code>, not the status code',
        'Structured outputs do not enforce <code>maxLength</code> and do not accept <code>pattern</code> or <code>anyOf</code>',
        '<code>ai_query</code> on <code>system.ai</code> models skips guardrails, rate limits and fallbacks',
      ],
    },
    de: {
      g: 'GenAI',
      t: 'Prompts, Guardrails und Modellwahl',
      s: 'log 0 0 n Prompt Registry;gate 1 0 h Eingangsprüfung;srv 2 0 g LLM;gate 3 0 h Ausgangsprüfung;user 3 1 n Antwort',
      f: [
        'Prompt Registry (Beta) speichert Prompts in Unity Catalog. Versionen sind unveränderlich, ein Alias wandert: Release und Rollback ohne Deployment',
        'Structured Outputs: <code>response_format</code> mit JSON Schema legt Felder und Typen der Antwort fest',
        'Eingebaute Guardrails (Beta): Unsafe Content, Jailbreak, Hallucination und Sensitive Data. Log protokolliert nur, Enforce blockiert',
        'Pay-per-token zum Start, Provisioned Throughput für Leistungsgarantien, <code>ai_query</code> für Batch',
      ],
      e: [
        [
          'Prompt-Version und Alias',
          `die App liest den Alias production
neuer Text ohne Deployment`,
          `import mlflow
name = "main.kb.support_prompt"
p = mlflow.genai.register_prompt(
  name=name,
  template="Answer in {{lang}}: {{question}}",
  commit_message="add language")
mlflow.genai.set_prompt_alias(
  name=name, alias="production",
  version=p.version)
cur = mlflow.genai.load_prompt(
  "prompts:/" + name + "@production")
cur.format(lang="German", question="Returns?")`,
          '"Answer in German: Returns?"',
        ],
        [
          'Antwort nach Schema',
          `"Order 77 arrived broken, I want
my money back"
gesuchte Felder: order_id und intent`,
          `schema = {"type": "object", "properties": {
  "order_id": {"type": "integer"},
  "intent": {"type": "string",
    "enum": ["refund", "status", "other"]}},
  "required": ["order_id", "intent"]}
r = client.chat.completions.create(
  model="databricks-gpt-oss-20b",
  messages=[{"role": "user",
             "content": mail}],
  response_format={"type": "json_schema",
    "json_schema": {"name": "ticket",
      "schema": schema, "strict": True}})`,
          `Beispiel:
{"order_id": 77, "intent": "refund"}`,
        ],
        [
          'Guardrail auf einem Model Service',
          `main.ai.support_chat: Support-Chat
Ziel: Jailbreaks blockieren,
bevor das Modell läuft`,
          `POST /api/2.1/unity-catalog/policies
{"name": "no_jailbreak",
 "on_securable_type": "MODEL_SERVICE",
 "on_securable_fullname":
   "main.ai.support_chat",
 "for_securable_type": "MODEL_SERVICE",
 "policy_type": "POLICY_TYPE_SERVICE",
 "to_principals": ["account users"],
 "service": {
   "builtin": {"llm_judge": {
     "guardrail": "JAILBREAK",
     "model_service_name":
       "model-services/system.ai.gpt-5-2"}},
   "phases": ["PRE_CALL"],
   "mode": "ENFORCE", "rank": 1}}`,
          `normale Frage    -> Modellantwort
Jailbreak        -> HTTP 200, der Text
  nennt die Policy, Modell nicht gerufen
wirkt nach etwa einer Minute`,
        ],
      ],
      z: [
        'Eine Blockade in der Chat-API kommt als HTTP 200. Prüfen Sie <code>databricks_service_policy</code>, nicht den Statuscode',
        'Structured Outputs erzwingen kein <code>maxLength</code> und akzeptieren weder <code>pattern</code> noch <code>anyOf</code>',
        '<code>ai_query</code> auf <code>system.ai</code> umgeht Guardrails, Rate Limits und Fallbacks',
      ],
    },
    quiz: [
      {
        topic: 'GenAI',
        level: 1,
        q: {
          ru: 'После смены промпта ответы стали хуже. Приложение читает prompts:/main.kb.support_prompt@production. Как откатиться?',
          en: 'Answers got worse after a prompt change. The app reads prompts:/main.kb.support_prompt@production. How do you roll back?',
          de: 'Nach einer Prompt-Änderung sind Antworten schlechter. Die App liest prompts:/main.kb.support_prompt@production. Wie geht der Rollback?',
        },
        code: null,
        options: [
          {
            t: {
              ru: 'Перенести alias production на прежнюю версию',
              en: 'Move the alias production to the previous version',
              de: 'Den Alias production auf die vorige Version setzen',
            },
            ok: true,
            why: { ru: 'Приложение получит старый текст.', en: 'The app gets the old text.', de: 'Die App bekommt den alten Text.' },
          },
          {
            t: {
              ru: 'Исправить текст прямо в текущей версии промпта',
              en: 'Edit the text directly in the current prompt version',
              de: 'Den Text direkt in der aktuellen Version ändern',
            },
            ok: false,
            why: {
              ru: 'Версии неизменны. Правка создаёт новую версию.',
              en: 'Versions are immutable. An edit creates a new one.',
              de: 'Versionen sind unveränderlich. Eine Änderung erzeugt eine neue.',
            },
          },
          {
            t: {
              ru: 'Собрать и развернуть приложение с новым текстом',
              en: 'Rebuild and redeploy the app with the new text',
              de: 'Die App mit neuem Text bauen und deployen',
            },
            ok: false,
            why: { ru: 'При загрузке по alias деплой не нужен.', en: 'Loading by alias needs no deploy.', de: 'Beim Laden per Alias ist kein Deployment nötig.' },
          },
          {
            t: {
              ru: 'Удалить промпт из реестра и создать его снова',
              en: 'Delete the prompt from the registry and recreate it',
              de: 'Den Prompt im Registry löschen und neu anlegen',
            },
            ok: false,
            why: {
              ru: 'Пропадёт история версий, а приложение останется без промпта.',
              en: 'You lose the history and the app loses its prompt.',
              de: 'Die Historie geht verloren und der App fehlt der Prompt.',
            },
          },
        ],
        sum: {
          ru: 'Alias отделяет выпуск промпта от выпуска кода.',
          en: 'An alias separates the prompt release from the code release.',
          de: 'Ein Alias trennt das Prompt-Release vom Code-Release.',
        },
      },
      {
        topic: 'GenAI',
        level: 2,
        q: {
          ru: 'В схеме response_format указаны тип, enum и maxLength: 200, strict: true. Что верно?',
          en: 'The response_format schema has a type, an enum and maxLength: 200, with strict: true. What is true?',
          de: 'Das Schema in response_format hat Typ, enum und maxLength: 200, dazu strict: true. Was stimmt?',
        },
        code: null,
        options: [
          {
            t: {
              ru: 'Состав полей и их типы будут соответствовать схеме',
              en: 'The set of fields and their types will follow the schema',
              de: 'Felder und ihre Typen entsprechen dem Schema',
            },
            ok: true,
            why: { ru: 'Для этого structured outputs и нужны.', en: 'That is the purpose of structured outputs.', de: 'Genau dafür gibt es Structured Outputs.' },
          },
          {
            t: {
              ru: 'Ответ длиннее 200 символов будет отклонён сервисом',
              en: 'The service rejects a value longer than 200 characters',
              de: 'Der Dienst lehnt Werte über 200 Zeichen ab',
            },
            ok: false,
            why: { ru: 'Ограничения длины не применяются.', en: 'Length limits are not enforced.', de: 'Längenlimits werden nicht durchgesetzt.' },
          },
          {
            t: {
              ru: 'Длину и смысл значений надо проверить в своём коде',
              en: 'Length and meaning of values must be checked in your code',
              de: 'Länge und Sinn der Werte prüft der eigene Code',
            },
            ok: true,
            why: {
              ru: 'Верный тип не гарантирует верное значение.',
              en: 'A valid type does not guarantee a correct value.',
              de: 'Ein gültiger Typ garantiert keinen richtigen Wert.',
            },
          },
          {
            t: {
              ru: 'Формат номера заказа можно задать через pattern',
              en: 'The format of the order number can be set with pattern',
              de: 'Das Format der Bestellnummer geht über pattern',
            },
            ok: false,
            why: { ru: 'Ключ pattern не поддерживается.', en: 'The pattern keyword is not supported.', de: 'Das Schlüsselwort pattern wird nicht unterstützt.' },
          },
        ],
        sum: {
          ru: 'Схема держит форму. Содержание проверяют отдельно.',
          en: 'The schema holds the shape. Content is checked separately.',
          de: 'Das Schema sichert die Form. Den Inhalt prüft man getrennt.',
        },
      },
      {
        topic: 'GenAI',
        level: 3,
        q: {
          ru: 'Для чата поддержки настраивают встроенные guardrails. Что верно?',
          en: 'Built-in guardrails are being set up for a support chat. What is true?',
          de: 'Für einen Support-Chat werden eingebaute Guardrails eingerichtet. Was stimmt?',
        },
        code: null,
        options: [
          {
            t: {
              ru: 'Проверку hallucination ставят на вход модели',
              en: 'The hallucination check is placed on the model input',
              de: 'Die Prüfung auf Hallucination liegt am Modelleingang',
            },
            ok: false,
            why: {
              ru: 'Она оценивает ответ, поэтому работает только на выходе.',
              en: 'It judges the answer, so it runs only on output.',
              de: 'Sie bewertet die Antwort, läuft also nur am Ausgang.',
            },
          },
          {
            t: {
              ru: 'Проверку jailbreak для модели ставят на вход',
              en: 'The jailbreak check for a model is placed on the input',
              de: 'Die Jailbreak-Prüfung für ein Modell liegt am Eingang',
            },
            ok: true,
            why: {
              ru: 'Атаку останавливают до вызова модели.',
              en: 'The attack is stopped before the model runs.',
              de: 'Der Angriff wird vor dem Modellaufruf gestoppt.',
            },
          },
          {
            t: {
              ru: 'Политику разумно сначала включить в режиме Log',
              en: 'It is sensible to start the policy in Log mode',
              de: 'Es ist sinnvoll, die Policy zuerst im Modus Log zu starten',
            },
            ok: true,
            why: {
              ru: 'Видны ложные срабатывания, а пользователи не заблокированы.',
              en: 'You see false positives without blocking users.',
              de: 'Fehlalarme werden sichtbar, ohne Nutzer zu blockieren.',
            },
          },
          {
            t: {
              ru: 'Sensitive data находят по шаблонам, без LLM-судьи',
              en: 'Sensitive data is found by patterns, without an LLM judge',
              de: 'Sensitive Data wird über Muster gefunden, ohne LLM-Judge',
            },
            ok: true,
            why: {
              ru: 'Проверка детерминированная: шаблоны и контрольные суммы.',
              en: 'The check is deterministic: patterns and checksums.',
              de: 'Die Prüfung ist deterministisch: Muster und Prüfsummen.',
            },
          },
        ],
        sum: {
          ru: 'У каждого guardrail своя фаза. Начинайте с Log, потом Enforce.',
          en: 'Each guardrail has its phase. Start with Log, then Enforce.',
          de: 'Jeder Guardrail hat seine Phase. Erst Log, dann Enforce.',
        },
      },
      {
        topic: 'GenAI',
        level: 2,
        q: {
          ru: 'Раз в ночь надо классифицировать 5 млн отзывов моделью из system.ai. Что подходит?',
          en: 'Every night 5M reviews must be classified with a system.ai model. What fits?',
          de: 'Jede Nacht sind 5 Mio. Bewertungen mit einem system.ai-Modell zu klassifizieren. Was passt?',
        },
        code: null,
        options: [
          {
            t: {
              ru: 'Один запрос ai_query по всей таблице с отзывами',
              en: 'One ai_query statement over the whole review table',
              de: 'Eine ai_query-Abfrage über die ganze Bewertungstabelle',
            },
            ok: true,
            why: {
              ru: 'Параллельность и повторы функция берёт на себя.',
              en: 'The function handles parallelism and retries.',
              de: 'Parallelität und Wiederholungen übernimmt die Funktion.',
            },
          },
          {
            t: {
              ru: 'failOnError => false, чтобы сбой строки не сорвал job',
              en: 'failOnError => false, so one bad row does not stop the job',
              de: 'failOnError => false, damit eine Zeile den Job nicht stoppt',
            },
            ok: true,
            why: {
              ru: 'Ошибка останется в строке, остальное сохранится.',
              en: 'The error stays in its row, the rest is kept.',
              de: 'Der Fehler bleibt in der Zeile, der Rest wird gespeichert.',
            },
          },
          {
            t: {
              ru: 'Ручное деление таблицы на пакеты по 1000 строк',
              en: 'Manual splitting of the table into batches of 1000 rows',
              de: 'Manuelles Teilen der Tabelle in Pakete zu 1000 Zeilen',
            },
            ok: false,
            why: {
              ru: 'Мелкие пакеты могут снизить пропускную способность.',
              en: 'Small batches can reduce throughput.',
              de: 'Kleine Pakete können den Durchsatz senken.',
            },
          },
          {
            t: {
              ru: 'Rate limits шлюза как защита расходов этого запроса',
              en: 'Gateway rate limits as cost protection for this query',
              de: 'Rate Limits des Gateways als Kostenschutz der Abfrage',
            },
            ok: false,
            why: {
              ru: 'К ai_query они не применяются. Для расходов есть бюджеты.',
              en: 'They do not apply to ai_query. Use budgets for cost.',
              de: 'Für ai_query gelten sie nicht. Für Kosten gibt es Budgets.',
            },
          },
        ],
        sum: {
          ru: 'Batch: ai_query целиком, failOnError false, контроль через бюджет.',
          en: 'Batch: ai_query in one go, failOnError false, control by budget.',
          de: 'Batch: ai_query am Stück, failOnError false, Kontrolle per Budget.',
        },
      },
    ],
    sources: [
      'https://docs.databricks.com/aws/en/mlflow3/genai/prompt-version-mgmt/prompt-registry/',
      'https://docs.databricks.com/aws/en/mlflow3/genai/prompt-version-mgmt/prompt-registry/use-prompts-in-deployed-apps',
      'https://docs.databricks.com/aws/en/machine-learning/model-serving/structured-outputs',
      'https://docs.databricks.com/aws/en/data-governance/unity-catalog/service-policies/',
      'https://docs.databricks.com/aws/en/data-governance/unity-catalog/service-policies/built-in-guardrails',
      'https://docs.databricks.com/aws/en/large-language-models/ai-query',
      'https://docs.databricks.com/aws/en/machine-learning/foundation-model-apis/',
    ],
  },
  {
    id: 'agents',
    w: '0-1g 1-2g 1-3g 1-4h',
    ru: {
      g: 'GenAI',
      t: 'Агенты, tools и MCP',
      s: 'user 0 1 n вопрос;srv 1 1 g агент + LLM;bits 2 0 n UC function;bits 2 1 n AI Search;gate 2 2 h MCP service',
      f: [
        'Агент это LLM в цикле: модель выбирает tool, код его выполняет, результат идёт обратно в контекст',
        'Tool выбирают по описанию. <code>COMMENT</code> функции Unity Catalog и её параметров это подсказка для модели',
        'Три пути к MCP: готовые службы Databricks (<code>system.ai</code>), внешний сервер как MCP service, свой сервер на Databricks Apps',
        'Session хранит один диалог. Memory хранит факты между диалогами. Оба хранилища (Beta) работают на Lakebase',
      ],
      e: [
        [
          'SQL-функция как tool',
          `main.sales.orders
id  status
77  shipped
вопрос: "Where is order 77?"`,
          `CREATE OR REPLACE FUNCTION
  main.tools.order_status(
    p_id BIGINT COMMENT 'Order number')
RETURNS STRING
COMMENT 'Returns the current status of one
order. Use it for delivery questions.'
RETURN SELECT max(status)
  FROM main.sales.orders WHERE id = p_id;

SELECT main.tools.order_status(77);`,
          'shipped',
        ],
        [
          'Агент с двумя tools',
          `tool 1: функция order_status
tool 2: поиск по правилам возврата
вопрос: "Can I return order 77?"`,
          `from databricks_langchain import (
  ChatDatabricks, UCFunctionToolkit,
  VectorSearchRetrieverTool)
from langgraph.prebuilt import (
  create_react_agent)
fn = UCFunctionToolkit(function_names=[
  "main.tools.order_status"]).tools
docs = VectorSearchRetrieverTool(
  index_name="main.kb.chunks_ix",
  tool_name="returns_policy",
  tool_description="Rules for returns.")
agent = create_react_agent(
  ChatDatabricks(
    endpoint="databricks-claude-sonnet-4-5"),
  tools=fn + [docs])
out = agent.invoke({"messages": [{
  "role": "user",
  "content": "Can I return order 77?"}]})`,
          `пример хода:
1 order_status(77)  -> shipped
2 returns_policy    -> free within 30 days
3 ответ со ссылкой на правило`,
        ],
        [
          'MCP service через шлюз',
          `внешний MCP зарегистрирован как
main.tools.tickets
агенту нужны только операции чтения`,
          `from databricks.sdk import WorkspaceClient
from databricks_mcp import (
  DatabricksMCPClient)
w = WorkspaceClient()
url = (w.config.host +
  "/ai-gateway/mcp-services/"
  "main.tools.tickets")
mcp = DatabricksMCPClient(
  server_url=url, workspace_client=w)
[t.name for t in mcp.list_tools()]`,
          `пример, в службе выбран префикс get_*:
['get_ticket', 'get_comments']
delete_ticket агент не видит`,
        ],
      ],
      z: [
        'Похожие описания tools путают модель. Объедините tools или разведите описания',
        'Старые адреса <code>/api/2.0/mcp/…</code> идут мимо Unity Gateway: без политик и прав на уровне MCP',
        '<code>actor_id</code> для памяти берите из входа пользователя, а не из текста модели',
      ],
    },
    en: {
      g: 'GenAI',
      t: 'Agents, tools and MCP',
      s: 'user 0 1 n question;srv 1 1 g agent + LLM;bits 2 0 n UC function;bits 2 1 n AI Search;gate 2 2 h MCP service',
      f: [
        'An agent is an LLM in a loop: the model picks a tool, code runs it, the result returns to the context',
        'A tool is chosen by its description. The <code>COMMENT</code> of a Unity Catalog function and its parameters guides the model',
        'Three ways to MCP: ready Databricks services (<code>system.ai</code>), an external server as an MCP service, your own server on Databricks Apps',
        'A session holds one conversation. Memory holds facts across conversations. Both stores (Beta) run on Lakebase',
      ],
      e: [
        [
          'A SQL function as a tool',
          `main.sales.orders
id  status
77  shipped
question: "Where is order 77?"`,
          `CREATE OR REPLACE FUNCTION
  main.tools.order_status(
    p_id BIGINT COMMENT 'Order number')
RETURNS STRING
COMMENT 'Returns the current status of one
order. Use it for delivery questions.'
RETURN SELECT max(status)
  FROM main.sales.orders WHERE id = p_id;

SELECT main.tools.order_status(77);`,
          'shipped',
        ],
        [
          'An agent with two tools',
          `tool 1: function order_status
tool 2: search in the returns policy
question: "Can I return order 77?"`,
          `from databricks_langchain import (
  ChatDatabricks, UCFunctionToolkit,
  VectorSearchRetrieverTool)
from langgraph.prebuilt import (
  create_react_agent)
fn = UCFunctionToolkit(function_names=[
  "main.tools.order_status"]).tools
docs = VectorSearchRetrieverTool(
  index_name="main.kb.chunks_ix",
  tool_name="returns_policy",
  tool_description="Rules for returns.")
agent = create_react_agent(
  ChatDatabricks(
    endpoint="databricks-claude-sonnet-4-5"),
  tools=fn + [docs])
out = agent.invoke({"messages": [{
  "role": "user",
  "content": "Can I return order 77?"}]})`,
          `example run:
1 order_status(77)  -> shipped
2 returns_policy    -> free within 30 days
3 answer that cites the rule`,
        ],
        [
          'An MCP service through the gateway',
          `an external MCP is registered as
main.tools.tickets
the agent needs read operations only`,
          `from databricks.sdk import WorkspaceClient
from databricks_mcp import (
  DatabricksMCPClient)
w = WorkspaceClient()
url = (w.config.host +
  "/ai-gateway/mcp-services/"
  "main.tools.tickets")
mcp = DatabricksMCPClient(
  server_url=url, workspace_client=w)
[t.name for t in mcp.list_tools()]`,
          `example, the service selects get_*:
['get_ticket', 'get_comments']
the agent never sees delete_ticket`,
        ],
      ],
      z: [
        'Overlapping tool descriptions confuse the model. Merge the tools or separate the descriptions',
        'Older <code>/api/2.0/mcp/…</code> addresses bypass Unity Gateway: no policies and no MCP-level grants',
        'Take the <code>actor_id</code> for memory from the signed-in user, never from model text',
      ],
    },
    de: {
      g: 'GenAI',
      t: 'Agents, Tools und MCP',
      s: 'user 0 1 n Frage;srv 1 1 g Agent + LLM;bits 2 0 n UC Function;bits 2 1 n AI Search;gate 2 2 h MCP Service',
      f: [
        'Ein Agent ist ein LLM in einer Schleife: Modell wählt das Tool, Code führt es aus, das Ergebnis geht zurück in den Kontext',
        'Ein Tool wird nach seiner Beschreibung gewählt. Der <code>COMMENT</code> der Unity-Catalog-Funktion und ihrer Parameter leitet das Modell',
        'Drei Wege zu MCP: fertige Databricks-Services (<code>system.ai</code>), externer Server als MCP Service, eigener Server auf Databricks Apps',
        'Eine Session hält einen Dialog. Memory hält Fakten über Dialoge hinweg. Beide Speicher (Beta) laufen auf Lakebase',
      ],
      e: [
        [
          'SQL-Funktion als Tool',
          `main.sales.orders
id  status
77  shipped
Frage: "Where is order 77?"`,
          `CREATE OR REPLACE FUNCTION
  main.tools.order_status(
    p_id BIGINT COMMENT 'Order number')
RETURNS STRING
COMMENT 'Returns the current status of one
order. Use it for delivery questions.'
RETURN SELECT max(status)
  FROM main.sales.orders WHERE id = p_id;

SELECT main.tools.order_status(77);`,
          'shipped',
        ],
        [
          'Agent mit zwei Tools',
          `Tool 1: Funktion order_status
Tool 2: Suche in den Rückgaberegeln
Frage: "Can I return order 77?"`,
          `from databricks_langchain import (
  ChatDatabricks, UCFunctionToolkit,
  VectorSearchRetrieverTool)
from langgraph.prebuilt import (
  create_react_agent)
fn = UCFunctionToolkit(function_names=[
  "main.tools.order_status"]).tools
docs = VectorSearchRetrieverTool(
  index_name="main.kb.chunks_ix",
  tool_name="returns_policy",
  tool_description="Rules for returns.")
agent = create_react_agent(
  ChatDatabricks(
    endpoint="databricks-claude-sonnet-4-5"),
  tools=fn + [docs])
out = agent.invoke({"messages": [{
  "role": "user",
  "content": "Can I return order 77?"}]})`,
          `Beispielablauf:
1 order_status(77)  -> shipped
2 returns_policy    -> free within 30 days
3 Antwort mit Verweis auf die Regel`,
        ],
        [
          'MCP Service über das Gateway',
          `externes MCP ist registriert als
main.tools.tickets
der Agent braucht nur Lesezugriffe`,
          `from databricks.sdk import WorkspaceClient
from databricks_mcp import (
  DatabricksMCPClient)
w = WorkspaceClient()
url = (w.config.host +
  "/ai-gateway/mcp-services/"
  "main.tools.tickets")
mcp = DatabricksMCPClient(
  server_url=url, workspace_client=w)
[t.name for t in mcp.list_tools()]`,
          `Beispiel, der Service wählt get_*:
['get_ticket', 'get_comments']
delete_ticket sieht der Agent nicht`,
        ],
      ],
      z: [
        'Ähnliche Tool-Beschreibungen verwirren das Modell. Tools zusammenlegen oder klar abgrenzen',
        'Ältere Adressen <code>/api/2.0/mcp/…</code> umgehen Unity Gateway: keine Policies, keine Rechte auf MCP-Ebene',
        'Die <code>actor_id</code> für Memory kommt aus der Anmeldung, nie aus dem Modelltext',
      ],
    },
    quiz: [
      {
        topic: 'GenAI',
        level: 1,
        q: {
          ru: 'Агент путает tools search_docs и find_documents. Что поможет?',
          en: 'An agent mixes up the tools search_docs and find_documents. What helps?',
          de: 'Ein Agent verwechselt die Tools search_docs und find_documents. Was hilft?',
        },
        code: null,
        options: [
          {
            t: {
              ru: 'Описать в каждом tool, когда его нужно вызывать',
              en: 'State in each tool description when it should be called',
              de: 'In jeder Beschreibung angeben, wann das Tool dran ist',
            },
            ok: true,
            why: { ru: 'Модель выбирает tool по описанию.', en: 'The model picks a tool by its description.', de: 'Das Modell wählt nach der Beschreibung.' },
          },
          {
            t: {
              ru: 'Оставить один tool, если оба делают одно и то же',
              en: 'Keep a single tool if both of them do the same job',
              de: 'Nur ein Tool behalten, wenn beide dasselbe tun',
            },
            ok: true,
            why: { ru: 'Меньше выбора, меньше ошибок.', en: 'Fewer choices, fewer mistakes.', de: 'Weniger Auswahl, weniger Fehler.' },
          },
          {
            t: {
              ru: 'Увеличить max_tokens, чтобы ответ не обрывался',
              en: 'Raise max_tokens so that the answer is not cut off',
              de: 'max_tokens erhöhen, damit die Antwort nicht abbricht',
            },
            ok: false,
            why: { ru: 'Длина ответа не влияет на выбор tool.', en: 'Answer length does not affect tool choice.', de: 'Die Antwortlänge ändert die Tool-Wahl nicht.' },
          },
          {
            t: {
              ru: 'Подключить ещё больше tools, чтобы был выбор',
              en: 'Connect even more tools so that there is a choice',
              de: 'Noch mehr Tools anbinden, damit es Auswahl gibt',
            },
            ok: false,
            why: {
              ru: 'Лишние описания занимают контекст и отвлекают модель.',
              en: 'Extra descriptions fill the context and distract the model.',
              de: 'Zusätzliche Beschreibungen füllen den Kontext und lenken ab.',
            },
          },
        ],
        sum: {
          ru: 'Набор tools держите маленьким, а описания разными.',
          en: 'Keep the tool set small and the descriptions distinct.',
          de: 'Wenige Tools mit klar getrennten Beschreibungen.',
        },
      },
      {
        topic: 'GenAI',
        level: 2,
        q: {
          ru: 'Внешний MCP-сервер подключают как MCP service в Unity Catalog. Что верно?',
          en: 'An external MCP server is connected as an MCP service in Unity Catalog. What is true?',
          de: 'Ein externer MCP-Server wird als MCP Service in Unity Catalog angebunden. Was stimmt?',
        },
        code: null,
        options: [
          {
            t: {
              ru: 'Сервер должен поддерживать Streamable HTTP',
              en: 'The server must support Streamable HTTP',
              de: 'Der Server muss Streamable HTTP unterstützen',
            },
            ok: true,
            why: {
              ru: 'SSE и stdio для внешних служб не подходят.',
              en: 'SSE and stdio do not work for external services.',
              de: 'SSE und stdio gehen für externe Services nicht.',
            },
          },
          {
            t: {
              ru: 'Вызывающему нужно право EXECUTE на MCP service',
              en: 'The caller needs EXECUTE on the MCP service',
              de: 'Der Aufrufer braucht EXECUTE auf dem MCP Service',
            },
            ok: true,
            why: { ru: 'Плюс USE CATALOG и USE SCHEMA.', en: 'Plus USE CATALOG and USE SCHEMA.', de: 'Dazu USE CATALOG und USE SCHEMA.' },
          },
          {
            t: {
              ru: 'Вызывающему нужно право USE CONNECTION',
              en: 'The caller needs the USE CONNECTION privilege',
              de: 'Der Aufrufer braucht das Recht USE CONNECTION',
            },
            ok: false,
            why: {
              ru: 'Connection скрыт за службой, право на него вызывающему не нужно.',
              en: 'The connection sits behind the service, callers do not need it.',
              de: 'Die Connection liegt hinter dem Service, Aufrufer brauchen sie nicht.',
            },
          },
          {
            t: {
              ru: 'Локальный stdio-сервер регистрируют напрямую',
              en: 'A local stdio server can be registered directly',
              de: 'Ein lokaler stdio-Server lässt sich direkt registrieren',
            },
            ok: false,
            why: {
              ru: 'Свой сервер размещают на Databricks Apps с HTTP.',
              en: 'Host your own server on Databricks Apps over HTTP.',
              de: 'Eigene Server laufen auf Databricks Apps über HTTP.',
            },
          },
        ],
        sum: {
          ru: 'MCP service это объект Unity Catalog с обычными правами.',
          en: 'An MCP service is a Unity Catalog object with regular privileges.',
          de: 'Ein MCP Service ist ein Unity-Catalog-Objekt mit normalen Rechten.',
        },
      },
      {
        topic: 'GenAI',
        level: 3,
        q: {
          ru: 'MCP-служба умеет удалять заявки. Нужно, чтобы агент не удалил лишнее. Какие меры работают?',
          en: 'An MCP service can delete tickets. The agent must not delete the wrong ones. Which measures work?',
          de: 'Ein MCP Service kann Tickets löschen. Der Agent soll nichts Falsches löschen. Welche Maßnahmen wirken?',
        },
        code: null,
        options: [
          {
            t: {
              ru: 'Открыть только нужные tools по имени или префиксу',
              en: 'Expose only the needed tools by name or by prefix',
              de: 'Nur nötige Tools per Name oder Präfix freigeben',
            },
            ok: true,
            why: { ru: 'Невыбранных tools нет в tools/list.', en: 'Tools not selected are missing from tools/list.', de: 'Nicht gewählte Tools fehlen in tools/list.' },
          },
          {
            t: {
              ru: 'Политика Ask на входе с подтверждением человека',
              en: 'An Ask policy on input with approval by a person',
              de: 'Eine Ask-Policy am Eingang mit Freigabe durch Menschen',
            },
            ok: true,
            why: {
              ru: 'Tool не запустится до ответа пользователя.',
              en: 'The tool does not run until the user answers.',
              de: 'Das Tool startet erst nach der Antwort des Nutzers.',
            },
          },
          {
            t: {
              ru: 'Политика Deny на выходе, она отменит удаление',
              en: 'A Deny policy on output, because it undoes the deletion',
              de: 'Eine Deny-Policy am Ausgang, sie macht das Löschen rückgängig',
            },
            ok: false,
            why: {
              ru: 'Tool уже выполнен, скрыт будет только ответ.',
              en: 'The tool has already run, only the reply is hidden.',
              de: 'Das Tool lief schon, nur die Antwort wird verborgen.',
            },
          },
          {
            t: {
              ru: 'Правило выбора «все tools, кроме delete_*»',
              en: 'A selection rule “all tools except delete_*”',
              de: 'Eine Auswahlregel „alle Tools außer delete_*“',
            },
            ok: false,
            why: {
              ru: 'Исключения не поддерживаются, задают только разрешённое.',
              en: 'Exclusions are not supported, you list what is allowed.',
              de: 'Ausschlüsse gibt es nicht, man listet nur Erlaubtes.',
            },
          },
        ],
        sum: {
          ru: 'Опасные действия останавливают до вызова, а не после.',
          en: 'Stop dangerous actions before the call, not after it.',
          de: 'Gefährliche Aktionen stoppt man vor dem Aufruf, nicht danach.',
        },
      },
      {
        topic: 'GenAI',
        level: 2,
        q: {
          ru: 'Агент поддержки должен помнить язык клиента и текущий диалог. Что верно?',
          en: 'A support agent must remember the customer’s language and the current conversation. What is true?',
          de: 'Ein Support-Agent soll Sprache des Kunden und laufenden Dialog behalten. Was stimmt?',
        },
        code: null,
        options: [
          {
            t: {
              ru: 'Сообщения текущего диалога хранит session store',
              en: 'Messages of the current conversation belong in a session store',
              de: 'Nachrichten des laufenden Dialogs liegen im Session Store',
            },
            ok: true,
            why: {
              ru: 'Session это состояние одного взаимодействия.',
              en: 'A session is the state of one interaction.',
              de: 'Eine Session ist der Zustand einer Interaktion.',
            },
          },
          {
            t: {
              ru: 'Язык клиента как постоянный факт хранит memory store',
              en: 'The language, a lasting fact, belongs in a memory store',
              de: 'Die Sprache als dauerhafter Fakt liegt im Memory Store',
            },
            ok: true,
            why: { ru: 'Memory доступна в следующих диалогах.', en: 'Memory is available in later conversations.', de: 'Memory steht in späteren Dialogen bereit.' },
          },
          {
            t: {
              ru: 'Для обновления факта берут put(), а не add()',
              en: 'To update a fact you use put() rather than add()',
              de: 'Einen Fakt aktualisiert man mit put() statt mit add()',
            },
            ok: true,
            why: {
              ru: 'add() для существующей записи вернёт ALREADY_EXISTS.',
              en: 'add() on an existing entry fails with ALREADY_EXISTS.',
              de: 'add() scheitert bei vorhandenem Eintrag mit ALREADY_EXISTS.',
            },
          },
          {
            t: {
              ru: 'Модель сама определяет actor_id по тексту диалога',
              en: 'The model works out actor_id from the conversation text',
              de: 'Das Modell ermittelt actor_id aus dem Dialogtext',
            },
            ok: false,
            why: { ru: 'Так можно прочитать чужую память.', en: 'That would open other people’s memory.', de: 'So ließe sich fremdes Memory lesen.' },
          },
        ],
        sum: {
          ru: 'Session для диалога, memory для фактов, actor_id от приложения.',
          en: 'Session for the dialogue, memory for facts, actor_id from the app.',
          de: 'Session für den Dialog, Memory für Fakten, actor_id von der App.',
        },
      },
    ],
    sources: [
      'https://docs.databricks.com/aws/en/agents/mcp-tools/',
      'https://docs.databricks.com/aws/en/agents/mcp-tools/custom-mcp',
      'https://docs.databricks.com/aws/en/ai-gateway/register-mcp-service',
      'https://docs.databricks.com/aws/en/ai-gateway/govern-mcp-service',
      'https://docs.databricks.com/aws/en/agents/custom-agents/create-custom-tool',
      'https://docs.databricks.com/aws/en/agents/custom-agents/unstructured-retrieval-tools',
      'https://docs.databricks.com/aws/en/agents/custom-agents/use-mcp-tools',
      'https://docs.databricks.com/aws/en/agents/agent-memory/managed-memory',
      'https://docs.databricks.com/aws/en/agents/agent-memory/managed-sessions',
    ],
  },
  {
    id: 'multiagent',
    w: '0-1g 1-2g 1-3g 1-4h',
    ru: {
      g: 'GenAI',
      t: 'Мультиагентные системы и Genie Agents',
      s: 'user 0 1 n вопрос;srv 1 1 g главный агент;bits 2 0 n Genie: продажи;bits 2 1 n Genie: поддержка;file 2 2 h документы',
      f: [
        'Genie Agents раньше назывались Genie Spaces. Genie Agent отвечает на вопросы по таблицам и показывает SQL',
        'Subagents (Beta): до 50 на агента, до 5 уровней, до 20 запусков на вопрос. Работают только в Agent mode',
        'Главный агент выбирает subagent по названию, описанию и полю Guidance',
        'Supervisor Agent и Knowledge Assistant теперь legacy. Новое без кода: Genie Agents. С кодом: Agent Bricks CLI',
      ],
      e: [
        [
          'Спросить Genie из кода',
          `Genie Agent по таблице заказов
вопрос: "Total sales last month?"`,
          `from databricks_langchain.genie import (
  GenieAgent)
genie = GenieAgent(
  genie_space_id="<genie-agent-id>")
r = genie.invoke({"messages": [{
  "role": "user",
  "content": "Total sales last month?"}]})
r["messages"][-1].content`,
          `пример:
"Total sales in November: 412,300 EUR"`,
        ],
        [
          'Уточняющий вопрос',
          `1: "Total sales last month?"
2: "And for Vienna?"
второй вопрос понятен
только вместе с первым`,
          `from databricks_ai_bridge.genie import Genie
genie = Genie(space_id="<genie-agent-id>")
a = genie.ask_question(
  "Total sales last month?")
b = genie.ask_question(
  "And for Vienna?",
  conversation_id=a.conversation_id)`,
          `с conversation_id: продажи в Вене
  за прошлый месяц
без него: новый диалог,
  период и показатель неизвестны`,
        ],
        [
          'Два специалиста и маршрутизация',
          `"Revenue fell in Vienna. Are there
more complaints there?"
нужны два домена данных
sales_genie, support_genie: GenieAgent`,
          `from langchain_core.tools import tool

def ask(agent, q):
  r = agent.invoke({"messages": [
    {"role": "user", "content": q}]})
  return r["messages"][-1].content

@tool
def sales(question: str) -> str:
  """Revenue and orders. Not complaints."""
  return ask(sales_genie, question)

@tool
def support(question: str) -> str:
  """Tickets and complaints. Not revenue."""
  return ask(support_genie, question)

parent = create_react_agent(
  llm, tools=[sales, support])`,
          `пример хода:
sales    <- "Revenue in Vienna by month"
support  <- "Complaints in Vienna by month"
parent   -> сводит два ответа в один`,
        ],
      ],
      z: [
        'Subagent не знает всей беседы. Передайте ему город, период и показатель в самом вопросе',
        'Начинайте не более чем с 5 таблиц. Сначала SQL expressions и примеры SQL, текстовые инструкции последними',
        'Несколько агентов дороже и медленнее одного. Делите, когда домены данных или права разные',
      ],
    },
    en: {
      g: 'GenAI',
      t: 'Multi-agent systems and Genie Agents',
      s: 'user 0 1 n question;srv 1 1 g parent agent;bits 2 0 n Genie: sales;bits 2 1 n Genie: support;file 2 2 h documents',
      f: [
        'Genie Agents used to be called Genie Spaces. A Genie Agent answers questions about tables and shows the SQL',
        'Subagents (Beta): up to 50 per agent, up to 5 levels, up to 20 runs per question. They work only in Agent mode',
        'The parent picks a subagent by its title, its description and the Guidance field',
        'Supervisor Agent and Knowledge Assistant are now legacy. New low-code work: Genie Agents. With code: Agent Bricks CLI',
      ],
      e: [
        [
          'Ask Genie from code',
          `a Genie Agent on the orders table
question: "Total sales last month?"`,
          `from databricks_langchain.genie import (
  GenieAgent)
genie = GenieAgent(
  genie_space_id="<genie-agent-id>")
r = genie.invoke({"messages": [{
  "role": "user",
  "content": "Total sales last month?"}]})
r["messages"][-1].content`,
          `example:
"Total sales in November: 412,300 EUR"`,
        ],
        [
          'A follow-up question',
          `1: "Total sales last month?"
2: "And for Vienna?"
the second question only
makes sense after the first`,
          `from databricks_ai_bridge.genie import Genie
genie = Genie(space_id="<genie-agent-id>")
a = genie.ask_question(
  "Total sales last month?")
b = genie.ask_question(
  "And for Vienna?",
  conversation_id=a.conversation_id)`,
          `with conversation_id: sales in Vienna
  for last month
without it: a new conversation,
  metric and period are unknown`,
        ],
        [
          'Two specialists and routing',
          `"Revenue fell in Vienna. Are there
more complaints there?"
two data domains are needed
sales_genie, support_genie: GenieAgent`,
          `from langchain_core.tools import tool

def ask(agent, q):
  r = agent.invoke({"messages": [
    {"role": "user", "content": q}]})
  return r["messages"][-1].content

@tool
def sales(question: str) -> str:
  """Revenue and orders. Not complaints."""
  return ask(sales_genie, question)

@tool
def support(question: str) -> str:
  """Tickets and complaints. Not revenue."""
  return ask(support_genie, question)

parent = create_react_agent(
  llm, tools=[sales, support])`,
          `example run:
sales    <- "Revenue in Vienna by month"
support  <- "Complaints in Vienna by month"
parent   -> merges both answers`,
        ],
      ],
      z: [
        'A subagent does not know the whole conversation. Put the city, period and metric into its question',
        'Start with 5 tables or fewer. SQL expressions and example SQL come first, text instructions last',
        'Several agents cost more and run slower than one. Split when data domains or permissions differ',
      ],
    },
    de: {
      g: 'GenAI',
      t: 'Multi-Agent-Systeme und Genie Agents',
      s: 'user 0 1 n Frage;srv 1 1 g Parent Agent;bits 2 0 n Genie: Umsatz;bits 2 1 n Genie: Support;file 2 2 h Dokumente',
      f: [
        'Genie Agents hießen früher Genie Spaces. Ein Genie Agent beantwortet Fragen zu Tabellen und zeigt das SQL',
        'Subagents (Beta): bis 50 pro Agent, bis 5 Ebenen, bis 20 Läufe pro Frage. Nur im Agent Mode',
        'Der Parent wählt den Subagent nach Titel, Beschreibung und Feld Guidance',
        'Supervisor Agent und Knowledge Assistant sind jetzt Legacy. Neu mit wenig Code: Genie Agents. Mit Code: Agent Bricks CLI',
      ],
      e: [
        [
          'Genie aus Code fragen',
          `Genie Agent auf der Bestelltabelle
Frage: "Total sales last month?"`,
          `from databricks_langchain.genie import (
  GenieAgent)
genie = GenieAgent(
  genie_space_id="<genie-agent-id>")
r = genie.invoke({"messages": [{
  "role": "user",
  "content": "Total sales last month?"}]})
r["messages"][-1].content`,
          `Beispiel:
"Total sales in November: 412,300 EUR"`,
        ],
        [
          'Rückfrage im selben Dialog',
          `1: "Total sales last month?"
2: "And for Vienna?"
Frage 2 ist nur zusammen
mit Frage 1 verständlich`,
          `from databricks_ai_bridge.genie import Genie
genie = Genie(space_id="<genie-agent-id>")
a = genie.ask_question(
  "Total sales last month?")
b = genie.ask_question(
  "And for Vienna?",
  conversation_id=a.conversation_id)`,
          `mit conversation_id: Umsatz in Wien
  im letzten Monat
ohne: neuer Dialog,
  Kennzahl und Zeitraum unbekannt`,
        ],
        [
          'Zwei Spezialisten und Routing',
          `"Revenue fell in Vienna. Are there
more complaints there?"
zwei Datendomänen sind nötig
sales_genie, support_genie: GenieAgent`,
          `from langchain_core.tools import tool

def ask(agent, q):
  r = agent.invoke({"messages": [
    {"role": "user", "content": q}]})
  return r["messages"][-1].content

@tool
def sales(question: str) -> str:
  """Revenue and orders. Not complaints."""
  return ask(sales_genie, question)

@tool
def support(question: str) -> str:
  """Tickets and complaints. Not revenue."""
  return ask(support_genie, question)

parent = create_react_agent(
  llm, tools=[sales, support])`,
          `Beispielablauf:
sales    <- "Revenue in Vienna by month"
support  <- "Complaints in Vienna by month"
parent   -> führt beide Antworten zusammen`,
        ],
      ],
      z: [
        'Ein Subagent kennt nicht den ganzen Dialog. Ort, Zeitraum und Kennzahl gehören in seine Frage',
        'Mit höchstens 5 Tabellen beginnen. Erst SQL Expressions und Beispiel-SQL, Textanweisungen zuletzt',
        'Mehrere Agents sind teurer und langsamer als einer. Trennen, wenn Datendomänen oder Rechte verschieden sind',
      ],
    },
    quiz: [
      {
        topic: 'GenAI',
        level: 1,
        q: {
          ru: 'Сейчас начинается новый проект: агент по таблицам и документам. Что рекомендует Databricks?',
          en: 'A new project starts now: an agent over tables and documents. What does Databricks recommend?',
          de: 'Ein neues Projekt beginnt jetzt: ein Agent über Tabellen und Dokumente. Was empfiehlt Databricks?',
        },
        code: null,
        options: [
          {
            t: {
              ru: 'Genie Agent, если нужен вариант почти без кода',
              en: 'A Genie Agent when a low-code option is needed',
              de: 'Einen Genie Agent, wenn wenig Code gewünscht ist',
            },
            ok: true,
            why: {
              ru: 'Он работает с таблицами и файлами в volumes.',
              en: 'It works with tables and with files in volumes.',
              de: 'Er arbeitet mit Tabellen und Dateien in Volumes.',
            },
          },
          {
            t: {
              ru: 'Agent Bricks CLI, если логика пишется в коде',
              en: 'The Agent Bricks CLI when the logic is written in code',
              de: 'Die Agent Bricks CLI, wenn die Logik in Code entsteht',
            },
            ok: true,
            why: {
              ru: 'CLI создаёт проект, запускает его локально и разворачивает.',
              en: 'The CLI scaffolds, runs locally and deploys the project.',
              de: 'Die CLI erzeugt das Projekt, startet es lokal und deployt es.',
            },
          },
          {
            t: {
              ru: 'Supervisor Agent как основной вариант для новых систем',
              en: 'Supervisor Agent as the main option for new systems',
              de: 'Supervisor Agent als erste Wahl für neue Systeme',
            },
            ok: false,
            why: { ru: 'Он перешёл в раздел legacy.', en: 'It has moved to legacy.', de: 'Er zählt inzwischen zu Legacy.' },
          },
          {
            t: {
              ru: 'Knowledge Assistant для вопросов по документам',
              en: 'Knowledge Assistant for questions about documents',
              de: 'Knowledge Assistant für Fragen zu Dokumenten',
            },
            ok: false,
            why: {
              ru: 'Тоже legacy, документы умеет Genie Agent.',
              en: 'Also legacy, a Genie Agent handles documents.',
              de: 'Ebenfalls Legacy, Dokumente kann der Genie Agent.',
            },
          },
        ],
        sum: {
          ru: 'В старых материалах встречаются прежние имена. Знайте оба.',
          en: 'Older material uses the former names. Know both.',
          de: 'Ältere Unterlagen nutzen die früheren Namen. Beide kennen.',
        },
      },
      {
        topic: 'GenAI',
        level: 2,
        q: {
          ru: 'К Genie Agent подключён subagent с данными поддержки. Что верно?',
          en: 'A subagent with support data is attached to a Genie Agent. What is true?',
          de: 'An einem Genie Agent hängt ein Subagent mit Support-Daten. Was stimmt?',
        },
        code: null,
        options: [
          {
            t: {
              ru: 'Без права CAN VIEW у пользователя subagent пропускается',
              en: 'Without CAN VIEW for the user the subagent is skipped',
              de: 'Ohne CAN VIEW des Nutzers wird der Subagent übersprungen',
            },
            ok: true,
            why: {
              ru: 'Права проверяют для того, кто задал вопрос.',
              en: 'Permissions are checked for the person asking.',
              de: 'Geprüft werden die Rechte der fragenden Person.',
            },
          },
          {
            t: {
              ru: 'Главный агент сам читает таблицы своего subagent',
              en: 'The parent agent reads the tables of its subagent itself',
              de: 'Der Parent liest die Tabellen des Subagents direkt',
            },
            ok: false,
            why: { ru: 'Он может только задать subagent вопрос.', en: 'It can only ask the subagent a question.', de: 'Er kann den Subagent nur fragen.' },
          },
          {
            t: {
              ru: 'Subagents работают и в Chat mode, и в Agent mode',
              en: 'Subagents work in Chat mode as well as in Agent mode',
              de: 'Subagents laufen im Chat Mode und im Agent Mode',
            },
            ok: false,
            why: { ru: 'Chat mode их не поддерживает.', en: 'Chat mode does not support them.', de: 'Der Chat Mode unterstützt sie nicht.' },
          },
          {
            t: {
              ru: 'Поле Guidance подсказывает, когда спрашивать subagent',
              en: 'The Guidance field tells when to ask the subagent',
              de: 'Das Feld Guidance sagt, wann der Subagent gefragt wird',
            },
            ok: true,
            why: {
              ru: 'Там полезно указать и то, о чём не спрашивать.',
              en: 'It helps to state what not to ask as well.',
              de: 'Dort steht am besten auch, was man nicht fragt.',
            },
          },
        ],
        sum: {
          ru: 'Маршрут задают название, описание и Guidance. Права проверяются у пользователя.',
          en: 'Title, description and Guidance set the route. The user’s permissions apply.',
          de: 'Titel, Beschreibung und Guidance lenken. Es gelten die Rechte des Nutzers.',
        },
      },
      {
        topic: 'GenAI',
        level: 2,
        q: {
          ru: 'Genie Agent путает выручку с оборотом до скидок. Что сделать в первую очередь?',
          en: 'A Genie Agent confuses net revenue with sales before discounts. What comes first?',
          de: 'Ein Genie Agent verwechselt Nettoumsatz mit Umsatz vor Rabatt. Was kommt zuerst?',
        },
        code: null,
        options: [
          {
            t: {
              ru: 'Описать показатель как SQL expression в агенте',
              en: 'Define the metric as a SQL expression in the agent',
              de: 'Die Kennzahl im Agent als SQL Expression festlegen',
            },
            ok: true,
            why: { ru: 'Формула становится однозначной.', en: 'The formula becomes unambiguous.', de: 'Die Formel wird damit eindeutig.' },
          },
          {
            t: {
              ru: 'Добавить пример SQL к типичному вопросу о выручке',
              en: 'Add example SQL for a typical revenue question',
              de: 'Beispiel-SQL zu einer typischen Umsatzfrage ergänzen',
            },
            ok: true,
            why: { ru: 'Genie берёт похожий пример за образец.', en: 'Genie learns from the closest example.', de: 'Genie orientiert sich am ähnlichsten Beispiel.' },
          },
          {
            t: {
              ru: 'Уточнить описания колонок таблицы в Unity Catalog',
              en: 'Clarify the column descriptions in Unity Catalog',
              de: 'Die Spaltenbeschreibungen in Unity Catalog schärfen',
            },
            ok: true,
            why: {
              ru: 'Genie читает эти описания при выборе колонок.',
              en: 'Genie reads them when it picks columns.',
              de: 'Genie liest sie bei der Wahl der Spalten.',
            },
          },
          {
            t: {
              ru: 'Написать длинную общую инструкцию на все случаи',
              en: 'Write one long general instruction for every case',
              de: 'Eine lange allgemeine Anweisung für alle Fälle schreiben',
            },
            ok: false,
            why: {
              ru: 'Текст идёт последним и легко противоречит примерам.',
              en: 'Text comes last and easily contradicts the examples.',
              de: 'Text kommt zuletzt und widerspricht leicht den Beispielen.',
            },
          },
        ],
        sum: {
          ru: 'Точность Genie растёт от SQL и описаний. Проверяйте её на benchmarks.',
          en: 'SQL and descriptions raise Genie accuracy. Check it with benchmarks.',
          de: 'SQL und Beschreibungen heben die Genauigkeit. Prüfen mit Benchmarks.',
        },
      },
      {
        topic: 'GenAI',
        level: 3,
        q: {
          ru: 'Главный агент вызывает Genie через API. На «А по Вене?» Genie отвечает не о том. Что верно?',
          en: 'A parent agent calls Genie through the API. On “And for Vienna?” Genie goes off topic. What is true?',
          de: 'Ein Parent Agent ruft Genie per API auf. Auf „Und für Wien?“ antwortet Genie am Thema vorbei. Was stimmt?',
        },
        code: null,
        options: [
          {
            t: {
              ru: 'Без conversation_id каждый вызов начинает новый диалог',
              en: 'Without conversation_id every call starts a new conversation',
              de: 'Ohne conversation_id beginnt jeder Aufruf einen neuen Dialog',
            },
            ok: true,
            why: { ru: 'Первого вопроса Genie уже не видит.', en: 'Genie no longer sees the first question.', de: 'Genie sieht die erste Frage nicht mehr.' },
          },
          {
            t: {
              ru: 'Главный агент может послать полный вопрос с периодом',
              en: 'The parent can send a complete question with the period',
              de: 'Der Parent kann die volle Frage samt Zeitraum senden',
            },
            ok: true,
            why: {
              ru: 'Самодостаточный вопрос не зависит от истории.',
              en: 'A self-contained question does not depend on history.',
              de: 'Eine vollständige Frage braucht keine Historie.',
            },
          },
          {
            t: {
              ru: 'Genie сам хранит контекст по имени пользователя',
              en: 'Genie keeps the context by user name on its own',
              de: 'Genie merkt sich den Kontext über den Benutzernamen',
            },
            ok: false,
            why: {
              ru: 'Контекст привязан к диалогу, а не к имени.',
              en: 'Context belongs to a conversation, not to a name.',
              de: 'Der Kontext hängt am Dialog, nicht am Namen.',
            },
          },
          {
            t: {
              ru: 'Поможет больший SQL warehouse для этого агента',
              en: 'A larger SQL warehouse for this agent will help',
              de: 'Ein größeres SQL Warehouse für den Agent hilft',
            },
            ok: false,
            why: {
              ru: 'Warehouse влияет на скорость, а не на смысл.',
              en: 'A warehouse changes speed, not meaning.',
              de: 'Ein Warehouse ändert das Tempo, nicht den Sinn.',
            },
          },
        ],
        sum: {
          ru: 'Контекст между агентами передают явно: id диалога или полный вопрос.',
          en: 'Pass context between agents explicitly: a conversation id or a full question.',
          de: 'Kontext zwischen Agents explizit übergeben: Dialog-ID oder volle Frage.',
        },
      },
    ],
    sources: [
      'https://docs.databricks.com/aws/en/genie-agents/set-up',
      'https://docs.databricks.com/aws/en/genie-agents/best-practices',
      'https://docs.databricks.com/aws/en/genie-agents/conversation-api',
      'https://docs.databricks.com/aws/en/genie-agents/tune-quality',
      'https://docs.databricks.com/aws/en/agents/custom-agents/structured-retrieval-tools',
      'https://docs.databricks.com/aws/en/agents/custom-agents/agent-bricks-cli',
      'https://docs.databricks.com/aws/en/agents/legacy/',
      'https://docs.databricks.com/aws/en/resources/product-name-changes',
    ],
  },
  {
    id: 'serveagent',
    w: '0-1g 1-2g 2-3g 2-4h',
    ru: {
      g: 'GenAI',
      t: 'Упаковка и запуск цепочек и агентов',
      s: 'file 0 0 n agent.py;srv 1 0 g MLflow;log 2 0 g Unity Catalog;srv 3 0 n Model Serving;srv 3 1 h Databricks Apps',
      f: [
        'pyfunc это общий формат: <code>load_context</code> выполняется один раз, <code>predict</code> на каждый запрос. Туда кладут pre- и post-processing',
        'Для регистрации в Unity Catalog нужна signature. MLflow выводит её из <code>input_example</code>',
        '<code>resources</code> в <code>log_model</code> перечисляет индексы, endpoints, функции и таблицы. Databricks выдаст агенту краткоживущие credentials',
        'Новых агентов Databricks советует создавать через Agent Bricks CLI и запускать на Databricks Apps. <code>agents.deploy()</code> разворачивает на Model Serving',
      ],
      e: [
        [
          'pyfunc с обработкой',
          `вопросы приходят с пробелами
и в разном регистре
"  Refund TIME? "`,
          `import mlflow

class Faq(mlflow.pyfunc.PythonModel):
  def load_context(self, context):
    self.kb = {"refund time?": "30 days"}

  def predict(self, context, model_input,
              params=None):
    q = (model_input["q"].str.strip()
         .str.lower())
    return [self.kb.get(x, "unknown")
            for x in q]`,
          `"  Refund TIME? "  ->  "30 days"
"Hello"            ->  "unknown"`,
        ],
        [
          'Записать и зарегистрировать',
          `класс Faq
цель: main.kb.faq в Unity Catalog`,
          `import pandas as pd
mlflow.set_registry_uri("databricks-uc")
example = pd.DataFrame(
  {"q": ["  Refund TIME? "]})
info = mlflow.pyfunc.log_model(
  name="model",
  python_model=Faq(),
  input_example=example,
  registered_model_name="main.kb.faq")
mlflow.models.predict(
  model_uri=info.model_uri,
  input_data=example)`,
          `пример:
Created version '1' of model 'main.kb.faq'
["30 days"]
проверка до деплоя прошла`,
        ],
        [
          'Агент с правами на ресурсы',
          `agent.py: ResponsesAgent с LLM,
AI Search и функцией
в notebook работает,
после деплоя ошибка доступа`,
          `from databricks import agents
from mlflow.models.resources import (
  DatabricksServingEndpoint,
  DatabricksVectorSearchIndex,
  DatabricksFunction)
info = mlflow.pyfunc.log_model(
  name="agent", python_model="agent.py",
  resources=[
    DatabricksServingEndpoint(endpoint_name=
      "databricks-claude-sonnet-4-5"),
    DatabricksVectorSearchIndex(
      index_name="main.kb.chunks_ix"),
    DatabricksFunction(function_name=
      "main.tools.order_status")])
v = mlflow.register_model(
  info.model_uri, "main.kb.support_agent")
agents.deploy("main.kb.support_agent",
              v.version)`,
          `endpoint с доступом только
к трём ресурсам из списка
Review App и tracing включены
новая версия заменит старую без простоя`,
        ],
      ],
      z: [
        'Целое число в <code>input_example</code> задаёт тип integer, и 6.5 станет 6',
        '<code>pip_requirements</code> заменяет найденные библиотеки. Чтобы добавить, берите <code>extra_pip_requirements</code>',
        'Для Genie в <code>resources</code> указывают и его таблицы, warehouse и функции',
      ],
    },
    en: {
      g: 'GenAI',
      t: 'Packaging and serving chains and agents',
      s: 'file 0 0 n agent.py;srv 1 0 g MLflow;log 2 0 g Unity Catalog;srv 3 0 n Model Serving;srv 3 1 h Databricks Apps',
      f: [
        'pyfunc is the common format: <code>load_context</code> runs once, <code>predict</code> on every request. Pre- and post-processing go there',
        'Registration in Unity Catalog needs a signature. MLflow infers it from <code>input_example</code>',
        '<code>resources</code> in <code>log_model</code> lists indexes, endpoints, functions and tables. Databricks gives the agent short-lived credentials',
        'For new agents Databricks recommends the Agent Bricks CLI and Databricks Apps. <code>agents.deploy()</code> targets Model Serving',
      ],
      e: [
        [
          'pyfunc with processing',
          `questions arrive with spaces
and mixed case
"  Refund TIME? "`,
          `import mlflow

class Faq(mlflow.pyfunc.PythonModel):
  def load_context(self, context):
    self.kb = {"refund time?": "30 days"}

  def predict(self, context, model_input,
              params=None):
    q = (model_input["q"].str.strip()
         .str.lower())
    return [self.kb.get(x, "unknown")
            for x in q]`,
          `"  Refund TIME? "  ->  "30 days"
"Hello"            ->  "unknown"`,
        ],
        [
          'Log and register',
          `class Faq
goal: main.kb.faq in Unity Catalog`,
          `import pandas as pd
mlflow.set_registry_uri("databricks-uc")
example = pd.DataFrame(
  {"q": ["  Refund TIME? "]})
info = mlflow.pyfunc.log_model(
  name="model",
  python_model=Faq(),
  input_example=example,
  registered_model_name="main.kb.faq")
mlflow.models.predict(
  model_uri=info.model_uri,
  input_data=example)`,
          `example:
Created version '1' of model 'main.kb.faq'
["30 days"]
the check before deployment passed`,
        ],
        [
          'An agent with access to resources',
          `agent.py: a ResponsesAgent with LLM,
AI Search and a function
works in the notebook,
permission error after deployment`,
          `from databricks import agents
from mlflow.models.resources import (
  DatabricksServingEndpoint,
  DatabricksVectorSearchIndex,
  DatabricksFunction)
info = mlflow.pyfunc.log_model(
  name="agent", python_model="agent.py",
  resources=[
    DatabricksServingEndpoint(endpoint_name=
      "databricks-claude-sonnet-4-5"),
    DatabricksVectorSearchIndex(
      index_name="main.kb.chunks_ix"),
    DatabricksFunction(function_name=
      "main.tools.order_status")])
v = mlflow.register_model(
  info.model_uri, "main.kb.support_agent")
agents.deploy("main.kb.support_agent",
              v.version)`,
          `an endpoint with access only
to the three listed resources
Review App and tracing are on
a new version replaces it without downtime`,
        ],
      ],
      z: [
        'An integer in <code>input_example</code> sets the type integer, so 6.5 turns into 6',
        '<code>pip_requirements</code> replaces the detected libraries. To add some, use <code>extra_pip_requirements</code>',
        'For Genie, <code>resources</code> must also list its tables, warehouse and functions',
      ],
    },
    de: {
      g: 'GenAI',
      t: 'Chains und Agents paketieren und bereitstellen',
      s: 'file 0 0 n agent.py;srv 1 0 g MLflow;log 2 0 g Unity Catalog;srv 3 0 n Model Serving;srv 3 1 h Databricks Apps',
      f: [
        'pyfunc ist das gemeinsame Format: <code>load_context</code> läuft einmal, <code>predict</code> bei jeder Anfrage. Dort liegen Pre- und Post-Processing',
        'Die Registrierung in Unity Catalog braucht eine Signature. MLflow leitet sie aus <code>input_example</code> ab',
        '<code>resources</code> in <code>log_model</code> nennt Indizes, Endpoints, Funktionen und Tabellen. Databricks gibt dem Agent kurzlebige Credentials',
        'Für neue Agents empfiehlt Databricks die Agent Bricks CLI und Databricks Apps. <code>agents.deploy()</code> nutzt Model Serving',
      ],
      e: [
        [
          'pyfunc mit Verarbeitung',
          `Fragen kommen mit Leerzeichen
und gemischter Schreibung
"  Refund TIME? "`,
          `import mlflow

class Faq(mlflow.pyfunc.PythonModel):
  def load_context(self, context):
    self.kb = {"refund time?": "30 days"}

  def predict(self, context, model_input,
              params=None):
    q = (model_input["q"].str.strip()
         .str.lower())
    return [self.kb.get(x, "unknown")
            for x in q]`,
          `"  Refund TIME? "  ->  "30 days"
"Hello"            ->  "unknown"`,
        ],
        [
          'Loggen und registrieren',
          `Klasse Faq
Ziel: main.kb.faq in Unity Catalog`,
          `import pandas as pd
mlflow.set_registry_uri("databricks-uc")
example = pd.DataFrame(
  {"q": ["  Refund TIME? "]})
info = mlflow.pyfunc.log_model(
  name="model",
  python_model=Faq(),
  input_example=example,
  registered_model_name="main.kb.faq")
mlflow.models.predict(
  model_uri=info.model_uri,
  input_data=example)`,
          `Beispiel:
Created version '1' of model 'main.kb.faq'
["30 days"]
Prüfung vor dem Deployment bestanden`,
        ],
        [
          'Agent mit Zugriff auf Ressourcen',
          `agent.py: ResponsesAgent mit LLM,
AI Search und Funktion
läuft im Notebook,
nach dem Deployment Rechtefehler`,
          `from databricks import agents
from mlflow.models.resources import (
  DatabricksServingEndpoint,
  DatabricksVectorSearchIndex,
  DatabricksFunction)
info = mlflow.pyfunc.log_model(
  name="agent", python_model="agent.py",
  resources=[
    DatabricksServingEndpoint(endpoint_name=
      "databricks-claude-sonnet-4-5"),
    DatabricksVectorSearchIndex(
      index_name="main.kb.chunks_ix"),
    DatabricksFunction(function_name=
      "main.tools.order_status")])
v = mlflow.register_model(
  info.model_uri, "main.kb.support_agent")
agents.deploy("main.kb.support_agent",
              v.version)`,
          `ein Endpoint mit Zugriff nur
auf die drei gelisteten Ressourcen
Review App und Tracing sind aktiv
neue Version ersetzt alte ohne Ausfall`,
        ],
      ],
      z: [
        'Eine ganze Zahl in <code>input_example</code> legt Integer fest, aus 6.5 wird 6',
        '<code>pip_requirements</code> ersetzt die erkannten Bibliotheken. Zum Ergänzen dient <code>extra_pip_requirements</code>',
        'Für Genie gehören auch Tabellen, Warehouse und Funktionen in <code>resources</code>',
      ],
    },
    quiz: [
      {
        topic: 'GenAI',
        level: 1,
        q: {
          ru: 'Регистрация в Unity Catalog падает: «Model passed for registration did not contain any signature metadata». Что поможет?',
          en: 'Registration in Unity Catalog fails: “Model passed for registration did not contain any signature metadata”. What helps?',
          de: 'Die Registrierung in Unity Catalog scheitert: „Model passed for registration did not contain any signature metadata“. Was hilft?',
        },
        code: null,
        options: [
          {
            t: {
              ru: 'Записать модель снова с параметром input_example',
              en: 'Log the model again with the input_example parameter',
              de: 'Das Modell erneut mit input_example loggen',
            },
            ok: true,
            why: {
              ru: 'MLflow выведет signature из примера.',
              en: 'MLflow infers the signature from the example.',
              de: 'MLflow leitet die Signature aus dem Beispiel ab.',
            },
          },
          {
            t: {
              ru: 'Передать signature в log_model явным образом',
              en: 'Pass a signature to log_model explicitly',
              de: 'Die Signature in log_model explizit übergeben',
            },
            ok: true,
            why: {
              ru: 'Явная signature тоже закрывает требование.',
              en: 'An explicit signature also meets the requirement.',
              de: 'Eine explizite Signature erfüllt die Anforderung auch.',
            },
          },
          {
            t: {
              ru: 'Выдать право CREATE MODEL на нужную схему',
              en: 'Grant CREATE MODEL on the target schema',
              de: 'Das Recht CREATE MODEL auf dem Schema vergeben',
            },
            ok: false,
            why: {
              ru: 'Ошибка говорит о метаданных, а не о правах.',
              en: 'The error is about metadata, not privileges.',
              de: 'Der Fehler betrifft Metadaten, nicht Rechte.',
            },
          },
          {
            t: { ru: 'Перечислить библиотеки в pip_requirements', en: 'List the libraries in pip_requirements', de: 'Die Bibliotheken in pip_requirements angeben' },
            ok: false,
            why: {
              ru: 'Зависимости с signature не связаны.',
              en: 'Dependencies have nothing to do with the signature.',
              de: 'Abhängigkeiten haben mit der Signature nichts zu tun.',
            },
          },
        ],
        sum: {
          ru: 'Unity Catalog не принимает модель без описания входа и выхода.',
          en: 'Unity Catalog rejects a model without a described input and output.',
          de: 'Unity Catalog lehnt Modelle ohne beschriebene Ein- und Ausgabe ab.',
        },
      },
      {
        topic: 'GenAI',
        level: 2,
        q: {
          ru: 'Агент в notebook работает, а на Model Serving получает отказ при чтении индекса. Что верно?',
          en: 'An agent works in a notebook but is denied access to the index on Model Serving. What is true?',
          de: 'Ein Agent läuft im Notebook, auf Model Serving wird der Indexzugriff verweigert. Was stimmt?',
        },
        code: null,
        options: [
          {
            t: {
              ru: 'Индекс нужно указать в resources при записи модели',
              en: 'The index must be listed in resources when logging',
              de: 'Der Index muss beim Loggen in resources stehen',
            },
            ok: true,
            why: {
              ru: 'Тогда сработает automatic authentication passthrough.',
              en: 'Then automatic authentication passthrough applies.',
              de: 'Dann greift Automatic Authentication Passthrough.',
            },
          },
          {
            t: {
              ru: 'После правки нужна новая версия и новый деплой',
              en: 'After the fix you need a new version and a new deploy',
              de: 'Nach der Korrektur braucht es neue Version und Deployment',
            },
            ok: true,
            why: {
              ru: 'Список resources хранится внутри версии модели.',
              en: 'The resources list is stored in the model version.',
              de: 'Die Liste resources steckt in der Modellversion.',
            },
          },
          {
            t: {
              ru: 'Для прав каждого пользователя есть on-behalf-of',
              en: 'On-behalf-of covers the permissions of each user',
              de: 'Für Rechte pro Nutzer gibt es On-behalf-of',
            },
            ok: true,
            why: { ru: 'Агент читает данные от имени вызывающего.', en: 'The agent reads data as the caller.', de: 'Der Agent liest Daten im Namen des Aufrufers.' },
          },
          {
            t: {
              ru: 'Личный токен разработчика стоит вписать в agent.py',
              en: 'The developer’s own token should go into agent.py',
              de: 'Das eigene Token gehört direkt in die Datei agent.py',
            },
            ok: false,
            why: {
              ru: 'Секрет в коде живёт долго и даёт лишние права.',
              en: 'A secret in code lives long and grants too much.',
              de: 'Ein Secret im Code lebt lange und gibt zu viele Rechte.',
            },
          },
        ],
        sum: {
          ru: 'В notebook работают ваши права, на endpoint только объявленные ресурсы.',
          en: 'A notebook uses your permissions, an endpoint only the declared resources.',
          de: 'Im Notebook gelten Ihre Rechte, am Endpoint nur deklarierte Ressourcen.',
        },
      },
      {
        topic: 'GenAI',
        level: 2,
        q: {
          ru: 'Где запускать каждую нагрузку? Отметьте удачные пары.',
          en: 'Where should each workload run? Mark the good matches.',
          de: 'Wo sollte welche Last laufen? Markieren Sie passende Paare.',
        },
        code: null,
        options: [
          {
            t: {
              ru: 'Ночная обработка 2 млн строк моделью: ai_query',
              en: 'Nightly run of 2M rows through a model: ai_query',
              de: 'Nächtlicher Lauf über 2 Mio. Zeilen: ai_query',
            },
            ok: true,
            why: { ru: 'Batch не требует своего endpoint.', en: 'Batch needs no endpoint of your own.', de: 'Batch braucht keinen eigenen Endpoint.' },
          },
          {
            t: {
              ru: 'Новый агент с чатом: Agent Bricks CLI и Apps',
              en: 'New agent with a chat UI: Agent Bricks CLI and Apps',
              de: 'Neuer Agent mit Chat: Agent Bricks CLI und Apps',
            },
            ok: true,
            why: {
              ru: 'Это рекомендуемый путь, UI входит в шаблон.',
              en: 'This is the recommended path, the UI is in the template.',
              de: 'Das ist der empfohlene Weg, das UI ist enthalten.',
            },
          },
          {
            t: {
              ru: 'Цепочка pyfunc с REST-вызовом: Model Serving',
              en: 'A pyfunc chain called over REST: Model Serving',
              de: 'Eine pyfunc-Chain mit REST-Aufruf: Model Serving',
            },
            ok: true,
            why: {
              ru: 'Endpoint разворачивают из версии в Unity Catalog.',
              en: 'The endpoint is deployed from a Unity Catalog version.',
              de: 'Der Endpoint entsteht aus einer Version in Unity Catalog.',
            },
          },
          {
            t: {
              ru: 'Чат с ответом до 1 с: endpoint со scale to zero',
              en: 'Chat that answers within 1 s: endpoint at scale to zero',
              de: 'Chat mit Antwort unter 1 s: Endpoint mit Scale to Zero',
            },
            ok: false,
            why: {
              ru: 'После паузы первый запрос ждёт холодный старт.',
              en: 'After a pause the first request waits for a cold start.',
              de: 'Nach einer Pause wartet die erste Anfrage auf den Kaltstart.',
            },
          },
        ],
        sum: {
          ru: 'Сначала тип нагрузки: batch, агент или модель. Потом платформа запуска.',
          en: 'First the workload type: batch, agent or model. Then the runtime.',
          de: 'Erst die Art der Last: Batch, Agent oder Modell. Dann die Laufzeit.',
        },
      },
      {
        topic: 'GenAI',
        level: 3,
        q: {
          ru: 'Коллега описал, как он упаковал модель. Какие решения удачны?',
          en: 'A colleague describes how a model was packaged. Which choices are good?',
          de: 'Ein Kollege beschreibt die Paketierung eines Modells. Welche Entscheidungen sind gut?',
        },
        code: null,
        options: [
          {
            t: {
              ru: 'Большой файл весов читается заново в каждом predict',
              en: 'The large weights file is read again in every predict',
              de: 'Die große Gewichtsdatei wird in jedem predict neu gelesen',
            },
            ok: false,
            why: { ru: 'Загрузку делают один раз в load_context.', en: 'Load it once in load_context.', de: 'Geladen wird einmal in load_context.' },
          },
          {
            t: {
              ru: 'Возраст в input_example указан как 25, хотя бывает 6.5',
              en: 'Age in input_example is 25, although 6.5 can occur',
              de: 'Das Alter in input_example ist 25, obwohl 6.5 vorkommt',
            },
            ok: false,
            why: {
              ru: 'Тип станет integer, дробь потеряется. Пишите 25.0.',
              en: 'The type becomes integer and drops decimals. Write 25.0.',
              de: 'Der Typ wird Integer, Dezimalen gehen verloren. Besser 25.0.',
            },
          },
          {
            t: {
              ru: 'До деплоя модель проверена через mlflow.models.predict',
              en: 'Before deployment it was checked with mlflow.models.predict',
              de: 'Vor dem Deployment lief ein Test mit mlflow.models.predict',
            },
            ok: true,
            why: {
              ru: 'Ошибки зависимостей видны до сборки endpoint.',
              en: 'Dependency errors show up before the endpoint is built.',
              de: 'Abhängigkeitsfehler zeigen sich vor dem Bau des Endpoints.',
            },
          },
          {
            t: {
              ru: 'Одна лишняя библиотека добавлена через pip_requirements',
              en: 'One extra library was added through pip_requirements',
              de: 'Eine weitere Bibliothek kam über pip_requirements dazu',
            },
            ok: false,
            why: {
              ru: 'Так пропадут найденные зависимости. Нужен extra_pip_requirements.',
              en: 'That drops the detected ones. Use extra_pip_requirements.',
              de: 'Damit fallen die erkannten weg. Richtig ist extra_pip_requirements.',
            },
          },
        ],
        sum: {
          ru: 'Загрузка один раз, точные типы, проверка до деплоя.',
          en: 'Load once, use exact types, test before deployment.',
          de: 'Einmal laden, genaue Typen, Test vor dem Deployment.',
        },
      },
    ],
    sources: [
      'https://docs.databricks.com/aws/en/machine-learning/model-serving/deploy-custom-python-code',
      'https://docs.databricks.com/aws/en/machine-learning/model-serving/custom-models',
      'https://docs.databricks.com/aws/en/agents/custom-agents/model-serving/log-agent',
      'https://docs.databricks.com/aws/en/agents/custom-agents/model-serving/agent-authentication-model-serving',
      'https://docs.databricks.com/aws/en/agents/custom-agents/model-serving/deploy-agent',
      'https://docs.databricks.com/aws/en/agents/deploy/',
      'https://docs.databricks.com/aws/en/large-language-models/ai-query',
    ],
  },
  {
    id: 'evals',
    w: '0-1g 1-2g 2-3g 3-4h',
    ru: {
      g: 'GenAI',
      t: 'Оценка: scorers и judges',
      s: 'log 0 0 n набор вопросов;srv 1 0 g приложение;bits 2 0 n traces;gate 3 0 g scorers;user 3 1 h эксперт',
      f: [
        '<code>mlflow.genai.evaluate()</code> прогоняет набор вопросов через приложение и ставит оценки каждому trace',
        'Эталон нужен для Correctness, RetrievalSufficiency и ToolCallCorrectness',
        'Без эталона работают Safety, RelevanceToQuery, RetrievalRelevance, RetrievalGroundedness и Guidelines',
        'Свою проверку пишут как <code>@scorer</code> на Python или как LLM-судью через <code>make_judge</code>',
      ],
      e: [
        [
          'Оценка с эталоном',
          `вопрос и факты, которые
должны быть в ответе`,
          `import mlflow
from mlflow.genai.scorers import (
  Correctness, RetrievalGroundedness)
data = [{
  "inputs": {"question": "Return period?"},
  "expectations": {"expected_facts":
    ["30 days", "free of charge"]}}]
res = mlflow.genai.evaluate(
  data=data,
  predict_fn=app,
  scorers=[Correctness(),
           RetrievalGroundedness()])`,
          `пример:
answer        "Within 30 days."
correctness   no   (нет "free of charge")
groundedness  yes  (факт есть в чанке)`,
        ],
        [
          'Свой scorer и Guidelines',
          `правила:
1 в ответе есть источник [doc]
2 нет обещаний о сумме компенсации`,
          `from mlflow.genai.scorers import (
  scorer, Guidelines)

@scorer
def has_source(outputs) -> bool:
  return "[doc" in str(outputs)

policy = Guidelines(
  name="no_promise",
  guidelines=["The response must not promise"
              " an amount of compensation"])

mlflow.genai.evaluate(
  data=data, predict_fn=app,
  scorers=[has_source, policy])`,
          `пример:
строка  has_source  no_promise
1       true        yes
2       false       yes
3       true        no`,
        ],
        [
          'Порог качества в CI',
          `pull request меняет промпт
has_source на main: 0.96
допустимое падение: 0.02`,
          `baseline = {"has_source/mean": 0.96}

with mlflow.start_run(
    run_name="pr-123",
    tags={"pr_number": "123"}):
  res = mlflow.genai.evaluate(
    data=dataset, predict_fn=app,
    scorers=[has_source, policy])

bad = {k: res.metrics[k]
  for k, old in baseline.items()
  if res.metrics[k] < old - 0.02}
if bad:
  raise SystemExit(f"Quality drop: {bad}")`,
          `пример:
Quality drop: {'has_source/mean': 0.81}
CI красный, промпт не попадёт в main`,
        ],
      ],
      z: [
        'Groundedness не равна правильности: ответ может точно повторять устаревший документ',
        'LLM-судью сверяйте с людьми. Для <code>align()</code> нужно от 10 размеченных traces, лучше 50–100',
        'Сравнивайте версии на одном и том же наборе вопросов',
      ],
    },
    en: {
      g: 'GenAI',
      t: 'Evaluation: scorers and judges',
      s: 'log 0 0 n question set;srv 1 0 g application;bits 2 0 n traces;gate 3 0 g scorers;user 3 1 h expert',
      f: [
        '<code>mlflow.genai.evaluate()</code> runs a question set through the app and scores every trace',
        'Ground truth is needed for Correctness, RetrievalSufficiency and ToolCallCorrectness',
        'No ground truth is needed for Safety, RelevanceToQuery, RetrievalRelevance, RetrievalGroundedness and Guidelines',
        'Write your own check as a Python <code>@scorer</code> or as an LLM judge with <code>make_judge</code>',
      ],
      e: [
        [
          'Evaluation with ground truth',
          `a question and the facts
the answer must contain`,
          `import mlflow
from mlflow.genai.scorers import (
  Correctness, RetrievalGroundedness)
data = [{
  "inputs": {"question": "Return period?"},
  "expectations": {"expected_facts":
    ["30 days", "free of charge"]}}]
res = mlflow.genai.evaluate(
  data=data,
  predict_fn=app,
  scorers=[Correctness(),
           RetrievalGroundedness()])`,
          `example:
answer        "Within 30 days."
correctness   no   ("free of charge" missing)
groundedness  yes  (fact is in the chunk)`,
        ],
        [
          'Your own scorer and Guidelines',
          `rules:
1 the answer names a source [doc]
2 no promises about compensation`,
          `from mlflow.genai.scorers import (
  scorer, Guidelines)

@scorer
def has_source(outputs) -> bool:
  return "[doc" in str(outputs)

policy = Guidelines(
  name="no_promise",
  guidelines=["The response must not promise"
              " an amount of compensation"])

mlflow.genai.evaluate(
  data=data, predict_fn=app,
  scorers=[has_source, policy])`,
          `example:
row  has_source  no_promise
1    true        yes
2    false       yes
3    true        no`,
        ],
        [
          'A quality gate in CI',
          `a pull request changes the prompt
has_source on main: 0.96
allowed drop: 0.02`,
          `baseline = {"has_source/mean": 0.96}

with mlflow.start_run(
    run_name="pr-123",
    tags={"pr_number": "123"}):
  res = mlflow.genai.evaluate(
    data=dataset, predict_fn=app,
    scorers=[has_source, policy])

bad = {k: res.metrics[k]
  for k, old in baseline.items()
  if res.metrics[k] < old - 0.02}
if bad:
  raise SystemExit(f"Quality drop: {bad}")`,
          `example:
Quality drop: {'has_source/mean': 0.81}
CI is red, the prompt does not reach main`,
        ],
      ],
      z: [
        'Groundedness is not correctness: an answer can faithfully repeat an outdated document',
        'Check an LLM judge against people. <code>align()</code> needs at least 10 labelled traces, better 50–100',
        'Compare versions on one and the same question set',
      ],
    },
    de: {
      g: 'GenAI',
      t: 'Evaluation: Scorer und Judges',
      s: 'log 0 0 n Fragenset;srv 1 0 g Anwendung;bits 2 0 n Traces;gate 3 0 g Scorer;user 3 1 h Fachexperte',
      f: [
        '<code>mlflow.genai.evaluate()</code> schickt ein Fragenset durch die Anwendung und bewertet jeden Trace',
        'Referenzantworten brauchen Correctness, RetrievalSufficiency und ToolCallCorrectness',
        'Ohne Referenz laufen Safety, RelevanceToQuery, RetrievalRelevance, RetrievalGroundedness und Guidelines',
        'Eigene Prüfungen entstehen als <code>@scorer</code> in Python oder als LLM-Judge mit <code>make_judge</code>',
      ],
      e: [
        [
          'Bewertung mit Referenz',
          `eine Frage und die Fakten,
die in der Antwort stehen müssen`,
          `import mlflow
from mlflow.genai.scorers import (
  Correctness, RetrievalGroundedness)
data = [{
  "inputs": {"question": "Return period?"},
  "expectations": {"expected_facts":
    ["30 days", "free of charge"]}}]
res = mlflow.genai.evaluate(
  data=data,
  predict_fn=app,
  scorers=[Correctness(),
           RetrievalGroundedness()])`,
          `Beispiel:
answer        "Within 30 days."
correctness   no   ("free of charge" fehlt)
groundedness  yes  (Fakt steht im Chunk)`,
        ],
        [
          'Eigener Scorer und Guidelines',
          `Regeln:
1 die Antwort nennt eine Quelle [doc]
2 keine Zusagen zur Entschädigung`,
          `from mlflow.genai.scorers import (
  scorer, Guidelines)

@scorer
def has_source(outputs) -> bool:
  return "[doc" in str(outputs)

policy = Guidelines(
  name="no_promise",
  guidelines=["The response must not promise"
              " an amount of compensation"])

mlflow.genai.evaluate(
  data=data, predict_fn=app,
  scorers=[has_source, policy])`,
          `Beispiel:
Zeile  has_source  no_promise
1      true        yes
2      false       yes
3      true        no`,
        ],
        [
          'Qualitätsschwelle in CI',
          `ein Pull Request ändert den Prompt
has_source auf main: 0.96
erlaubter Rückgang: 0.02`,
          `baseline = {"has_source/mean": 0.96}

with mlflow.start_run(
    run_name="pr-123",
    tags={"pr_number": "123"}):
  res = mlflow.genai.evaluate(
    data=dataset, predict_fn=app,
    scorers=[has_source, policy])

bad = {k: res.metrics[k]
  for k, old in baseline.items()
  if res.metrics[k] < old - 0.02}
if bad:
  raise SystemExit(f"Quality drop: {bad}")`,
          `Beispiel:
Quality drop: {'has_source/mean': 0.81}
CI ist rot, der Prompt kommt nicht auf main`,
        ],
      ],
      z: [
        'Groundedness ist nicht Korrektheit: Die Antwort kann ein veraltetes Dokument treu wiedergeben',
        'Einen LLM-Judge mit Menschen abgleichen. <code>align()</code> braucht mindestens 10 gelabelte Traces, besser 50–100',
        'Versionen immer auf demselben Fragenset vergleichen',
      ],
    },
    quiz: [
      {
        topic: 'GenAI',
        level: 1,
        q: {
          ru: 'Каким встроенным judges нужен эталон (ground truth)?',
          en: 'Which built-in judges need ground truth?',
          de: 'Welche eingebauten Judges brauchen Ground Truth?',
        },
        code: null,
        options: [
          {
            t: { ru: 'Correctness', en: 'Correctness', de: 'Correctness' },
            ok: true,
            why: {
              ru: 'Ответ сверяется с ожидаемыми фактами.',
              en: 'The answer is compared with expected facts.',
              de: 'Die Antwort wird mit erwarteten Fakten verglichen.',
            },
          },
          {
            t: { ru: 'RetrievalSufficiency', en: 'RetrievalSufficiency', de: 'RetrievalSufficiency' },
            ok: true,
            why: {
              ru: 'Нужно знать факты, чтобы понять, хватило ли документов.',
              en: 'You need the facts to know if the documents were enough.',
              de: 'Ob die Dokumente reichen, zeigt erst der Abgleich mit Fakten.',
            },
          },
          {
            t: { ru: 'RetrievalGroundedness', en: 'RetrievalGroundedness', de: 'RetrievalGroundedness' },
            ok: false,
            why: {
              ru: 'Ответ сверяется с найденными документами.',
              en: 'The answer is compared with the retrieved documents.',
              de: 'Die Antwort wird mit den gefundenen Dokumenten verglichen.',
            },
          },
          {
            t: { ru: 'RelevanceToQuery', en: 'RelevanceToQuery', de: 'RelevanceToQuery' },
            ok: false,
            why: {
              ru: 'Ответ сверяется только с вопросом.',
              en: 'The answer is compared only with the question.',
              de: 'Die Antwort wird nur mit der Frage verglichen.',
            },
          },
        ],
        sum: {
          ru: 'Без эталона проверяют согласованность, с эталоном правильность.',
          en: 'Without ground truth you check consistency, with it correctness.',
          de: 'Ohne Referenz prüft man Stimmigkeit, mit Referenz Richtigkeit.',
        },
      },
      {
        topic: 'GenAI',
        level: 2,
        q: {
          ru: 'RetrievalGroundedness 0.97, Correctness 0.55. Что из этого следует?',
          en: 'RetrievalGroundedness is 0.97, Correctness is 0.55. What follows?',
          de: 'RetrievalGroundedness liegt bei 0.97, Correctness bei 0.55. Was folgt daraus?',
        },
        code: null,
        options: [
          {
            t: {
              ru: 'Модель часто выдумывает факты вне документов',
              en: 'The model often invents facts outside the documents',
              de: 'Das Modell erfindet oft Fakten jenseits der Dokumente',
            },
            ok: false,
            why: { ru: 'Высокая groundedness говорит об обратном.', en: 'High groundedness says the opposite.', de: 'Hohe Groundedness spricht dagegen.' },
          },
          {
            t: {
              ru: 'Поиск приносит неполные или неверные документы',
              en: 'Search brings back incomplete or wrong documents',
              de: 'Die Suche liefert unvollständige oder falsche Dokumente',
            },
            ok: true,
            why: {
              ru: 'Модель верно пересказывает плохой контекст.',
              en: 'The model faithfully repeats a poor context.',
              de: 'Das Modell gibt schlechten Kontext treu wieder.',
            },
          },
          {
            t: {
              ru: 'Следующим стоит проверить RetrievalSufficiency',
              en: 'RetrievalSufficiency is worth checking next',
              de: 'Als Nächstes lohnt der Blick auf RetrievalSufficiency',
            },
            ok: true,
            why: {
              ru: 'Она покажет, хватает ли найденного для ответа.',
              en: 'It shows whether the retrieved text is enough.',
              de: 'Sie zeigt, ob das Gefundene für die Antwort reicht.',
            },
          },
          {
            t: {
              ru: 'Нужно поднять temperature у модели ответа',
              en: 'The temperature of the answer model must go up',
              de: 'Die Temperature des Antwortmodells muss steigen',
            },
            ok: false,
            why: { ru: 'Случайность не добавит нужных документов.', en: 'Randomness does not add missing documents.', de: 'Zufall bringt keine fehlenden Dokumente.' },
          },
        ],
        sum: {
          ru: 'Пара метрик показывает слой ошибки: поиск или генерация.',
          en: 'The pair of metrics shows the faulty layer: retrieval or generation.',
          de: 'Das Metrikpaar zeigt die Fehlerebene: Suche oder Generierung.',
        },
      },
      {
        topic: 'GenAI',
        level: 3,
        q: {
          ru: 'LLM-судья по тону часто не согласен с экспертами. Команда берёт align(). Что верно?',
          en: 'An LLM judge for tone often disagrees with experts. The team uses align(). What is true?',
          de: 'Ein LLM-Judge für den Ton weicht oft von Experten ab. Das Team nutzt align(). Was stimmt?',
        },
        code: null,
        options: [
          {
            t: {
              ru: 'Нужны хотя бы 10 traces с оценками человека',
              en: 'At least 10 traces with human scores are needed',
              de: 'Nötig sind mindestens 10 Traces mit Bewertung durch Menschen',
            },
            ok: true,
            why: { ru: 'Для устойчивого результата лучше 50–100.', en: 'For a stable result 50–100 are better.', de: 'Für ein stabiles Ergebnis besser 50–100.' },
          },
          {
            t: {
              ru: 'Имя оценки человека должно совпадать с именем судьи',
              en: 'The human feedback name must match the judge name',
              de: 'Der Name des Feedbacks muss dem Judge-Namen gleichen',
            },
            ok: true,
            why: { ru: 'По имени MLflow находит пары оценок.', en: 'MLflow pairs the scores by name.', de: 'Über den Namen findet MLflow die Paare.' },
          },
          {
            t: {
              ru: 'После align() меняются веса модели приложения',
              en: 'After align() the weights of the app’s model change',
              de: 'Nach align() ändern sich die Gewichte des App-Modells',
            },
            ok: false,
            why: { ru: 'Меняется только судья.', en: 'Only the judge changes.', de: 'Es ändert sich nur der Judge.' },
          },
          {
            t: {
              ru: 'Метод подходит и судьям для целых диалогов',
              en: 'The method also suits judges for whole conversations',
              de: 'Die Methode passt auch zu Judges für ganze Dialoge',
            },
            ok: false,
            why: { ru: 'Multi-turn судьи не поддерживаются.', en: 'Multi-turn judges are not supported.', de: 'Multi-Turn-Judges werden nicht unterstützt.' },
          },
        ],
        sum: {
          ru: 'Судья это тоже модель. Его калибруют по оценкам людей.',
          en: 'A judge is a model too. Calibrate it with human scores.',
          de: 'Auch ein Judge ist ein Modell. Kalibriert wird er mit menschlichen Noten.',
        },
      },
      {
        topic: 'GenAI',
        level: 2,
        q: {
          ru: 'Подберите способ проверки. Какие решения разумны?',
          en: 'Choose the way to check. Which decisions make sense?',
          de: 'Wählen Sie die Prüfmethode. Welche Entscheidungen sind sinnvoll?',
        },
        code: null,
        options: [
          {
            t: {
              ru: 'Ответ это корректный JSON: scorer на Python',
              en: 'The answer is valid JSON: a Python scorer',
              de: 'Die Antwort ist gültiges JSON: Scorer in Python',
            },
            ok: true,
            why: { ru: 'Код точнее и дешевле судьи.', en: 'Code is more exact and cheaper than a judge.', de: 'Code ist genauer und günstiger als ein Judge.' },
          },
          {
            t: {
              ru: 'Вежливый тон без жаргона: judge Guidelines',
              en: 'Polite tone without jargon: the Guidelines judge',
              de: 'Höflicher Ton ohne Jargon: Judge Guidelines',
            },
            ok: true,
            why: {
              ru: 'Смысловое правило пишут обычным текстом.',
              en: 'A semantic rule is written in plain language.',
              de: 'Eine inhaltliche Regel steht in normaler Sprache.',
            },
          },
          {
            t: {
              ru: 'Время ответа меньше 2 с: LLM-судья по тексту',
              en: 'Response time under 2 s: an LLM judge on the text',
              de: 'Antwortzeit unter 2 s: LLM-Judge über den Text',
            },
            ok: false,
            why: { ru: 'Длительность уже записана в trace.', en: 'The duration is already in the trace.', de: 'Die Dauer steht schon im Trace.' },
          },
          {
            t: {
              ru: 'Регрессия после правки промпта: сравнение с main',
              en: 'Regression after a prompt edit: comparison with main',
              de: 'Regression nach Prompt-Änderung: Vergleich mit main',
            },
            ok: true,
            why: { ru: 'Один набор вопросов, два запуска.', en: 'One question set, two runs.', de: 'Ein Fragenset, zwei Läufe.' },
          },
        ],
        sum: {
          ru: 'Что можно измерить кодом, меряйте кодом. Judge нужен для смысла.',
          en: 'Measure with code what code can measure. Use a judge for meaning.',
          de: 'Was Code messen kann, misst Code. Der Judge prüft den Sinn.',
        },
      },
    ],
    sources: [
      'https://docs.databricks.com/aws/en/mlflow3/genai/eval-monitor/concepts/judges/',
      'https://docs.databricks.com/aws/en/mlflow3/genai/eval-monitor/concepts/judges/guidelines',
      'https://docs.databricks.com/aws/en/mlflow3/genai/eval-monitor/concepts/scorers',
      'https://docs.databricks.com/aws/en/mlflow3/genai/eval-monitor/concepts/eval-harness',
      'https://docs.databricks.com/aws/en/mlflow3/genai/eval-monitor/custom-scorers',
      'https://docs.databricks.com/aws/en/mlflow3/genai/eval-monitor/align-judges',
      'https://docs.databricks.com/aws/en/mlflow3/genai/eval-monitor/evaluate-in-ci',
    ],
  },
  {
    id: 'tracing',
    w: '0-1g 1-2g 2-3g 2-4h',
    ru: {
      g: 'GenAI',
      t: 'Tracing и мониторинг в production',
      s: 'user 0 0 n запрос;srv 1 0 g агент;log 2 0 g traces;gate 3 0 g scorers;user 3 1 h отзывы',
      f: [
        'Trace хранит дерево шагов (spans): вход, выход, время, токены и ошибки каждого шага',
        '<code>mlflow.langchain.autolog()</code> или <code>mlflow.openai.autolog()</code> пишут traces сами. Свой код помечают <code>@mlflow.trace</code>',
        'Для production храните traces в таблицах Unity Catalog: без лимита и с SQL. В experiment предел 100 000 traces',
        'Production monitoring (Beta) запускает те же scorers на доле живых traces, до 20 на experiment',
      ],
      e: [
        [
          'Увидеть шаги',
          `функция answer вызывает
search и generate
вопрос: где теряется время?`,
          `import mlflow

@mlflow.trace(span_type="RETRIEVER")
def search(q):
  return find_chunks(q)

@mlflow.trace(span_type="LLM")
def generate(q, docs):
  return call_model(q, docs)

@mlflow.trace
def answer(q):
  return generate(q, search(q))

answer("Return period?")`,
          `пример trace:
answer          2.9 с
  search        0.3 с
  generate      2.6 с`,
        ],
        [
          'Scorers на живом трафике',
          `безопасность: проверять всё
groundedness: дорогая проверка,
достаточно 10% успешных ответов`,
          `from mlflow.genai.scorers import (
  Safety, RetrievalGroundedness,
  ScorerSamplingConfig)

Safety().register(name="safety").start(
  sampling_config=ScorerSamplingConfig(
    sample_rate=1.0))

(RetrievalGroundedness()
  .register(name="grounded")
  .start(sampling_config=
    ScorerSamplingConfig(
      sample_rate=0.1,
      filter_string=
        "attributes.status = 'OK'")))`,
          `пример на 10 000 traces без ошибок:
safety     10 000 проверок
grounded   около 1 000 проверок
запуск каждые 15 минут`,
        ],
        [
          'Плохие ответы в набор тестов',
          `в production есть медленные ответы
цель: добавить их в набор оценки`,
          `import mlflow
import mlflow.genai.datasets as ds

slow = mlflow.search_traces(
  locations=["main.traces"],
  filter_string=
    "tag.environment = 'production' "
    "AND trace.execution_time_ms > 8000",
  order_by=["timestamp_ms DESC"],
  max_results=50)
data = ds.create_dataset(
  name="main.eval.slow_answers")
data = data.merge_records(slow)
len(data.to_df())`,
          `пример: 50
дальше эксперт добавляет expected_facts,
и набор работает в CI`,
        ],
      ],
      z: [
        'Свой scorer для мониторинга объявляют через <code>@scorer</code>, а imports пишут внутри функции',
        'На живых traces нет эталона, поэтому Correctness там не считают',
        'Для таблиц traces в Unity Catalog мало <code>ALL PRIVILEGES</code>: выдайте <code>MODIFY</code> и <code>SELECT</code> явно',
      ],
    },
    en: {
      g: 'GenAI',
      t: 'Tracing and production monitoring',
      s: 'user 0 0 n request;srv 1 0 g agent;log 2 0 g traces;gate 3 0 g scorers;user 3 1 h feedback',
      f: [
        'A trace holds a tree of steps (spans): input, output, time, tokens and errors of each step',
        '<code>mlflow.langchain.autolog()</code> or <code>mlflow.openai.autolog()</code> record traces for you. Mark your own code with <code>@mlflow.trace</code>',
        'For production, store traces in Unity Catalog tables: no limit and SQL access. An experiment holds at most 100,000 traces',
        'Production monitoring (Beta) runs the same scorers on a share of live traces, up to 20 per experiment',
      ],
      e: [
        [
          'See the steps',
          `function answer calls
search and generate
question: where does the time go?`,
          `import mlflow

@mlflow.trace(span_type="RETRIEVER")
def search(q):
  return find_chunks(q)

@mlflow.trace(span_type="LLM")
def generate(q, docs):
  return call_model(q, docs)

@mlflow.trace
def answer(q):
  return generate(q, search(q))

answer("Return period?")`,
          `example trace:
answer          2.9 s
  search        0.3 s
  generate      2.6 s`,
        ],
        [
          'Scorers on live traffic',
          `safety: check everything
groundedness: an expensive check,
10% of successful answers is enough`,
          `from mlflow.genai.scorers import (
  Safety, RetrievalGroundedness,
  ScorerSamplingConfig)

Safety().register(name="safety").start(
  sampling_config=ScorerSamplingConfig(
    sample_rate=1.0))

(RetrievalGroundedness()
  .register(name="grounded")
  .start(sampling_config=
    ScorerSamplingConfig(
      sample_rate=0.1,
      filter_string=
        "attributes.status = 'OK'")))`,
          `example for 10,000 traces without errors:
safety     10,000 checks
grounded   about 1,000 checks
runs every 15 minutes`,
        ],
        [
          'Bad answers become tests',
          `production has slow answers
goal: add them to the evaluation set`,
          `import mlflow
import mlflow.genai.datasets as ds

slow = mlflow.search_traces(
  locations=["main.traces"],
  filter_string=
    "tag.environment = 'production' "
    "AND trace.execution_time_ms > 8000",
  order_by=["timestamp_ms DESC"],
  max_results=50)
data = ds.create_dataset(
  name="main.eval.slow_answers")
data = data.merge_records(slow)
len(data.to_df())`,
          `example: 50
next an expert adds expected_facts
and the set runs in CI`,
        ],
      ],
      z: [
        'A custom scorer for monitoring is declared with <code>@scorer</code>, with imports inside the function',
        'Live traces have no ground truth, so Correctness does not run there',
        'For trace tables in Unity Catalog <code>ALL PRIVILEGES</code> is not enough: grant <code>MODIFY</code> and <code>SELECT</code> explicitly',
      ],
    },
    de: {
      g: 'GenAI',
      t: 'Tracing und Monitoring in Produktion',
      s: 'user 0 0 n Anfrage;srv 1 0 g Agent;log 2 0 g Traces;gate 3 0 g Scorer;user 3 1 h Feedback',
      f: [
        'Ein Trace hält einen Baum aus Schritten (Spans): Eingabe, Ausgabe, Dauer, Tokens und Fehler je Schritt',
        '<code>mlflow.langchain.autolog()</code> oder <code>mlflow.openai.autolog()</code> schreiben Traces selbst. Eigenen Code markiert <code>@mlflow.trace</code>',
        'In Produktion gehören Traces in Unity-Catalog-Tabellen: ohne Limit und mit SQL. Ein Experiment fasst höchstens 100.000 Traces',
        'Production Monitoring (Beta) lässt dieselben Scorer auf einem Anteil echter Traces laufen, bis 20 pro Experiment',
      ],
      e: [
        [
          'Schritte sichtbar machen',
          `Funktion answer ruft
search und generate auf
Frage: Wo geht die Zeit hin?`,
          `import mlflow

@mlflow.trace(span_type="RETRIEVER")
def search(q):
  return find_chunks(q)

@mlflow.trace(span_type="LLM")
def generate(q, docs):
  return call_model(q, docs)

@mlflow.trace
def answer(q):
  return generate(q, search(q))

answer("Return period?")`,
          `Beispiel-Trace:
answer          2.9 s
  search        0.3 s
  generate      2.6 s`,
        ],
        [
          'Scorer auf echtem Traffic',
          `Sicherheit: alles prüfen
Groundedness: teure Prüfung,
10 % der erfolgreichen Antworten reichen`,
          `from mlflow.genai.scorers import (
  Safety, RetrievalGroundedness,
  ScorerSamplingConfig)

Safety().register(name="safety").start(
  sampling_config=ScorerSamplingConfig(
    sample_rate=1.0))

(RetrievalGroundedness()
  .register(name="grounded")
  .start(sampling_config=
    ScorerSamplingConfig(
      sample_rate=0.1,
      filter_string=
        "attributes.status = 'OK'")))`,
          `Beispiel mit 10.000 fehlerfreien Traces:
safety     10.000 Prüfungen
grounded   etwa 1.000 Prüfungen
Lauf alle 15 Minuten`,
        ],
        [
          'Schlechte Antworten als Tests',
          `in Produktion gibt es langsame Antworten
Ziel: sie ins Bewertungsset aufnehmen`,
          `import mlflow
import mlflow.genai.datasets as ds

slow = mlflow.search_traces(
  locations=["main.traces"],
  filter_string=
    "tag.environment = 'production' "
    "AND trace.execution_time_ms > 8000",
  order_by=["timestamp_ms DESC"],
  max_results=50)
data = ds.create_dataset(
  name="main.eval.slow_answers")
data = data.merge_records(slow)
len(data.to_df())`,
          `Beispiel: 50
danach ergänzt ein Experte expected_facts
und das Set läuft in CI`,
        ],
      ],
      z: [
        'Ein eigener Scorer fürs Monitoring entsteht mit <code>@scorer</code>, Imports stehen in der Funktion',
        'Echte Traces haben keine Referenz, Correctness läuft dort also nicht',
        'Für Trace-Tabellen in Unity Catalog reicht <code>ALL PRIVILEGES</code> nicht: <code>MODIFY</code> und <code>SELECT</code> ausdrücklich vergeben',
      ],
    },
    quiz: [
      {
        topic: 'GenAI',
        level: 1,
        q: {
          ru: 'Ответ агента занял 9.1 с. Trace показан ниже. Какие выводы верны?',
          en: 'The agent took 9.1 s to answer. The trace is shown below. Which conclusions hold?',
          de: 'Die Antwort des Agents dauerte 9.1 s. Der Trace steht unten. Welche Schlüsse stimmen?',
        },
        code: `agent            9.1 s
  llm (plan)     0.9 s
  retriever      0.3 s
  tool: crm_api  6.4 s
  llm (answer)   1.5 s`,
        options: [
          {
            t: { ru: 'Сначала ускорять надо вызов crm_api', en: 'The crm_api call should be sped up first', de: 'Zuerst sollte der Aufruf crm_api schneller werden' },
            ok: true,
            why: { ru: 'Он занимает около 70% времени.', en: 'It takes about 70% of the time.', de: 'Er kostet rund 70 % der Zeit.' },
          },
          {
            t: {
              ru: 'Reranker сократит общее время ответа',
              en: 'A reranker will shorten the total response time',
              de: 'Ein Reranker verkürzt die gesamte Antwortzeit',
            },
            ok: false,
            why: { ru: 'Он добавит ещё один шаг.', en: 'It would add one more step.', de: 'Er fügt einen weiteren Schritt hinzu.' },
          },
          {
            t: { ru: 'Более быстрая LLM сэкономит не более 2.4 с', en: 'A faster LLM saves no more than 2.4 s', de: 'Ein schnelleres LLM spart höchstens 2.4 s' },
            ok: true,
            why: { ru: 'Обе LLM-части вместе: 0.9 + 1.5.', en: 'Both LLM parts together: 0.9 + 1.5.', de: 'Beide LLM-Teile zusammen: 0.9 + 1.5.' },
          },
          {
            t: {
              ru: 'Storage-optimized endpoint ускорит поиск',
              en: 'A storage-optimized endpoint speeds up search',
              de: 'Ein Storage-optimized Endpoint beschleunigt die Suche',
            },
            ok: false,
            why: {
              ru: 'Он медленнее standard, а поиск и так занимает 0.3 с.',
              en: 'It is slower than standard, and search takes only 0.3 s.',
              de: 'Er ist langsamer als Standard, die Suche braucht nur 0.3 s.',
            },
          },
        ],
        sum: {
          ru: 'Trace показывает, какой шаг чинить первым.',
          en: 'A trace shows which step to fix first.',
          de: 'Der Trace zeigt, welcher Schritt zuerst dran ist.',
        },
      },
      {
        topic: 'GenAI',
        level: 2,
        q: {
          ru: 'Настраивают мониторинг чата в production. Какие решения верны?',
          en: 'Monitoring of a production chat is being set up. Which decisions are right?',
          de: 'Für einen Chat in Produktion wird Monitoring eingerichtet. Welche Entscheidungen stimmen?',
        },
        code: null,
        options: [
          {
            t: {
              ru: 'Safety с sample_rate 1.0, дорогие judges с 0.1',
              en: 'Safety at sample_rate 1.0, expensive judges at 0.1',
              de: 'Safety mit sample_rate 1.0, teure Judges mit 0.1',
            },
            ok: true,
            why: {
              ru: 'Критичное проверяют полностью, дорогое выборочно.',
              en: 'Check critical things fully, expensive ones by sample.',
              de: 'Kritisches voll prüfen, Teures stichprobenartig.',
            },
          },
          {
            t: { ru: 'Correctness на всех traces без разметки', en: 'Correctness on all traces without any labels', de: 'Correctness auf allen Traces ohne Labels' },
            ok: false,
            why: { ru: 'Для неё нужны ожидаемые факты.', en: 'It needs expected facts.', de: 'Dafür braucht es erwartete Fakten.' },
          },
          {
            t: { ru: 'Свой scorer в виде класса с состоянием', en: 'A custom scorer written as a class with state', de: 'Ein eigener Scorer als Klasse mit Zustand' },
            ok: false,
            why: {
              ru: 'В мониторинге работают только функции с @scorer.',
              en: 'Monitoring accepts only functions with @scorer.',
              de: 'Im Monitoring gehen nur Funktionen mit @scorer.',
            },
          },
          {
            t: {
              ru: 'Блокировка плохого ответа с помощью scorer',
              en: 'Blocking a bad answer by means of a scorer',
              de: 'Das Blockieren schlechter Antworten per Scorer',
            },
            ok: false,
            why: {
              ru: 'Scorer работает после ответа. Блокирует guardrail.',
              en: 'A scorer runs after the answer. A guardrail blocks.',
              de: 'Ein Scorer läuft nach der Antwort. Blockieren kann ein Guardrail.',
            },
          },
        ],
        sum: {
          ru: 'Мониторинг измеряет, guardrail вмешивается.',
          en: 'Monitoring measures, a guardrail intervenes.',
          de: 'Monitoring misst, ein Guardrail greift ein.',
        },
      },
      {
        topic: 'GenAI',
        level: 2,
        q: {
          ru: 'Где хранить traces чата с 40 000 запросов в день?',
          en: 'Where should traces of a chat with 40,000 requests a day be stored?',
          de: 'Wo speichert man Traces eines Chats mit 40.000 Anfragen am Tag?',
        },
        code: null,
        options: [
          {
            t: {
              ru: 'В experiment: лимита на число traces там нет',
              en: 'In the experiment: it has no limit on the number of traces',
              de: 'Im Experiment: Dort gibt es kein Limit für Traces',
            },
            ok: false,
            why: {
              ru: 'Предел 100 000, он кончится на третий день.',
              en: 'The limit is 100,000, reached on day three.',
              de: 'Das Limit liegt bei 100.000, erreicht am dritten Tag.',
            },
          },
          {
            t: { ru: 'В таблицах Unity Catalog: лимита нет', en: 'In Unity Catalog tables: there is no limit', de: 'In Unity-Catalog-Tabellen: Es gibt kein Limit' },
            ok: true,
            why: {
              ru: 'Это рекомендуемый вариант для production.',
              en: 'This is the recommended choice for production.',
              de: 'Das ist die empfohlene Wahl für Produktion.',
            },
          },
          {
            t: {
              ru: 'Там же, чтобы читать traces запросами SQL',
              en: 'The same place, so that SQL can query the traces',
              de: 'Ebenda, damit SQL die Traces abfragen kann',
            },
            ok: true,
            why: {
              ru: 'Traces лежат в Delta в формате OpenTelemetry.',
              en: 'Traces are Delta tables in OpenTelemetry format.',
              de: 'Traces liegen als Delta im OpenTelemetry-Format vor.',
            },
          },
          {
            t: {
              ru: 'Там же, потому что доступ задают через GRANT',
              en: 'The same place, because access is set with GRANT',
              de: 'Ebenda, weil der Zugriff über GRANT läuft',
            },
            ok: true,
            why: {
              ru: 'Права на схему и таблицы, а не на experiment.',
              en: 'Privileges on schema and tables, not on the experiment.',
              de: 'Rechte auf Schema und Tabellen, nicht auf das Experiment.',
            },
          },
        ],
        sum: {
          ru: 'Experiment остаётся экраном просмотра, а данные лежат в Unity Catalog.',
          en: 'The experiment stays the viewing screen, the data lives in Unity Catalog.',
          de: 'Das Experiment bleibt die Ansicht, die Daten liegen in Unity Catalog.',
        },
      },
      {
        topic: 'GenAI',
        level: 3,
        q: {
          ru: 'Команда считает ошибки 429 по inference table шлюза. Что верно?',
          en: 'A team counts 429 errors from the gateway inference table. What is true?',
          de: 'Ein Team zählt 429-Fehler aus der Inference Table des Gateways. Was stimmt?',
        },
        code: null,
        options: [
          {
            t: {
              ru: 'Часть строк с 429 может отсутствовать в таблице',
              en: 'Some rows with status 429 may be missing in the table',
              de: 'Manche Zeilen mit 429 können in der Tabelle fehlen',
            },
            ok: true,
            why: { ru: 'То же касается 401, 403 и 500.', en: 'The same goes for 401, 403 and 500.', de: 'Das gilt auch für 401, 403 und 500.' },
          },
          {
            t: {
              ru: 'Свежие запросы могут появиться с задержкой до часа',
              en: 'Recent requests can arrive with a delay of up to an hour',
              de: 'Neue Anfragen kommen teils bis zu einer Stunde später',
            },
            ok: true,
            why: { ru: 'Для быстрых alerts таблица не подходит.', en: 'The table does not suit fast alerts.', de: 'Für schnelle Alerts taugt die Tabelle nicht.' },
          },
          {
            t: {
              ru: 'Запрос на 12 MiB не попадёт в таблицу с телом',
              en: 'The body of a 12 MiB request will not be in the table',
              de: 'Der Inhalt einer 12-MiB-Anfrage fehlt in der Tabelle',
            },
            ok: true,
            why: { ru: 'Записи больше 10 MiB не пишутся.', en: 'Payloads above 10 MiB are not logged.', de: 'Inhalte über 10 MiB werden nicht protokolliert.' },
          },
          {
            t: {
              ru: 'Таблица хранит только счётчики, без текста ответов',
              en: 'The table holds only counters without response text',
              de: 'Die Tabelle enthält nur Zähler, keine Antworttexte',
            },
            ok: false,
            why: { ru: 'В ней есть колонки request и response.', en: 'It has the columns request and response.', de: 'Sie hat die Spalten request und response.' },
          },
        ],
        sum: {
          ru: 'Inference table нужна для разбора содержимого, а не для точного счёта отказов.',
          en: 'An inference table is for studying content, not for exact failure counts.',
          de: 'Die Inference Table dient der Inhaltsanalyse, nicht der exakten Fehlerzählung.',
        },
      },
    ],
    sources: [
      'https://docs.databricks.com/aws/en/mlflow3/genai/tracing/overview',
      'https://docs.databricks.com/aws/en/mlflow3/genai/tracing/manual-tracing',
      'https://docs.databricks.com/aws/en/mlflow3/genai/tracing/trace-unity-catalog',
      'https://docs.databricks.com/aws/en/mlflow3/genai/tracing/observe-with-traces/query-via-sdk',
      'https://docs.databricks.com/aws/en/mlflow3/genai/eval-monitor/production-monitoring',
      'https://docs.databricks.com/aws/en/mlflow3/genai/eval-monitor/build-eval-dataset',
      'https://docs.databricks.com/aws/en/ai-gateway/inference-tables',
    ],
  },
  {
    id: 'gateway',
    w: '0-1g 1-2g 2-3g 2-4h 2-5',
    ru: {
      g: 'GenAI',
      t: 'Unity Gateway: доступ, лимиты, расходы',
      s: 'user 0 0 n приложение;gate 1 0 h права, лимиты;srv 2 0 g model service;srv 3 0 n модель A 90%;srv 3 1 h модель B 10%;log 2 1 n usage, cost',
      f: [
        'Unity Gateway раньше назывался AI Gateway. Model service это объект Unity Catalog: доступ даёт <code>EXECUTE</code>',
        'Rate limits: запросы (QPM) и токены (TPM) в минуту для службы, пользователя или группы. По умолчанию лимитов нет',
        'Traffic splitting делит запросы между моделями, до 10 направлений. Fallbacks повторяют запрос на запасной модели при 429 и 5xx',
        'Расходы лежат в <code>system.ai_gateway.cost</code>, вызовы и токены в <code>system.ai_gateway.usage</code>',
      ],
      e: [
        [
          'Вызов с тегом проекта',
          `служба main.ai.support_chat
проект chatbot должен быть виден
в отчёте о расходах`,
          `import json
from openai import OpenAI
client = OpenAI(api_key=token, base_url=
  "https://<workspace-url>"
  "/ai-gateway/mlflow/v1")
r = client.chat.completions.create(
  model="main.ai.support_chat",
  messages=[{"role": "user",
             "content": "Return period?"}],
  max_tokens=200,
  extra_headers={
    "Databricks-Ai-Gateway-Request-Tags":
      json.dumps({"project": "chatbot"})})`,
          `ответ модели
+ строка в system.ai_gateway.usage:
request_tags = {"project": "chatbot"}`,
        ],
        [
          'Расходы по проектам',
          `cost: сумма по каждому вызову
usage: теги и пользователь
ключ: request_id + invocation_id`,
          `SELECT u.request_tags['project'] AS project,
  round(SUM(COALESCE(
    c.cost_info.list_cost,
    c.external_cost_info.estimated_cost
  )), 2) AS usd
FROM system.ai_gateway.cost c
LEFT JOIN system.ai_gateway.usage u
  ON c.account_id = u.account_id
 AND c.workspace_id = u.workspace_id
 AND c.request_metadata.request_id
   = u.request_id
 AND c.request_metadata.invocation_id
   = u.invocation_id
WHERE c.event_time >=
  current_date() - INTERVAL 30 DAYS
GROUP BY ALL ORDER BY usd DESC`,
          `пример:
project   usd
chatbot   812.40
null      95.10   <- вызовы без тега
search    40.75`,
        ],
        [
          'Какой лимит сработает',
          `служба: 1000 QPM
группа analysts: 200 QPM на всех
пользователь ann: 50 QPM
ann входит в analysts`,
          `def check(user, sent, group_sent, total):
  own = {"ann": 50}
  if total >= 1000:
    return "429 service"
  if user in own:
    over = sent >= own[user]
    return "429 user" if over else "ok"
  return ("429 group" if group_sent >= 200
          else "ok")

check("ann", 50, 120, 400)
check("ann", 10, 200, 400)
check("bob", 10, 200, 400)
check("bob", 1, 5, 1000)`,
          `ann, 50 своих       429 user
ann, группа 200     ok
bob, группа 200     429 group
bob, служба 1000    429 service`,
        ],
      ],
      z: [
        'По умолчанию все пользователи аккаунта имеют <code>EXECUTE</code> на <code>system.ai</code>. Для контроля снимите этот grant',
        'Бюджет блокирует приблизительно: часть запросов успеет пройти сверх порога',
        'Общий лимит службы останавливает всех сразу, даже тех, у кого свой лимит не исчерпан',
      ],
    },
    en: {
      g: 'GenAI',
      t: 'Unity Gateway: access, limits, cost',
      s: 'user 0 0 n application;gate 1 0 h grants, limits;srv 2 0 g model service;srv 3 0 n model A 90%;srv 3 1 h model B 10%;log 2 1 n usage, cost',
      f: [
        'Unity Gateway used to be called AI Gateway. A model service is a Unity Catalog object: <code>EXECUTE</code> gives access',
        'Rate limits: requests (QPM) and tokens (TPM) per minute for a service, user or group. There are no limits by default',
        'Traffic splitting shares requests between models, up to 10 destinations. Fallbacks retry on a backup model after 429 and 5xx',
        'Cost is in <code>system.ai_gateway.cost</code>, calls and tokens are in <code>system.ai_gateway.usage</code>',
      ],
      e: [
        [
          'A call with a project tag',
          `service main.ai.support_chat
project chatbot must be visible
in the cost report`,
          `import json
from openai import OpenAI
client = OpenAI(api_key=token, base_url=
  "https://<workspace-url>"
  "/ai-gateway/mlflow/v1")
r = client.chat.completions.create(
  model="main.ai.support_chat",
  messages=[{"role": "user",
             "content": "Return period?"}],
  max_tokens=200,
  extra_headers={
    "Databricks-Ai-Gateway-Request-Tags":
      json.dumps({"project": "chatbot"})})`,
          `the model answer
+ a row in system.ai_gateway.usage:
request_tags = {"project": "chatbot"}`,
        ],
        [
          'Cost by project',
          `cost: amount for each call
usage: tags and user
key: request_id + invocation_id`,
          `SELECT u.request_tags['project'] AS project,
  round(SUM(COALESCE(
    c.cost_info.list_cost,
    c.external_cost_info.estimated_cost
  )), 2) AS usd
FROM system.ai_gateway.cost c
LEFT JOIN system.ai_gateway.usage u
  ON c.account_id = u.account_id
 AND c.workspace_id = u.workspace_id
 AND c.request_metadata.request_id
   = u.request_id
 AND c.request_metadata.invocation_id
   = u.invocation_id
WHERE c.event_time >=
  current_date() - INTERVAL 30 DAYS
GROUP BY ALL ORDER BY usd DESC`,
          `example:
project   usd
chatbot   812.40
null      95.10   <- calls without a tag
search    40.75`,
        ],
        [
          'Which limit applies',
          `service: 1000 QPM
group analysts: 200 QPM shared
user ann: 50 QPM
ann is a member of analysts`,
          `def check(user, sent, group_sent, total):
  own = {"ann": 50}
  if total >= 1000:
    return "429 service"
  if user in own:
    over = sent >= own[user]
    return "429 user" if over else "ok"
  return ("429 group" if group_sent >= 200
          else "ok")

check("ann", 50, 120, 400)
check("ann", 10, 200, 400)
check("bob", 10, 200, 400)
check("bob", 1, 5, 1000)`,
          `ann, 50 of her own  429 user
ann, group at 200   ok
bob, group at 200   429 group
bob, service 1000   429 service`,
        ],
      ],
      z: [
        'By default all account users have <code>EXECUTE</code> on <code>system.ai</code>. Remove that grant to take control',
        'A budget blocks approximately: some requests get through above the threshold',
        'The service limit stops everyone at once, even users below their own limit',
      ],
    },
    de: {
      g: 'GenAI',
      t: 'Unity Gateway: Zugriff, Limits, Kosten',
      s: 'user 0 0 n Anwendung;gate 1 0 h Rechte, Limits;srv 2 0 g Model Service;srv 3 0 n Modell A 90 %;srv 3 1 h Modell B 10 %;log 2 1 n usage, cost',
      f: [
        'Unity Gateway hieß früher AI Gateway. Ein Model Service ist ein Unity-Catalog-Objekt: <code>EXECUTE</code> gibt Zugriff',
        'Rate Limits: Anfragen (QPM) und Tokens (TPM) pro Minute für Service, Nutzer oder Gruppe. Standardmäßig gibt es keine',
        'Traffic Splitting verteilt Anfragen auf bis zu 10 Ziele. Fallbacks wiederholen bei 429 und 5xx auf einem Ersatzmodell',
        'Kosten stehen in <code>system.ai_gateway.cost</code>, Aufrufe und Tokens in <code>system.ai_gateway.usage</code>',
      ],
      e: [
        [
          'Aufruf mit Projekt-Tag',
          `Service main.ai.support_chat
Projekt chatbot soll sichtbar sein
im Kostenbericht`,
          `import json
from openai import OpenAI
client = OpenAI(api_key=token, base_url=
  "https://<workspace-url>"
  "/ai-gateway/mlflow/v1")
r = client.chat.completions.create(
  model="main.ai.support_chat",
  messages=[{"role": "user",
             "content": "Return period?"}],
  max_tokens=200,
  extra_headers={
    "Databricks-Ai-Gateway-Request-Tags":
      json.dumps({"project": "chatbot"})})`,
          `Antwort des Modells
+ Zeile in system.ai_gateway.usage:
request_tags = {"project": "chatbot"}`,
        ],
        [
          'Kosten pro Projekt',
          `cost: Betrag pro Aufruf
usage: Tags und Nutzer
Schlüssel: request_id + invocation_id`,
          `SELECT u.request_tags['project'] AS project,
  round(SUM(COALESCE(
    c.cost_info.list_cost,
    c.external_cost_info.estimated_cost
  )), 2) AS usd
FROM system.ai_gateway.cost c
LEFT JOIN system.ai_gateway.usage u
  ON c.account_id = u.account_id
 AND c.workspace_id = u.workspace_id
 AND c.request_metadata.request_id
   = u.request_id
 AND c.request_metadata.invocation_id
   = u.invocation_id
WHERE c.event_time >=
  current_date() - INTERVAL 30 DAYS
GROUP BY ALL ORDER BY usd DESC`,
          `Beispiel:
project   usd
chatbot   812.40
null      95.10   <- Aufrufe ohne Tag
search    40.75`,
        ],
        [
          'Welches Limit greift',
          `Service: 1000 QPM
Gruppe analysts: 200 QPM gemeinsam
Nutzer ann: 50 QPM
ann gehört zu analysts`,
          `def check(user, sent, group_sent, total):
  own = {"ann": 50}
  if total >= 1000:
    return "429 service"
  if user in own:
    over = sent >= own[user]
    return "429 user" if over else "ok"
  return ("429 group" if group_sent >= 200
          else "ok")

check("ann", 50, 120, 400)
check("ann", 10, 200, 400)
check("bob", 10, 200, 400)
check("bob", 1, 5, 1000)`,
          `ann, 50 eigene      429 user
ann, Gruppe 200     ok
bob, Gruppe 200     429 group
bob, Service 1000   429 service`,
        ],
      ],
      z: [
        'Standardmäßig haben alle Account-Nutzer <code>EXECUTE</code> auf <code>system.ai</code>. Für Kontrolle diesen Grant entfernen',
        'Ein Budget blockiert nur ungefähr: einige Anfragen gehen über der Schwelle noch durch',
        'Das Service-Limit stoppt alle zugleich, auch Nutzer unter ihrem eigenen Limit',
      ],
    },
    quiz: [
      {
        topic: 'GenAI',
        level: 1,
        q: {
          ru: 'Модель службы дала сбой. Настроены fallbacks. Что верно?',
          en: 'The model behind a service fails. Fallbacks are configured. What is true?',
          de: 'Das Modell hinter einem Service fällt aus. Fallbacks sind eingerichtet. Was stimmt?',
        },
        code: null,
        options: [
          {
            t: {
              ru: 'Запрос повторится на запасной модели после 429 или 5xx',
              en: 'The request is retried on a backup after 429 or 5xx',
              de: 'Nach 429 oder 5xx geht die Anfrage an ein Ersatzmodell',
            },
            ok: true,
            why: {
              ru: 'Это сбои, при которых помогает другая модель.',
              en: 'These are failures another model can solve.',
              de: 'Bei solchen Fehlern hilft ein anderes Modell.',
            },
          },
          {
            t: {
              ru: 'Запрос уходит на все запасные модели одновременно',
              en: 'The request goes to all backup models at the same time',
              de: 'Die Anfrage geht an alle Ersatzmodelle gleichzeitig',
            },
            ok: false,
            why: {
              ru: 'Их пробуют по очереди до первого успеха.',
              en: 'They are tried one by one until one succeeds.',
              de: 'Sie werden nacheinander bis zum ersten Erfolg versucht.',
            },
          },
          {
            t: {
              ru: 'Порядок запасных моделей задаёт владелец службы',
              en: 'The service owner sets the order of the backup models',
              de: 'Die Reihenfolge der Ersatzmodelle legt der Owner fest',
            },
            ok: true,
            why: { ru: 'Шлюз идёт точно по списку.', en: 'The gateway follows the list exactly.', de: 'Das Gateway folgt genau der Liste.' },
          },
          {
            t: {
              ru: 'История попыток видна в колонке routing_information',
              en: 'The attempts are visible in the column routing_information',
              de: 'Die Versuche stehen in der Spalte routing_information',
            },
            ok: true,
            why: { ru: 'Колонка есть в system.ai_gateway.usage.', en: 'The column is in system.ai_gateway.usage.', de: 'Die Spalte steht in system.ai_gateway.usage.' },
          },
        ],
        sum: {
          ru: 'Fallbacks повышают доступность, но каждый повтор добавляет время.',
          en: 'Fallbacks raise availability, but every retry adds time.',
          de: 'Fallbacks erhöhen die Verfügbarkeit, jeder Versuch kostet Zeit.',
        },
      },
      {
        topic: 'GenAI',
        level: 2,
        q: {
          ru: 'Сотрудникам нужны только две модели из system.ai. Что нужно сделать?',
          en: 'Employees should use only two models from system.ai. What must be done?',
          de: 'Mitarbeitende sollen nur zwei Modelle aus system.ai nutzen. Was ist zu tun?',
        },
        code: null,
        options: [
          {
            t: {
              ru: 'Снять у account users EXECUTE на схеме system.ai',
              en: 'Remove EXECUTE on schema system.ai from account users',
              de: 'account users das EXECUTE auf Schema system.ai entziehen',
            },
            ok: true,
            why: { ru: 'Право на схеме открывает все её модели.', en: 'A schema grant opens every model in it.', de: 'Ein Recht auf dem Schema öffnet alle Modelle.' },
          },
          {
            t: {
              ru: 'Дать EXECUTE на каждой из двух model services',
              en: 'Grant EXECUTE on each of the two model services',
              de: 'EXECUTE auf jedem der zwei Model Services vergeben',
            },
            ok: true,
            why: { ru: 'Плюс нужны USE CATALOG и USE SCHEMA.', en: 'USE CATALOG and USE SCHEMA are needed too.', de: 'Dazu kommen USE CATALOG und USE SCHEMA.' },
          },
          {
            t: {
              ru: 'Поставить остальным моделям бюджет в один доллар',
              en: 'Set a budget of one dollar on all the other models',
              de: 'Den anderen Modellen ein Budget von einem Dollar geben',
            },
            ok: false,
            why: { ru: 'Бюджет ограничивает расходы, а не доступ.', en: 'A budget limits spending, not access.', de: 'Ein Budget begrenzt Kosten, nicht den Zugriff.' },
          },
          {
            t: {
              ru: 'Попросить команды не вызывать остальные модели',
              en: 'Ask the teams not to call any of the other models',
              de: 'Die Teams bitten, andere Modelle nicht aufzurufen',
            },
            ok: false,
            why: { ru: 'Без grants правило ничем не обеспечено.', en: 'Without grants nothing enforces the rule.', de: 'Ohne Grants setzt nichts die Regel durch.' },
          },
        ],
        sum: {
          ru: 'Сначала снимите широкий grant, потом выдайте точечные.',
          en: 'First remove the broad grant, then add narrow ones.',
          de: 'Erst den breiten Grant entfernen, dann gezielt vergeben.',
        },
      },
      {
        topic: 'GenAI',
        level: 3,
        q: {
          ru: 'Финансы просят жёсткий потолок расходов на LLM. Что честно ответить про бюджеты шлюза?',
          en: 'Finance asks for a hard cap on LLM cost. What is an honest answer about gateway budgets?',
          de: 'Finance wünscht eine harte Obergrenze für LLM-Kosten. Was sagt man ehrlich über Gateway-Budgets?',
        },
        code: null,
        options: [
          {
            t: {
              ru: 'Ни один доллар сверх порога потратить нельзя',
              en: 'Not a single dollar above the threshold can be spent',
              de: 'Über der Schwelle wird kein einziger Dollar mehr ausgegeben',
            },
            ok: false,
            why: {
              ru: 'Блокировка приблизительная, часть запросов проходит.',
              en: 'Blocking is approximate, some requests pass.',
              de: 'Die Sperre ist ungefähr, einige Anfragen gehen durch.',
            },
          },
          {
            t: {
              ru: 'Бюджет может слать письма и блокировать запросы',
              en: 'A budget can send emails and it can block requests',
              de: 'Ein Budget kann E-Mails senden und Anfragen sperren',
            },
            ok: true,
            why: { ru: 'Удобно: письмо при 80%, блок при 100%.', en: 'A good setup: email at 80%, block at 100%.', de: 'Sinnvoll: E-Mail bei 80 %, Sperre bei 100 %.' },
          },
          {
            t: {
              ru: 'Бюджет покрывает и provisioned throughput',
              en: 'A budget also covers provisioned throughput',
              de: 'Ein Budget erfasst auch Provisioned Throughput',
            },
            ok: false,
            why: {
              ru: 'Такие расходы бюджеты шлюза не учитывают.',
              en: 'Gateway budgets do not include that cost.',
              de: 'Diese Kosten zählen Gateway-Budgets nicht mit.',
            },
          },
          {
            t: {
              ru: 'Бюджет проекта можно задать по request tags',
              en: 'A project budget can be scoped by request tags',
              de: 'Ein Projektbudget lässt sich über Request Tags setzen',
            },
            ok: false,
            why: {
              ru: 'Бюджеты смотрят на теги службы, не запроса.',
              en: 'Budgets match service tags, not request tags.',
              de: 'Budgets nutzen Service Tags, keine Request Tags.',
            },
          },
        ],
        sum: {
          ru: 'Потолок приблизительный. Порог ставьте с запасом и добавьте TPM.',
          en: 'The cap is approximate. Set the threshold with a margin and add TPM limits.',
          de: 'Die Grenze ist ungefähr. Schwelle mit Reserve setzen und TPM ergänzen.',
        },
      },
      {
        topic: 'GenAI',
        level: 2,
        q: {
          ru: 'Новую модель хотят проверить на живом трафике, не меняя код приложений. Что подходит?',
          en: 'A new model should be tried on live traffic without changing application code. What fits?',
          de: 'Ein neues Modell soll an echtem Traffic getestet werden, ohne den App-Code zu ändern. Was passt?',
        },
        code: null,
        options: [
          {
            t: {
              ru: 'Traffic splitting 90/10 внутри одной model service',
              en: 'A 90/10 traffic split inside one model service',
              de: 'Traffic Splitting 90/10 in einem Model Service',
            },
            ok: true,
            why: {
              ru: 'Приложение вызывает то же имя службы.',
              en: 'The application calls the same service name.',
              de: 'Die Anwendung ruft denselben Service-Namen auf.',
            },
          },
          {
            t: {
              ru: 'Fallback на новую модель для десятой части запросов',
              en: 'A fallback to the new model for a tenth of requests',
              de: 'Ein Fallback auf das neue Modell für jede zehnte Anfrage',
            },
            ok: false,
            why: { ru: 'Fallback срабатывает только после сбоя.', en: 'A fallback runs only after a failure.', de: 'Ein Fallback greift nur nach einem Fehler.' },
          },
          {
            t: {
              ru: 'Сравнение моделей по destination_name в usage',
              en: 'Comparing models by destination_name in usage',
              de: 'Ein Modellvergleich über destination_name in usage',
            },
            ok: true,
            why: {
              ru: 'Там же есть latency_ms и число токенов.',
              en: 'latency_ms and token counts are there too.',
              de: 'Dort stehen auch latency_ms und Tokenzahlen.',
            },
          },
          {
            t: {
              ru: 'Оценка качества обеих моделей через evaluate()',
              en: 'Quality evaluation of both models with evaluate()',
              de: 'Eine Qualitätsbewertung beider Modelle mit evaluate()',
            },
            ok: true,
            why: {
              ru: 'Шлюз даёт скорость и цену, но не качество.',
              en: 'The gateway shows speed and cost, not quality.',
              de: 'Das Gateway zeigt Tempo und Kosten, nicht Qualität.',
            },
          },
        ],
        sum: {
          ru: 'Имя службы постоянно, а модель за ним меняет владелец.',
          en: 'The service name stays, the owner changes the model behind it.',
          de: 'Der Service-Name bleibt, der Owner wechselt das Modell dahinter.',
        },
      },
    ],
    sources: [
      'https://docs.databricks.com/aws/en/ai-gateway/',
      'https://docs.databricks.com/aws/en/ai-gateway/govern-model-services',
      'https://docs.databricks.com/aws/en/ai-gateway/rate-limits',
      'https://docs.databricks.com/aws/en/ai-gateway/budgets',
      'https://docs.databricks.com/aws/en/ai-gateway/configure-traffic-splitting',
      'https://docs.databricks.com/aws/en/ai-gateway/usage-tracking',
      'https://docs.databricks.com/aws/en/ai-gateway/cost-observability',
      'https://docs.databricks.com/aws/en/ai-gateway/request-tagging',
    ],
  },
]);
