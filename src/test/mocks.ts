import { vi } from "vitest";

// Mock Next.js navigation
export const mockUsePathname = vi.fn(() => "/");
export const mockPush = vi.fn();
export const mockReplace = vi.fn();
export const mockPrefetch = vi.fn();

vi.mock("next/navigation", () => ({
  usePathname: () => mockUsePathname(),
  useRouter: () => ({
    push: mockPush,
    replace: mockReplace,
    prefetch: mockPrefetch,
  }),
}));

// Mock Next.js Image component
vi.mock("next/image", async () => {
  const React = await import("react");
  return {
    default: (props: {
      src: string;
      alt: string;
      width?: number;
      height?: number;
    }) => {
      return React.createElement("img", {
        src: props.src,
        alt: props.alt,
        width: props.width,
        height: props.height,
      });
    },
  };
});

// Mock Next.js Link component
vi.mock("next/link", async () => {
  const React = await import("react");
  return {
    default: ({
      href,
      children,
      className,
      onClick,
    }: {
      href: string;
      children: React.ReactNode;
      className?: string;
      onClick?: () => void;
    }) => {
      return React.createElement(
        "a",
        { href, className, onClick },
        children
      );
    },
  };
});

// Mock framer-motion for faster tests (optional - can be removed for animation testing)
vi.mock("framer-motion", async () => {
  const actual = await vi.importActual("framer-motion");
  const React = await import("react");
  return {
    ...actual,
    motion: {
      div: ({ children, ...props }: { children: React.ReactNode; [key: string]: unknown }) =>
        React.createElement("div", props, children),
      span: ({ children, ...props }: { children: React.ReactNode; [key: string]: unknown }) =>
        React.createElement("span", props, children),
      button: ({
        children,
        ...props
      }: {
        children: React.ReactNode;
        [key: string]: unknown;
      }) => React.createElement("button", props, children),
      footer: ({
        children,
        ...props
      }: {
        children: React.ReactNode;
        [key: string]: unknown;
      }) => React.createElement("footer", props, children),
      section: ({
        children,
        ...props
      }: {
        children: React.ReactNode;
        [key: string]: unknown;
      }) => React.createElement("section", props, children),
      nav: ({ children, ...props }: { children: React.ReactNode; [key: string]: unknown }) =>
        React.createElement("nav", props, children),
      a: ({ children, ...props }: { children: React.ReactNode; [key: string]: unknown }) =>
        React.createElement("a", props, children),
      p: ({ children, ...props }: { children: React.ReactNode; [key: string]: unknown }) =>
        React.createElement("p", props, children),
      h1: ({ children, ...props }: { children: React.ReactNode; [key: string]: unknown }) =>
        React.createElement("h1", props, children),
      h2: ({ children, ...props }: { children: React.ReactNode; [key: string]: unknown }) =>
        React.createElement("h2", props, children),
      h3: ({ children, ...props }: { children: React.ReactNode; [key: string]: unknown }) =>
        React.createElement("h3", props, children),
      h4: ({ children, ...props }: { children: React.ReactNode; [key: string]: unknown }) =>
        React.createElement("h4", props, children),
    },
    AnimatePresence: ({ children }: { children: React.ReactNode }) =>
      React.createElement(React.Fragment, null, children),
  };
});
