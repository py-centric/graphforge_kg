declare namespace React {
  export type ReactNode = any;
  export type CSSProperties = Record<string, string | number | undefined>;
  export type ChangeEvent<T = { value: string }> = { target: T };
  export type FormEvent<T = Element> = { preventDefault(): void; currentTarget: T };
  export type KeyboardEvent<T = Element> = {
    key: string;
    ctrlKey: boolean;
    metaKey: boolean;
    target: EventTarget | null;
    preventDefault(): void;
  };
  export type MouseEvent<T = Element> = { stopPropagation(): void; clientX: number; clientY: number };
  export interface RefObject<T> {
    current: T | null;
  }
}

declare module "react" {
  export type ReactNode = React.ReactNode;
  export type CSSProperties = React.CSSProperties;
  export type ChangeEvent<T = { value: string }> = React.ChangeEvent<T>;
  export type FormEvent<T = Element> = React.FormEvent<T>;
  export type KeyboardEvent<T = Element> = React.KeyboardEvent<T>;
  export type MouseEvent<T = Element> = React.MouseEvent<T>;
  export type RefObject<T> = React.RefObject<T>;
  export function useState<T>(initial: T | (() => T)): [T, (v: T | ((prev: T) => T)) => void];
  export function useEffect(fn: () => void | (() => void), deps?: readonly unknown[]): void;
  export function useMemo<T>(fn: () => T, deps: readonly unknown[]): T;
  export function useCallback<T extends (...args: any[]) => any>(fn: T, deps: readonly unknown[]): T;
  export function useRef<T>(initial: T | null): React.RefObject<T>;
  export const StrictMode: any;
  export const Fragment: any;
  const ReactDefault: any;
  export default ReactDefault;
}

declare module "react/jsx-runtime" {
  export const jsx: any;
  export const jsxs: any;
  export const Fragment: any;
  export namespace JSX {
    export interface IntrinsicAttributes {
      key?: string | number | null;
    }
    export interface IntrinsicElements {
      [elemName: string]: {
        onChange?: (e: React.ChangeEvent<HTMLInputElement & HTMLSelectElement & HTMLTextAreaElement>) => void;
        onSubmit?: (e: React.FormEvent) => void;
        onClick?: (e: React.MouseEvent) => void;
        onKeyDown?: (e: React.KeyboardEvent) => void;
        [prop: string]: any;
      };
    }
  }
}

declare module "react-dom/client" {
  export function createRoot(container: Element): { render(node: any): void };
}
