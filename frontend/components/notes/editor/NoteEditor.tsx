import React from 'react';

import { Textarea } from '@/components/ui/textarea';

interface NoteEditorProps {
  title: string;
  content: string;
  onTitleChange: (newTitle: string) => void;
  onContentChange: (newContent: string) => void;
}

/**
 * NoteEditor component that displays a note editor
 * @param {string} title - The title of the note
 * @param {string} content - The content of the note
 * @param {function} onTitleChange - The function to call when the title changes
 * @param {function} onContentChange - The function to call when the content changes
 */
export default function NoteEditor({
  title,
  content,
  onTitleChange,
  onContentChange,
}: NoteEditorProps) {
  return (
    <div className="mx-auto flex h-full w-full max-w-4xl flex-col gap-4 px-4 py-8 sm:px-6 md:py-14 lg:px-8">
      {/* Title Input */}
      <Textarea
        placeholder="Sans titre"
        value={title}
        onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) =>
          onTitleChange(e.target.value)
        }
        rows={2}
        className="min-h-20 resize-none border-none px-0 text-3xl leading-tight font-bold shadow-none focus-visible:ring-0 sm:text-4xl"
        aria-label="Note Title"
      />
      {/* Content Textarea */}
      <Textarea
        placeholder="Écrivez votre note..."
        value={content}
        onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) =>
          onContentChange(e.target.value)
        }
        className="min-h-80 flex-1 resize-none border-none px-0 text-base leading-7 shadow-none focus-visible:ring-0 sm:text-lg"
        aria-label="Note Content"
      />
    </div>
  );
}
