export default function PropertyMap({ query }: { query: string }) {
  const src = `https://www.google.com/maps?q=${encodeURIComponent(query)}&output=embed`;

  return (
    <div className="overflow-hidden rounded-xl border border-borde">
      <iframe
        src={src}
        title={`Ubicación: ${query}`}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        className="h-72 w-full sm:h-96"
      />
    </div>
  );
}
