#!/usr/bin/env python3
"""Gece Avcıları · App Store Connect API
Kullanım: asc_gece.py setup|status|submit|ship|withdraw
Ortam: APP_STORE_KEY_ID, APP_STORE_ISSUER_ID, APP_STORE_KEY_PATH, APP_ID, VERSION, RELEASE_TYPE
"""
import os, sys, time, hashlib, glob
import jwt, requests

APP_ID = os.environ.get('APP_ID', '').strip()
BUNDLE = 'com.gulergamestudios.geceavcilari'
VERSION = os.environ.get('VERSION', '1.0.0').strip()
RELEASE_TYPE = os.environ.get('RELEASE_TYPE', 'AFTER_APPROVAL').strip() or 'AFTER_APPROVAL'
PREV_APP_ID = os.environ.get('PREV_APP_ID', '6830630846')  # Büyük Yemin: inceleme iletişim bilgisi buradan kopyalanır
BASE = 'https://api.appstoreconnect.apple.com'
MODE = (sys.argv[1] if len(sys.argv) > 1 else '') or 'status'
SITE = 'https://furkan7224.github.io/gece-avcilari/'
PRIVACY = SITE + 'gizlilik.html'

INFO = {  # appInfoLocalizations
    'tr': {'name': 'Gece Avcıları: Doğaüstü Av', 'subtitle': 'Vakaları çöz, yaratıkları avla', 'privacyPolicyUrl': PRIVACY},
    'en-US': {'name': 'Night Hunters: Gece Avcıları', 'subtitle': 'Supernatural mystery hunts', 'privacyPolicyUrl': PRIVACY + '#en'},
}

DESC_TR = """Gece çöktüğünde kasabalar susar. Sen susmazsın.

Gece Avcıları, doğaüstü yaratıkların izini sürdüğün stratejik bir korku ve gizem oyunu. Siyah klasik araban, sahte rozetlerin ve bagajındaki silahlarla dünyanın dört bir yanından gelen vakaları çöz.

VAKAYI ÇÖZ
Morg, olay yeri, tanıklar, arşiv ve yerel bar. Her yerden farklı ipuçları toplanır, kanıt panosuna iğnelenir. Bazı ipuçları seni yanıltır.

YARATIĞI TEŞHİS ET
Vampir mi, kurt adam mı, intikamcı bir ruh mu? 32 yaratık, her birinin kendi zayıf noktası. Yanlış teşhis, bagajda yanlış silah demek.

TAKTİK AVLAR
Her hamle önemli. Yaratığın niyetini oku, ortamı kullan, ritüeli tamamla. Tek başına değilsin: ortağının kendi kişiliği ve ruh hali var, kararlarına itiraz da edebilir.

ORTAĞINLA KONUŞ
Telsizden ortağınla sohbet et: vakayı tartış, şaka yap, dertleş.

PREMIUM HİKÂYE MODLARI
Beş sinematik hikâye: Dede Korkut'un Mührü (Albastı, Karakoncolos, Gulyabani ve Tepegöz), Ölüm Meleği'nin Gölgesi, Kavşaktaki Anlaşma, Kayıp Ortak ve Mühürler Kırılıyor. Ara sahneler, kararlarına göre değişen sonlar ve hikâyeye özel boss savaşları. Herhangi bir hikâyeyi alınca reklamlar tamamen kalkar.

AVCI BİLETİ (İSTEĞE BAĞLI ABONELİK)
Aylık, otomatik yenilenen abonelik: bütün hikâyeler, reklamsız oyun, sınırsız Kutsal Muska ve her gün 300 altın. Ödeme, satın alma onaylandığında Apple hesabından alınır. Abonelik, dönem bitmeden en az 24 saat önce iptal edilmezse otomatik olarak yenilenir. Aboneliği App Store hesap ayarlarından yönetebilir ve iptal edebilirsin.
Kullanım Koşulları (EULA): https://www.apple.com/legal/internet-services/itunes/dev/stdeula/
Gizlilik Politikası: https://furkan7224.github.io/gece-avcilari/gizlilik.html

AYRICA
• Üç farklı ortak: Cole, Mara ve Kerem
• Yaralar, bulaşmalar ve kurtarma görevleri
• Melek Sariel ile iş birliği
• Silah geliştirme, iksirler ve araç garajı
• Türkçe ve İngilizce, internetsiz oynanabilir

Rozetini tak. Bagajı doldur. Karanlık seni bekliyor."""

DESC_EN = """When night falls, towns go quiet. You don't.

Night Hunters is a strategic horror mystery game about tracking supernatural creatures. With a black classic car, fake badges and a trunk full of weapons, you take on cases from all over the world.

SOLVE THE CASE
The morgue, the crime scene, witnesses, the archives and the local bar. Every place gives different clues, pinned to your evidence board. Some of them will mislead you.

DIAGNOSE THE CREATURE
Vampire, werewolf or vengeful spirit? 32 creatures, each with its own weak spot. A wrong diagnosis means the wrong weapon in the trunk.

TACTICAL HUNTS
Every move matters. Read the creature's intent, use the terrain, complete the ritual. You're not alone: your partner has their own personality and moods, and may push back on your calls.

TALK TO YOUR PARTNER
Chat with your partner on the radio: discuss the case, joke around, share your worries.

PREMIUM STORY MODES
Five cinematic stories: The Seal of Dede Korkut (Albasti, Karakoncolos, Gulyabani and Tepegoz), Shadow of the Reaper, The Crossroads Deal, Lost Partner and The Seals Are Breaking. Cutscenes, endings shaped by your choices and exclusive boss fights. Buying any story removes all ads.

HUNTER PASS (OPTIONAL SUBSCRIPTION)
A monthly auto-renewing subscription: all stories, no ads, unlimited Holy Charms and 300 gold every day. Payment is charged to your Apple account at confirmation of purchase. The subscription renews automatically unless cancelled at least 24 hours before the end of the current period. Manage or cancel it anytime in your App Store account settings.
Terms of Use (EULA): https://www.apple.com/legal/internet-services/itunes/dev/stdeula/
Privacy Policy: https://furkan7224.github.io/gece-avcilari/gizlilik.html#en

ALSO
• Three partners: Cole, Mara and Kerem
• Wounds, infections and rescue missions
• Team up with the angel Sariel
• Weapon upgrades, potions and a garage of cars
• English and Turkish, playable offline

Pin on your badge. Load the trunk. The dark is waiting."""

