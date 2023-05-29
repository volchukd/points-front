import DOMPurify from 'isomorphic-dompurify';

export function Text({ value }: { value: any }) {
  const sanitize = DOMPurify.sanitize(value?.html)
  return (
    <div dangerouslySetInnerHTML={{ __html: sanitize }}></div>
  )
}
