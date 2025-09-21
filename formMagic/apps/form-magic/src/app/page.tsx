import Link from 'next/link';
import { Button } from '@form-magic/ui';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto px-4 py-16">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Form Magic ✨
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            Build beautiful forms with drag-and-drop simplicity
          </p>
          
          <div className="flex gap-4 justify-center">
            <Link href="/builder">
              <Button size="lg">
                🎨 Start Building
              </Button>
            </Link>
            <Button variant="outline" size="lg">
              📖 View Examples
            </Button>
          </div>
        </div>

        <div className="mt-16 grid md:grid-cols-3 gap-8">
          <div className="bg-white p-6 rounded-lg shadow-sm">
            <h3 className="text-lg font-semibold mb-2">🎯 Drag & Drop</h3>
            <p className="text-gray-600">
              Intuitive drag-and-drop interface for building forms quickly
            </p>
          </div>
          
          <div className="bg-white p-6 rounded-lg shadow-sm">
            <h3 className="text-lg font-semibold mb-2">⚡ Real-time Preview</h3>
            <p className="text-gray-600">
              See your form come to life as you build it
            </p>
          </div>
          
          <div className="bg-white p-6 rounded-lg shadow-sm">
            <h3 className="text-lg font-semibold mb-2">🔧 Customizable</h3>
            <p className="text-gray-600">
              Full control over field properties and validation
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
