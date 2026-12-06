#!/usr/bin/env python3
"""v32: enter official fields from SKT_E-LEARNING_2026.pdf (BIPD letter, 28 Nov 2025) and
Kamus_KPI_2026.pdf (JPPKK, signed 8 Dec 2025). Reads docs/tolls/kpi-data-v29-source.js, writes data/kpi-data.js.
No achievement, percentage or star is calculated."""
import json
src=open('docs/tolls/kpi-data-v29-source.js',encoding='utf8').read()
j=json.loads(src[src.index('=')+1:].rstrip().rstrip(';'))
B=lambda bm,en:{'bm':bm,'en':en}
SRC_SKT=B('SKT e-Pembelajaran 2026 (surat BIPD JPPKK.BIPD.600-1/1/2 Jld.61, 28 Nov 2025)','e-Learning SKT 2026 (BIPD letter JPPKK.BIPD.600-1/1/2 Jld.61, 28 Nov 2025)')
SRC_KAMUS=B('Kamus KPI POLYCC 2026 (JPPKK, disahkan 8 Dis 2025), KPI 14 · SKT 2026 item 1–4','POLYCC KPI Dictionary 2026 (JPPKK, endorsed 8 Dec 2025), KPI 14 · SKT 2026 items 1–4')
j['version']='v33'; j['generated']='2026-12-06'; j['officialVerified']=True
j['note']=B('Medan rasmi SKT dan KPI 14 diisi daripada SKT e-Pembelajaran 2026 dan Kamus KPI POLYCC 2026. Politeknik Port Dickson ialah Kategori 2 (sasaran 12 bahan). Rekod pembangunan dipaparkan sebagai nisbah kepada sasaran dan bukan status penghantaran rasmi PERSYST/SHOUT!STORE; tiada bintang atau tahap DigitalEyez dikira.',
 'Official SKT and KPI 14 fields are entered from the e-Learning SKT 2026 and the POLYCC KPI Dictionary 2026. Politeknik Port Dickson is Category 2 (target 12 materials). The development record is shown as a ratio to the target and is not the official PERSYST/SHOUT!STORE submission status; no star rating or DigitalEyez level is calculated.')
j['institution']={'name':'Politeknik Port Dickson','category':2,'categorySource':B('Kamus KPI 2026 ms. 7 dan SKT Lampiran 4','KPI Dictionary 2026 p. 7 and SKT Annex 4'),'itemsTarget':12,'itemsTargetByCategory':{'1':14,'2':12,'3':9,'4':8}}
j['teras']=[{'id':'T4','num':'4','label':B('Teras 4 · Pemantapan Program Pengajian','Teras 4 · Strengthening Programme Delivery'),'objective':B('OS 4.1 · Meningkatkan keberkesanan mekanisme penyampaian','SO 4.1 · Increase the effectiveness of delivery mechanisms'),'source':SRC_KAMUS}]
j['timeline']={'source':B('Kamus KPI 2026 ms. 6; SKT Kamus 1.11','KPI Dictionary 2026 p. 6; SKT dictionary 1.11'),
 'quarters':[
  {'q':1,'fill':B('1 Jan – 29 Mac 2026','1 Jan – 29 Mar 2026'),'validate':B('30 Mac – 6 Apr','30 Mar – 6 Apr'),'report':B('14 Apr 2026','14 Apr 2026')},
  {'q':2,'fill':B('10 Apr – 21 Jun 2026','10 Apr – 21 Jun 2026'),'validate':B('22 Jun – 5 Jul','22 Jun – 5 Jul'),'report':B('15 Jul 2026','15 Jul 2026')},
  {'q':3,'fill':B('9 Jul – 20 Sep 2026','9 Jul – 20 Sep 2026'),'validate':B('21 Sep – 4 Okt','21 Sep – 4 Oct'),'report':B('14 Okt 2026','14 Oct 2026')},
  {'q':4,'fill':B('8 Okt – 14 Dis 2026','8 Oct – 14 Dec 2026'),'validate':B('15 – 27 Dis','15 – 27 Dec'),'report':B('6 Jan 2027','6 Jan 2027')}],
 'sktCutoff':B('SKT mengambil kira bahan yang dibangunkan sepanjang tahun dan berakhir 1 Disember 2026','The SKT counts materials developed during the year and ends on 1 December 2026')}
