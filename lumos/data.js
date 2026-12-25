// A plain string is the same in both languages.
const L = (tr, en) => ({ tr, en });
const POLARIZATION = [L('Polarizasyon', 'Polarization'), L('Doğrusal', 'Linear')];
const WAVELENGTH = [L('Merkez dalga boyu', 'Central wavelength'), '1035 ± 5 nm'];
const POWER = L('Ortalama güç', 'Average power'), RATE = L('Darbe tekrarlama frekansı', 'Pulse repetition rate'),
    ENERGY = L('Darbe enerjisi', 'Pulse energy'), DURATION = L('Darbe süresi', 'Pulse duration'),
    OUT = L('Çıkış', 'Output'), FREQUENCY = L('GHz darbe frekansı', 'GHz pulse frequency'), BEAM = L('Işın kalitesi, M²', 'Beam quality, M²'),
    BURST_RATE = L('Burst tekrarlama frekansı', 'Burst repetition rate'), BURST_ENERGY = L('Burst enerjisi', 'Burst energy'),
    BURST_LENGTH = L('Burst süresi', 'Burst length');
const upTo = v => L(`En fazla ${v}`, `Up to ${v}`);

// Draft specs, still to be proofread.
// options: [name, description, asterisk note or nothing]
// beats: four facts shown one by one while img/<img>-turn.mp4 turns, one for each side.
const O = {
    power: [L('Daha yüksek güç', 'Higher power'), L('30 W üzeri sürümler istek üzerine.', 'Versions above 30 W on request.')],
    duration: [L('Ayarlanabilir darbe süresi', 'Adjustable pulse duration'), L("Darbeyi 350 fs ile 10 ps arasında uzatıp kısaltın.", 'Stretch or shorten the pulse between 350 fs and 10 ps.'), L('Darbe enerjisi neredeyse sabit kalır, tepe güç değişir.', 'The pulse energy stays practically constant; the peak power changes.')],
    harmonic: [L('Yeşil veya UV çıkış', 'Green or UV output'), L('İkinci harmonik (515 nm) veya üçüncü harmonik (343 nm) modülü.', 'Second harmonic (515 nm) or third harmonic (343 nm) module.'), L('İkisinden biri seçilir.', 'Choose one of the two.')],
    demand: [L('İsteğe bağlı burst', 'Burst on demand'), L("Burst'leri tek tek, siz istediğinizde tetikleyin.", 'Trigger single bursts exactly when you need them.')],
    shape: [L('Burst şekli', 'Burst shape'), L("Enerjinin burst içindeki dağılımını işinize göre belirleyin.", 'Set how the energy is distributed within the burst.'), L("Standart burst'ler düzdür. Bu seçenekle hazır şekilleri veya kendi eğrinizi kullanabilirsiniz; özel eğri sevkiyattan önce belirlenir.", 'Standard bursts are flat. This option gives you the other shapes and your own custom curve, which is set before shipment.')],
    cooling: [L('Hava veya su soğutma', 'Air or water cooling'), L("Sisteminize uyanı seçin. Hava soğutma 30 W'a kadar.", 'Choose what suits your system. Air cooling up to 30 W.')]
};
const PRODUCTS = [
    { id: 'lp', name: 'DURO GHz LP', key: L('20 W veya 30 W, GHz burst', '20 W or 30 W, GHz bursts'), img: 'lp', draw: 'draw-duro',
        beats: [[L('20 W veya 30 W', '20 W or 30 W'), L('Ortalama güç', 'Average power')],
            [L("150 µJ'e kadar", 'Up to 150 µJ'), L('Burst başına enerji', 'Energy per burst')],
            ['2 GHz', L('Standart darbe frekansı', 'Standard pulse frequency')],
            ['150–2000 ns', L("Burst süresini siz ayarlarsınız", 'You set the burst length')]],
        text: L("Hızlı ve hassas mikroişleme için GHz burst fiber lazer. Burst'ün süresini ve sıklığını siz ayarlarsınız, geri kalanını seçeneklerle işinize uydurursunuz.",
            'A GHz burst fiber laser for fast, precise micromachining. You set the length and rate of the bursts, and fit the rest to your job with options.'),
        cols: ['LP20', 'LP30'],
        facts: [[POWER, '20 W / 30 W'], [BURST_ENERGY, upTo('150 µJ')], [DURATION, '350 fs – 10 ps']],
        specs: [[POWER, '20 W', '30 W'], [BURST_ENERGY, upTo('100 µJ'), upTo('150 µJ')], [ENERGY, upTo('200 nJ'), upTo('300 nJ')], [FREQUENCY, L('Standart 2 GHz. Siparişte 1–2 GHz arasında ek ücretsiz seçilir (±100 MHz)', '2 GHz as standard. Any value from 1 to 2 GHz at no extra cost, chosen at order (±100 MHz)')], [BURST_RATE, '200 kHz – 1 MHz'], [BURST_LENGTH, '150–2000 ns'], [DURATION, L('350 fs – 10 ps arasında; ayarlanabilir sürüm isteğe bağlı', 'Between 350 fs and 10 ps; adjustable as an option')], WAVELENGTH, POLARIZATION],
        options: [[L('Değiştirilebilir darbe frekansı', 'Switchable pulse frequency'), L('Aynı lazerde ana frekansınıza ek olarak daha düşük veya daha yüksek ikinci bir frekans.', 'A second frequency in the same laser, lower or higher than your main one.'), L('İki frekansı da siparişte seçersiniz; ana frekans 1–2 GHz arasındadır. Örnek: 1 GHz ve 2 GHz, ya da 2 GHz ve 4 GHz.', 'You choose both at order; the main one is between 1 and 2 GHz. For example 1 GHz and 2 GHz, or 2 GHz and 4 GHz.')],
            O.duration, O.shape, O.demand, O.harmonic, O.power, O.cooling,
            [L('Rack tipi kasa', 'Rack-mount housing'), L('Kabininize göre tasarlanır. Ölçüler için bize yazın.', 'Designed around your rack. Write to us about dimensions.')]] },
    { id: 'versa', name: 'DURO GHz Versa', key: L('Burst ve uniform, tek lazerde', 'Burst and uniform in one laser'), img: 'versa', photo: 'gigamicro', draw: 'draw-versa',
        beats: [[L('Burst ve uniform', 'Burst and uniform'), L('İki mod, tek lazerde', 'Two modes in one laser')],
            ['20 W', L('Hava veya su soğutmalı', 'Air or water cooled')],
            [L("200 µJ'e kadar", 'Up to 200 µJ'), L('Burst başına enerji', 'Energy per burst')],
            [L('Anında geçiş', 'Switches on the fly'), L('Modlar arasında, yalnızca yazılımla', 'Between modes, in software')]],
        text: L('İşinizi hem GHz burst hem uniform GHz ile deneyin ve iyi olanı seçin. Modlar arasında çalışırken, yalnızca yazılımla geçersiniz.',
            'Try your job with GHz bursts and with uniform GHz pulses, then keep the one that works better. Switch modes on the fly, in software.'),
        cols: [L('Burst modu', 'Burst mode'), L('Uniform mod', 'Uniform mode')],
        facts: [[L('Mod geçişi', 'Mode switching'), L('Yazılımla, anında', 'In software, on the fly')], [POWER, '20 W'], [BURST_ENERGY, upTo('200 µJ')]],
        specs: [[POWER, '20 W', '20 W'], [FREQUENCY, L('Siparişte belirlenir, ör. 4 GHz', 'Set at order, e.g. 4 GHz'), L('Siparişte belirlenir, ör. 1 GHz', 'Set at order, e.g. 1 GHz')], [ENERGY, upTo('200 nJ'), upTo('20 nJ')], [BURST_ENERGY, upTo('200 µJ'), '–'], [BURST_RATE, '100 kHz – 1 MHz', '–'], [BURST_LENGTH, '150–2000 ns', '–'], [DURATION, L('350 fs – 10 ps arasında; ayarlanabilir sürüm isteğe bağlı', 'Between 350 fs and 10 ps; adjustable as an option')], WAVELENGTH, [BEAM, '< 1.15'], POLARIZATION],
        options: [O.duration, O.shape, O.demand, O.harmonic, O.cooling] },
    { id: 'uniform', name: 'DURO Uniform', key: L("5 µJ'e kadar darbe", 'Pulses up to 5 µJ'), img: 'duro-side', draw: 'draw-duro',
        text: L('Tek tek, yüksek enerjili darbeler isteyen işler için kompakt fiber lazer. Yüksek güçlü yükselteçleri beslemek için de kullanılabilir.',
            'A compact fiber laser for work that needs single, high-energy pulses. It can also seed high-power amplifiers.'),
        facts: [[ENERGY, upTo('5 µJ')], [RATE, upTo('1 MHz')], [DURATION, '300 fs – 30 ps']],
        specs: [[ENERGY, upTo('5 µJ')], [RATE, L("En fazla 1 MHz; en yüksek frekansta darbe enerjisi düşer", 'Up to 1 MHz; the pulse energy is lower at the highest rate')], [DURATION, '300 fs – 30 ps'], WAVELENGTH, [L('Soğutma', 'Cooling'), L('Hava', 'Air')], POLARIZATION],
        options: [[L('Femtosaniye veya pikosaniye', 'Femtosecond or picosecond'), L('Kompresörlü (fs) veya kompresörsüz (ps) sürüm.', 'With a compressor (fs) or without one (ps).')]] },
    { id: 'solem', name: 'SOLEM', key: L('50–300 MHz fiber kaynak', '50–300 MHz fiber source'), img: 'solem',
        text: L('Yükselteçleri beslemek, görüntüleme ve bilimsel çalışmalar için yaklaşık 100 fs darbeler üreten fiber lazer.',
            'A fiber laser with pulses of about 100 fs, for seeding amplifiers, imaging and research.'),
        facts: [[DURATION, '~100 fs'], [RATE, '50–300 MHz'], [OUT, L('Fiber veya serbest uzay', 'Fiber or free space')]],
        specs: [[DURATION, '~100 fs'], [RATE, L('50–300 MHz, siparişte belirlenir', '50–300 MHz, set at order')], [ENERGY, L('Nanojoule düzeyinde, frekansa bağlı', 'Nanojoule level, depends on the rate')], [WAVELENGTH[0], L('1030, 1060 veya 1550 nm; 2 µm (! Hamit Hoca bu ifadeye itiraz ediyor)', '1030, 1060 or 1550 nm; 2 µm (! Hamit Hoca objects to this statement)')], [OUT, L('Fiber, serbest uzay veya ikisi birden (! Hamit Hoca katılmıyor)', 'Fiber, free space or both (! Hamit Hoca disagrees)')], POLARIZATION],
        options: [[L('Diğer dalga boyları', 'Other wavelengths'), L('Aradığınız dalga boyunu sorun.', 'Ask us about the wavelength you need.')]] },
    { id: 'custom', name: L('Size özel', 'Custom'), key: L('Aradığınız burada yok mu?', 'Not seeing what you need?'), img: 'duro-top',
        text: L('İhtiyacınız bu listeye uymuyorsa bize anlatın. Size özel lazerler, harmonik üretim modülleri gibi lazer üniteleri, mikroişleme sistemleri ve prosesler geliştiriyoruz.',
            'If your job does not fit this list, tell us about it. We develop custom lasers, laser-based units such as harmonic generation modules, micromachining systems and processes.'),
        facts: [[L('Lazer', 'Laser'), L('Femtosaniye ve pikosaniye', 'Femtosecond and picosecond')], [L('Üniteler', 'Units'), L('Harmonik üretim, mikroişleme', 'Harmonic generation, micromachining')], [L('Destek', 'Support'), L('Uygulama ve proses geliştirme', 'Application and process development')]],
        specs: [[L('Lazer', 'Laser'), L('Femtosaniye veya pikosaniye; daha yüksek güç veya darbe enerjisi', 'Femtosecond or picosecond; higher power or pulse energy')], [L('Darbeler', 'Pulses'), L('GHz burst veya uniform', 'GHz burst or uniform')], [L('Üniteler ve sistemler', 'Units and systems'), L('Harmonik üretim modülleri, mikroişleme sistemleri ve lazerle ilgili diğer üniteler', 'Harmonic generation modules, micromachining systems and other laser-related units')], [L('Uygulama', 'Application'), L('Numunenizle deneme ve parametre bulma', 'Trials and parameter search on your sample')]],
        options: [] },
    { id: 'station', name: L('Mikroişleme istasyonu', 'Micromachining workstation'), key: L('Masaüstü sistem', 'Desktop system'), img: 'station', draw: 'draw-station',
        text: L('Lazerlerimizi tarama ve konumlama sistemleriyle birleştiriyoruz. Masaüstü sistemleri kendimiz, daha büyük üretim sistemlerini iş ortaklarımızla kuruyoruz.',
            'We combine our lasers with scanning and positioning systems. We build desktop systems ourselves and larger production systems with partners.'),
        facts: [[L('Lazer', 'Laser'), 'DURO'], [L('Hareket', 'Motion'), L('Galvo tarayıcı ve tablalar', 'Galvo scanner and stages')], [L('Ölçek', 'Scale'), L('Masaüstü', 'Desktop')]],
        specs: [[L('Lazer', 'Laser'), L('Herhangi bir DURO', 'Any DURO')], [L('Hareket', 'Motion'), L('Galvo tarayıcı ve hassas tablalar', 'Galvo scanner and precision stages')]],
        options: [[L('Işın şekillendirme', 'Beam shaping'), L('Işın profilini uygulamanıza göre seçin.', 'Choose the beam profile for your application.')], [L('Makine entegrasyonu', 'Machine integration'), L('Lazerlerimizi mevcut makinenize bağlayalım.', 'We fit our lasers to the machine you already have.')]] }
];

