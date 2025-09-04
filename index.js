import Head from 'next/head'

export default function Home() {
  const shareUrl = `https://wa.me/?text=${encodeURIComponent("Watch now LIVE 🔴\nhttps://www.youtube.com/live/5ZkjaAsHvzk?si=vGOD-v4PEY4soCCQ")}`;

  return (
    <>
      <Head>
        <title>SSC Protest Live | Neetu Mam</title>
        <meta property="og:title" content="SSC Protest News LIVE: लाठीचार्ज के बाद SSC छात्रों का ऐलान | SSC Protest LIVE | Neetu Mam" />
        <meta property="og:description" content="SSC Protest News LIVE: लाठीचार्ज के बाद SSC छात्रों का ऐलान | SSC Protest LIVE | Neetu Mam #sscprotest #neetumam #jantarmantar" />
        <meta property="og:image" content="https://img.youtube.com/vi/5ZkjaAsHvzk/maxresdefault.jpg" />
        <meta property="og:url" content="https://www.youtube.com/live/5ZkjaAsHvzk?si=vGOD-v4PEY4soCCQ" />
        <meta property="og:type" content="video.other" />
      </Head>

      <main className="min-h-screen flex flex-col items-center justify-center bg-gray-100 p-8">
        <div className="bg-white p-6 rounded shadow-md w-full max-w-lg">
          <h1 className="text-xl font-bold mb-4">SSC Protest Live YouTube</h1>

          <div className="border rounded-md overflow-hidden mb-4">
            <img
              src="https://img.youtube.com/vi/5ZkjaAsHvzk/maxresdefault.jpg"
              alt="Thumbnail"
              className="w-full"
            />
            <div className="p-4">
              <h2 className="text-lg font-semibold">
                SSC Protest News LIVE: लाठीचार्ज के बाद SSC छात्रों का ऐलान
              </h2>
              <p className="text-sm text-gray-600 mt-2">
                SSC Protest LIVE | Neetu Mam #ssc #neetumam #jantarmantar
              </p>
            </div>
          </div>

          <a
            href={shareUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600 transition"
          >
            📤 Share on WhatsApp
          </a>
        </div>
      </main>
    </>
  );
}