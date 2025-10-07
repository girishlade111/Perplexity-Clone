import React from 'react';
import Image from 'next/image';

// A simple component to render a subset of markdown to HTML.
// Supports: **bold**, - lists, and newlines.
export function Markdown({ text }: { text: string }) {
    if (!text) {
        return null;
    }

    const html = text
      .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
      .replace(/^\s*[-*]\s(.*)/gm, '<li>$1</li>')
      .replace(/<\/li>\s*<li>/g, '</li><li>')
      .replace(/(<li>.*<\/li>)/gs, '<ul>$1</ul>')
      .replace(/<\/ul>\s*<ul>/g, '')
      .replace(/\n/g, '<br />');

    return (
      <div
        className="prose prose-sm dark:prose-invert max-w-none text-foreground space-y-4"
        dangerouslySetInnerHTML={{ __html: html }}
      />
    );
}