VERLOC = {
    'tr': {'description': DESC_TR,
           'keywords': 'hayalet,vampir,kurt adam,iblis,korku,gizem,dedektif,strateji,rpg,doğaüstü,melek,cadı,macera,av',
           'promotionalText': 'Siyah klasik bir araba, sahte rozetler ve dünyanın dört bir yanından gelen mühürlü mektuplar. İpuçlarını topla, yaratığı teşhis et ve ortağınla avla.',
           'supportUrl': SITE, 'marketingUrl': SITE},
    'en-US': {'description': DESC_EN,
              'keywords': 'ghost,vampire,werewolf,demon,horror,mystery,detective,strategy,rpg,supernatural,angel,witch,monster',
              'promotionalText': 'A black classic car, fake badges and sealed letters from all over the world. Gather clues, diagnose the creature and hunt it with your partner.',
              'supportUrl': SITE + '#en', 'marketingUrl': SITE + '#en'},
}
WHATSNEW = {
    'tr': "• YENİ HİKÂYE: Dede Korkut'un Mührü! Albastı, Karakoncolos, Gulyabani ve Tepegöz'e karşı 5 bölümlük sinematik av\n• Kutsal Muska: avda düşersen son dövüşten devam et (günde 1 ücretsiz)\n• Avcı Bileti: bütün hikâyeler, reklamsız oyun ve sınırsız muska tek abonelikte\n• Günün fırsatı: her gün bir hikâye %30 indirimli\n• Yeni avcılara 48 saat %20 indirim\n• Hata düzeltmeleri",
    'en-US': "• NEW STORY: The Seal of Dede Korkut! A 5-chapter cinematic hunt against Albasti, Karakoncolos, Gulyabani and Tepegoz\n• Holy Charm: fall in a hunt and continue from the final fight (1 free a day)\n• Hunter Pass: all stories, no ads and unlimited charms in one subscription\n• Deal of the day: one story 30% off every day\n• New hunters get 20% off for 48 hours\n• Bug fixes",
}
IAP_BASE = BUNDLE + '.'
IAPS = [  # (ürün kimliği, ABD fiyatı, tr ad, tr açıklama, en ad, en açıklama)
    ('story_all', '5.99', 'Tüm Hikâyeler', '5 premium hikâyenin hepsi ve reklamsız oyun', 'All Stories', 'All 5 premium stories and no ads'),
    ('story_turk', '1.99', "Dede Korkut'un Mührü", '5 bölümlük Anadolu masalı hikâyesi + reklamsız', 'The Seal of Dede Korkut', '5-chapter Anatolian legend story + no ads'),
    ('story_all_back', '4.19', 'Tüm Hikâyeler (Hoş Geldin)', '5 hikâyenin hepsi + reklamsız · %30 indirim', 'All Stories (Welcome Back)', 'All 5 stories + no ads · 30% off'),
    ('story_turk_deal', '1.39', "Dede Korkut'un Mührü (Fırsat)", 'Günün fırsatı · %30 indirim + reklamsız', 'Seal of Dede Korkut (Deal)', 'Deal of the day · 30% off + no ads'),
    ('story_olum_deal', '1.39', "Ölüm Meleği (Fırsat)", 'Günün fırsatı · %30 indirim + reklamsız', 'Shadow of the Reaper (Deal)', 'Deal of the day · 30% off + no ads'),
    ('story_anlasma_deal', '1.39', 'Kavşaktaki Anlaşma (Fırsat)', 'Günün fırsatı · %30 indirim + reklamsız', 'The Crossroads Deal (Deal)', 'Deal of the day · 30% off + no ads'),
    ('story_kayip_deal', '1.39', 'Kayıp Ortak (Fırsat)', 'Günün fırsatı · %30 indirim + reklamsız', 'Lost Partner (Deal)', 'Deal of the day · 30% off + no ads'),
    ('story_muhur_deal', '1.39', 'Mühürler Kırılıyor (Fırsat)', 'Günün fırsatı · %30 indirim + reklamsız', 'The Seals Are Breaking (Deal)', 'Deal of the day · 30% off + no ads'),
    ('muska_3', '0.99', '3 Kutsal Muska', 'Avda düşünce son dövüşten devam et', '3 Holy Charms', 'Continue from the final fight when you fall', 'CONSUMABLE'),
    ('muska_10', '2.49', '10 Kutsal Muska', 'Avda düşünce son dövüşten devam et', '10 Holy Charms', 'Continue from the final fight when you fall', 'CONSUMABLE'),
    ('story_olum', '1.99', "Ölüm Meleği'nin Gölgesi", '5 bölümlük premium hikâye ve reklamsız oyun', 'Shadow of the Reaper', '5-chapter premium story and no ads'),
    ('story_anlasma', '1.99', 'Kavşaktaki Anlaşma', '5 bölümlük premium hikâye ve reklamsız oyun', 'The Crossroads Deal', '5-chapter premium story and no ads'),
    ('story_kayip', '1.99', 'Kayıp Ortak', '5 bölümlük premium hikâye ve reklamsız oyun', 'Lost Partner', '5-chapter premium story and no ads'),
    ('story_all_intro', '4.79', 'Tüm Hikâyeler (İndirimli)', '5 hikâyenin hepsi + reklamsız · %20 indirim', 'All Stories (Intro Deal)', 'All 5 stories + no ads · 20% off'),
    ('story_muhur', '1.99', 'Mühürler Kırılıyor', '5 bölümlük premium hikâye ve reklamsız oyun', 'The Seals Are Breaking', '5-chapter premium story and no ads'),
]
IAP_SHOT = 'ci/iap-review.png'
SUB_SHOT = 'ci/sub-review.png'
SHOTS = {'tr': 'magaza/ios/tr/*.jpg', 'en-US': 'magaza/ios/en/*.jpg'}
SHOT_TYPE = os.environ.get('SHOT_TYPE', 'APP_IPHONE_67')

REVIEW_NOTES = ("Gece Avcıları / Night Hunters is a single-player strategy game. No account or login is required; all progress is stored on the device.\n"
                "The game supports Turkish and English (switch at the top right).\n"
                "Ads: Google AdMob. An interstitial ad may appear after a case ends (never during the first two cases). Rewarded ads are optional: "
                "\"Watch an ad\" to heal heavy wounds, or to get a last chance when both hunters fall during a hunt.\n"
                "App Tracking Transparency is requested on the first tap, before any ad is loaded.\n"
                "In-app purchases: five premium story modes (non-consumable), sold one by one or together as \"All Stories\"; time-limited discounted versions of the same content (deal of the day, new-hunter and welcome-back offers); consumable \"Holy Charms\" that let the player continue the final fight of a hunt after falling (1 free per day via a rewarded ad); and the optional \"Hunter Pass\" monthly auto-renewing subscription (all stories, no ads, unlimited charms, daily gold) with Terms of Use and Privacy Policy links under the purchase button. They are shown on the main (Shelter) screen "
                "under \"Book of Legends\" and in a one-time pop-up after the first case. Buying any story also removes all ads. "
                "\"Restore purchases\" is in every purchase sheet.\n"
                "The game contains no simulated gambling: the pool hall is a fixed-pay night shift with no wagering and no chance of losing money.")

