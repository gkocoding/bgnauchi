import type { AnchorHTMLAttributes, MouseEvent } from "react";
import { useRouter } from "@tanstack/react-router";

type Props = AnchorHTMLAttributes<HTMLAnchorElement> & { href: string };

// Client-side navigation for string hrefs (paths built at runtime from API data).
export default function AppLink({ href, onClick, ...rest }: Props) {
  const router = useRouter();
  function handle(e: MouseEvent<HTMLAnchorElement>) {
    onClick?.(e);
    if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    if (href.startsWith("#") || /^https?:/.test(href)) return;
    e.preventDefault();
    router.history.push(href);
  }
  return <a href={href} onClick={handle} {...rest} />;
}
