import React from 'react';
import { Note } from '@/lib/types/noteTypes';

import { ScrollArea } from '@/components/ui/scroll-area';

import NoteListItem from './NoteListItem';

interface NoteSidebarProps {
  notes: Note[] | undefined;
  selectedNoteId: number | null;
  onSelectNote: (id: number) => void;
  isLoading: boolean;
}
/**
 * NoteSidebar component that displays a list of notes
 * @param {Note[] | undefined} notes - The list of notes to display
 * @param {number | null} selectedNoteId - The id of the selected note
 * @param {function} onSelectNote - The function to call when a note is selected
 * @param {boolean} isLoading - Whether the notes are loading
 */
export default function NoteSidebar({
  notes,
  selectedNoteId,
  onSelectNote,
  isLoading,
}: NoteSidebarProps) {
  // Helper function to get the relevant date for sorting
  const getSortDate = (note: Note): Date => {
    // Use updated_at if it exists and is a valid date string, otherwise use created_at
    // Basic check to prefer updated_at only if it's truthy
    const dateString = note.updated_at || note.created_at;
    return new Date(dateString); // Convert string to Date object
  };

  // Sort notes: most recently updated/created first
  const sortedNotes = [...(notes || [])].sort(
    (a, b) => getSortDate(b).getTime() - getSortDate(a).getTime()
  );

  return (
    <ScrollArea className="radix-scroll-area-viewport-fix min-h-0 flex-1 bg-gray-100 dark:bg-gray-900">
      <h1 className="px-4 pt-4 pb-2 text-2xl font-semibold text-blue-600 md:text-3xl">
        AlloNotes
      </h1>

      <div className="space-y-2 p-3 md:p-4">
        {sortedNotes && sortedNotes.length > 0
          ? sortedNotes.map((note) => (
              <NoteListItem
                key={note.id}
                note={note}
                isSelected={selectedNoteId === note.id}
                onSelect={onSelectNote}
              />
            ))
          : !isLoading && (
              <p className="py-4 text-center text-sm text-gray-500">
                Pas de notes trouvées
              </p>
            )}
      </div>
    </ScrollArea>
  );
}