AGE = {  # yalnızca API'nin döndürdüğü alanlar gönderilir
    'violenceCartoonOrFantasy': 'FREQUENT_OR_INTENSE',
    'horrorOrFearThemes': 'FREQUENT_OR_INTENSE',
    'alcoholTobaccoOrDrugUseOrReferences': 'INFREQUENT_OR_MILD',
    'gamblingSimulated': 'NONE',
    'gunsOrOtherWeapons': 'FREQUENT_OR_INTENSE',
    'matureOrSuggestiveThemes': 'NONE', 'medicalOrTreatmentInformation': 'NONE', 'profanityOrCrudeHumor': 'NONE',
    'sexualContentGraphicAndNudity': 'NONE', 'sexualContentOrNudity': 'NONE', 'violenceRealistic': 'NONE',
    'violenceRealisticProlongedGraphicOrSadistic': 'NONE', 'contests': 'NONE',
    'gambling': False, 'unrestrictedWebAccess': False, 'lootBox': False, 'messagingAndChat': False,
    'userGeneratedContent': False, 'advertising': True, 'parentalControls': False, 'ageAssurance': False,
    'healthOrWellnessTopics': False,
}


def token():
    key = open(os.environ['APP_STORE_KEY_PATH']).read()
    now = int(time.time())
    return jwt.encode({'iss': os.environ['APP_STORE_ISSUER_ID'].strip(), 'iat': now, 'exp': now + 1100, 'aud': 'appstoreconnect-v1'},
                      key, algorithm='ES256', headers={'kid': os.environ['APP_STORE_KEY_ID'].strip(), 'typ': 'JWT'})


S = requests.Session()


def call(method, path, body=None, ok=(200, 201, 204), soft=False):
    url = path if path.startswith('http') else BASE + path
    r = S.request(method, url, json=body, headers={'Authorization': 'Bearer ' + token(), 'Content-Type': 'application/json'})
    if r.status_code not in ok:
        print('HATA', method, path, r.status_code, r.text[:1500], flush=True)
        if soft:
            return None
        raise SystemExit(1)
    return r.json() if r.text else {}


def log(*a):
    print('•', *a, flush=True)


def app_info():
    infos = call('GET', f'/v1/apps/{APP_ID}/appInfos')['data']
    for i in infos:  # düzenlenebilir olan
        if i['attributes'].get('appStoreState') in ('PREPARE_FOR_SUBMISSION', 'DEVELOPER_REJECTED', 'REJECTED', 'METADATA_REJECTED', None) or \
           i['attributes'].get('state') in ('PREPARE_FOR_SUBMISSION', 'REJECTED', None):
            return i
    return infos[0]


def find_or_create_version():
    r = call('GET', f'/v1/apps/{APP_ID}/appStoreVersions?filter[platform]=IOS&limit=10')
    for v in r['data']:
        if v['attributes']['versionString'] == VERSION:
            return v
    for v in r['data']:
        if v['attributes']['appStoreState'] in ('PREPARE_FOR_SUBMISSION', 'DEVELOPER_REJECTED', 'REJECTED', 'METADATA_REJECTED'):
            return call('PATCH', f"/v1/appStoreVersions/{v['id']}", {'data': {'type': 'appStoreVersions', 'id': v['id'], 'attributes': {'versionString': VERSION}}})['data']
    v = call('POST', '/v1/appStoreVersions', {'data': {'type': 'appStoreVersions', 'attributes': {'platform': 'IOS', 'versionString': VERSION, 'releaseType': RELEASE_TYPE},
                                                        'relationships': {'app': {'data': {'type': 'apps', 'id': APP_ID}}}}})['data']
    log('Sürüm oluşturuldu', VERSION)
    return v


def setup_app_info():
    info = app_info()
    iid = info['id']
    call('PATCH', f'/v1/appInfos/{iid}', {'data': {'type': 'appInfos', 'id': iid, 'relationships': {
        'primaryCategory': {'data': {'type': 'appCategories', 'id': 'GAMES'}},
        'primarySubcategoryOne': {'data': {'type': 'appCategories', 'id': 'GAMES_ROLE_PLAYING'}},
        'primarySubcategoryTwo': {'data': {'type': 'appCategories', 'id': 'GAMES_ADVENTURE'}}}}}, soft=True)
    log('Kategori: Oyunlar › Rol Yapma, Macera')
    locs = {l['attributes']['locale']: l for l in call('GET', f'/v1/appInfos/{iid}/appInfoLocalizations')['data']}
    for loc, attrs in INFO.items():
        if loc in locs:
            call('PATCH', f"/v1/appInfoLocalizations/{locs[loc]['id']}", {'data': {'type': 'appInfoLocalizations', 'id': locs[loc]['id'], 'attributes': attrs}}, soft=True)
        else:
            call('POST', '/v1/appInfoLocalizations', {'data': {'type': 'appInfoLocalizations', 'attributes': dict(attrs, locale=loc),
                  'relationships': {'appInfo': {'data': {'type': 'appInfos', 'id': iid}}}}}, soft=True)
        log('Uygulama bilgisi:', loc, attrs['name'])
    # yaş derecelendirmesi
    ar = call('GET', f'/v1/appInfos/{iid}/ageRatingDeclaration', soft=True)
    if ar and ar.get('data'):
        cur = ar['data']['attributes']
        attrs = {k: v for k, v in AGE.items() if k in cur}
        r = None
        for _ in range(12):
            r = call('PATCH', f"/v1/ageRatingDeclarations/{ar['data']['id']}", {'data': {'type': 'ageRatingDeclarations', 'id': ar['data']['id'], 'attributes': attrs}}, ok=(200, 409), soft=True)
            errs = (r or {}).get('errors') or []
            if not errs:
                break
            miss = [e.get('source', {}).get('pointer', '').split('/')[-1] for e in errs]
            changed = False
            for m in miss:
                if not m:
                    continue
                if m not in attrs:
                    attrs[m] = False; changed = True
                elif attrs[m] is False:
                    attrs[m] = 'NONE'; changed = True
            print('  yaş alanı eklendi:', miss, [e.get('detail') for e in errs][:2])
            if not changed:
                break
            r = None
        log('Yaş derecelendirmesi', 'kaydedildi' if r and not r.get('errors') else 'KAYDEDİLEMEDİ')
    # içerik hakları
    call('PATCH', f'/v1/apps/{APP_ID}', {'data': {'type': 'apps', 'id': APP_ID, 'attributes': {'contentRightsDeclaration': 'DOES_NOT_USE_THIRD_PARTY_CONTENT'}}}, soft=True)
    log('İçerik hakları: üçüncü taraf içerik yok')


