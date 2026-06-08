import React from 'react';

interface NoteLayoutProps {
  sidebar: React.ReactNode;
  actionBar: React.ReactNode;
  editor: React.ReactNode;
  historyPanel?: React.ReactNode; // Optional because it's conditionally rendered
  previewDialog?: React.ReactNode; // Optional
  diffDialog?: React.ReactNode; // Optional
}

export default function NoteLayout({
  sidebar,
  actionBar,
  editor,
  historyPanel,
  previewDialog,
  diffDialog,
}: NoteLayoutProps) {
  return (
    <main className="flex h-dvh flex-col overflow-hidden bg-white text-gray-950 md:flex-row dark:bg-gray-950 dark:text-gray-50">
      {/* Sidebar */}
      <div className="flex max-h-64 shrink-0 flex-col border-b border-gray-200 md:max-h-none md:w-72 md:border-r md:border-b-0 dark:border-gray-700">
        {/* We display the sidebar passed as a prop positionned on the left */}
        {sidebar}
      </div>

      {/* Editor Area (Action Bar + Content) */}
      <div className="flex min-h-0 flex-1 flex-col">
        {/* We display the action bar passed as a prop positionned on the top of the editor area */}
        {actionBar}
        {/* We display the editor passed as a prop positionned on the bottom of the editor area */}
        <div className="min-h-0 flex-1 overflow-y-auto">{editor}</div>
      </div>

      {/* We display the history panel, preview dialog and diff dialog
      passed as props positionned on the right */}
      {historyPanel}
      {previewDialog}
      {diffDialog}
    </main>
  );
}
