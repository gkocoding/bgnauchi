import katex from "katex";

// Tiny replacement for react-katex (its CommonJS build breaks server rendering).
function render(math: string, displayMode: boolean) {
  return katex.renderToString(math, { displayMode, throwOnError: false });
}

export function InlineMath({ math }: { math: string }) {
  return <span dangerouslySetInnerHTML={{ __html: render(math, false) }} />;
}

export function BlockMath({ math }: { math: string }) {
  return <div dangerouslySetInnerHTML={{ __html: render(math, true) }} />;
}
