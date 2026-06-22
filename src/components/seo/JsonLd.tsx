interface JsonLdProps {
  data: Record<string, unknown> | Record<string, unknown>[];
}

// Renderiza um <script type="application/ld+json"> com o schema serializado.
// Pode receber um único schema ou um array (gera um @graph).
export const JsonLd = ({ data }: JsonLdProps) => {
  const payload = Array.isArray(data)
    ? { "@context": "https://schema.org", "@graph": data }
    : data;

  return (
    <script
      type="application/ld+json"
      // JSON é serializado server-side; sem input do usuário, sem risco de XSS.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(payload) }}
    />
  );
};