def setup_price():
    pts = call('GET', f'/v1/apps/{APP_ID}/appPricePoints?filter[territory]=USA&limit=200', soft=True)
    free = [p for p in (pts or {}).get('data', []) if float(p['attributes'].get('customerPrice') or 0) == 0]
    if not free:
        log('Ücretsiz fiyat noktası bulunamadı; fiyatı elle ayarla')
        return
    body = {'data': {'type': 'appPriceSchedules', 'relationships': {
        'app': {'data': {'type': 'apps', 'id': APP_ID}},
        'baseTerritory': {'data': {'type': 'territories', 'id': 'USA'}},
        'manualPrices': {'data': [{'type': 'appPrices', 'id': '${price1}'}]}}},
        'included': [{'type': 'appPrices', 'id': '${price1}', 'attributes': {'startDate': None},
                      'relationships': {'appPricePoint': {'data': {'type': 'appPricePoints', 'id': free[0]['id']}}}}]}
    r = call('POST', '/v1/appPriceSchedules', body, ok=(200, 201, 409), soft=True)
    log('Fiyat: Ücretsiz', 'ayarlandı' if r and not r.get('errors') else ('zaten ayarlı / ' + str((r or {}).get('errors', [{}])[0].get('detail'))))


def setup_version(v):
    vid = v['id']
    call('PATCH', f'/v1/appStoreVersions/{vid}', {'data': {'type': 'appStoreVersions', 'id': vid, 'attributes': {
        'releaseType': RELEASE_TYPE, 'copyright': '2026 Guler Game Studios'}}}, soft=True)
    locs = {l['attributes']['locale']: l for l in call('GET', f'/v1/appStoreVersions/{vid}/appStoreVersionLocalizations')['data']}
    for loc, attrs in VERLOC.items():
        if VERSION != '1.0.0':
            attrs = dict(attrs, whatsNew=WHATSNEW[loc])
        if loc in locs:
            lid = locs[loc]['id']
            call('PATCH', f'/v1/appStoreVersionLocalizations/{lid}', {'data': {'type': 'appStoreVersionLocalizations', 'id': lid, 'attributes': attrs}})
        else:
            lid = call('POST', '/v1/appStoreVersionLocalizations', {'data': {'type': 'appStoreVersionLocalizations', 'attributes': dict(attrs, locale=loc),
                        'relationships': {'appStoreVersion': {'data': {'type': 'appStoreVersions', 'id': vid}}}}})['data']['id']
        log('Mağaza metni:', loc)
        upload_shots(lid, loc)
        try:
            upload_preview(lid, loc)
        except SystemExit:
            raise
        except Exception as e:
            log('Önizleme yüklenemedi:', loc, str(e)[:200])
    review_detail(vid)


PREVIEW = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'magaza', 'preview', 'tr.mp4')
def upload_preview(lid, loc):
    if not os.path.exists(PREVIEW):
        return
    sets = call('GET', f'/v1/appStoreVersionLocalizations/{lid}/appPreviewSets')['data']
    st = next((s for s in sets if s['attributes']['previewType'] == 'IPHONE_67'), None)
    if st is None:
        st = call('POST', '/v1/appPreviewSets', {'data': {'type': 'appPreviewSets', 'attributes': {'previewType': 'IPHONE_67'},
                  'relationships': {'appStoreVersionLocalization': {'data': {'type': 'appStoreVersionLocalizations', 'id': lid}}}}})['data']
    have = call('GET', f"/v1/appPreviewSets/{st['id']}/appPreviews")['data']
    if have and not os.environ.get('FORCE_PREVIEW'):
        log('Önizleme videosu zaten var:', loc); return
    for h in have:
        call('DELETE', f"/v1/appPreviews/{h['id']}", soft=True)
    data = open(PREVIEW, 'rb').read()
    pv = call('POST', '/v1/appPreviews', {'data': {'type': 'appPreviews', 'attributes': {'fileName': 'preview.mp4', 'fileSize': len(data), 'mimeType': 'video/mp4', 'previewFrameTimeCode': '00:00:12:00'},
              'relationships': {'appPreviewSet': {'data': {'type': 'appPreviewSets', 'id': st['id']}}}}})['data']
    for op in pv['attributes']['uploadOperations']:
        hdr = {h['name']: h['value'] for h in op.get('requestHeaders', [])}
        r = requests.request(op['method'], op['url'], data=data[op['offset']:op['offset'] + op['length']], headers=hdr)
        if r.status_code >= 300:
            raise RuntimeError(f'yükleme {r.status_code} {r.text[:200]}')
    call('PATCH', f"/v1/appPreviews/{pv['id']}", {'data': {'type': 'appPreviews', 'id': pv['id'], 'attributes': {
        'uploaded': True, 'sourceFileChecksum': hashlib.md5(data).hexdigest()}}})
    log('Önizleme videosu yüklendi:', loc)


def upload_shots(lid, loc):
    files = sorted(glob.glob(SHOTS[loc]))
    sets = call('GET', f'/v1/appStoreVersionLocalizations/{lid}/appScreenshotSets')['data']
    st = next((s for s in sets if s['attributes']['screenshotDisplayType'] == SHOT_TYPE), None)
    if st is None:
        st = call('POST', '/v1/appScreenshotSets', {'data': {'type': 'appScreenshotSets', 'attributes': {'screenshotDisplayType': SHOT_TYPE},
                  'relationships': {'appStoreVersionLocalization': {'data': {'type': 'appStoreVersionLocalizations', 'id': lid}}}}})['data']
    have = call('GET', f"/v1/appScreenshotSets/{st['id']}/appScreenshots?limit=20")['data']
    if not os.environ.get('FORCE_SHOTS') and len([h for h in have if (h['attributes'].get('assetDeliveryState') or {}).get('state') in ('COMPLETE', 'UPLOAD_COMPLETE')]) >= len(files):
        log('Ekran görüntüleri zaten yüklü:', loc)
        return
    for h in have:
        call('DELETE', f"/v1/appScreenshots/{h['id']}", soft=True)
    for f in files:
        data = open(f, 'rb').read()
        sc = call('POST', '/v1/appScreenshots', {'data': {'type': 'appScreenshots', 'attributes': {'fileName': os.path.basename(f), 'fileSize': len(data)},
                  'relationships': {'appScreenshotSet': {'data': {'type': 'appScreenshotSets', 'id': st['id']}}}}})['data']
        for op in sc['attributes']['uploadOperations']:
            hdr = {h['name']: h['value'] for h in op.get('requestHeaders', [])}
            chunk = data[op['offset']:op['offset'] + op['length']]
            r = requests.request(op['method'], op['url'], data=chunk, headers=hdr)
            if r.status_code >= 300:
                print('HATA yükleme', f, r.status_code, r.text[:300]); raise SystemExit(1)
        call('PATCH', f"/v1/appScreenshots/{sc['id']}", {'data': {'type': 'appScreenshots', 'id': sc['id'], 'attributes': {
            'uploaded': True, 'sourceFileChecksum': hashlib.md5(data).hexdigest()}}})
        log('Ekran görüntüsü yüklendi:', loc, os.path.basename(f))


