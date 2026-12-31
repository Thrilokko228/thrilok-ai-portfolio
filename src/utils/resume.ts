import { PROFILE } from '@/data/portfolio';

export async function checkAndDownloadResume(): Promise<'downloaded' | 'missing'> {
  const { path, fileName } = PROFILE.resume;
  try {
    const res = await fetch(path, { method: 'HEAD' });
    const contentType = res.headers.get('content-type') || '';
    if (!res.ok || contentType.includes('text/html')) {
      return 'missing';
    }

    const link = document.createElement('a');
    link.href = path;
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    link.remove();
    return 'downloaded';
  } catch {
    return 'missing';
  }
}
