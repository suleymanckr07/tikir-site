# Türkçe sayfa yolu → dillerdeki yol
LANGS = ['en', 'de', 'ru', 'ar']
SAYFA = {
    '':                   {'en': '',              'de': '',               'ru': '',                'ar': ''},
    'ozellikler':         {'en': 'features',      'de': 'funktionen',     'ru': 'vozmozhnosti',    'ar': 'features'},
    'sektorler':          {'en': 'industries',    'de': 'branchen',       'ru': 'otrasli',         'ar': 'industries'},
    'restoran':           {'en': 'restaurant',    'de': 'restaurant',     'ru': 'restoran',        'ar': 'restaurant'},
    'kafe':               {'en': 'cafe',          'de': 'cafe',           'ru': 'kafe',            'ar': 'cafe'},
    'pastane':            {'en': 'bakery',        'de': 'baeckerei',      'ru': 'konditerskaya',   'ar': 'bakery'},
    'market':             {'en': 'retail',        'de': 'markt',          'ru': 'magazin',         'ar': 'market'},
    'giyim':              {'en': 'clothing',      'de': 'bekleidung',     'ru': 'odezhda',         'ar': 'clothing'},
    'berber':             {'en': 'barber',        'de': 'friseur',        'ru': 'barbershop',      'ar': 'barber'},
    'oto-yikama':         {'en': 'car-wash',      'de': 'autowaesche',    'ru': 'avtomoyka',       'ar': 'car-wash'},
    'teknik-servis':      {'en': 'repair-shop',   'de': 'reparatur',      'ru': 'remont',          'ar': 'repair-shop'},
    'otel':               {'en': 'hotel',         'de': 'hotel',          'ru': 'gostinica',       'ar': 'hotel'},
    'guvenlik':           {'en': 'security',      'de': 'sicherheit',     'ru': 'bezopasnost',     'ar': 'security'},
    'canli-demo':         {'en': 'live-demo',     'de': 'live-demo',      'ru': 'demo',            'ar': 'live-demo'},
    'canli-demo/uygulama':{'en': 'live-demo/app', 'de': 'live-demo/app',  'ru': 'demo/app',        'ar': 'live-demo/app'},
    'ihtiyac-analizi':    {'en': 'needs-check',   'de': 'bedarfsanalyse', 'ru': 'podbor',          'ar': 'needs-check'},
    'yenilikler':         {'en': 'whats-new',     'de': 'neuigkeiten',    'ru': 'novoe',           'ar': 'whats-new'},
    'kvkk':               {'en': 'privacy',       'de': 'datenschutz',    'ru': 'konfidencialnost','ar': 'privacy'},
    'cerez':              {'en': 'cookies',       'de': 'cookies',        'ru': 'cookies',         'ar': 'cookies'},
    'kullanim-kosullari': {'en': 'terms',         'de': 'nutzungsbedingungen', 'ru': 'usloviya',   'ar': 'terms'},
    'rehber':             {'en': 'guide',         'de': 'ratgeber',       'ru': 'gid',             'ar': 'guide'},
    # zaten o dilde yazılmış, korunan sayfalar (yalnız üst menü ve altbilgi yenilenir)
    'fiyatlar':           {'en': 'pricing',       'de': 'preise',         'ru': 'ceny',            'ar': 'pricing'},
    'iletisim':           {'en': 'contact',       'de': 'kontakt',        'ru': 'kontakty',        'ar': 'contact'},
    'qr-menu':            {'en': 'qr-menu',       'de': 'qr-menue',       'ru': 'qr-menyu',        'ar': 'qr-menu'},
}
KORUNAN = {'fiyatlar', 'iletisim', 'qr-menu'}
YAZI = {
    'restoran-adisyon-programi-secimi': 'choosing-restaurant-pos',
    'qr-menu-nasil-hazirlanir':         'qr-menu-how-to',
    'menu-muhendisligi-nedir':          'menu-engineering',
    'veresiye-defteri-dijital':         'digital-tab-book',
    'berber-randevu-bos-koltuk':        'barber-empty-chairs',
    'oto-yikama-prim-hesaplama':        'car-wash-commission',
}
for k, v in YAZI.items():
    SAYFA['rehber/' + k] = {L: SAYFA['rehber'][L] + '/' + v for L in LANGS}

def yol(tr_key, L):
    """'otel' → 'en/hotel' ; '' → 'en'"""
    if L == 'tr': return tr_key
    k = SAYFA.get(tr_key)
    if k is None: return None
    return (L + '/' + k[L]).rstrip('/')