crit={c['id']:c for c in j['criteria']}
items=[
 {'n':'1','label':B('Item 1 · Interaktif e-Book / Interaktif e-Book dengan elemen Augmented Reality (AR)','Item 1 · Interactive e-Book / Interactive e-Book with Augmented Reality (AR)'),'shout':True},
 {'n':'2','label':B('Item 2 · Video PdP / Video Dokumentari / Virtual Reality / Video 360','Item 2 · Teaching video / Documentary video / Virtual Reality / 360 video'),'shout':True},
 {'n':'3','label':B('Item 3 · Micro-credential (MC) Mandiri (politeknik)','Item 3 · Stand-alone Micro-credential (MC) (polytechnic)'),'shout':False},
 {'n':'4','label':B('Item 4 · Video PdP menggunakan kecerdasan buatan (AI)','Item 4 · Teaching video made with artificial intelligence (AI)'),'shout':True}]
k=crit['kpi14']
k['label']=B('KPI 14 · Bahan dan platform pembelajaran digital berteraskan imersif dan AI (SKT item 1–4)','KPI 14 · Immersive and AI digital learning materials and platforms (SKT items 1–4)')
k['short']=B('KPI 14 (SKT 1–4)','KPI 14 (SKT 1–4)')
k['items']=items
k['official']={'teras':B('Teras 4 · Pemantapan Program Pengajian','Teras 4 · Strengthening Programme Delivery'),
 'objective':B('OS 4.1 · Meningkatkan keberkesanan mekanisme penyampaian','SO 4.1 · Increase the effectiveness of delivery mechanisms'),
 'wording':B('Bilangan bahan dan platform pembelajaran digital berteraskan imersif dan AI yang dihasilkan oleh POLYCC. Pemilik proses: BIPD. Pelaporan sukuan.','Number of immersive and AI digital learning materials and platforms produced by POLYCC. Process owner: BIPD. Reported quarterly.'),
 'target':B('Kategori 2 (Politeknik Port Dickson): 12 bahan = Item 1 + 2 + 3 + 4; minimum 1 bahan bagi setiap item. (Kategori 1/2/3/4 = 14/12/9/8)','Category 2 (Politeknik Port Dickson): 12 materials = Item 1 + 2 + 3 + 4; at least 1 material per item. (Categories 1/2/3/4 = 14/12/9/8)'),
 'unit':B('Bilangan bahan digital','Number of digital materials'),
 'method':B('Jumlah = Bil. Item 1 + Item 2 + Item 3 + Item 4. Item 1, 2 dan 4 dikira selepas didaftar dan dimuat naik ke OER SHOUT!STORE POLYCC dengan pautan dinyatakan dalam laporan bukti.','Total = Item 1 + Item 2 + Item 3 + Item 4 counts. Items 1, 2 and 4 count only after registration and upload to OER SHOUT!STORE POLYCC, with the link stated in the evidence report.'),
 }
k['officialStatus']='from_official'; k['source']=SRC_KAMUS
k['labelBasis']=SRC_KAMUS; k['carriedTarget']=B('Sasaran rasmi Kategori 2 dimasukkan.','Official Category 2 target entered.')
b=crit['blx']
b['label']=B('SKT item 5 · Blended Learning Index (BLX)','SKT item 5 · Blended Learning Index (BLX)')
b['short']=B('SKT 5 · BLX','SKT 5 · BLX')
b['official']={'teras':B('Tidak dinyatakan (SKT BIPD, bukan KPI PERSYST)','Not stated (BIPD SKT, not a PERSYST KPI)'),'objective':None,
 'wording':B('Laporan peratusan kursus yang dilaksanakan secara dalam talian (blended learning) menggunakan CIDOS. Khusus politeknik. Pegawai: Pegawai ePembelajaran dan Pentadbir CIDOS.','Report of the percentage of courses delivered in blended mode on CIDOS. Polytechnic only. Officers: e-Learning Officer and CIDOS Administrator.'),
 'target':B('BLX = 60% (setiap semester)','BLX = 60% (every semester)'),'unit':B('Peratus kursus','Percentage of courses'),
 'method':B('(Bilangan kursus dalam mod blended learning ÷ jumlah kursus yang ditetapkan) × 100%','(Number of courses in blended-learning mode ÷ number of courses designated) × 100%'),}
