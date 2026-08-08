import  { useState } from 'react';
import { Download, AlertCircle, CheckCircle, Loader2 } from 'lucide-react';

export default function InstagramDownloader() {
  const [url, setUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<'success' | 'error' | 'rate-limit' | null>(null);
  const [errorMessage, setErrorMessage] = useState('');

  const handleDownload = async () => {
    if (!url.trim()) {
      setErrorMessage('Please enter an Instagram URL');
      setStatus('error');
      return;
    }

    setLoading(true);
    setStatus(null);
    setErrorMessage('');

    try {
      const response = await fetch('/api/download', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    url: url.trim(),
  }),
});
      if (response.status === 429) {
        setStatus('rate-limit');
        setErrorMessage(
          'Too many requests. Please wait a few minutes before trying again.'
        );
        setLoading(false);
        return;
      }

      if (response.status === 404) {
        setStatus('error');
        setErrorMessage('Video not found. Please check the URL and try again.');
        setLoading(false);
        return;
      }

      if (!response.ok) {
        setStatus('error');
        setErrorMessage('Something went wrong. Please try again later.');
        setLoading(false);
        return;
      }

      // Handle blob response (video file)
      const blob = await response.blob();

      if (blob.type === 'application/json') {
        const errorData = await blob.text().then(text => JSON.parse(text));
        setStatus('error');
        setErrorMessage(errorData.message || 'Failed to process video. Please try again.');
        setLoading(false);
        return;
      }

      // Trigger download automatically
      const link = document.createElement('a');
      link.href = URL.createObjectURL(blob);
      link.download = 'instagram-video.mp4';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(link.href);

      // Show success message
      setStatus('success');
    } catch (err) {
      setStatus('error');
      setErrorMessage(
        'Network error. Make sure your server is running and try again.'
      );
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setUrl('');
    setStatus(null);
    setErrorMessage('');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white px-4 py-12">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-12 h-12 bg-gradient-to-br from-pink-500 to-rose-500 rounded-xl mb-4 shadow-lg">
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2.163c3.204 0 3.584.011 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.011 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.011-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.011-3.584.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zM5.838 12a6.162 6.162 0 1 1 12.324 0 6.162 6.162 0 0 1-12.324 0zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm4.965-10.322a1.44 1.44 0 1 1 2.881.001 1.44 1.44 0 0 1-2.881-.001z" />
            </svg>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-2">Download Instagram Videos</h1>
          <p className="text-slate-400">Paste a link to download any Instagram reel or video instantly</p>
        </div>

        {/* Main Card */}
        <div className="bg-slate-800 rounded-2xl p-8 shadow-2xl border border-slate-700 backdrop-blur-sm">
          {!status ? (
            <>
              {/* Input Section */}
              <div className="mb-6">
                <label className="block text-sm font-semibold text-slate-200 mb-3">
                  Instagram URL
                </label>
                <input
                  type="url"
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleDownload()}
                  placeholder="https://www.instagram.com/cristiano/reel/DaU63nnAkoo/"
                  className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent transition"
                />
              </div>

              {/* Download Button */}
              <button
                onClick={handleDownload}
                disabled={loading}
                className="w-full bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600 disabled:from-slate-600 disabled:to-slate-600 disabled:cursor-not-allowed text-white font-semibold py-3 px-6 rounded-lg transition duration-200 flex items-center justify-center gap-2 shadow-lg hover:shadow-xl"
              >
                {loading ? (
                  <>
                    <Loader2 size={20} className="animate-spin" />
                    Processing...
                  </>
                ) : (
                  <>
                    <Download size={20} />
                    Download Video
                  </>
                )}
              </button>

              <p className="text-center text-slate-400 text-sm mt-4">
                Free • No registration • Secure
              </p>
            </>
          ) : status === 'success' ? (
            <div className="space-y-6">
              {/* Success State */}
              <div className="flex items-start gap-3 p-4 bg-emerald-500/10 border border-emerald-500/30 rounded-lg">
                <CheckCircle size={24} className="text-emerald-400 flex-shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-semibold text-emerald-400">Download Complete!</h3>
                  <p className="text-sm text-slate-300 mt-1">
                    Your video has been downloaded successfully
                  </p>
                </div>
              </div>

              {/* Reset Button */}
              <button
                onClick={handleReset}
                className="w-full bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600 text-white font-semibold py-3 px-6 rounded-lg transition shadow-lg hover:shadow-xl"
              >
                Download Another Video
              </button>
            </div>
          ) : status === 'rate-limit' ? (
            <div className="space-y-6">
              {/* Rate Limit Error */}
              <div className="flex items-start gap-3 p-4 bg-yellow-400/10 border border-yellow-400/30 rounded-lg">
                <AlertCircle size={24} className="text-yellow-400 flex-shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-semibold text-yellow-400">Rate Limited</h3>
                  <p className="text-sm text-slate-300 mt-1">{errorMessage}</p>
                </div>
              </div>

              <button
                onClick={handleReset}
                className="w-full bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600 text-white font-semibold py-3 px-6 rounded-lg transition shadow-lg hover:shadow-xl"
              >
                Try Another Video
              </button>
            </div>
          ) : status === 'error' ? (
            <div className="space-y-6">
              {/* Error State */}
              <div className="flex items-start gap-3 p-4 bg-red-500/10 border border-red-500/30 rounded-lg">
                <AlertCircle size={24} className="text-red-400 flex-shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-semibold text-red-400">Error</h3>
                  <p className="text-sm text-slate-300 mt-1">{errorMessage}</p>
                </div>
              </div>

              <div className="p-4 bg-slate-700 rounded-lg border border-slate-600">
                <p className="text-sm text-slate-300 font-semibold mb-2">Tips:</p>
                <ul className="text-xs text-slate-400 space-y-1">
                  <li>• Make sure the URL is a valid Instagram reel or video</li>
                  <li>• Try copying the URL directly from Instagram</li>
                  <li>• Ensure the video is not private or deleted</li>
                  <li>• Wait a moment before retrying if rate limited</li>
                </ul>
              </div>

              <button
                onClick={handleReset}
                className="w-full bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600 text-white font-semibold py-3 px-6 rounded-lg transition shadow-lg hover:shadow-xl"
              >
                Try Another Video
              </button>
            </div>
          ) : null}
        </div>

        {/* Footer */}
        <div className="mt-12 text-center">
          <p className="text-slate-500 text-sm">
            Made with care • Always respects Instagram's terms of service
          </p>
        </div>
      </div>
    </div>
  );
}