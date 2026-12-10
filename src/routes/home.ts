// Home page copy, EN + ID. Facts mirror the apps: lkmn.link (shortlink/s-app privacy page),
// enroa (newda/mono-app privacy page). Change a fact there, change it here.
const LKMN = 'https://lkmn.link';
const ENROA = 'https://enroa.moe';

type Value = { h: string; p: string; proof?: { label: string; href: string } };

const en = {
	title: 'Small tools for the web',
	description:
		'Linkeun Mono is the studio behind lkmn.link, the free URL shortener, and enroa, which helps you decide what anime to watch next.',
	lede: 'A small studio in Indonesia that builds quiet tools for the web.',
	products: 'Products',
	lkmn: {
		what: 'Short links in seconds, no account needed; they last a day. Sign in for visit counts, QR codes and links that last longer.',
		state: 'Live',
		act: 'Shorten a link',
		example: 'An example short link and the address it opens'
	},
	enroa: {
		what: 'Tell it how you want to feel and get a short list of anime, with the reasons each one fits.',
		state: 'Opening soon',
		act: 'Take a look',
		mood: '“something calm after a long day”',
		picks: [
			'slow and warm, twelve short episodes',
			'a quiet countryside with gentle humour',
			'a found family and no cliffhangers'
		],
		example: 'A mood typed in, and three picks, each with the reason it fits'
	},
	about: 'About',
	prose:
		'Linkeun Mono is one person making small web tools. Each one is cut to a single job, fitted with care, and kept running after launch.',
	values: [
		{
			h: 'One job each',
			p: 'lkmn.link only shortens links. enroa only helps you pick what to watch next.'
		},
		{
			h: 'Keep less',
			p: 'lkmn.link never saves your internet address with a visit, and deletes visit records after 90 days.',
			proof: { label: 'lkmn.link privacy', href: `${LKMN}/privacy` }
		},
		{
			h: 'No ads',
			p: 'No ads and no trackers in anything we make.'
		}
	] as Value[],
	contact: 'Contact',
	contactLede:
		'Have an idea for a small tool, or found a bug? Write in. A person reads every email, not a bot.'
};

export const COPY: Record<'en' | 'id', typeof en> = {
	en,
	id: {
		title: 'Alat web sederhana',
		description:
			'Linkeun Mono adalah studio di balik lkmn.link, pemendek tautan gratis, dan enroa, teman memilih anime yang mau ditonton berikutnya.',
		lede: 'Studio kecil di Indonesia yang membuat alat web sederhana.',
		products: 'Produk',
		lkmn: {
			what: 'Pendekkan tautan dalam hitungan detik, tanpa perlu daftar. Tautannya berlaku sehari. Kalau masuk ke akun, kamu bisa melihat jumlah pengunjung, membuat kode QR, dan menyimpan tautan lebih lama.',
			state: 'Aktif',
			act: 'Pendekkan tautan',
			example: 'Contoh tautan pendek dan alamat yang dibukanya'
		},
		enroa: {
			what: 'Bingung mau nonton apa? Ceritakan suasana yang kamu cari, lalu enroa memberi beberapa pilihan anime beserta alasan kenapa cocok buatmu.',
			state: 'Segera hadir',
			act: 'Lihat enroa',
			mood: '“yang santai buat melepas penat”',
			picks: [
				'tenang dan hangat, cuma 12 episode',
				'kehidupan desa yang lucunya pas',
				'keluarga yang saling menjaga, tanpa akhir menggantung'
			],
			example: 'Contoh: suasana yang dicari, lalu tiga pilihan anime beserta alasannya'
		},
		about: 'Tentang',
		prose:
			'Linkeun Mono dikerjakan oleh satu orang yang membuat alat web kecil. Setiap alat dibuat untuk satu tugas, dirakit dengan cermat, dan tetap dirawat setelah dirilis.',
		values: [
			{
				h: 'Satu alat, satu tugas',
				p: 'lkmn.link hanya untuk memendekkan tautan. enroa hanya untuk membantumu memilih tontonan berikutnya.'
			},
			{
				h: 'Data secukupnya',
				p: 'lkmn.link tidak pernah mencatat alamat internet perangkatmu saat tautan dibuka, dan catatan kunjungan dihapus setelah 90 hari.',
				proof: { label: 'Privasi lkmn.link', href: `${LKMN}/privacy` }
			},
			{
				h: 'Tanpa iklan',
				p: 'Semua alat buatan kami bebas iklan dan pelacak.'
			}
		],
		contact: 'Kontak',
		contactLede:
			'Punya ide alat kecil atau menemukan masalah? Tulis saja. Setiap pesan dibaca langsung oleh manusia, bukan bot.'
	}
};

export const LINKS = {
	lkmn: LKMN,
	enroa: ENROA,
	// what the slip shows: a real-looking long address, shortened
	example: {
		short: 'lkmn.link/launch',
		long: 'example.com/events/2026/product-launch?ref=newsletter'
	}
};
