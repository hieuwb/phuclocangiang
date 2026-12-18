import fs from 'node:fs/promises';
import path from 'node:path';
import QRCode from 'qrcode';

const OUT_DIR = path.resolve(process.cwd(), 'public', 'images', 'qr');

const QR_TARGETS = [
  {
    filename: 'qr-website.svg',
    url: 'https://phuclocangiang.com',
  },
  {
    filename: 'qr-quote.svg',
    url: 'https://phuclocangiang.com/contact#quote-form',
  },
  {
    filename: 'qr-zalo.svg',
    url: 'https://zalo.me/0378763462',
  },
  {
    filename: 'qr-whatsapp.svg',
    url: 'https://wa.me/84378763462',
  },
];

async function main() {
  await fs.mkdir(OUT_DIR, { recursive: true });

  for (const target of QR_TARGETS) {
    const svg = await QRCode.toString(target.url, {
      type: 'svg',
      margin: 2,
      errorCorrectionLevel: 'M',
      color: {
        dark: '#0B214B',
        light: '#FFFFFF',
      },
    });

    const outPath = path.join(OUT_DIR, target.filename);
    await fs.writeFile(outPath, svg, 'utf8');
    console.log(`Generated ${outPath} (${svg.length} bytes) -> ${target.url}`);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