// Placeholder names, to be replaced.
const TECH = [
    { name: 'Sparkwake', what: L('Otomatik mod kilitleme', 'Automatic mode-locking'), text: L('Lazer kendi kendine çalışmaya başlar, sizin ayar yapmanız gerekmez.', 'The laser starts up by itself, with nothing for you to align.'), where: L('Bütün lazerlerde', 'In every laser') },
    { name: 'Wardlight', what: L('Yükselteç koruması', 'Amplifier protection'), text: L('Yükselteci izler ve bir sorunda onu korumaya alır.', 'Watches the amplifier and protects it when something goes wrong.'), where: L("DURO lazerlerde", 'In DURO lasers') },
    { name: 'Twinpace', what: L('Değiştirilebilir darbe frekansı', 'Switchable pulse frequency'), text: L('Tek lazerde ana frekans ve daha düşük veya daha yüksek ikinci bir frekans.', 'The main frequency plus a second one, lower or higher, in one laser.'), where: L('DURO GHz LP seçeneği', 'DURO GHz LP option') },
    { name: 'Burstweave', what: L('Burst şekillendirme', 'Burst shaping'), text: L("Enerjiyi burst içinde işin istediği yere koyar.", 'Puts the energy where the job needs it within the burst.'), where: L('DURO GHz seçeneği', 'DURO GHz option') }
];

