import { useState } from 'react';
import PDFMerger from 'pdf-merger-js/browser';
import FileUpload from './components/FileUpload';
import PDFList from './components/PDFList';

interface PDFFile {
  id: string;
  file: File;
}

function App() {
  const [pdfFiles, setPdfFiles] = useState<PDFFile[]>([]);
  const [merging, setMerging] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFilesSelected = (files: File[]) => {
    const newPdfFiles = files.map((file) => ({
      id: crypto.randomUUID(),
      file,
    }));
    setPdfFiles((prev) => [...prev, ...newPdfFiles]);
    setError(null);
  };

  const handleReorder = (reorderedFiles: PDFFile[]) => {
    setPdfFiles(reorderedFiles);
  };

  const handleRemove = (id: string) => {
    setPdfFiles((prev) => prev.filter((f) => f.id !== id));
  };

  const handleMerge = async () => {
    if (pdfFiles.length === 0) return;

    try {
      setMerging(true);
      setError(null);

      const merger = new PDFMerger();

      for (const pdfFile of pdfFiles) {
        await merger.add(pdfFile.file);
      }

      await merger.setMetadata({
        producer: 'PDF Merger - Built with pdf-merger-js',
        creator: 'PDF Merger App',
        title: 'Merged PDF Document',
      });

      const mergedPdfBlob = await merger.saveAsBlob();
      const url = URL.createObjectURL(mergedPdfBlob);

      // Create download link
      const link = document.createElement('a');
      link.href = url;
      link.download = `merged-${Date.now()}.pdf`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      // Clean up
      URL.revokeObjectURL(url);

      // Clear the files after successful merge
      setPdfFiles([]);
    } catch (err) {
      console.error('Error merging PDFs:', err);
      setError('Failed to merge PDFs. Please try again.');
    } finally {
      setMerging(false);
    }
  };

  const handleClearAll = () => {
    setPdfFiles([]);
    setError(null);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4 flex items-center">
      <div className="max-w-4xl mx-auto w-full">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">PDF Merger</h1>
          <p className="text-gray-600">
            Upload, reorder, and merge your PDF files
          </p>
        </div>

        {/* Error Message */}
        {error && (
          <div className="mb-6 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
            {error}
          </div>
        )}

        {/* File Upload */}
        <div className="mb-8">
          <FileUpload onFilesSelected={handleFilesSelected} />
        </div>

        {/* PDF List */}
        {pdfFiles.length > 0 && (
          <div className="mb-8">
            <PDFList
              files={pdfFiles}
              onReorder={handleReorder}
              onRemove={handleRemove}
            />
          </div>
        )}

        {/* Action Buttons */}
        {pdfFiles.length > 0 && (
          <div className="flex gap-4 justify-center">
            <button
              onClick={handleClearAll}
              disabled={merging}
              className="px-6 py-3 bg-gray-200 text-gray-700 font-medium rounded-lg hover:bg-gray-300 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              Clear All
            </button>
            <button
              onClick={handleMerge}
              disabled={merging || pdfFiles.length < 2}
              className="px-6 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center gap-2"
            >
              {merging ? (
                <>
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                  Merging...
                </>
              ) : (
                <>
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
                    />
                  </svg>
                  Merge & Download
                </>
              )}
            </button>
          </div>
        )}

        {/* Empty State */}
        {pdfFiles.length === 0 && (
          <div className="text-center text-gray-500 mt-12">
            <p>No PDFs uploaded yet. Upload some files to get started!</p>
          </div>
        )}

        {/* Footer */}
        <div className="mt-16 text-center text-sm text-gray-500">
          <p>Powered by pdf-merger-js</p>
          <p>Built with ❤️ by <a href="https://github.com/12458" target="_blank" rel="noopener noreferrer">Shang En</a></p>
          <p><a href="https://github.com/12458/pdf-merge" target="_blank" rel="noopener noreferrer">Source Code</a></p>
        </div>
      </div>
    </div>
  );
}

export default App;
