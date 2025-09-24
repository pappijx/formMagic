interface EmptyStateProps {
  hasChildren: boolean;
  showDropFeedback: boolean;
}

export function EmptyState({ hasChildren, showDropFeedback }: EmptyStateProps) {
  if (hasChildren || showDropFeedback) return null;

  return (
    <div className="flex items-center justify-center h-full text-gray-500 text-sm">
      📥 Drop fields here
    </div>
  );
}