const APPS = [
    { id: 'welding', name: L('Cam kaynağı', 'Glass welding'),
        text: L('Camı cama, silikona, seramiğe veya metale yapıştırıcı kullanmadan kaynaklar. Düşük enerjili, sık darbeler ısıl gerilimi ve şekil bozulmasını azaltır.', 'Joins glass to glass, silicon, ceramic or metal without adhesive. Low-energy pulses in quick succession reduce thermal stress and distortion.'),
        list: L(['MEMS ve optoelektronik parçalar', 'Havacılık ve otomotivde cam-metal birleştirme', 'Üç boyutlu kaynaklar'], ['MEMS and optoelectronic parts', 'Glass-to-metal joints in aerospace and automotive', 'Three-dimensional welds']) },
    { id: 'iol', name: L('Göz içi lens işleme', 'Intraocular lens processing'),
        text: L('Katarakt lensleri, ısıyla kolayca eriyen saydam polimerlerden yapılır. Ayarlanabilir burst parametreleri ısıl gerilimi sınırlar, mikro kusurları önlemeye yardım eder.', 'Cataract lenses are made of clear polymers that melt easily. Adjustable burst parameters limit thermal stress and help prevent micro-defects.'),
        list: L(['Lens kesimi', 'Her lens için ayrı kalıp gerektirmeyen kişiye özel üretim', 'PULSATE (AB) ve TÜBİTAK destekli geliştirme'], ['Lens cutting', 'Personalized lenses without a separate mold for each', 'Development supported by PULSATE (EU) and TÜBİTAK']) },
    { id: 'texturing', name: L('Metal yüzey dokulandırma', 'Metal surface texturing'),
        text: L('LIPSS ve DLIP yöntemleriyle metal yüzeylerde mikro ve nano ölçekli desenler oluşturur. Sürtünme ve aşınma davranışını iyileştirir.', 'Creates micro and nano patterns on metal with the LIPSS and DLIP methods, improving friction and wear behaviour.'),
        list: L(['Elektrikli araç bataryası elektrotları', 'Otomotiv, medikal, elektronik ve havacılık parçaları', 'Polimer, cam ve seramik yüzeyler'], ['Electric vehicle battery electrodes', 'Automotive, medical, electronics and aviation parts', 'Polymer, glass and ceramic surfaces']) },
    { id: 'drilling', name: L('Değerli metallerde delme', 'High-value metal drilling'),
        text: L('Titanyum, tungsten, çelik, altın ve bakırda karbonlaşma ve çapak olmadan delik açar. Darbeli, trepan ve helisel delme yapılabilir.', 'Drills titanium, tungsten, steel, gold and copper without carbonization or burrs, by percussion, trepanning or helical drilling.'),
        list: L(['Yakıt enjektörü memeleri', 'Elektronik kart via delikleri', 'HLFC (laminer akış) delikleri'], ['Fuel injector nozzles', 'Via holes in electronics', 'HLFC (laminar flow) holes']) },
    { id: 'stent', name: L('Kardiyovasküler stent', 'Cardiovascular stents'),
        text: L('Metal ve polimer stentleri mikrometre hassasiyetinde işler. Isının düşük kalması karbonlaşmayı azaltır, biyouyumluluğu korumaya yardım eder.', 'Processes metal and polymer stents with micrometre precision. Low heat reduces carbonization and helps keep the stent biocompatible.'),
        list: L(['Mikrometre ölçeğinde kesim', 'Daha az karbonlaşma ve çapak', 'Daha az üretim adımı'], ['Micrometre-scale cutting', 'Less carbonization and burring', 'A simpler production process']) },
    { id: 'etching', name: L('Camın seçici lazer aşındırması', 'Selective laser etching of glass'),
        text: L('Cam, cam seramik, safir, kuvars ve değerli taşların içinde üç boyutlu yapılar oluşturur. Ek burst parametreleri seçiciliği artırmaya yardım eder.', 'Forms three-dimensional structures inside glass, glass ceramics, sapphire, quartz and precious stones. The extra burst parameters help improve selectivity.'),
        list: L(['Mikroakışkan cihazlar', 'Optoelektronik bileşenler', 'Mikromekanik sistemler'], ['Microfluidic devices', 'Optoelectronic components', 'Micromechanical systems']) },
    { id: 'coating', name: L('Cam üzerinden kaplama kaldırma', 'Coating removal over glass'),
        text: L('Yalnızca kaplamayı alır, alttaki cama ısıl zarar vermez. Kimyasal gerektirmez ve daha az atık bırakır.', 'Removes only the coating, with no thermal damage to the glass below. It needs no harsh chemicals and leaves less waste.'),
        list: L(['RFID ve lidar camları', 'Medikal mikroakışkan camlar', 'Geniş yüzeyli endüstriyel cam'], ['Glass for RFID and lidar', 'Medical microfluidic glass', 'Large industrial glass']) },
    { id: 'solar', name: L('Güneş hücresinde seçici ablasyon', 'Selective ablation for solar cells'),
        text: L('İnce film güneş hücrelerinde P1, P2 ve P3 desenlerini alt katmanlara zarar vermeden açar. CdTe, CIGS ve amorf silikonla çalışır.', 'Cuts the P1, P2 and P3 patterns in thin-film solar cells without damaging the layers below. Works with CdTe, CIGS and amorphous silicon.'),
        list: L(['Yansıma önleyici kaplama desenleme', 'Kontak açma', 'Kenar yalıtımı'], ['Anti-reflective coating patterning', 'Contact opening', 'Edge isolation']) },
    { id: 'graining', name: L('Enjeksiyon kalıbı dokulandırma', 'Injection mold graining'),
        text: L('Plastik enjeksiyon kalıplarına ince ve tekrarlanabilir dokular işler. Soğuk ablasyon kalıp malzemesini korur.', 'Puts fine, repeatable textures on plastic injection molds. Cold ablation preserves the mold material.'),
        list: L(['Yumuşak dokunuşlu yüzeyler', 'Su iten veya su çeken yüzeyler', 'Parlama önleyici yüzeyler'], ['Soft-touch surfaces', 'Water-repellent or water-attracting surfaces', 'Anti-glare finishes']) },
    { id: 'watch', name: L('Lüks saat parçaları', 'Luxury watch parts'),
        text: L('Altın, platin ve safir kristali ısıl gerilim ve şekil bozulması olmadan keser, işler ve kazır.', 'Cuts, machines and engraves gold, platinum and sapphire crystal without heat stress or distortion.'),
        list: L(['Dişli ve yaylar', 'Kadran ve kasa gravürü', 'Safir kristal kesimi'], ['Gears and springs', 'Dial and case engraving', 'Sapphire crystal cutting']) },
    { id: 'tissue', name: L('Biyolojik doku işleme', 'Biological tissue processing'),
        text: L('Düşük darbe enerjisi hücre ve dokuya verilen zararı azaltır. Kurucu ekibimiz ablasyonla soğutmayı diş, beyin dokusu ve korneada denedi. Aynı lazer cerrahi, spektroskopi ve doğrusal olmayan görüntüleme için kullanılabilir.', 'Low pulse energy limits damage to cells and tissue. Our founding team tested ablation cooling on tooth, brain tissue and cornea. The same laser can serve surgery, spectroscopy and nonlinear imaging.'),
        list: L(['Nanocerrahi araştırmaları', 'Fiber lazerle endoskopik uygulamalar', 'Görüntüleme ve spektroskopi'], ['Nanosurgery research', 'Endoscopic use, thanks to the fiber laser', 'Imaging and spectroscopy']) }
];