b['officialStatus']='from_official'; b['source']=SRC_SKT; b['labelBasis']=SRC_SKT
b['carriedTarget']=B('Sasaran rasmi 60% setiap semester.','Official target is 60% per semester.')
s=crit['skt6']
s['label']=B('SKT item 6 · Laporan Ruang Pembelajaran Termaju POLYCC 2026','SKT item 6 · POLYCC Advanced Learning Space Report 2026')
s['short']=B('SKT 6','SKT 6')
s['official']={'teras':B('Tidak dinyatakan (SKT BIPD, bukan KPI PERSYST)','Not stated (BIPD SKT, not a PERSYST KPI)'),'objective':None,
 'wording':B('Laporan tahunan institusi mengenai status penggunaan ruang termaju (TeCC 2.0, 3.0, 4.0, Hybrid Classroom, Collaborative Classroom, Immersive Centre, VR Centre, Maker Market), termasuk jadual penggunaan. Wajib bagi institusi yang mempunyai ruang termaju.','Annual institutional report on the use of advanced learning spaces (TeCC 2.0, 3.0, 4.0, Hybrid Classroom, Collaborative Classroom, Immersive Centre, VR Centre, Maker Market), including the usage schedule. Compulsory for institutions with such spaces.'),
 'target':B('1 laporan merangkumi semua ruang pembelajaran termaju di institusi','1 report covering all advanced learning spaces in the institution'),'unit':B('Bilangan laporan','Number of reports'),
 'method':B('Format standard yang dikeluarkan BIPD. Pegawai: Pegawai ePembelajaran bersama Pentadbir Ruang/Makmal.','Standard format issued by BIPD. Officers: e-Learning Officer with the Space/Laboratory Administrator.'),}
s['officialStatus']='from_official'; s['source']=SRC_SKT; s['labelBasis']=SRC_SKT
s['carriedTarget']=B('Sasaran rasmi: 1 laporan merangkumi semua ruang.','Official target: 1 report covering all spaces.')
order={'kpi14':0,'blx':1,'skt6':2}
j['criteria']=sorted([c for c in j['criteria'] if c['id']!='kpi19'],key=lambda c:order[c['id']])
ITEMS={'archi':['1','2'],'micro':['3'],'video':['4']}
for r in j['rows']:
    r['criteria']=['kpi14' if c=='kpi19' else c for c in r['criteria']]
    r['items']=ITEMS.get(r['id'],[])
    out=[o for o in r['outstanding'] if o not in('official_indicator','official_target')]
    if 'skt6' in r['criteria'] and r['kind']=='Pelaporan': out.insert(0,'bipd_format')
    if 'kpi14' in r['criteria']:
        if r['items']:
            if any(i in('1','2','4') for i in r['items']): out.append('shoutstore')
            out.append('item_confirm')
        else: out.append('item_match')
    if 'blx' in r['criteria']: out.append('blx_data')
    r['outstanding']=list(dict.fromkeys(out))
rows={r['id']:r for r in j['rows']}
rows['archi']['note']='Calon Item 1 dan 2 (e-book dan video AKRI dalam laman ARCHI-SPACE). Sahkan elemen AR, pendaftaran SHOUT!STORE dan rekod BLX sebelum dikira.'
rows['archi']['noteEn']='Candidate for Items 1 and 2 (e-book and AKRI video on the ARCHI-SPACE site). Confirm the AR element, SHOUT!STORE registration and BLX record before counting.'
rows['micro']['note']='Item 3 (Micro-credential Mandiri). Komponen minimum: set induksi 1, video/AR/VR/360 sebanyak 3 (sekurang-kurangnya 1 asli), eNotes 1, penilaian 1. Pembangunan kursus tidak membuktikan pensijilan.'
rows['micro']['noteEn']='Item 3 (stand-alone Micro-credential). Minimum components: 1 induction set, 3 video/AR/VR/360 (at least 1 original), 1 eNotes, 1 assessment. Developing a course does not prove certification.'
rows['video']['note']='Calon Item 4 (video PdP berasaskan AI, minimum 2 minit) dan/atau Item 2; sahkan produk sebenar.'
rows['video']['noteEn']='Candidate for Item 4 (AI-made teaching video, minimum 2 minutes) and/or Item 2; confirm the actual product.'
for rid in('enquiry','safety'):
    rows[rid]['note']='Platform web. Tidak sepadan jelas dengan Item 1–4; BIPD perlu sahkan sama ada dikira. '+rows[rid]['note']
    rows[rid]['noteEn']='Web platform. No clear match to Items 1–4; BIPD to confirm whether it counts. '+(rows[rid].get('noteEn') or '')
