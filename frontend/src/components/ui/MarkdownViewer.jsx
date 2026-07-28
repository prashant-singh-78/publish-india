import React from 'react';
import ReactMarkdown from 'react-markdown';
import Card, { CardContent } from './Card';

const MarkdownViewer = ({ content }) => {
  return (
    <Card className="markdown-body" style={{ backgroundColor: 'var(--surface)', padding: '2rem' }}>
      <style>{`
        .markdown-body h1, .markdown-body h2, .markdown-body h3 {
          margin-top: 1.5em;
          margin-bottom: 0.5em;
          font-weight: 700;
        }
        .markdown-body p {
          margin-bottom: 1em;
          line-height: 1.6;
        }
        .markdown-body code {
          background-color: var(--muted-bg);
          padding: 0.2em 0.4em;
          border-radius: var(--radius-sm);
          font-family: monospace;
          font-size: 0.875em;
        }
        .markdown-body pre {
          background-color: var(--muted-bg);
          padding: 1rem;
          border-radius: var(--radius-md);
          overflow-x: auto;
          margin-bottom: 1em;
        }
        .markdown-body pre code {
          background-color: transparent;
          padding: 0;
        }
        .markdown-body a {
          color: var(--accent);
          text-decoration: underline;
        }
        .markdown-body ul, .markdown-body ol {
          padding-left: 1.5em;
          margin-bottom: 1em;
          color: var(--muted);
        }
      `}</style>
      <CardContent style={{ padding: 0 }}>
        <ReactMarkdown>{content}</ReactMarkdown>
      </CardContent>
    </Card>
  );
};

export default MarkdownViewer;
