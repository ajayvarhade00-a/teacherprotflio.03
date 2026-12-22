import { useEffect } from 'react';
import { teacherData } from '../data/teacherData';
import { formatPageTitle } from '../utils/portfolio';

export function useDocumentMeta(title: string | undefined, description: string): void {
  useEffect(() => {
    document.title = formatPageTitle(title, teacherData.profile.fullName);

    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', description);
    }
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) {
      ogTitle.setAttribute('content', document.title);
    }
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) {
      ogDesc.setAttribute('content', description);
    }
  }, [title, description]);
}
