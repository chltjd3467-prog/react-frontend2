import DOMPurify from 'dompurify';

const payload = `<img src="x" onerror="console.log('XSS demo handler executed')">`;

function SanitizedMarkup({ markup }) {
  const cleanMarkup = DOMPurify.sanitize(markup);
  // oxlint-disable-next-line react/no-danger -- DOMPurify sanitizes the markup before insertion.
  return <div dangerouslySetInnerHTML={{ __html: cleanMarkup }} />;
}

export default function XssLab() {
  return (
    <section>
      <h2>1. JSX 출력 (안전)</h2>
      <p>{payload}</p>
      <h2>2. DOMPurify 적용</h2>
      <SanitizedMarkup markup={payload} />
    </section>
  );
}
