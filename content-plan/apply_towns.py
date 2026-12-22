"""Apply researched town content to exportCitiesData.js.
Usage (from repo root): python3 content-plan/apply_towns.py <batch.json>
batch.json: {"country/slug": {"h1","mt","md","intro","region","p":[..],"ind":[..],
             "faq":[[q,a],..],"src":[wikipedia titles or full URLs],"ll":[lat,lon] or null,"port": optional override}}
"""
import json, math, sys

F = 'frontend/src/assets/data/exportCitiesData.js'
W = 'https://en.wikipedia.org/wiki/'
# Seaports verified on Wikipedia (2026-12-03); coordinates approximate (port city).
PORTS = {
    'saudi-arabia': [
        ('Jeddah Islamic Port, Jeddah', 21.484, 39.173, 'Jeddah_Islamic_Port'),
        ('King Abdulaziz Port, Dammam', 26.489, 50.201, 'King_Abdulaziz_Port'),
        ('Jubail Commercial Port, Jubail', 27.02, 49.66, 'Jubail'),
        ('Yanbu Commercial Port, Yanbu', 24.067, 38.05, 'Yanbu_Commercial_Port'),
        ('Port of Jazan, Jizan', 16.89, 42.56, 'Jizan'),
    ],
    # Oman (verified 2026-12-12): Port Sultan Qaboos moved its cargo to Sohar in 2014, so it is not listed.
    'oman': [
        ('SOHAR Port and Freezone, Liwa', 24.50417, 56.61028, 'Port_of_Sohar'),
        ('Port of Salalah, Raysut', 16.94806, 54.00889, 'Port_of_Salalah'),
    ],
}
DIRS = ['north', 'north-east', 'east', 'south-east', 'south', 'south-west', 'west', 'north-west']


def km(a, b, c, d):
    p = math.pi / 180
    h = math.sin((c - a) * p / 2) ** 2 + math.cos(a * p) * math.cos(c * p) * math.sin((d - b) * p / 2) ** 2
    return 6371 * 2 * math.asin(math.sqrt(h))


def bearing(a, b, c, d):
    p = math.pi / 180
    y = math.sin((d - b) * p) * math.cos(c * p)
    x = math.cos(a * p) * math.sin(c * p) - math.sin(a * p) * math.cos(c * p) * math.cos((d - b) * p)
    return DIRS[round((math.degrees(math.atan2(y, x)) % 360) / 45) % 8]


def port_text(country, ll, pk=None):
    ports = [p for p in PORTS[country] if not pk or pk in p[0]]
    if not ll:
        return None, None
    name, la, lo, src = min(ports, key=lambda p: km(ll[0], ll[1], p[1], p[2]))
    d = km(ll[0], ll[1], la, lo)
    if d < 25:
        return f'{name}, in or beside the city (sea freight)', W + src
    return f'{name}, roughly {round(d, -1):.0f} km {bearing(ll[0], ll[1], la, lo)} in a straight line (sea freight)', W + src


def main(path):
    s = open(F).read()
    i, j = s.index('{'), s.rindex('}')
    data = json.loads(s[i:j + 1])
    batch = json.load(open(path))
    for key, b in batch.items():
        e = data[key]
        country = key.split('/')[0]
        assert len(b['mt']) <= 60, (key, len(b['mt']))
        assert len(b['md']) <= 155, (key, len(b['md']))
        assert 2 <= len(b['faq']) <= 3 and len(b['ind']) == 3 and len(b['p']) == 2, key
        city = e['city']
        port, psrc = (b['port'], None) if b.get('port') else port_text(country, b.get('ll'), b.get('pk'))
        e.pop('whyThisCity', None)
        e.pop('faqQ1', None)
        e.update({
            'h1': b['h1'], 'metaTitle': b['mt'], 'metaDescription': b['md'],
            'keywords': f'flange supplier {city.lower()}; flange manufacturer for {city.lower()}; '
                        f'flange price {city.lower()}; flange exporter to {e["country"].lower()}',
            'standards': 'ASME B16.5 / B16.47', 'intro': b['intro'],
        })
        srcs = [t if t.startswith('http') else W + t.replace(' ', '_') for t in b['src']]  # full URLs for non-Wikipedia sources
        srcs += [psrc] if psrc and psrc not in srcs else []
        local = {'region': b['region'], 'paragraphs': b['p'], 'industries': b['ind'], 'sources': srcs}
        if port:
            local['port'] = port
        e['local'] = local
        e['faqs'] = [{'q': q, 'a': a} for q, a in b['faq']]
    open(F, 'w').write(s[:i] + json.dumps(data, indent=2, ensure_ascii=False) + s[j + 1:])
    print('applied', len(batch))


if __name__ == '__main__':
    main(sys.argv[1])
