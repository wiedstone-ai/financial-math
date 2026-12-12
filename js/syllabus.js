/**
 * syllabus.js — Silabus Lengkap Matematika Keuangan (Dasar → Expert)
 * Setiap tahap dilengkapi materi intuitif, rumus, ilustrasi, lab interaktif, & kuis.
 */

export const SYLLABUS = [
    {
        id: 'stage-1-tvm',
        stage: 1,
        tier: 'Dasar',
        tierColor: 'emerald',
        title: 'Nilai Waktu Uang (Time Value of Money)',
        subtitle: 'Bunga majemuk, Present Value, Future Value, & Anuitas',
        duration: '25 Menit',
        labId: 'lab-tvm',
        labTitle: 'Simulator Bunga Majemuk & Komponding Kontinu',
        labDesc: 'Geser parameter modal awal, suku bunga, dan jangka waktu untuk melihat perbedaan pertumbuhan linear vs eksponensial.',
        summary: 'Memahami mengapa Rp1.000.000 hari ini lebih berharga daripada Rp1.000.000 di masa depan, serta cara menghitung pertumbuhan aset dan nilai sekarang arus kas.',
        sections: [
            {
                heading: '1. Intuisi Dasar: Mengapa Uang Punya Nilai Waktu?',
                body: `
                    <p>Bayangkan Anda ditawari <strong>Rp10 juta hari ini</strong> atau <strong>Rp10 juta tahun depan</strong>. Tentu lebih enak terima hari ini, bukan? Alasannya sederhana: uang yang dipegang hari ini bisa langsung dipakai bekerja (ditabung, didepositokan, atau diputar untuk usaha) sehingga jumlahnya bertambah. Selain itu, harga barang tahun depan biasanya naik karena inflasi.</p>
                    <div class="callout callout-info">
                        <strong>Istilah Sederhana:</strong><br>
                        • <strong>Compounding (Mengembangkan):</strong> Menghitung nilai uang kita di masa depan kalau dibungakan dari sekarang.<br>
                        • <strong>Discounting (Mendiskon / Menarik ke Sekarang):</strong> Menghitung berapa nilai uang masa depan jika dinilai pakai ukuran hari ini.
                    </div>
                    <details class="spoiler">
                        <summary>Klik untuk melihat contoh konkret Compounding &amp; Discounting</summary>
                        <div class="spoiler-body">
                            <div class="example-item">
                                <strong>Contoh Compounding (Maju ke Masa Depan):</strong><br>
                                Anda punya uang Rp1.000.000 hari ini dan menaruhnya di deposito berbunga 6% per tahun. Setahun lagi, uang itu tumbuh menjadi Rp1.060.000. Proses menghitung dari Rp1.000.000 menjadi Rp1.060.000 itulah <em>Compounding</em>.
                            </div>
                            <div class="example-item">
                                <strong>Contoh Discounting (Mundur ke Hari Ini):</strong><br>
                                Teman Anda berjanji membayar Rp1.060.000 tepat 1 tahun lagi. Jika bunga deposito normal adalah 6% per tahun, berapa nilai janji itu kalau dinilai hari ini? Jawabannya Rp1.000.000 (karena cukup menaruh Rp1.000.000 hari ini untuk mendapat Rp1.060.000 tahun depan). Proses menarik nilai masa depan ke hari ini itulah <em>Discounting</em>.
                            </div>
                        </div>
                    </details>
                `
            },
            {
                heading: '2. Bunga Sederhana vs Bunga Majemuk',
                body: `
                    <p><strong>Bunga sederhana</strong> artinya bunga hanya dihitung dari uang pokok awal saja, jadi tambahannya selalu sama tiap tahun. Sedangkan <strong>bunga majemuk (compound interest)</strong> artinya "bunga berbunga": bunga yang sudah Anda dapatkan ikut menghasilkan bunga lagi di tahun berikutnya.</p>
                    <details class="spoiler">
                        <summary>Klik untuk contoh konkret bedanya Bunga Sederhana vs Majemuk</summary>
                        <div class="spoiler-body">
                            <p>Misal Anda menabung <strong>Rp10.000.000</strong> dengan bunga <strong>10% per tahun</strong> selama 3 tahun:</p>
                            <ul>
                                <li><strong>Bunga Sederhana:</strong> Tiap tahun dapat tepat Rp1.000.000 (10% dari Rp10 juta). Setelah 3 tahun totalnya = Rp10 jt + Rp3 jt = <strong>Rp13.000.000</strong>.</li>
                                <li><strong>Bunga Majemuk:</strong><br>
                                    Tahun 1: Rp10 jt + 10% = Rp11.000.000<br>
                                    Tahun 2: Rp11 jt + 10% (Rp1,1 jt) = Rp12.100.000<br>
                                    Tahun 3: Rp12,1 jt + 10% (Rp1,21 jt) = <strong>Rp13.310.000</strong> (lebih besar Rp310.000!)
                                </li>
                            </ul>
                        </div>
                    </details>

                    <div class="formula-box">
                        $$FV = PV \\times \\left(1 + \\frac{r}{n}\\right)^{n \\cdot t}$$
                    </div>
                    <ul>
                        <li>$PV$: Uang awal saat ini (<em>Present Value</em>)</li>
                        <li>$FV$: Uang akhir di masa depan (<em>Future Value</em>)</li>
                        <li>$r$: Suku bunga per tahun dalam desimal (contoh: $10\\% = 0{,}10$)</li>
                        <li>$n$: Berapa kali bunga dihitung dalam setahun (1 = tahunan, 12 = bulanan)</li>
                        <li>$t$: Lama waktu dalam tahun</li>
                    </ul>

                    <details class="spoiler">
                        <summary>Klik untuk contoh soal Bunga Majemuk (dibolak-balik: cari FV, PV, dan r)</summary>
                        <div class="spoiler-body">
                            <div class="example-item">
                                <strong>1. Mencari Uang Masa Depan ($FV$):</strong><br>
                                Budi menabung <strong>Rp10.000.000</strong> dengan bunga majemuk <strong>8% per tahun</strong> ($n=1$) selama <strong>5 tahun</strong>. Berapa uangnya nanti?<br>
                                $FV = 10.000.000 \\times (1 + 0{,}08)^5 = 10.000.000 \\times 1{,}4693 = \\mathbf{Rp14.693.280}$
                            </div>
                            <div class="example-item">
                                <strong>2. Dibalik — Mencari Modal Awal ($PV$):</strong><br>
                                Sari ingin punya <strong>Rp50.000.000</strong> dalam <strong>4 tahun</strong> lagi. Jika bunga bank <strong>6% per tahun</strong> ($n=1$), berapa uang yang harus Sari tabung hari ini?<br>
                                $PV = \\frac{FV}{(1 + r)^t} = \\frac{50.000.000}{(1{,}06)^4} = \\frac{50.000.000}{1{,}2625} \\approx \\mathbf{Rp39.604.683}$
                            </div>
                            <div class="example-item">
                                <strong>3. Dibalik — Mencari Suku Bunga ($r$):</strong><br>
                                Modal <strong>Rp10.000.000</strong> berkembang menjadi <strong>Rp20.000.000</strong> (naik 2× lipat) dalam <strong>6 tahun</strong> ($n=1$). Berapa persen bunganya per tahun?<br>
                                $20 = 10(1 + r)^6 \\Rightarrow (1 + r)^6 = 2 \\Rightarrow r = 2^{1/6} - 1 \\approx 0{,}1225 = \\mathbf{12{,}25\\% \\text{ per tahun}}$
                            </div>
                        </div>
                    </details>

                    <p>Jika bunga dihitung terus-menerus setiap detik tanpa henti ($n \\to \\infty$), rumusnya menjadi <strong>Komponding Kontinu</strong> menggunakan bilangan $e \\approx 2{,}71828$:</p>
                    <div class="formula-box">
                        $$FV = PV \\cdot e^{r \\cdot t} \\quad \\text{dan kebalikannya} \\quad PV = FV \\cdot e^{-r \\cdot t}$$
                    </div>
                    <details class="spoiler">
                        <summary>Klik untuk contoh soal Komponding Kontinu (bolak-balik FV &amp; PV)</summary>
                        <div class="spoiler-body">
                            <div class="example-item">
                                <strong>1. Mencari $FV$ Kontinu:</strong><br>
                                Investasi <strong>Rp20.000.000</strong> dengan bunga kontinu <strong>10% per tahun</strong> selama <strong>3 tahun</strong>:<br>
                                $FV = 20.000.000 \\times e^{0{,}10 \\times 3} = 20.000.000 \\times e^{0{,}3} \\approx 20.000.000 \\times 1{,}3499 = \\mathbf{Rp26.997.176}$
                            </div>
                            <div class="example-item">
                                <strong>2. Dibalik — Mencari $PV$ (Diskonto Kontinu):</strong><br>
                                Anda butuh dana <strong>Rp100.000.000</strong> tepat <strong>5 tahun</strong> lagi dengan tingkat diskonto kontinu <strong>8%</strong>. Berapa nilai sekarangnya?<br>
                                $PV = 100.000.000 \\times e^{-0{,}08 \\times 5} = 100.000.000 \\times e^{-0{,}4} \\approx \\mathbf{Rp67.032.005}$
                            </div>
                        </div>
                    </details>
                `
            },
            {
                heading: '3. Anuitas & Perpetuitas (Uang Masuk/Keluar Rutin)',
                body: `
                    <p>Dalam kehidupan sehari-hari, uang sering kali tidak masuk/keluar sekaligus, melainkan <strong>rutin dalam jumlah yang sama</strong> setiap bulan atau setiap tahun (seperti cicilan KPR, cicilan motor, uang pensiun bulanan, atau kupon obligasi).</p>
                    <details class="spoiler">
                        <summary>Klik untuk penjelasan sederhana Anuitas vs Perpetuitas</summary>
                        <div class="spoiler-body">
                            <ul>
                                <li><strong>Anuitas Biasa:</strong> Bayaran rutin dengan nominal sama yang <strong>ada batas waktunya</strong>. Contoh: Anda mencicil KPR Rp4 juta per bulan selama 15 tahun (180 bulan), setelah itu lunas.</li>
                                <li><strong>Perpetuitas:</strong> Bayaran rutin dengan nominal sama yang berlangsung <strong>selamanya tanpa batas waktu</strong>. Contoh nyata: Saham preferen yang membagikan dividen tetap setiap tahun selama perusahaan berdiri, atau dana abadi beasiswa yang bunganya dibagikan terus-menerus.</li>
                            </ul>
                        </div>
                    </details>

                    <ul>
                        <li><strong>Rumus Anuitas Biasa:</strong> Menghubungkan total pinjaman/nilai sekarang ($PV$) dengan cicilan rutin ($C$) selama $N$ periode:
                            <div class="formula-box">$$PV_{\\text{anuitas}} = C \\times \\frac{1 - (1 + r)^{-N}}{r}$$</div>
                        </li>
                    </ul>
                    <details class="spoiler">
                        <summary>Klik untuk contoh soal Anuitas (dibolak-balik: cari Pinjaman Maksimal &amp; cari Cicilan)</summary>
                        <div class="spoiler-body">
                            <div class="example-item">
                                <strong>1. Mencari Pinjaman Maksimal ($PV$):</strong><br>
                                Anda sanggup mencicil <strong>Rp3.000.000/bulan</strong> selama <strong>36 bulan</strong> (3 tahun). Jika bunga pinjaman <strong>1% per bulan</strong>, berapa maksimal uang yang bisa Anda pinjam hari ini?<br>
                                $PV = 3.000.000 \\times \\frac{1 - (1{,}01)^{-36}}{0{,}01} = 3.000.000 \\times 30{,}1075 \\approx \\mathbf{Rp90.322.515}$
                            </div>
                            <div class="example-item">
                                <strong>2. Dibalik — Mencari Besaran Cicilan ($C$):</strong><br>
                                Anda meminjam <strong>Rp100.000.000</strong> untuk <strong>24 bulan</strong> dengan bunga <strong>1% per bulan</strong>. Berapa cicilan per bulannya?<br>
                                $C = \\frac{PV \\times r}{1 - (1 + r)^{-N}} = \\frac{100.000.000 \\times 0{,}01}{1 - (1{,}01)^{-24}} = \\frac{1.000.000}{0{,}21243} \\approx \\mathbf{Rp4.707.347/\\text{bulan}}$
                            </div>
                        </div>
                    </details>

                    <ul>
                        <li><strong>Rumus Perpetuitas:</strong> Arus kas $C$ yang dibayar selamanya ($N \\to \\infty$):
                            <div class="formula-box">$$PV_{\\text{perpetuitas}} = \\frac{C}{r}$$</div>
                        </li>
                    </ul>
                    <details class="spoiler">
                        <summary>Klik untuk contoh soal Perpetuitas (dibolak-balik: cari Harga Wajar, Imbal Hasil r, &amp; Arus Kas C)</summary>
                        <div class="spoiler-body">
                            <div class="example-item">
                                <strong>1. Mencari Harga Wajar ($PV$):</strong><br>
                                Sebuah aset memberi dividen tetap <strong>Rp2.000.000/tahun selamanya</strong>. Jika tingkat imbal hasil yang Anda harapkan adalah <strong>8% per tahun</strong>, berapa harga wajarnya?<br>
                                $PV = \\frac{2.000.000}{0{,}08} = \\mathbf{Rp25.000.000}$
                            </div>
                            <div class="example-item">
                                <strong>2. Dibalik — Mencari Imbal Hasil ($r$):</strong><br>
                                Anda membeli properti/aset seharga <strong>Rp200.000.000</strong> yang menghasilkan sewa bersih tetap <strong>Rp12.000.000/tahun selamanya</strong>. Berapa persen imbal hasil tahunannya?<br>
                                $r = \\frac{C}{PV} = \\frac{12.000.000}{200.000.000} = 0{,}06 = \\mathbf{6\\% \\text{ per tahun}}$
                            </div>
                            <div class="example-item">
                                <strong>3. Dibalik — Mencari Dana Tahunan ($C$):</strong><br>
                                Kampus punya dana abadi <strong>Rp500.000.000</strong> yang diinvestasikan dengan bunga tetap <strong>7% per tahun</strong>. Berapa beasiswa yang bisa dibagikan tiap tahun selamanya tanpa mengurangi pokok?<br>
                                $C = PV \\times r = 500.000.000 \\times 0{,}07 = \\mathbf{Rp35.000.000/\\text{tahun}}$
                            </div>
                        </div>
                    </details>
                `
            }
        ],
        quiz: [
            {
                question: 'Anda menginvestasikan Rp10.000.000 dengan bunga majemuk 10% per tahun selama 2 tahun (komponding tahunan). Berapa nilai akhirnya?',
                options: ['Rp12.000.000', 'Rp12.100.000', 'Rp11.000.000', 'Rp12.200.000'],
                correctIndex: 1,
                explanation: 'FV = 10.000.000 × (1 + 0,10)² = 10.000.000 × 1,21 = Rp12.100.000. Ada ekstra Rp100.000 dari "bunga atas bunga" di tahun kedua.'
            },
            {
                question: 'Sebuah aset menjanjikan arus kas tetap Rp5.000.000 per tahun SELAMANYA (perpetuitas). Jika tingkat diskonto adalah 10% per tahun, berapa nilai wajarnya hari ini?',
                options: ['Rp50.000.000', 'Rp55.000.000', 'Rp500.000.000', 'Rp45.000.000'],
                correctIndex: 0,
                explanation: 'Rumus perpetuitas adalah PV = C / r = 5.000.000 / 0,10 = Rp50.000.000.'
            },
            {
                question: 'Manakah yang menghasilkan Future Value paling besar untuk modal, suku bunga r, dan waktu t yang sama?',
                options: ['Bunga sederhana', 'Komponding tahunan (n=1)', 'Komponding bulanan (n=12)', 'Komponding kontinu (e^rt)'],
                correctIndex: 3,
                explanation: 'Semakin tinggi frekuensi komponding (n → ∞), semakin besar nilai akhirnya. Batas maksimumnya adalah komponding kontinu PV·e^(rt).'
            }
        ]
    },
    {
        id: 'stage-2-prob',
        stage: 2,
        tier: 'Dasar',
        tierColor: 'emerald',
        title: 'Fondasi Probabilitas & Distribusi',
        subtitle: 'Peluang bersyarat, Teorema Bayes, Ekspektasi, & Distribusi Normal/Log-Normal',
        duration: '30 Menit',
        labId: 'lab-prob',
        labTitle: 'Simulator Distribusi Normal vs Fat Tails',
        labDesc: 'Bandingkan kurva lonceng Normal dengan distribusi berekor tebal (Fat Tail) untuk melihat seberapa sering kejadian ekstrem pasar muncul.',
        summary: 'Keuangan penuh ketidakpastian. Di sini kita belajar mengukur peluang kejadian pasar, memperbarui keyakinan dengan Teorema Bayes, dan memodelkan distribusi harga aset.',
        sections: [
            {
                heading: '1. Variabel Acak, Ekspektasi, & Varians',
                body: `
                    <p>Return saham besok tidak pasti—ia adalah <strong>variabel acak</strong> ($X$). Dua angka terpenting untuk meringkasnya:</p>
                    <ul>
                        <li><strong>Nilai Harapan (Expected Value / Mean):</strong> Rata-rata tertimbang peluang dari semua kemungkinan hasil.
                            <div class="formula-box">$$E[X] = \\sum_{i} p_i x_i$$</div>
                        </li>
                        <li><strong>Varians & Standar Deviasi (Volatilitas):</strong> Mengukur seberapa jauh hasil menyebar dari rata-ratanya. Di keuangan, standar deviasi ($\\sigma$) adalah ukuran dasar <strong>risiko</strong>.
                            <div class="formula-box">$$\\text{Var}(X) = E[(X - \\mu)^2], \\quad \\sigma = \\sqrt{\\text{Var}(X)}$$</div>
                        </li>
                    </ul>
                `
            },
            {
                heading: '2. Peluang Bersyarat & Teorema Bayes',
                body: `
                    <p>Bagaimana peluang bank gagal bayar (<em>default</em>) <strong>jika diketahui</strong> suku bunga naik tajam? Itulah peluang bersyarat $P(A|B)$. Teorema Bayes memungkinkan kita memperbarui probabilitas saat informasi baru masuk:</p>
                    <div class="formula-box">
                        $$P(A|B) = \\frac{P(B|A) \\cdot P(A)}{P(B)}$$
                    </div>
                    <p>Analis kredit dan algoritma <em>quantitative</em> terus-menerus memperbarui estimasi probabilitas risiko menggunakan logika Bayesian saat berita ekonomi dirilis.</p>
                `
            },
            {
                heading: '3. Distribusi Binomial, Normal, & Log-Normal',
                body: `
                    <ul>
                        <li><strong>Distribusi Binomial:</strong> Memodelkan $n$ percobaan sukses/gagal (naik/turun). Ini adalah fondasi <em>Binomial Tree</em> untuk menentukan harga opsi.</li>
                        <li><strong>Distribusi Normal $\\mathcal{N}(\\mu, \\sigma^2)$:</strong> Kurva lonceng simetris. Sering dipakai memodelkan <em>log-return</em> harian.</li>
                        <li><strong>Distribusi Log-Normal:</strong> Karena harga saham tidak pernah negatif ($P_t \\ge 0$), harga saham dimodelkan berdistribusi Log-Normal (artinya $\\ln(P_t)$ berdistribusi Normal).</li>
                    </ul>
                `
            }
        ],
        quiz: [
            {
                question: 'Sebuah aset punya peluang 60% naik +10% dan peluang 40% turun -5%. Berapa Expected Return-nya?',
                options: ['+2,5%', '+4,0%', '+5,0%', '+6,0%'],
                correctIndex: 1,
                explanation: 'E[X] = (0,60 × 10%) + (0,40 × -5%) = 6% - 2% = +4,0%.'
            },
            {
                question: 'Mengapa harga saham dalam model klasik biasanya dimodelkan dengan distribusi Log-Normal, bukan Normal?',
                options: [
                    'Karena harga saham selalu simetris di sekitar nol',
                    'Karena harga saham tidak bisa bernilai negatif dan memiliki kemiringan kanan',
                    'Karena distribusi Normal tidak punya standar deviasi',
                    'Karena Log-Normal tidak memerlukan parameter volatilitas'
                ],
                correctIndex: 1,
                explanation: 'Distribusi Normal mengizinkan nilai negatif (-∞ sampai +∞), padahal harga saham terbatas di ≥ 0. Jika log-return berdistribusi Normal, maka harga sahamnya berdistribusi Log-Normal.'
            },
            {
                question: 'Kegunaan utama Teorema Bayes dalam manajemen risiko kredit adalah...',
                options: [
                    'Menghitung bunga majemuk tahunan',
                    'Memperbarui probabilitas gagal bayar setelah ada informasi/data baru',
                    'Menghapus risiko sistematis pasar',
                    'Mengubah distribusi diskrit menjadi kontinu'
                ],
                correctIndex: 1,
                explanation: 'Teorema Bayes menghitung probabilitas posterior P(A|B) dengan menggabungkan keyakinan awal (prior) dan bukti baru (likelihood).'
            }
        ]
    },
    {
        id: 'stage-3-stats',
        stage: 3,
        tier: 'Menengah',
        tierColor: 'sky',
        title: 'Statistik Keuangan, Fat Tails, & CAPM',
        subtitle: 'Log-return, Skewness, Kurtosis, Korelasi, & Regresi Linear Beta',
        duration: '30 Menit',
        labId: 'lab-capm',
        labTitle: 'Simulator Regresi CAPM (Alpha & Beta)',
        labDesc: 'Ubah nilai Beta (sensitivitas pasar) dan tingkat noise untuk melihat bagaimana return saham bergerak terhadap return IHSG/pasar.',
        summary: 'Data keuangan memiliki sifat unik yang membedakannya dari data eksperimen biasa. Pelajari cara mengukur return yang tepat serta hubungan saham dengan pasar.',
        sections: [
            {
                heading: '1. Simple Return vs Log Return',
                body: `
                    <p>Jika harga aset bergerak dari $P_{t-1}$ ke $P_t$:</p>
                    <div class="formula-box">
                        $$R_t = \\frac{P_t - P_{t-1}}{P_{t-1}}, \\qquad r_t = \\ln\\left(\\frac{P_t}{P_{t-1}}\\right) = \\ln(1 + R_t)$$
                    </div>
                    <p><strong>Keunggulan Log Return ($r_t$):</strong> Bersifat <em>time-additive</em>! Total log return selama 2 hari hanyalah $r_1 + r_2$, sehingga jauh lebih mudah diolah secara statistik dan kalkulus.</p>
                `
            },
            {
                heading: '2. Skewness & Kurtosis (Realita Fat Tails)',
                body: `
                    <p>Pasar keuangan tidak sepenuhnya mengikuti kurva Normal:</p>
                    <ul>
                        <li><strong>Skewness (Kemencengan):</strong> Return saham sering memiliki <em>negative skewness</em> — kenaikan kecil terjadi perlahan, tetapi kejatuhan (<em>crash</em>) terjadi tajam dan tiba-tiba.</li>
                        <li><strong>Kurtosis & Fat Tails:</strong> Distribusi Normal memiliki Kurtosis = 3. Data keuangan sering memiliki Kurtosis > 3 (<em>leptokurtic</em>), artinya kejadian ekstrem ("ekor tebal" / krisis pasar) terjadi jauh lebih sering daripada prediksi kurva Normal!</li>
                    </ul>
                `
            },
            {
                heading: '3. Kovarians, Korelasi, & Regresi CAPM',
                body: `
                    <p>Untuk mengukur apakah dua aset bergerak searah, kita pakai <strong>Korelasi</strong> ($\\rho \\in [-1, 1]$). Dalam <em>Capital Asset Pricing Model</em> (CAPM), kita meregresikan excess return saham terhadap excess return pasar:</p>
                    <div class="formula-box">
                        $$R_i - R_f = \\alpha + \\beta (R_m - R_f) + \\varepsilon$$
                    </div>
                    <p>Nilai <strong>Beta ($\\beta$)</strong> mengukur sensitivitas risiko sistematis: jika $\\beta = 1{,}5$ dan pasar naik 2%, saham cenderung naik 3%. Nilai <strong>Alpha ($\\alpha$)</strong> mengukur kinerja berlebih di luar risiko pasar.</p>
                `
            }
        ],
        quiz: [
            {
                question: 'Mengapa analis kuantitatif lebih menyukai Log Return dibanding Simple Return untuk pemodelan multi-periode?',
                options: [
                    'Karena Log Return selalu bernilai positif',
                    'Karena Log Return bersifat aditif terhadap waktu (tinggal dijumlahkan)',
                    'Karena Log Return tidak dipengaruhi oleh harga awal',
                    'Karena Simple Return tidak bisa dihitung harian'
                ],
                correctIndex: 1,
                explanation: 'Log return dari t=0 ke t=2 adalah r1 + r2, sedangkan simple return harus dikalikan secara majemuk (1+R1)(1+R2)-1.'
            },
            {
                question: 'Apa arti dari fenomena "Fat Tails" (ekor tebal / Kurtosis > 3) pada distribusi return saham?',
                options: [
                    'Harga saham tidak pernah mengalami kerugian',
                    'Kejadian ekstrem (lonjakan atau kejatuhan tajam) lebih sering terjadi dibanding prediksi distribusi Normal',
                    'Volatilitas pasar selalu konstan setiap tahun',
                    'Rata-rata return selalu lebih besar dari nol'
                ],
                correctIndex: 1,
                explanation: 'Kurtosis > 3 menunjukkan ekor distribusi yang lebih gemuk, sehingga probabilitas crash atau lonjakan ekstrem lebih tinggi daripada kurva Normal.'
            },
            {
                question: 'Sebuah saham memiliki Beta (β) = 1,4 dan Alpha = 0%. Jika pasar naik 5% di atas suku bunga bebas risiko, berapa perkiraan excess return saham tersebut?',
                options: ['3,5%', '5,0%', '7,0%', '1,4%'],
                correctIndex: 2,
                explanation: 'Excess return = β × Excess return pasar = 1,4 × 5% = 7,0%.'
            }
        ]
    },
    {
        id: 'stage-4-portfolio',
        stage: 4,
        tier: 'Menengah',
        tierColor: 'sky',
        title: 'Teori Portofolio & Manajemen Risiko',
        subtitle: 'Diversifikasi Markowitz, Sharpe Ratio, VaR, & Expected Shortfall',
        duration: '35 Menit',
        labId: 'lab-portfolio',
        labTitle: 'Simulator Efficient Frontier (2 Aset)',
        labDesc: 'Atur bobot dua aset dan tingkat korelasinya (ρ) untuk melihat bagaimana diversifikasi menekan risiko portofolio.',
        summary: 'Jangan menaruh semua telur dalam satu keranjang. Pelajari matematika di balik diversifikasi optimal dan cara bank mengukur potensi kerugian maksimal (VaR).',
        sections: [
            {
                heading: '1. Matematika Diversifikasi (Markowitz)',
                body: `
                    <p>Untuk portofolio berisi 2 aset dengan bobot $w_1$ dan $w_2$ ($w_1 + w_2 = 1$), varians portofolionya adalah:</p>
                    <div class="formula-box">
                        $$\\sigma_p^2 = w_1^2 \\sigma_1^2 + w_2^2 \\sigma_2^2 + 2 w_1 w_2 \\rho_{12} \\sigma_1 \\sigma_2$$
                    </div>
                    <p>Perhatikan suku terakhir: jika korelasi $\\rho_{12} < 1$, maka risiko total portofolio $\\sigma_p$ menjadi <strong>lebih kecil</strong> daripada rata-rata tertimbang risiko masing-masing aset! Kumpulan portofolio dengan return tertinggi untuk setiap tingkat risiko membentuk <strong>Efficient Frontier</strong>.</p>
                `
            },
            {
                heading: '2. Mengukur Kualitas Return: Sharpe Ratio',
                body: `
                    <p>Return tinggi tidak selalu bagus jika risikonya terlalu ekstrem. <strong>Sharpe Ratio</strong> mengukur imbal hasil berlebih per unit risiko:</p>
                    <div class="formula-box">
                        $$\\text{Sharpe Ratio} = \\frac{E[R_p] - R_f}{\\sigma_p}$$
                    </div>
                    <p>Variannya, <strong>Sortino Ratio</strong>, hanya menghitung volatilitas sisi turun (<em>downside deviation</em>) agar volatilitas kenaikan harga tidak ikut dihukum sebagai risiko.</p>
                `
            },
            {
                heading: '3. Value at Risk (VaR) & Expected Shortfall (CVaR)',
                body: `
                    <ul>
                        <li><strong>VaR (95%, 1 hari) = Rp100 juta:</strong> Artinya, dalam kondisi pasar normal, kita 95% yakin kerugian harian tidak akan melebihi Rp100 juta (atau ada peluang 5% rugi lebih dari Rp100 juta).</li>
                        <li><strong>Expected Shortfall (CVaR):</strong> Menjawab pertanyaan yang diabaikan VaR: <em>"Jika skenario terburuk 5% itu benar-benar terjadi, berapa rata-rata kerugiannya?"</em></li>
                    </ul>
                `
            }
        ],
        quiz: [
            {
                question: 'Kapan efek diversifikasi risiko dalam portofolio dua aset bekerja paling kuat?',
                options: [
                    'Saat korelasi antar aset ρ = +1',
                    'Saat korelasi antar aset ρ = 0',
                    'Saat korelasi antar aset negatif (misal ρ = -0,8 atau -1)',
                    'Saat bobot salah satu aset 100%'
                ],
                correctIndex: 2,
                explanation: 'Semakin kecil atau negatif korelasi ρ₁₂, suku 2w₁w₂ρ₁₂σ₁σ₂ akan mengurangi varians total portofolio secara signifikan.'
            },
            {
                question: 'Portofolio A memiliki return 12% dengan volatilitas 10%. Portofolio B memiliki return 16% dengan volatilitas 20%. Jika suku bunga bebas risiko Rf = 2%, mana yang punya Sharpe Ratio lebih tinggi?',
                options: ['Portofolio A (1,0)', 'Portofolio B (0,7)', 'Keduanya sama', 'Tidak bisa dihitung'],
                correctIndex: 0,
                explanation: 'Sharpe A = (12% - 2%) / 10% = 1,0. Sharpe B = (16% - 2%) / 20% = 0,7. Portofolio A lebih efisien per unit risiko.'
            },
            {
                question: 'Kelemahan utama Value at Risk (VaR) yang diatasi oleh Expected Shortfall (CVaR) adalah...',
                options: [
                    'VaR terlalu sulit dihitung untuk portofolio saham',
                    'VaR tidak memberi tahu seberapa besar rata-rata kerugian jika batas VaR terlampaui (tail risk)',
                    'VaR hanya berlaku untuk obligasi pemerintah',
                    'CVaR selalu bernilai nol'
                ],
                correctIndex: 1,
                explanation: 'VaR hanya memberikan ambang batas (kuantil), bukan rata-rata kerugian di wilayah ekor (tail). CVaR menghitung rata-rata kerugian di luar batas VaR.'
            }
        ]
    },
    {
        id: 'stage-5-timeseries',
        stage: 5,
        tier: 'Lanjutan',
        tierColor: 'amber',
        title: 'Deret Waktu Keuangan (Time Series)',
        subtitle: 'Random Walk, Stasioneritas, ARIMA, & Volatilitas GARCH',
        duration: '35 Menit',
        labId: 'lab-timeseries',
        labTitle: 'Simulator Random Walk vs Mean Reversion',
        labDesc: 'Bandingkan jalur harga acak murni (Random Walk) dengan proses yang selalu ditarik kembali ke rata-ratanya (Mean-Reverting).',
        summary: 'Data harga berurutan dari waktu ke waktu. Pelajari cara menguji apakah pasar dapat diprediksi, memodelkan tren, dan memprediksi klasterisasi volatilitas.',
        sections: [
            {
                heading: '1. Stasioneritas & Random Walk',
                body: `
                    <p>Kebanyakan model statistik menuntut data bersifat <strong>stasioner</strong> (rata-rata dan varians konstan sepanjang waktu). Harga saham mentah <em>tidak</em> stasioner karena punya tren jangka panjang, tetapi <strong>return saham</strong> umumnya mendekati stasioner.</p>
                    <p>Dalam hipotesis pasar efisien, harga mengikuti <strong>Random Walk</strong>:</p>
                    <div class="formula-box">
                        $$P_t = P_{t-1} + \\varepsilon_t, \\quad \\varepsilon_t \\sim \\mathcal{N}(0, \\sigma^2)$$
                    </div>
                    <p>Artinya, perubahan harga hari ini murni acak dan tidak bergantung pada pergerakan kemarin.</p>
                `
            },
            {
                heading: '2. Model AR, MA, & ARIMA',
                body: `
                    <ul>
                        <li><strong>AR(p) — Autoregressive:</strong> Nilai saat ini dipengaruhi oleh $p$ nilai masa lalu ($y_t = c + \\phi_1 y_{t-1} + \\varepsilon_t$).</li>
                        <li><strong>MA(q) — Moving Average:</strong> Nilai saat ini dipengaruhi oleh $q$ guncangan (<em>error</em>) masa lalu.</li>
                        <li><strong>ARIMA(p,d,q):</strong> Menggabungkan AR, <em>differencing</em> ($d$) untuk menstasionerkan data, dan MA.</li>
                    </ul>
                `
            },
            {
                heading: '3. Klasterisasi Volatilitas & GARCH(1,1)',
                body: `
                    <p>Di pasar nyata, hari yang bergejolak cenderung diikuti hari yang bergejolak pula, dan hari tenang diikuti hari tenang (<em>volatility clustering</em>). Model <strong>GARCH(1,1)</strong> memodelkan varians yang berubah terhadap waktu:</p>
                    <div class="formula-box">
                        $$\\sigma_t^2 = \\omega + \\alpha \\varepsilon_{t-1}^2 + \\beta \\sigma_{t-1}^2$$
                    </div>
                    <p>Model ini adalah tulang punggung manajemen risiko harian di lembaga keuangan.</p>
                `
            }
        ],
        quiz: [
            {
                question: 'Mengapa analis deret waktu mengubah data harga saham menjadi return (atau differencing) sebelum memodelkan ARIMA?',
                options: [
                    'Agar data menjadi stasioner (rata-rata dan varians lebih stabil)',
                    'Agar semua nilainya menjadi bilangan bulat',
                    'Agar korelasi menjadi +1',
                    'Untuk menghapus seluruh volatilitas'
                ],
                correctIndex: 0,
                explanation: 'Harga saham memiliki tren (tidak stasioner), yang bisa menyebabkan regresi palsu (spurious regression). Return atau differencing membuat deret menjadi stasioner.'
            },
            {
                question: 'Fenomena pasar di mana periode volatilitas tinggi cenderung berkelompok dengan periode volatilitas tinggi lainnya dimodelkan dengan...',
                options: ['Bunga Majemuk', 'GARCH', 'CAPM', 'Anuitas'],
                correctIndex: 1,
                explanation: 'Model ARCH/GARCH dirancang khusus untuk menangkap heteroskedastisitas bersyarat atau klasterisasi volatilitas.'
            },
            {
                question: 'Dalam model Random Walk P_t = P_{t-1} + ε_t, apa prediksi terbaik untuk harga besok (E[P_{t+1} | P_t])?',
                options: ['Selalu naik 10%', 'Sama dengan harga hari ini (P_t)', 'Nol', 'Rata-rata harga 10 tahun lalu'],
                correctIndex: 1,
                explanation: 'Karena E[ε_{t+1}] = 0, ekspektasi terbaik untuk harga besok adalah harga hari ini P_t.'
            }
        ]
    },
    {
        id: 'stage-6-derivatives',
        stage: 6,
        tier: 'Lanjutan',
        tierColor: 'amber',
        title: 'Matematika Derivatif & Opsi Diskrit',
        subtitle: 'Arbitrage-Free Pricing, Payoff Call/Put, & Binomial Tree',
        duration: '35 Menit',
        labId: 'lab-options',
        labTitle: 'Simulator Payoff Opsi (Call & Put)',
        labDesc: 'Pilih strategi opsi (Long Call, Long Put, Short Call, Straddle), atur Strike Price & Premi, lalu lihat kurva untung/rugi saat jatuh tempo.',
        summary: 'Memahami kontrak derivatif dan prinsip paling fundamental dalam penetapan harga aset: No-Arbitrage dan Risk-Neutral Probability.',
        sections: [
            {
                heading: '1. Call Option vs Put Option',
                body: `
                    <p>Opsi memberikan <strong>hak (bukan kewajiban)</strong> untuk membeli atau menjual aset pada harga kesepakatan $K$ (<em>Strike Price</em>) saat jatuh tempo $T$:</p>
                    <ul>
                        <li><strong>Call Option (Hak Beli):</strong> Untung jika harga pasar $S_T > K$. Payoff: $\\max(S_T - K, 0)$.</li>
                        <li><strong>Put Option (Hak Jual):</strong> Untung jika harga pasar $S_T < K$. Payoff: $\\max(K - S_T, 0)$.</li>
                    </ul>
                    <p><strong>Profit Bersih</strong> = $\\text{Payoff} - \\text{Premi Opsi}$.</p>
                `
            },
            {
                heading: '2. Prinsip No-Arbitrage & Put-Call Parity',
                body: `
                    <p>Dua portofolio yang menghasilkan arus kas identik di masa depan harus memiliki harga yang sama hari ini (jika tidak, ada peluang untung tanpa risiko / <em>arbitrage</em>). Hubungan fundamental antara Call ($C$) dan Put ($P$) Eropa adalah:</p>
                    <div class="formula-box">
                        $$C + K e^{-rT} = P + S_0$$
                    </div>
                `
            },
            {
                heading: '3. Binomial Option Pricing Model',
                body: `
                    <p>Jika dalam 1 periode harga saham $S_0$ hanya bisa naik menjadi $S_0 u$ atau turun menjadi $S_0 d$, kita dapat mencari <strong>Probabilitas Netral-Risiko ($q$)</strong>:</p>
                    <div class="formula-box">
                        $$q = \\frac{e^{r \\Delta t} - d}{u - d}, \\qquad V_0 = e^{-r \\Delta t} \\left[ q V_u + (1 - q) V_d \\right]$$
                    </div>
                    <p>Uniknya, probabilitas asli naik/turunnya saham di dunia nyata tidak muncul di rumus ini! Harga opsi murni ditentukan oleh replikasi portofolio bebas arbitrase.</p>
                `
            }
        ],
        quiz: [
            {
                question: 'Anda membeli Call Option dengan Strike Price K = 100 dan membayar premi 5. Saat jatuh tempo, harga saham S_T = 112. Berapa Profit bersih Anda?',
                options: ['+12', '+7', '+5', '-5'],
                correctIndex: 1,
                explanation: 'Payoff Call = max(112 - 100, 0) = 12. Profit bersih = Payoff - Premi = 12 - 5 = +7.'
            },
            {
                question: 'Mengapa probabilitas asli (real-world probability) kenaikan saham tidak digunakan dalam rumus harga opsi Binomial?',
                options: [
                    'Karena harga opsi ditentukan melalui argumen replikasi & bebas arbitrase (risk-neutral pricing)',
                    'Karena probabilitas asli selalu 50%',
                    'Karena opsi tidak bergantung pada harga saham',
                    'Karena suku bunga bebas risiko selalu nol'
                ],
                correctIndex: 0,
                explanation: 'Opsi dapat direplikasi secara persis oleh kombinasi saham dan obligasi, sehingga harganya dikunci oleh prinsip No-Arbitrage menggunakan probabilitas netral-risiko q.'
            },
            {
                question: 'Jika S_T = 80 untuk sebuah Put Option dengan Strike Price K = 100, berapakah nilai Payoff-nya (sebelum dikurangi premi)?',
                options: ['0', '20', '80', '-20'],
                correctIndex: 1,
                explanation: 'Payoff Put = max(K - S_T, 0) = max(100 - 80, 0) = 20.'
            }
        ]
    },
    {
        id: 'stage-7-stochastic',
        stage: 7,
        tier: 'Expert',
        tierColor: 'rose',
        title: 'Kalkulus Stokastik & Black-Scholes',
        subtitle: 'Gerak Brown, Lemma Itô, Persamaan Black-Scholes, & The Greeks',
        duration: '40 Menit',
        labId: 'lab-blackscholes',
        labTitle: 'Kalkulator Black-Scholes & Simulator GBM',
        labDesc: 'Hitung harga wajar opsi Call/Put beserta Delta & Gamma, serta simulasikan jalur Gerak Brown Geometris (GBM).',
        summary: 'Puncak matematika keuangan klasik: bagaimana kalkulus untuk fungsi acak (Itô Calculus) melahirkan rumus peraih Nobel Black-Scholes-Merton.',
        sections: [
            {
                heading: '1. Gerak Brown (Wiener Process) & GBM',
                body: `
                    <p>Untuk memodelkan harga saham dalam waktu kontinu, kita menggunakan <strong>Gerak Brown Standar</strong> $W_t$ di mana perubahan kecil $dW_t \\sim \\mathcal{N}(0, dt)$. Harga saham dimodelkan sebagai <strong>Geometric Brownian Motion (GBM)</strong>:</p>
                    <div class="formula-box">
                        $$dS_t = \\mu S_t \\, dt + \\sigma S_t \\, dW_t$$
                    </div>
                    <p>Suku pertama ($\\mu S_t dt$) adalah tren rata-rata (<em>drift</em>), dan suku kedua ($\\sigma S_t dW_t$) adalah guncangan acak (<em>diffusion</em>).</p>
                `
            },
            {
                heading: '2. Lemma Itô (Aturan Rantai Dunia Acak)',
                body: `
                    <p>Di kalkulus biasa, $(dt)^2 \\approx 0$. Namun di kalkulus stokastik, karena varians $dW_t$ sebanding dengan $dt$, berlaku aturan ajaib: <strong>$(dW_t)^2 = dt$</strong>! Akibatnya, turunan kedua muncul dalam ekspansi fungsi $f(S_t, t)$:</p>
                    <div class="formula-box">
                        $$df = \\left(\\frac{\\partial f}{\\partial t} + \\mu S \\frac{\\partial f}{\\partial S} + \\frac{1}{2}\\sigma^2 S^2 \\frac{\\partial^2 f}{\\partial S^2}\\right)dt + \\sigma S \\frac{\\partial f}{\\partial S}dW_t$$
                    </div>
                `
            },
            {
                heading: '3. Rumus Black-Scholes-Merton & The Greeks',
                body: `
                    <p>Dengan melakukan <em>delta-hedging</em> kontinu untuk menghilangkan suku acak $dW_t$, kita memperoleh harga Call Eropa:</p>
                    <div class="formula-box">
                        $$C = S_0 N(d_1) - K e^{-rT} N(d_2)$$
                    </div>
                    <p>Sensitivitas harga opsi disebut <strong>The Greeks</strong>:</p>
                    <ul>
                        <li><strong>Delta ($\\Delta = \\partial C / \\partial S$):</strong> Sensitivitas terhadap harga saham (dan rasio <em>hedging</em>).</li>
                        <li><strong>Gamma ($\\Gamma = \\partial^2 C / \\partial S^2$):</strong> Seberapa cepat Delta berubah.</li>
                        <li><strong>Vega ($\\mathcal{V} = \\partial C / \\partial \\sigma$):</strong> Sensitivitas terhadap volatilitas.</li>
                        <li><strong>Theta ($\\Theta = \\partial C / \\partial t$):</strong> Peluruhan nilai waktu opsi (<em>time decay</em>).</li>
                    </ul>
                `
            }
        ],
        quiz: [
            {
                question: 'Dalam Kalkulus Stokastik (Itô), mengapa suku turunan kedua (1/2 σ² S² ∂²f/∂S²) muncul pada Lemma Itô?',
                options: [
                    'Karena (dW_t)² bernilai dt, tidak menghilang seperti (dt)²',
                    'Karena suku bunga selalu kuadratik',
                    'Karena harga saham selalu linear',
                    'Karena volatilitas bernilai nol'
                ],
                correctIndex: 0,
                explanation: 'Gerak Brown sangat "bergerigi" sehingga variasi kuadratik (dW_t)² = dt (orde 1 terhadap waktu), memaksa kita mempertahankan suku orde kedua dalam deret Taylor.'
            },
            {
                question: 'Jika sebuah opsi Call memiliki Delta = 0,60, apa artinya secara praktis?',
                options: [
                    'Jika harga saham naik Rp100, harga opsi diperkirakan naik sekitar Rp60',
                    'Opsi akan kedaluwarsa dalam 60 hari',
                    'Volatilitas tersirat adalah 60%',
                    'Peluang rugi adalah 60%'
                ],
                correctIndex: 0,
                explanation: 'Delta mengukur laju perubahan harga opsi terhadap perubahan kecil harga aset induknya (∂C / ∂S).'
            },
            {
                question: 'Greek manakah yang mengukur peluruhan nilai opsi akibat berlalunya waktu menuju jatuh tempo?',
                options: ['Delta', 'Gamma', 'Theta', 'Vega'],
                correctIndex: 2,
                explanation: 'Theta (Θ) mengukur sensitivitas harga opsi terhadap waktu (time decay).'
            }
        ]
    },
    {
        id: 'stage-8-montecarlo',
        stage: 8,
        tier: 'Expert',
        tierColor: 'rose',
        title: 'Monte Carlo, Numerik, & Quant Modern',
        subtitle: 'Simulasi Monte Carlo, Kelly Criterion, & Risiko Overfitting',
        duration: '35 Menit',
        labId: 'lab-montecarlo',
        labTitle: 'Simulator Monte Carlo Harga Saham & Kelly Criterion',
        labDesc: 'Jalankan ratusan simulasi jalur harga acak sekaligus untuk menaksir harga opsi & distribusi akhir, plus kalkulator ukuran posisi Kelly.',
        summary: 'Ketika rumus analitik tertutup tidak tersedia (seperti opsi eksotik), quant beralih ke simulasi komputer, manajemen modal optimal (Kelly), dan validasi statistik ketat.',
        sections: [
            {
                heading: '1. Simulasi Monte Carlo di Keuangan',
                body: `
                    <p>Untuk opsi kompleks (misalnya <em>Asian Option</em> yang bergantung pada harga rata-rata), tidak ada rumus sederhana seperti Black-Scholes. Solusinya: simulasikan ribuan hingga jutaan jalur harga acak dengan komputer, hitung payoff tiap jalur, lalu ambil rata-ratanya dan diskontokan:</p>
                    <div class="formula-box">
                        $$\\hat{V}_0 = e^{-rT} \\left( \\frac{1}{M} \\sum_{i=1}^{M} \\text{Payoff}^{(i)} \\right)$$
                    </div>
                    <p>Menurut Hukum Bilangan Besar, galat estimasi menyusut sebanding dengan $1/\\sqrt{M}$ (untuk memperkecil galat 10×, perlu 100× lebih banyak simulasi).</p>
                `
            },
            {
                heading: '2. Kelly Criterion (Ukuran Posisi Optimal)',
                body: `
                    <p>Berapa persen modal yang harus dipertaruhkan pada strategi yang punya keunggulan statistik? <strong>Kelly Criterion</strong> memaksimalkan laju pertumbuhan geometris jangka panjang:</p>
                    <div class="formula-box">
                        $$f^* = \\frac{p \\cdot b - (1 - p)}{b}$$
                    </div>
                    <p>Di mana $p$ adalah peluang menang dan $b$ adalah rasio keuntungan terhadap kerugian. Di dunia nyata, praktisi sering memakai <em>Half-Kelly</em> ($f^*/2$) untuk menekan volatilitas penarikan modal (<em>drawdown</em>).</p>
                `
            },
            {
                heading: '3. Bahaya Backtest Overfitting',
                body: `
                    <p>Dalam <em>algorithmic trading</em>, jebakan terbesar adalah <strong>overfitting</strong>: membuat model yang terlihat sempurna pada data historis karena menguji terlalu banyak parameter, namun hancur saat dijalankan secara <em>live</em>. Selalu gunakan <em>Out-of-Sample Testing</em> dan <em>Walk-Forward Validation</em>.</p>
                `
            }
        ],
        quiz: [
            {
                question: 'Dalam simulasi Monte Carlo, jika Anda ingin mengurangi galat (standard error) estimasi menjadi setengahnya (1/2), berapa kali lipat jumlah simulasi (M) yang dibutuhkan?',
                options: ['2 kali lipat', '4 kali lipat', '8 kali lipat', '10 kali lipat'],
                correctIndex: 1,
                explanation: 'Galat Monte Carlo sebanding dengan 1/√M. Untuk membuat galat menjadi 1/2, √M harus menjadi 2×, sehingga M harus dinaikkan 2² = 4 kali lipat.'
            },
            {
                question: 'Mengapa banyak trader profesional menggunakan "Half-Kelly" dibanding "Full-Kelly"?',
                options: [
                    'Untuk mengurangi volatilitas dan risiko drawdown secara drastis dengan pengorbanan return ekspektasian yang relatif kecil',
                    'Karena Full-Kelly selalu menghasilkan kerugian',
                    'Karena Half-Kelly tidak membutuhkan probabilitas menang',
                    'Agar biaya transaksi menjadi nol'
                ],
                correctIndex: 0,
                explanation: 'Half-Kelly memangkas varians/risiko drawdown hingga sekitar 75% sementara masih mempertahankan 75% dari laju pertumbuhan logaritmik optimal.'
            },
            {
                question: 'Cara terbaik mendeteksi apakah strategi trading kuantitatif mengalami overfitting adalah...',
                options: [
                    'Menambah lebih banyak indikator teknikal ke data historis',
                    'Mengujinya pada data Out-of-Sample yang belum pernah dilihat saat optimasi parameter',
                    'Mengulang simulasi pada data yang sama persis',
                    'Menghapus biaya transaksi dari backtest'
                ],
                correctIndex: 1,
                explanation: 'Pengujian Out-of-Sample (atau Walk-Forward) memverifikasi apakah pola yang ditemukan benar-benar persisten atau hanya kebetulan (noise) di data historis.'
            }
        ]
    }
];
