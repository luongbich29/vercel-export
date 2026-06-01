import { readFileSync } from 'fs';
import { join } from 'path';

export const runtime = 'nodejs';

export async function GET() {
  try {
    // On Vercel, serverless functions can only read files that are part of the deployment output.
    // Put the archive under `public/downloads/` if you want this endpoint to serve it.
    const filePath = join(process.cwd(), 'public', 'downloads', 'macca-anh-quoc-app.tar.gz');
    const fileBuffer = readFileSync(filePath);

    return new Response(fileBuffer, {
      status: 200,
      headers: {
        'Content-Type': 'application/gzip',
        'Content-Disposition': 'attachment; filename="macca-anh-quoc-app.tar.gz"',
        'Content-Length': fileBuffer.length.toString(),
      },
    });
  } catch (error) {
    return new Response('File not found', {
      status: 404,
    });
  }
}
