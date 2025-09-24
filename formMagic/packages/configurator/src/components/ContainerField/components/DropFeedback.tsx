interface DropFeedbackProps {
  showDropFeedback: boolean;
}

export function DropFeedback({ showDropFeedback }: DropFeedbackProps) {
  if (!showDropFeedback) return null;

  return (
    <div className="text-center py-2 text-green-700 font-medium text-sm bg-green-100 rounded mb-3 border border-green-300">
      ⬇️ Drop to add field
    </div>
  );
}
