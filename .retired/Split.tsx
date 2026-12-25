import { Children, cloneElement, isValidElement, type ReactNode } from "react";

/**
 * Wraps every word in a clipping mask so GSAP can lift them into place.
 *
 * Done in React rather than by mutating the DOM after render: the earlier
 * DOM-walking version replaced text nodes React still owned, which made React
 * throw `removeChild` on the next route change.
 */
function split(node: ReactNode, key: { n: number }): ReactNode {
  if (typeof node === "string") {
    return node.split(/(\s+)/).map((part) => {
      if (!part) return null;
      if (/^\s+$/.test(part)) return part;
      key.n += 1;
      return (
        <span className="w-mask" key={`w${key.n}`}>
          <span>{part}</span>
        </span>
      );
    });
  }

  if (typeof node === "number") return split(String(node), key);
  if (Array.isArray(node)) return node.map((child) => split(child, key));

  if (isValidElement(node)) {
    const props = node.props as { children?: ReactNode };
    if (props.children == null) return node; // <br />, images, etc.
    return cloneElement(node, undefined, split(props.children, key));
  }

  return node;
}

export default function Split({ children }: { children: ReactNode }) {
  const key = { n: 0 };
  return <>{Children.map(children, (c) => split(c, key))}</>;
}