d=j['requiredDocs']
d[0].update(received=True,file='SKT_E-LEARNING_2026.pdf; Kamus_KPI_2026.pdf')
for x in d:
    if x['id']=='d2': x['received']=False
    if x['id']=='d5': x['received']=True; x['file']='Kamus_KPI_2026.pdf (Teras 4, OS 4.1)'
    x.setdefault('received',False)

# --- video developer register (NAMA PEMBANGUN VIDEO 2026, Google Sheet, read 6 Dec 2026). No IC/phone/staff names. ---
VID=[('JKM','SKETCH KE ARENA','2','j02gZJKlKlo',5600),('JMSK',"ENERGY POWERING MALAYSIA'S FUTURE",'2','FOGd4OohGr8',5599),('JPA','DATA HUNTER SLAY YOUR VISUAL','2','87T-qoDDQmw',5601),
 ('JKE','SEEN','4','tJIvNHASm5w',5592),('JP','TINY KEEPERS','4','xQV9QGKlgL8',5591),('JPA','MALAYSIAN DIGITAL UNITY','4','LwfRkmVOXyc',5603),('JKA','DARI LAKARAN IMPIAN KE REALITI','4',None,None)]
VALID=B('Disahkan oleh penyelaras unit e-Pembelajaran melalui penyertaan eDOLA 2026.','Verified by the e-Learning unit coordinator through eDOLA 2026 participation.')
VALID_PEND=B('Belum disahkan: pautan YouTube dan SHOUT!STORE belum ada.','Not yet verified: YouTube and SHOUT!STORE links not yet available.')
for i,(dep,title,item,yt,sh) in enumerate(VID):
    out=[] if yt else ['links_missing']
    ytu='https://youtu.be/'+yt if yt else None
    shu='https://shoutstore.cidos.edu.my/shoutstore/?r=%d'%sh if sh else None
    j['rows'].append({'id':'vid%d'%(i+1),'name':title+' ('+dep+')','nameEn':title+' ('+dep+')','room':'external','criteria':['kpi14'],'items':[item],
     'kind':'Produk video','kindEn':'Video product','contribution':['verified_product'],'contributionBasis':'internal_proposal',
     'activity_ids':[],'links':[l for l in [{'label':'YouTube','url':ytu} if ytu else None,{'label':'SHOUT!STORE','url':shu} if shu else None] if l],'photos':[],
     'video':{'dept':dep,'youtube':yt,'shoutstore':shu,'validation':VALID},
     'note':('Video jabatan %s, Item %s. Disahkan oleh penyelaras melalui eDOLA 2026.' if yt else 'Video jabatan %s, calon Item %s. Pautan belum ada; belum disahkan.')%(dep,item),
     'noteEn':('%s department video, Item %s. Verified by the coordinator through eDOLA 2026.' if yt else '%s department video, candidate Item %s. Links not yet available; not verified.')%(dep,item),
     'status':'verified','locationBasis':'n/a','evidenceTypes':['video','platform'],'outstanding':out,'achievement':None,'counted':False,
     'evidenceCount':{'photos':0,'activities':0,'registers':0,'links':(1 if ytu else 0)+(1 if shu else 0)},'activity_evidence':[]})

# --- MC register (SENARAI PEMBANGUNAN MC 2026, Google Sheet, read 6 Dec 2026). No phone numbers/staff names. ---
PAD='https://padlet.com/zulianapdp2021/micro-credential-2026-o09ai4hatc2hhcoj/wish/'
MCS=[('JKA','DKA','Micro-credential DKA (tajuk belum diisi)',1579,'R7dXadM9vbelQ6bl'),('JKE','DEP',"REVIT Beginner's Guide",1581,'AL83WzYbyrGRZ0Pg'),('JKM','','Micro-credential JKM (tajuk belum diisi)',1582,'x5m7aov7rjVDWkAV'),
 ('JP','DSK','Mail Processing and Business Correspondence',1580,'Ae2Rav0MlY6zZnz4'),('JPA','MUET','MUET Preparatory Class',1451,None)]