def review_detail(vid):
    contact = {}
    try:
        pv = call('GET', f'/v1/apps/{PREV_APP_ID}/appStoreVersions?filter[platform]=IOS&limit=1')['data']
        if pv:
            rd = call('GET', f"/v1/appStoreVersions/{pv[0]['id']}/appStoreReviewDetail", ok=(200, 404), soft=True)
            if rd and rd.get('data'):
                a = rd['data']['attributes']
                contact = {k: a.get(k) for k in ('contactFirstName', 'contactLastName', 'contactPhone', 'contactEmail') if a.get(k)}
    except SystemExit:
        pass
    attrs = dict(contact, demoAccountRequired=False, notes=REVIEW_NOTES)
    cur = call('GET', f'/v1/appStoreVersions/{vid}/appStoreReviewDetail', ok=(200, 404), soft=True)
    if cur and cur.get('data'):
        call('PATCH', f"/v1/appStoreReviewDetails/{cur['data']['id']}", {'data': {'type': 'appStoreReviewDetails', 'id': cur['data']['id'], 'attributes': attrs}}, soft=True)
    else:
        call('POST', '/v1/appStoreReviewDetails', {'data': {'type': 'appStoreReviewDetails', 'attributes': attrs,
              'relationships': {'appStoreVersion': {'data': {'type': 'appStoreVersions', 'id': vid}}}}}, soft=True)
    log('İnceleme bilgileri:', 'iletişim Büyük Yemin’den kopyalandı' if contact else 'İLETİŞİM BİLGİSİ EKSİK (elle doldur)')


def find_build(wait=False):
    for _ in range(170 if wait else 1):
        r = call('GET', f'/v1/builds?filter[app]={APP_ID}&filter[preReleaseVersion.version]={VERSION}&sort=-uploadedDate&limit=20')
        mn = int(os.environ.get('MIN_BUILD', '0') or 0)
        bs = sorted([b for b in r['data'] if b['attributes']['processingState'] == 'VALID' and int(b['attributes']['version']) > mn],
                    key=lambda b: int(b['attributes']['version']), reverse=True)
        if bs:
            b = bs[0]
            if b['attributes'].get('usesNonExemptEncryption') is None:
                call('PATCH', f"/v1/builds/{b['id']}", {'data': {'type': 'builds', 'id': b['id'], 'attributes': {'usesNonExemptEncryption': False}}}, soft=True)
            log('Yapı', VERSION, '(', b['attributes']['version'], ')')
            return b
        log('Geçerli yapı yok:', [(b['attributes']['version'], b['attributes']['processingState']) for b in r['data']])
        if wait:
            time.sleep(30)
    raise SystemExit(1)


def _upload_asset(create_path, rel_name, rel_type, rid, fname, extra_type):
    data = open(fname, 'rb').read()
    a = call('POST', create_path, {'data': {'type': extra_type, 'attributes': {'fileName': os.path.basename(fname), 'fileSize': len(data)},
             'relationships': {rel_name: {'data': {'type': rel_type, 'id': rid}}}}})['data']
    for op in a['attributes']['uploadOperations']:
        hdr = {h['name']: h['value'] for h in op.get('requestHeaders', [])}
        r = requests.request(op['method'], op['url'], data=data[op['offset']:op['offset'] + op['length']], headers=hdr)
        if r.status_code >= 300:
            print('HATA yükleme', fname, r.status_code, r.text[:300]); raise SystemExit(1)
    call('PATCH', f"{create_path}/{a['id']}", {'data': {'type': extra_type, 'id': a['id'], 'attributes': {
        'uploaded': True, 'sourceFileChecksum': hashlib.md5(data).hexdigest()}}})


