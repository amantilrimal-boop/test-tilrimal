import { useState } from "react";

export default function ContentImport() {
  const [status, setStatus] = useState<string | null>(null);

  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Content Import</h1>
      <p className="text-sm text-muted-foreground mb-4">This page is a placeholder for importing site content (tilalr.com). To proceed, upload a ZIP of assets and provide a mapping of pages to replace.</p>
      <div className="space-y-3">
        <div>
          <label className="block text-sm font-medium mb-2">Upload ZIP (not implemented)</label>
          <input type="file" disabled className="w-full" />
        </div>
        <div>
          <button className="px-4 py-2 bg-navy text-white rounded">Start Import</button>
        </div>
        {status && <div className="text-sm">{status}</div>}
      </div>
    </div>
  );
}