MCV=B('Disahkan oleh penyelaras unit e-Pembelajaran (daftar MC 2026 dan platform MC@PolyCC).','Verified by the e-Learning unit coordinator (2026 MC register and the MC@PolyCC platform).')
for r in j['rows']:
    if r['id']=='micro': r['items']=[]; r['note']='Latihan/bengkel micro-credential (bukan produk). Produk MC 2026 dipaparkan sebagai mc1–mc5.'; r['noteEn']='Micro-credential training/workshop (not a product). The 2026 MC products appear as mc1–mc5.'
for i,(dep,prog,title,cid,pad) in enumerate(MCS):
    url='https://mcpolycc.cidos.edu.my/course/view.php?id=%d'%cid
    links=[{'label':'MC@PolyCC','url':url}]+([{'label':'Padlet','url':PAD+pad}] if pad else [])
    j['rows'].append({'id':'mc%d'%(i+1),'name':title+' ('+dep+')','nameEn':title+' ('+dep+')','room':'external','criteria':['kpi14'],'items':['3'],
     'kind':'Micro-credential','kindEn':'Micro-credential','contribution':['verified_product'],'contributionBasis':'internal_proposal',
     'activity_ids':[],'links':links,'photos':[],'mc':{'dept':dep,'program':prog,'url':url,'validation':MCV,'titlePending':'belum diisi' in title},
     'note':'Item 3, jabatan %s%s. Disahkan oleh penyelaras.'%(dep,'; tajuk rasmi belum diisi dalam daftar' if 'belum diisi' in title else ''),
     'noteEn':'Item 3, %s department%s. Verified by the coordinator.'%(dep,'; official title not yet entered in the register' if 'belum diisi' in title else ''),
     'status':'verified','locationBasis':'n/a','evidenceTypes':['platform','record'],'outstanding':['title_missing'] if 'belum diisi' in title else [],'achievement':None,'counted':False,
     'evidenceCount':{'photos':0,'activities':0,'registers':0,'links':len(links)},'activity_evidence':[]})
# --- eBook register (eBOOK 2026 Google Sheet, as summarised by the coordinator; sheet not readable by Claude's Drive connector) ---
EB=[('JKA','Retreat House: A Design Anthology (AR)','DCA30364',False,False,False),('JKE','Introduction to Lighting – Energy-Efficient Lighting Systems','DEQ50093',True,True,True),
 ('JKM','Electrical and Electronics Technology (Volume 2) – Electromagnetisms and Electrostatic','DJJ20262',True,True,True),('JKM','Automotive Electrical and Electronic','DJA20103',True,True,True),
 ('JP','Product and Service Marketing (Volume 1)','DPM30063',True,True,False),('JMSK','FORCE – Engineering Science','DBS10042',True,True,True)]
EBV=B('Disahkan oleh penyelaras unit e-Pembelajaran (daftar eBOOK 2026).','Verified by the e-Learning unit coordinator (2026 eBOOK register).')
EBP=B('Dalam proses; belum disahkan.','In progress; not yet verified.')
for i,(dep,title,code,flip,shout,eisbn) in enumerate(EB):
    done = True
    out=[]
    if dep=='JKA': out.append('ebook_progress')
    if done and not shout: out.append('shoutstore')
    if title.startswith('Automotive') or title.startswith('FORCE'): out.append('shout_dup')
    j['rows'].append({'id':'eb%d'%(i+1),'name':title+' ('+dep+')','nameEn':title+' ('+dep+')','room':'external','criteria':['kpi14'],'items':['1'],
     'kind':'e-Book','kindEn':'e-Book','contribution':['verified_product' if done else 'candidate_product'],'contributionBasis':'internal_proposal',
     'activity_ids':[],'links':[],'photos':[],'ebook':{'dept':dep,'code':code,'flipbook':flip,'shoutstore':shout,'eisbn':eisbn,'validation':EBV if done else EBP},
     'note':'Item 1, jabatan %s, kursus %s.'%(dep,code),'noteEn':'Item 1, %s department, course %s.'%(dep,code),
     'status':'verified' if done else 'pending_official','locationBasis':'n/a','evidenceTypes':['record'],'outstanding':out,'achievement':None,'counted':False,
     'evidenceCount':{'photos':0,'activities':0,'registers':0,'links':0},'activity_evidence':[]})