def setup_iaps():
    have = {}
    url = f'/v1/apps/{APP_ID}/inAppPurchasesV2?limit=200'
    for x in call('GET', url)['data']:
        have[x['attributes']['productId']] = x
    terr = None
    ids = []
    for it in IAPS:
        pid, usd, ntr, dtr, nen, den = it[:6]; typ = it[6] if len(it) > 6 else 'NON_CONSUMABLE'
        full = IAP_BASE + pid
        x = have.get(full)
        if not x:
            x = call('POST', '/v2/inAppPurchases', {'data': {'type': 'inAppPurchases', 'attributes': {
                'name': nen, 'productId': full, 'inAppPurchaseType': typ, 'familySharable': False,
                'reviewNote': ('Holy Charms: when the player falls in the final fight of a hunt, the defeat screen offers to continue; each charm is used once. Tap the gold button on the defeat screen.' if typ == 'CONSUMABLE' else
                               'Unlocks premium story content (Book of Legends on the Shelter screen) and removes ads. Discounted versions (deal of the day, welcome back) unlock the same content. Restore purchases is available in the purchase sheet.')},
                'relationships': {'app': {'data': {'type': 'apps', 'id': APP_ID}}}}})['data']
            log('IAP oluşturuldu:', full)
        iid = x['id']; ids.append((full, iid))
        # yerelleştirmeler
        locs = {l['attributes']['locale']: l for l in call('GET', f'/v2/inAppPurchases/{iid}/inAppPurchaseLocalizations')['data']}
        for loc, nm, ds in (('tr', ntr, dtr), ('en-US', nen, den)):
            if loc in locs:
                call('PATCH', f"/v1/inAppPurchaseLocalizations/{locs[loc]['id']}", {'data': {'type': 'inAppPurchaseLocalizations', 'id': locs[loc]['id'], 'attributes': {'name': nm, 'description': ds}}}, soft=True)
            else:
                call('POST', '/v1/inAppPurchaseLocalizations', {'data': {'type': 'inAppPurchaseLocalizations', 'attributes': {'locale': loc, 'name': nm, 'description': ds},
                      'relationships': {'inAppPurchaseV2': {'data': {'type': 'inAppPurchases', 'id': iid}}}}}, soft=True)
        # fiyat
        sch = call('GET', f'/v2/inAppPurchases/{iid}/iapPriceSchedule', ok=(200, 404), soft=True)
        has_price = False
        if sch and sch.get('data'):
            mp = call('GET', f"/v1/inAppPurchasePriceSchedules/{sch['data']['id']}/manualPrices?limit=5", ok=(200, 404), soft=True)
            has_price = bool(mp and mp.get('data'))
        if not has_price:
            pp = None; nxt = f'/v2/inAppPurchases/{iid}/pricePoints?filter[territory]=USA&limit=200'
            allp = []
            while nxt and not pp:
                r = call('GET', nxt)
                allp += r['data']
                pp = next((q for q in r['data'] if q['attributes'].get('customerPrice') in (usd, usd + '0')), None)
                nxt = (r.get('links') or {}).get('next')
            if not pp and allp:
                pp = min(allp, key=lambda q: abs(float(q['attributes'].get('customerPrice') or 0) - float(usd)))
                log('Tam fiyat yok, en yakın:', pp['attributes'].get('customerPrice'))
            if pp:
                call('POST', '/v1/inAppPurchasePriceSchedules', {'data': {'type': 'inAppPurchasePriceSchedules', 'relationships': {
                    'inAppPurchase': {'data': {'type': 'inAppPurchases', 'id': iid}},
                    'baseTerritory': {'data': {'type': 'territories', 'id': 'USA'}},
                    'manualPrices': {'data': [{'type': 'inAppPurchasePrices', 'id': '${p1}'}]}}},
                    'included': [{'type': 'inAppPurchasePrices', 'id': '${p1}', 'attributes': {'startDate': None},
                                  'relationships': {'inAppPurchasePricePoint': {'data': {'type': 'inAppPurchasePricePoints', 'id': pp['id']}}}}]}, soft=True)
                log('IAP fiyatı:', full, usd, 'USD')
            else:
                log('FİYAT NOKTASI BULUNAMADI', full, usd)
        # ülkeler
        av = call('GET', f'/v2/inAppPurchases/{iid}/inAppPurchaseAvailability', ok=(200, 404), soft=True)
        if not (av and av.get('data')):
            if terr is None:
                terr = []; nxt = '/v1/territories?limit=200'
                while nxt:
                    r = call('GET', nxt); terr += [{'type': 'territories', 'id': t['id']} for t in r['data']]; nxt = (r.get('links') or {}).get('next')
            call('POST', '/v1/inAppPurchaseAvailabilities', {'data': {'type': 'inAppPurchaseAvailabilities', 'attributes': {'availableInNewTerritories': True},
                  'relationships': {'inAppPurchase': {'data': {'type': 'inAppPurchases', 'id': iid}},
                                    'availableTerritories': {'data': terr}}}}, soft=True)
            log('IAP ülkeleri: tümü', full)
        # inceleme ekran görüntüsü
        rs = call('GET', f'/v2/inAppPurchases/{iid}/appStoreReviewScreenshot', ok=(200, 404), soft=True)
        st = ((rs or {}).get('data') or {}).get('attributes', {}).get('assetDeliveryState') or {}
        if not (rs and rs.get('data')) or st.get('state') == 'FAILED':
            if rs and rs.get('data'):
                call('DELETE', f"/v1/inAppPurchaseAppStoreReviewScreenshots/{rs['data']['id']}", soft=True)
            _upload_asset('/v1/inAppPurchaseAppStoreReviewScreenshots', 'inAppPurchaseV2', 'inAppPurchases', iid, IAP_SHOT, 'inAppPurchaseAppStoreReviewScreenshots')
            log('IAP inceleme görüntüsü yüklendi:', full)
    time.sleep(5)
    for full, iid in ids:
        x = call('GET', f'/v2/inAppPurchases/{iid}')['data']
        log('IAP durum:', full, x['attributes'].get('state'))
    return ids


SUB_GROUP = 'Avcı Bileti'
SUB_PID = IAP_BASE + 'hunter_pass_month'
SUB_USD = '2.99'
SUB_LOC = {'tr': ('Avcı Bileti', 'Tüm hikâyeler, reklamsız, sınırsız muska'), 'en-US': ('Hunter Pass', 'All stories, no ads, unlimited charms')}


