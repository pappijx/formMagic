"use client";

import dynamic from "next/dynamic";

// Import FormBuilder dynamically with no SSR to avoid hydration issues
const FormBuilder = dynamic(
  () =>
    import("@form-magic/configurator").then((mod) => ({
      default: mod.FormBuilder,
    })),
  {
    ssr: false,
    loading: () => (
      <div className="h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900 mx-auto mb-4"></div>
          <p>Loading Form Builder...</p>
        </div>
      </div>
    ),
  }
);

export default function BuilderPage() {
  return (
    <div className="h-[calc(100vh-4rem)] w-full">
      <FormBuilder />
    </div>
  );
}
