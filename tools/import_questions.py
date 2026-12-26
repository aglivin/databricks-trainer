#!/usr/bin/env python3
"""Проверяет research/*.json и собирает app/exam3.js.
  python3 tools/import_questions.py --check   только проверка, черновики допустимы
  python3 tools/import_questions.py           сборка: каждый вопрос должен быть verified
"""
import glob, json, os, re, sys
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
TOPICS = ['Код: Python и SQL', 'Загрузка данных', 'Преобразования', 'Мониторинг и алерты', 'Цена и скорость',
          'Безопасность', 'Governance', 'Отладка и деплой', 'Моделирование', 'Архитектура', 'GenAI']
read = lambda f: open(os.path.join(R, 'app', f), encoding='utf-8').read()
LESSONS = set(re.findall(r"id:\s*'([a-z]+)'", read('new.js'))) | set(re.findall(r"""["']?id["']?:\s*["']([a-z]+)["']""", read('lessons.js')))
for f in glob.glob(os.path.join(R, 'app', 'lessons-*.js')):
    LESSONS |= set(re.findall(r"""["']?\bid["']?:\s*["']([a-z]+)["']""", read(os.path.basename(f))))
DOCS = ('https://docs.databricks.com/', 'https://www.databricks.com/', 'https://docs.delta.io/', 'https://spark.apache.org/',
        'https://mlflow.org/', 'https://iceberg.apache.org/')
norm = lambda s: re.sub(r'\W+', '', s.lower())
check = '--check' in sys.argv
err, warn, out, seen, spread = [], [], [], {}, {}
known = norm(read('exam.js') + read('exam2.js'))
files = sorted(f for f in glob.glob(os.path.join(R, 'research', '*.json')) if not f.endswith(('example.json', 'lesson-corrections.json')))
for f in files:
    name = os.path.basename(f)
    try:
        data = json.load(open(f, encoding='utf-8'))
        assert isinstance(data, list), 'нужен массив вопросов'
    except Exception as e:
        err.append(f'{name}: {e}'); continue
    for i, q in enumerate(data, 1):
        w = f'{name} #{i}'
        try:
            o = q['options']; text = q['question'].strip()
            if q['topic'] not in TOPICS: err.append(f'{w}: неизвестная тема «{q["topic"]}»')
            if q['level'] not in (1, 2, 3): err.append(f'{w}: level 1, 2 или 3')
            if q.get('lesson') and q['lesson'] not in LESSONS: err.append(f'{w}: нет урока «{q["lesson"]}»')
            if len(o) != 4: err.append(f'{w}: нужно ровно 4 варианта'); continue
            for x in o:
                if type(x['correct']) is not bool: err.append(f'{w}: correct должен быть true или false')
                if len(x['why'].strip()) < 10: err.append(f'{w}: нет объяснения у «{x["text"][:40]}»')
                if re.search(r'\b(вариант|ответ|option)\s+[A-DА-Г]\b', x['why'], re.I): err.append(f'{w}: ссылка на букву, а варианты перемешиваются')
            L = [len(x['text']) for x in o]
            if max(L) > 1.9 * min(L): warn.append(f'{w}: длина вариантов сильно разная {L}')
            if len({norm(x['text']) for x in o}) < 4: err.append(f'{w}: варианты повторяются')
            src = q.get('sources') or []
            if not src or not all(re.match(r'https?://', u) for u in src): err.append(f'{w}: нет ссылки на источник')
            if q.get('verified') is not True:
                (warn if check else err).append(f'{w}: ещё не проверен по документации')
            elif not any(u.startswith(DOCS) for u in src): err.append(f'{w}: verified, но нет ссылки на официальную документацию')
            if re.search(r'azure|microsoft|fabric|synapse|power bi', json.dumps(q, ensure_ascii=False), re.I): err.append(f'{w}: вопрос про Microsoft')
            k = norm(text[:70])
            if k in seen: err.append(f'{w}: повтор {seen[k]}')
            elif k in known: err.append(f'{w}: такой вопрос уже есть в приложении')
            seen[k] = w
            n = sum(x['correct'] for x in o); spread[n] = spread.get(n, 0) + 1
            out.append([TOPICS.index(q['topic']), q['level'], q.get('lesson') or '', text, q.get('code') or None,
                        [[x['text'], int(x['correct']), x['why']] for x in o], q['summary'], src])
        except (KeyError, TypeError, AttributeError, ValueError) as e:
            err.append(f'{w}: ошибка в поле {e}')
print(f'Файлов {len(files)}, вопросов {len(out)}. Верных вариантов: {dict(sorted(spread.items()))}')
for x in warn: print('  внимание:', x)
for x in err: print('  ОШИБКА:', x)
if err: sys.exit(1)
if not check:
    open(os.path.join(R, 'app', 'exam3.js'), 'w', encoding='utf-8').write('const EX3=' + json.dumps(out, ensure_ascii=False, separators=(',', ':')).replace('</', '<\\/') + ';\n')
    print('Готово: app/exam3.js')