def setup_subs():
    gs = call('GET', f'/v1/apps/{APP_ID}/subscriptionGroups?limit=50')['data']
    g = next((x for x in gs if x['attributes'].get('referenceName') == SUB_GROUP), None)
    if not g:
        g = call('POST', '/v1/subscriptionGroups', {'data': {'type': 'subscriptionGroups', 'attributes': {'referenceName': SUB_GROUP},
                 'relationships': {'app': {'data': {'type': 'apps', 'id': APP_ID}}}}})['data']
        log('Abonelik grubu oluşturuldu')
    gid = g['id']
    gl = {l['attributes']['locale']: l for l in (call('GET', f'/v1/subscriptionGroups/{gid}/subscriptionGroupLocalizations', soft=True) or {}).get('data', [])}
    for loc in ('tr', 'en-US'):
        if loc not in gl:
            call('POST', '/v1/subscriptionGroupLocalizations', {'data': {'type': 'subscriptionGroupLocalizations', 'attributes': {'locale': loc, 'name': SUB_LOC[loc][0]},
                 'relationships': {'subscriptionGroup': {'data': {'type': 'subscriptionGroups', 'id': gid}}}}}, soft=True)
    subs = call('GET', f'/v1/subscriptionGroups/{gid}/subscriptions?limit=50')['data']
    x = next((q for q in subs if q['attributes'].get('productId') == SUB_PID), None)
    if not x:
        x = call('POST', '/v1/subscriptions', {'data': {'type': 'subscriptions', 'attributes': {
            'name': 'Hunter Pass Monthly', 'productId': SUB_PID, 'subscriptionPeriod': 'ONE_MONTH', 'familySharable': False, 'groupLevel': 1,
            'reviewNote': 'Hunter Pass unlocks all premium stories, removes ads, gives unlimited Holy Charms (continue after falling in a hunt) and 300 in-game gold per day. Offered in every purchase sheet (gold "HUNTER PASS" card) and on the Shelter screen banner. Terms of Use (Apple standard EULA) and Privacy Policy links are shown under the purchase button.'},
            'relationships': {'group': {'data': {'type': 'subscriptionGroups', 'id': gid}}}}})['data']
        log('Abonelik oluşturuldu:', SUB_PID)
    sid = x['id']
    ls = {l['attributes']['locale']: l for l in (call('GET', f'/v1/subscriptions/{sid}/subscriptionLocalizations', soft=True) or {}).get('data', [])}
    for loc, (nm, ds) in SUB_LOC.items():
        if loc in ls:
            call('PATCH', f"/v1/subscriptionLocalizations/{ls[loc]['id']}", {'data': {'type': 'subscriptionLocalizations', 'id': ls[loc]['id'], 'attributes': {'name': nm, 'description': ds}}}, soft=True)
        else:
            call('POST', '/v1/subscriptionLocalizations', {'data': {'type': 'subscriptionLocalizations', 'attributes': {'locale': loc, 'name': nm, 'description': ds},
                 'relationships': {'subscription': {'data': {'type': 'subscriptions', 'id': sid}}}}}, soft=True)
    # ülkeler
    av = call('GET', f'/v1/subscriptions/{sid}/subscriptionAvailability', ok=(200, 404), soft=True)
    terr = []
    nxt = '/v1/territories?limit=200'
    while nxt:
        r = call('GET', nxt); terr += [t['id'] for t in r['data']]; nxt = (r.get('links') or {}).get('next')
    if not (av and av.get('data')):
        call('POST', '/v1/subscriptionAvailabilities', {'data': {'type': 'subscriptionAvailabilities', 'attributes': {'availableInNewTerritories': True},
             'relationships': {'subscription': {'data': {'type': 'subscriptions', 'id': sid}},
                               'availableTerritories': {'data': [{'type': 'territories', 'id': t} for t in terr]}}}}, soft=True)
        log('Abonelik ülkeleri: tümü')
    # fiyatlar (ABD + eşdeğerleri)
    have = call('GET', f'/v1/subscriptions/{sid}/prices?limit=200&include=territory', ok=(200, 404), soft=True)
    priced = set()
    for pr in (have or {}).get('data', []):
        t = ((pr.get('relationships') or {}).get('territory') or {}).get('data') or {}
        if t.get('id'): priced.add(t['id'])
    if len(priced) < 100:
        pp = None; nxt = f'/v1/subscriptions/{sid}/pricePoints?filter[territory]=USA&limit=200'; allp = []
        while nxt and not pp:
            r = call('GET', nxt); allp += r['data']
            pp = next((q for q in r['data'] if q['attributes'].get('customerPrice') in (SUB_USD, SUB_USD + '0')), None)
            nxt = (r.get('links') or {}).get('next')
        if not pp and allp:
            pp = min(allp, key=lambda q: abs(float(q['attributes'].get('customerPrice') or 0) - float(SUB_USD)))
        pts = [('USA', pp['id'])]
        nxt = f"/v1/subscriptionPricePoints/{pp['id']}/equalizations?limit=200&include=territory"
        while nxt:
            r = call('GET', nxt, soft=True) or {}
            for q in r.get('data', []):
                t = (((q.get('relationships') or {}).get('territory') or {}).get('data') or {}).get('id')
                if t: pts.append((t, q['id']))
            nxt = (r.get('links') or {}).get('next')
        n = 0
        for t, pid in pts:
            if t in priced: continue
            rr = call('POST', '/v1/subscriptionPrices', {'data': {'type': 'subscriptionPrices', 'attributes': {'startDate': None, 'preserveCurrentPrice': False},
                 'relationships': {'subscription': {'data': {'type': 'subscriptions', 'id': sid}},
                                   'subscriptionPricePoint': {'data': {'type': 'subscriptionPricePoints', 'id': pid}}}}}, ok=(200, 201, 409), soft=True)
            if rr and not rr.get('errors'): n += 1
        log('Abonelik fiyatları eklendi:', n, 'ülke,', SUB_USD, 'USD tabanlı')
    rs = call('GET', f'/v1/subscriptions/{sid}/appStoreReviewScreenshot', ok=(200, 404), soft=True)
    st = ((rs or {}).get('data') or {}).get('attributes', {}).get('assetDeliveryState') or {}
    if not (rs and rs.get('data')) or st.get('state') == 'FAILED':
        if rs and rs.get('data'):
            call('DELETE', f"/v1/subscriptionAppStoreReviewScreenshots/{rs['data']['id']}", soft=True)
        _upload_asset('/v1/subscriptionAppStoreReviewScreenshots', 'subscription', 'subscriptions', sid, SUB_SHOT, 'subscriptionAppStoreReviewScreenshots')
        log('Abonelik inceleme görüntüsü yüklendi')
    time.sleep(3)
    x = call('GET', f'/v1/subscriptions/{sid}')['data']
    log('Abonelik durum:', x['attributes'].get('state'))
    return sid


def submit_sub(sid):
    if not sid: return
    x = call('GET', f'/v1/subscriptions/{sid}')['data']
    if x['attributes'].get('state') in ('READY_TO_SUBMIT', 'MISSING_METADATA', 'DEVELOPER_ACTION_NEEDED', 'REJECTED'):
        r = call('POST', '/v1/subscriptionSubmissions', {'data': {'type': 'subscriptionSubmissions', 'relationships': {
            'subscription': {'data': {'type': 'subscriptions', 'id': sid}}}}}, ok=(200, 201, 409), soft=True)
        log('Abonelik incelemeye:', 'tamam' if r and not r.get('errors') else (r or {}).get('errors', [{}])[0].get('detail'))
        if r and r.get('errors'):
            import json as _j; print(_j.dumps(r['errors'], ensure_ascii=False)[:2000], flush=True)


def submit_iaps(ids):
    for full, iid in ids:
        x = call('GET', f'/v2/inAppPurchases/{iid}')['data']
        if x['attributes'].get('state') in ('READY_TO_SUBMIT', 'MISSING_METADATA', 'DEVELOPER_ACTION_NEEDED', 'REJECTED'):
            r = call('POST', '/v1/inAppPurchaseSubmissions', {'data': {'type': 'inAppPurchaseSubmissions', 'relationships': {
                'inAppPurchaseV2': {'data': {'type': 'inAppPurchases', 'id': iid}}}}}, ok=(200, 201, 409), soft=True)
            log('IAP incelemeye:', full, 'tamam' if r and not r.get('errors') else (r or {}).get('errors', [{}])[0].get('detail'))
            if r and r.get('errors'):
                import json as _j; print(_j.dumps(r['errors'], ensure_ascii=False)[:3000], flush=True)


def setup():
    setup_app_info()
    setup_price()
    setup_version(find_or_create_version())
    log('KURULUM TAMAM. App Store Connect’te kalan: Uygulama Gizliliği formu ve ülke erişilebilirliği (bir kez).')


