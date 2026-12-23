// Content from lumoslaser.com. A plain string is the same in both languages.
const L = (tr, en) => ({ tr, en });
const POLARIZATION = [L('Polarizasyon', 'Polarization'), L('Doğrusal', 'Linear')];
const WAVELENGTH = [L('Dalga boyu', 'Wavelength'), '1035 ± 5 nm'];
const POWER = L('Ortalama güç', 'Average power'), RATE = L('Darbe tekrarlama frekansı', 'Pulse repetition rate'),
    ENERGY = L('Darbe enerjisi', 'Pulse energy'), DURATION = L('Darbe süresi', 'Pulse duration'),
    OUTPUT = L('Çıkış kontrolü', 'Output control'), BEAM = L('Işın kalitesi, M²', 'Beam quality, M²'),
    BURST_RATE = L('Burst tekrarlama frekansı', 'Burst repetition rate'), BURST_ENERGY = L('Burst enerjisi', 'Burst energy'),
    BURST_LENGTH = L('Burst süresi', 'Burst length'), BURST_PULSES = L('Burst başına darbe', 'Pulses per burst'),
    WIDTH = L('Spektrum genişliği', 'Spectral width');
const upTo = v => L(`En fazla ${v}`, `Up to ${v}`);

const PRODUCTS = [
    { id: 'lp', name: 'DURO GHz LP', key: L('30 W, 4 GHz burst', '30 W, 4 GHz bursts'), img: 'duro-lp', draw: 'draw-duro',
        text: L('En hızlı mikroişleme için burst başına 6000 darbeye kadar çıkan, hava soğutmalı fiber lazer. Burst şekli ayarlanır; kasa farklı yönlerde monte edilebilir.',
            'An air-cooled fiber laser with up to 6000 pulses in each burst, for the fastest micromachining. The burst shape is adjustable and the housing mounts in several positions.'),
        cols: ['LP20', 'LP30'],
        facts: [[POWER, upTo('30 W')], [BURST_PULSES, upTo('6000')], [DURATION, '500 fs – 10 ps']],
        specs: [[POWER, '20 W', '30 W'], [BURST_ENERGY, L("100 µJ (200 kHz'de)", '100 µJ (at 200 kHz)'), '150 µJ'], [ENERGY, '0–200 nJ', '0–300 nJ'], [RATE, '4 GHz'], [BURST_RATE, '200 kHz – 1 MHz'], [BURST_LENGTH, '150–1500 ns'], [BURST_PULSES, '600–6000'], [DURATION, L('500 fs – 10 ps, ayarlanabilir', '500 fs – 10 ps, adjustable')], WAVELENGTH, [WIDTH, '6–8 nm'], [L('Işın çapı', 'Beam diameter'), '2 mm', '~4 mm'], POLARIZATION, [OUTPUT, L("Tek burst'ten 200 kHz'e, isteğe bağlı burst", 'Single burst to 200 kHz, burst on demand')]] },
    { id: 'uniform-ghz', name: 'DURO GHz Uniform', key: L('20 W, 1 GHz sürekli', '20 W, 1 GHz uniform'), img: 'duro-top', draw: 'draw-duro',
        text: L("1 GHz'de kesintisiz, eşit aralıklı darbeler. Hızlı tarayıcılarla yüksek üretim hızı için; bakım gerektirmez.",
            'Evenly spaced pulses at 1 GHz without a break, for high throughput with fast scanners. No maintenance needed.'),
        facts: [[POWER, '20 W'], [RATE, '1 GHz'], [DURATION, '400 fs – 10 ps']],
        specs: [[POWER, '20 W'], [RATE, '1 GHz'], [ENERGY, '20 nJ'], [DURATION, L('400 fs – 10 ps, isteğe bağlı ayar', '400 fs – 10 ps, optional adjustment')], WAVELENGTH, [WIDTH, '6–8 nm'], [BEAM, '< 1.15'], POLARIZATION, [OUTPUT, L('Analog modülasyon', 'Analog modulation')]] },
    { id: 'versa', name: 'DURO GHz Versa', key: L('Burst ve sürekli mod', 'Burst and uniform modes'), img: 'gigamicro', draw: 'draw-versa',
        text: L('Burst ve sürekli GHz modu tek modülde. Parlatma, hızlı işleme ve art arda gelen adımlar arasında lazer değiştirmeden geçiş yaparsınız.',
            'Burst and uniform GHz modes in one module. Move between polishing, fast machining and multi-step work without changing lasers.'),
        cols: [L('Burst modu', 'Burst mode'), L('Sürekli mod', 'Uniform mode')],
        facts: [[POWER, '20 W'], [BURST_ENERGY, upTo('200 µJ')], [DURATION, '500 fs – 10 ps']],
        specs: [[POWER, '20 W', '20 W'], [RATE, '4 GHz', '1 GHz'], [ENERGY, '200 nJ', '20 nJ'], [BURST_ENERGY, L("200 µJ (100 kHz'de)", '200 µJ (at 100 kHz)'), '–'], [BURST_RATE, '100 kHz – 1 MHz', '–'], [BURST_LENGTH, '150–1500 ns', '–'], [BURST_PULSES, '600–6000', '–'], [DURATION, L('500 fs – 10 ps, ayarlanabilir', '500 fs – 10 ps, adjustable')], WAVELENGTH, [BEAM, '< 1.15'], POLARIZATION, [OUTPUT, L('İsteğe bağlı burst', 'Burst on demand')]] },
    { id: 'uniform', name: 'DURO Uniform fs & ps', key: L("200 µJ'e kadar darbe", 'Pulses up to 200 µJ'), img: 'duro-side', draw: 'draw-duro',
        text: L('Orta ve yüksek darbe enerjisi isteyen mikroişleme ve bilimsel çalışmalar için. Femtosaniye veya pikosaniye sürümü seçilir.',
            'For micromachining and research that need medium to high pulse energy. Choose the femtosecond or the picosecond version.'),
        cols: ['fs', 'ps'],
        facts: [[POWER, '20 W'], [ENERGY, upTo('200 µJ')], [DURATION, '400 fs – 10 ps']],
        specs: [[POWER, '20 W'], [ENERGY, upTo('20 µJ'), upTo('200 µJ')], [DURATION, L('400 fs – 10 ps, isteğe bağlı ayar', '400 fs – 10 ps, optional adjustment'), '10 ps'], [RATE, upTo('1 MHz')], WAVELENGTH, [BEAM, '< 1.15'], POLARIZATION, [OUTPUT, L('İsteğe bağlı darbe', 'Pulse on demand')]] },
    { id: 'solem', name: 'SOLEM', key: L('Bilim için, 100 fs altı', 'For science, under 100 fs'), img: 'solem',
        text: L("100 fs'den kısa darbeler üreten, düşük gürültülü kompakt kaynak. Deneyler ve yükselteçleri beslemek için. 1550 nm sürümü de var.",
            'A compact, low-noise source of pulses shorter than 100 fs, for experiments and for seeding amplifiers. Also available at 1550 nm.'),
        facts: [[DURATION, '< 100 fs'], [RATE, upTo('150 MHz')], [ENERGY, upTo('2 nJ')]],
        specs: [[DURATION, '< 100 fs'], [RATE, upTo('150 MHz')], [ENERGY, upTo('2 nJ')], WAVELENGTH, [WIDTH, '10–12 nm'], [L('Çıkış', 'Output'), L('Fiber veya serbest uzay', 'Fiber or free space')], POLARIZATION, [OUTPUT, L('Analog modülasyon', 'Analog modulation')]] },
    { id: 'station', name: L('Mikroişleme istasyonu', 'Micromachining workstation'), key: L('250 nm en küçük detay', '250 nm smallest feature'), img: 'station', draw: 'draw-station',
        text: L('DURO lazeri, galvo tarayıcıyı ve hassas konumlama tablalarını tek sistemde toplar. Laboratuvarlar, Ar-Ge merkezleri ve düşük adetli üretim için.',
            'A DURO laser, galvo scanner and precision stages in one system, for labs, R&D centres and low-volume production.'),
        facts: [[L('En küçük detay', 'Smallest feature'), '250 nm'], [L('Numune boyutu', 'Sample size'), '100 × 100 × 10 mm'], [L('Hassasiyet', 'Precision'), '0.2 µm']],
        specs: [[L('Lazer', 'Laser'), 'DURO fs, DURO GHz, DURO Versa'], [L('Malzemeler', 'Materials'), L('Metal, cam, safir, polimer, silikon, seramik', 'Metals, glass, sapphire, polymers, silicon, ceramics')], [L('Numune boyutu', 'Sample size'), '100 × 100 × 10 mm'], [L('En küçük detay', 'Smallest feature'), '250 nm'], [L('Hassasiyet, tekrarlanabilirlik', 'Precision, repeatability'), '0.2 µm, 1 µm'], [L('Hareket', 'Motion'), L('3 eksen ile galvo tarayıcı veya yüksek NA objektif; 4. eksen isteğe bağlı', '3 axes with a galvo scanner or high-NA objective; 4th axis optional')], [L('Ayarlar', 'Controls'), L('Optik güç, polarizasyon, ışın boyutu', 'Optical power, polarization, beam size')], [L('Seçenekler', 'Options'), L('Mikroskop ve kamera, duman emişi', 'Microscope and camera, fume extraction')], [L('Boyutlar', 'Dimensions'), '1400 × 1200 × 1400 mm'], [L('Ağırlık', 'Weight'), L('~300 kg masaüstü, ~800 kg granit', '~300 kg benchtop, ~800 kg granite')], [L('Besleme', 'Power supply'), '220 VAC, 15 A']] }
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
        text: L('Düşük darbe enerjisi hücre ve dokuya verilen zararı azaltır. Aynı lazer cerrahi, spektroskopi ve doğrusal olmayan görüntüleme için kullanılabilir.', 'Low pulse energy limits damage to cells and tissue. The same laser can serve surgery, spectroscopy and nonlinear imaging.'),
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