j['progress']={'source':B('Daftar video dan daftar MC 2026 (Google Sheet) disahkan penyelaras','2026 video and MC registers (Google Sheets) verified by the coordinator'),
 'itemNote':{'1':B('Menunggu kemas kini data','Awaiting data update'),'5':B('Menunggu kemas kini data (statistik CIDOS)','Awaiting data update (CIDOS statistics)'),'6':B('Laporan TECC 2.0 dan TECC 4.0 tersedia di laman ini','TECC 2.0 and TECC 4.0 reports available on this site')}}

j['requiredDocs']=[d for d in j['requiredDocs'] if 'jpaTarget' not in str(d.get('gives'))]
for d in j['requiredDocs']:
    if isinstance(d.get('gives'),str): d['gives']=d['gives'].replace(', jpaTarget','').replace('jpaTarget, ','')
# --- v33 showcase data: covers/banners are used only if the real file exists (see docs/ASSET-MANIFEST-v33.md) ---
import os,re
for r in j['rows']:
    if r.get('ebook'):
        f='assets/images/skt/ebook-%s.webp'%r['ebook']['code'].lower()
        r['ebook']['cover']=f if os.path.exists(f) else None
    if r.get('mc'):
        m=re.search(r'id=(\d+)',r['mc']['url'] or '')
        f='assets/images/skt/mc-%s.webp'%(m.group(1) if m else 'x')
        r['mc']['banner']=f if os.path.exists(f) else None
        r['mc']['padletBoard']=True
j['showcase']={
 'hero':[
  {'src':'assets/images/platform/archi-ebook.webp','alt':B('Paparan e-buku interaktif ARCHI-SPACE','ARCHI-SPACE interactive e-book preview')},
  {'src':'assets/images/platform/archi-youtube.webp','alt':B('Video penerangan ARCHI-SPACE dalam laman','ARCHI-SPACE explainer video on the website')},
  {'src':'assets/images/platform/archi-web-hero.webp','alt':B('Laman web ARCHI-SPACE','ARCHI-SPACE website')},
  {'src':'assets/images/gallery/micro-credential-polycc.webp','alt':B('Platform Micro-credential POLYCC','POLYCC Micro-credential platform')},
  {'src':'assets/images/gallery/cidos-polycc.webp','alt':B('Platform CIDOS POLYCC','CIDOS POLYCC platform')}],
 'behind':[
  {'src':'assets/images/platform/webwizard-sesi-1.webp','cap':B('Digital Discovery · Web Wizard: From Idea to Live, 11 Nov 2026','Digital Discovery · Web Wizard: From Idea to Live, 11 Nov 2026')},
  {'src':'assets/images/platform/canvas-magic-sesi.webp','cap':B('Digital Discovery · Canvas, 12 Nov 2026','Digital Discovery · Canvas, 12 Nov 2026')},
  {'src':'assets/images/gallery/tecc4-bengkel-green-screen-rakaman.webp','cap':B('Bengkel RMI Future · Green Screen & VR, 2 Jul 2026','RMI Future workshop · Green Screen & VR, 2 Jul 2026')}],
 'padlet':[
  {'id':'ptd1qrtp0fqdkyqa','url':'https://padlet.com/elearningpolipd/bengkel-pembangunan-video-kreatif-ai-ptd1qrtp0fqdkyqa','title':B('Bengkel Pembangunan Video Kreatif AI','Creative AI Video Development Workshop'),'item':'4'},
  {'id':'o09ai4hatc2hhcoj','url':'https://padlet.com/zulianapdp2021/micro-credential-2026-o09ai4hatc2hhcoj','title':B('Micro-credential 2026','Micro-credential 2026'),'item':'3'}]}
for x in j['showcase']['hero']+j['showcase']['behind']:
    assert os.path.exists(x['src']),x['src']
open('data/kpi-data.js','w',encoding='utf8').write('window.TECC_KPI='+json.dumps(j,ensure_ascii=False,separators=(',',':'))+';\n')
print('rows',len(j['rows']),'criteria',[c['id'] for c in j['criteria']])

# --- legacy data/skt-kpi.json is now a derived export of the same criteria (no KPI 19, no JPA target) ---
leg={'version':j['version'],'officialVerified':True,'generated_from':'data/kpi-data.js (docs/tolls/migrate_kpi_v32.py)','institution':j['institution'],
 'criteria':[{k:v for k,v in c.items()} for c in j['criteria']],'requiredDocs':j['requiredDocs']}
open('data/skt-kpi.json','w',encoding='utf8').write(json.dumps(leg,ensure_ascii=False,indent=2)+'\n')