def status():
    a = call('GET', f'/v1/apps/{APP_ID}')['data']['attributes']
    try:
        ar = call('GET', f"/v1/appInfos/{app_info()['id']}/ageRatingDeclaration")['data']['attributes']
        log('Yaş: kumar(sim)=', ar.get('gamblingSimulated'), 'kumar=', ar.get('gambling'), 'reklam=', ar.get('advertising'), 'korku=', ar.get('horrorOrFearThemes'))
    except SystemExit: pass
    log('Uygulama', a.get('name'), a.get('bundleId'))
    for v in call('GET', f'/v1/apps/{APP_ID}/appStoreVersions?filter[platform]=IOS&limit=5')['data']:
        log('Sürüm', v['attributes']['versionString'], v['attributes']['appStoreState'], v['attributes'].get('releaseType'))
    for b in call('GET', f'/v1/builds?filter[app]={APP_ID}&sort=-uploadedDate&limit=5')['data']:
        log('Yapı', b['attributes']['version'], b['attributes']['processingState'])
    for s in call('GET', f'/v1/reviewSubmissions?filter[app]={APP_ID}&limit=5')['data']:
        log('İnceleme kaydı', s['id'], s['attributes'].get('state'), s['attributes'].get('submittedDate'))
        for it in call('GET', f"/v1/reviewSubmissions/{s['id']}/items", soft=True)['data'] if True else []:
            log('   öğe', it['id'], it['attributes'].get('state'))


def submit(wait=False):
    for _ in range(40):
        cs = [x for x in call('GET', f'/v1/reviewSubmissions?filter[app]={APP_ID}&filter[platform]=IOS&limit=10')['data'] if x['attributes'].get('state') == 'CANCELING']
        if not cs: break
        log('Geri çekme sürüyor, bekleniyor...'); time.sleep(30)
    iap_ids = setup_iaps() if VERSION != '1.0.0' else []
    sub_id = None
    try:
        sub_id = setup_subs()
        submit_sub(sub_id)
    except SystemExit:
        log('Abonelik kurulumu hata verdi; sürüm yine de gönderiliyor')
    b = find_build(wait)
    v = find_or_create_version()
    setup_version(v)
    call('PATCH', f"/v1/appStoreVersions/{v['id']}/relationships/build", {'data': {'type': 'builds', 'id': b['id']}})
    log('Yapı sürüme bağlandı')
    def new_sub():
        return call('POST', '/v1/reviewSubmissions', {'data': {'type': 'reviewSubmissions', 'attributes': {'platform': 'IOS'},
                    'relationships': {'app': {'data': {'type': 'apps', 'id': APP_ID}}}}})['data']['id']
    def ensure_item(sid):
        items = call('GET', f'/v1/reviewSubmissions/{sid}/items')['data']
        if not any(i['attributes'].get('state') in ('READY_FOR_REVIEW', 'ACCEPTED') for i in items):
            call('POST', '/v1/reviewSubmissionItems', {'data': {'type': 'reviewSubmissionItems', 'relationships': {
                'reviewSubmission': {'data': {'type': 'reviewSubmissions', 'id': sid}},
                'appStoreVersion': {'data': {'type': 'appStoreVersions', 'id': v['id']}}}}}, ok=(200, 201, 409), soft=True)
    subs = call('GET', f'/v1/reviewSubmissions?filter[app]={APP_ID}&filter[platform]=IOS&limit=10')['data']
    open_ = [x for x in subs if x['attributes'].get('state') in ('UNRESOLVED_ISSUES', 'READY_FOR_REVIEW')]
    done = False
    for x in open_:
        sid = x['id']; log('Açık inceleme kaydı:', sid, x['attributes'].get('state'))
        if x['attributes'].get('state') == 'READY_FOR_REVIEW': ensure_item(sid)
        r = call('PATCH', f'/v1/reviewSubmissions/{sid}', {'data': {'type': 'reviewSubmissions', 'id': sid, 'attributes': {'submitted': True}}}, ok=(200, 409), soft=True)
        if r and not r.get('errors'):
            done = True; break
        log('Yeniden gönderilemedi, kayıt kapatılıp yenisi açılıyor:', (r or {}).get('errors', [{}])[0].get('detail'))
        call('PATCH', f'/v1/reviewSubmissions/{sid}', {'data': {'type': 'reviewSubmissions', 'id': sid, 'attributes': {'canceled': True}}}, soft=True)
        time.sleep(5)
    if not done:
        sid = new_sub(); ensure_item(sid)
        call('PATCH', f'/v1/reviewSubmissions/{sid}', {'data': {'type': 'reviewSubmissions', 'id': sid, 'attributes': {'submitted': True}}})
    log('GÖNDERİLDİ: sürüm', VERSION, 'Apple incelemesine gitti')
    time.sleep(10)
    submit_iaps(iap_ids)
    try: submit_sub(sub_id)
    except SystemExit: pass
    status()


def iapdiag():
    withdraw()
    ids = setup_iaps()
    for full, iid in ids:
        x = call('GET', f'/v2/inAppPurchases/{iid}?include=inAppPurchaseLocalizations,appStoreReviewScreenshot,iapPriceSchedule,inAppPurchaseAvailability')
        print(full, x['data']['attributes'], flush=True)
    r = S.request('POST', BASE + '/v1/inAppPurchaseSubmissions', json={'data': {'type': 'inAppPurchaseSubmissions', 'relationships': {
        'inAppPurchaseV2': {'data': {'type': 'inAppPurchases', 'id': ids[0][1]}}}}}, headers={'Authorization': 'Bearer ' + token(), 'Content-Type': 'application/json'})
    print('DIAG', r.status_code, r.text[:4000], flush=True)
    ag = call('GET', f'/v1/apps/{APP_ID}?fields[apps]=name', soft=True)


def withdraw():
    for x in call('GET', f'/v1/reviewSubmissions?filter[app]={APP_ID}&filter[platform]=IOS&limit=10')['data']:
        if x['attributes'].get('state') in ('WAITING_FOR_REVIEW', 'IN_REVIEW', 'UNRESOLVED_ISSUES'):
            call('PATCH', f"/v1/reviewSubmissions/{x['id']}", {'data': {'type': 'reviewSubmissions', 'id': x['id'], 'attributes': {'canceled': True}}})
            log('İnceleme geri çekildi', x['id'])
    status()


if not APP_ID:
    r = call('GET', f'/v1/apps?filter[bundleId]={BUNDLE}')['data']
    if not r:
        print('UYGULAMA KAYDI YOK: App Store Connect’te', BUNDLE, 'için uygulama oluşturulmamış'); raise SystemExit(2)
    APP_ID = r[0]['id']
    log('Uygulama kimliği:', APP_ID)

{'sub': setup_subs, 'iapdiag': iapdiag, 'iap': setup_iaps, 'setup': setup, 'status': status, 'submit': submit, 'ship': lambda: submit(True), 'withdraw': withdraw}[MODE]()
