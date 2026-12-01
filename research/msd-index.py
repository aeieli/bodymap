"""Build research/msd-index.json from the extracted MSD Manual app packages.

Keeps only the directory (section, chapter, topic titles, sub-headings, keywords,
links to msdmanuals.cn) and the symptom index. Article bodies are never read.

Usage: python3 -I research/msd-index.py research/samples/msd
"""
import json
import pathlib
import sys

SITE = 'https://www.msdmanuals.cn'
EDITIONS = {'consumer': 'zh-Consumer', 'professional': 'zh-Professional'}


def load(path):
    return json.loads(path.read_text(encoding='utf-8-sig'))


def link(uri):
    return SITE + uri.removeprefix('/zh') if uri else None


def subtopics(nodes):
    return [{'title': n['Title'], 'children': subtopics(n.get('Children') or [])} for n in nodes or []]


def edition(json_dir):
    sections = []
    for s in load(json_dir / 'sections.json')['sections']:
        chapters = []
        for c in load(json_dir / f"{s['SectionId']}.json")['chapters']:
            chapters.append({
                'title': c['Title'],
                'en': c['DisplayTitle'],
                'topics': [{
                    'id': t['TopicId'],
                    'title': t['Title'],
                    'en': t['DisplayTitle'],
                    'url': link(t['Url']),
                    'synonyms': t.get('Synonym') or '',
                    'keywords': [k.strip() for k in (t.get('Keywords') or '').split(',') if k.strip()],
                    'headings': subtopics(t.get('SubTopics')),
                } for t in c['Topics']],
            })
        sections.append({'title': s['Title'], 'en': s['DisplayTitle'], 'chapters': chapters})

    symptoms = []
    for group in load(json_dir / 'symptoms.json')['SymptomsGroup']:
        for sym in group['Symptoms']:
            symptoms.append({'group': group['Title'], 'title': sym['Text'], 'url': link(sym['Uri'])})
    return {'sections': sections, 'symptoms': symptoms}


def main(root):
    root = pathlib.Path(root)
    out = {name: edition(root / folder / 'Json') for name, folder in EDITIONS.items()}
    dest = pathlib.Path(__file__).with_name('msd-index.json')
    dest.write_text(json.dumps(out, ensure_ascii=False, indent=1), encoding='utf-8')
    for name, ed in out.items():
        topics = sum(len(c['topics']) for s in ed['sections'] for c in s['chapters'])
        print(f"{name}: {len(ed['sections'])} sections, {topics} topics, {len(ed['symptoms'])} symptoms")


if __name__ == '__main__':
    main(sys.argv[1])