const NEWS = [
    { img: 'audience', name: 'Lasers in Action 2023', text: L('Bursa, Ekim 2023', 'Bursa, October 2023') },
    { img: 'fotonik', name: 'Fotonik 2023', text: L('Koç Üniversitesi, İstanbul', 'Koç University, Istanbul') },
    { img: 'sayem', name: L('SAYEM iş birliği toplantısı', 'SAYEM collaboration meeting'), text: L('Sabancı Üniversitesi SUNUM, Eylül 2023', 'Sabancı University SUNUM, September 2023') },
    { img: 'ilas', name: 'ILAS 2023', text: L('AILU sempozyumu, Mart 2023', 'AILU symposium, March 2023') }
];

const REFS = {
    "stent": [
        "Muhammad, N., et al. “Picosecond laser micromachining of nitinol and platinum–iridium alloy for coronary stent applications.” Applied Physics A 106 (2012): 607-617.",
        "Hung, Chia-Hung, et al. “Micromachining NiTi tubes for use in medical devices by using a femtosecond laser.” Optics and Lasers in Engineering 66 (2015): 34-40."
    ],
    "welding": [
        "Richter, S., et al. “Bonding of glass with femtosecond laser pulses at high repetition rates.” Applied Physics A 103 (2011): 257-261.",
        "Miyamoto, Isamu, et al. “Fusion welding of glass using femtosecond laser pulses with high-repetition rates.” J. Laser Micro/Nanoeng 2.1 (2007): 57-63.",
        "Alpakut, Gizem, et al. “High throughput fs-pulsed-glass welding via spiral scanning system.” Laser-based Micro-and Nanoprocessing XV. Vol. 11674. SPIE, 2021."
    ],
    "drilling": [
        "Ye, Sen, et al. “A highly efficient, stable, durable, and recyclable filter fabricated by femtosecond laser drilling of a titanium foil for oil-water separation.” Scientific Reports 6.1 (2016): 37591.",
        "Kamlage, G., et al. “Deep drilling of metals by femtosecond laser pulses.” Applied physics A 77 (2003): 307-310.",
        "Wang, Qinxin, et al. “Drilling of aluminum and copper films with femtosecond double-pulse laser.” Optics & Laser Technology 80 (2016): 116-124."
    ],
    "tissue": [
        "Kerse, Can, et al. “Ablation-cooled material removal with ultrafast bursts of pulses.” Nature 537 (2016): 84-88.",
        "de Medeiros, Gustavo, et al. “Cell and tissue manipulation with ultrashort infrared laser pulses in light-sheet microscopy.” Scientific reports 10.1 (2020): 1942.",
        "Hoy, Christopher L., et al. “Clinical ultrafast laser surgery: recent advances and future directions.” IEEE Journal of Selected Topics in Quantum Electronics 20.2 (2013): 242-255.",
        "Yavaş, Seydi, et al. “Fiber laser-microscope system for femtosecond photodisruption of biological samples.” Biomedical optics express 3.3 (2012): 605-611.",
        "Yanik, Mehmet Fatih, et al. “Functional regeneration after laser axotomy.” Nature 432.7019 (2004): 822-822."
    ],
    "coating": [
        "Leong, Chern Yang, Yap, Seong Shan, Ong, Guang Liang, Ong, Teng Sian, Yap, Seong Ling, Chin, Yoong Tatt, Lee, Siaw Foon, Tou, Teck Yong and Nee, Chen Hon. “Single pulse laser removal of indium tin oxide film on glass and polyethylene terephthalate by nanosecond and femtosecond laser” Nanotechnology Reviews, vol. 9, no. 1, 2020, pp. 1539-1549. https://doi.org/10.1515/ntrev-2020-0115",
        "Yuhao Lei, Nan Zhang, Jianjun Yang, and Chunlei Guo, “Femtosecond laser eraser for controllable removing periodic microstructures on Fe-based metallic glass surfaces,” Opt. Express 26, 5102-5110 (2018)",
        "Cheng, Chung-Wei, I. M. Lee, and J. S. Chen. “Femtosecond laser processing of indium-tin-oxide thin films.” Optics and Lasers in Engineering 69 (2015): 1-6."
    ],
    "graining": [
        "Wu, P. H., et al. “Fabrication of large-area hydrophobic surfaces with femtosecond-laser-structured molds.” Journal of Micromechanics and Microengineering 21.11 (2011): 115032.",
        "Lee, Chia-Yu, et al. “Using femtosecond laser to fabricate highly precise interior three-dimensional microstructures in polymeric flow chip.” Biomicrofluidics 4.4 (2010).",
        "Conrad, Daniel, and Lars Richter. “Ultra-short pulse laser structuring of molding tools.” Physics Procedia 56 (2014): 1041-1046."
    ],
    "iol": [
        "Heberle, Johannes, Tom Häfner, and Michael Schmidt. “Efficient and damage-free ultrashort pulsed laser cutting of polymer intraocular lens implants.” CIRP Annals 67.1 (2018): 197-200.",
        "Spyratou, E., et al. “UV laser ablation of intraocular lenses: SEM and AFM microscopy examination of the biomaterial surface.” Applied Surface Science 256.8 (2010): 2539-2545.",
        "Sahler, Ruth, et al. “Creation of a refractive lens within an existing intraocular lens using a femtosecond laser.” Journal of Cataract & Refractive Surgery 42.8 (2016): 1207-1215."
    ],
    "watch": [
        "Mincuzzi, G., M. Faucon, and R. Kling. “Novel approaches in zero taper, fast drilling of thick metallic parts by ultra-short pulse laser.” Optics and Lasers in Engineering 118 (2019): 52-57.",
        "Konov, Vitaly I. “Laser in micro and nanoprocessing of diamond materials.” Laser & Photonics Reviews 6.6 (2012): 739-766.",
        "Wang, X. C., et al. “Femtosecond pulse laser ablation of sapphire in ambient air.” Applied Surface Science 228.1-4 (2004): 221-226."
    ],
    "solar": [
        "Hermann, Jea, et al. “Selective ablation of thin films with short and ultrashort laser pulses.” Applied Surface Science 252.13 (2006): 4814-4818.",
        "Krause, S., et al. “Precise microstructuring of indium-tin oxide thin films on glass by selective femtosecond laser ablation.” EPJ Photovoltaics 4 (2013): 40601."
    ],
    "etching": [
        "Hnatovsky, Cyril, et al. “Fabrication of microchannels in glass using focused femtosecond laser radiation and selective chemical etching.” Applied Physics A 84 (2006): 47-61.",
        "Hermans, Martin, Jens Gottmann, and Frank Riedel. “Selective, Laser-Induced Etching of Fused Silica at High Scan-Speeds Using KOH.” Journal of Laser Micro/Nanoengineering 9.2 (2014).",
        "Butkutė, Agnė, and Linas Jonušauskas. “3D manufacturing of glass microstructures using femtosecond laser.” Micromachines 12.5 (2021): 499."
    ],
    "texturing": [
        "Öktem, Bülent, et al. “Nonlinear laser lithography for indefinitely large-area nanostructuring with femtosecond pulses.” Nature photonics 7.11 (2013): 897-901.",
        "Orazi, Leonardo, et al. “Nonlinear laser lithography to control surface properties of stainless steel.” Cirp Annals 64.1 (2015): 193-196.",
        "Zhang, Yuchan, et al. “Femtosecond laser-induced periodic structures: Mechanisms, techniques, and applications.” Opto-Electronic Science 1.6 (2022): 220005-1.",
        "Alamri, Sabri, et al. “On the interplay of DLIP and LIPSS upon ultra-short laser pulse irradiation.” Materials 12.7 (2019): 1018."
    ]
};
