import React, { ReactNode } from "react";

type Props = {
  children?: ReactNode;
  [key: string]: unknown;
};

export const Stage = ({ children, ...props }: Props) => (
  <div {...props}>{children}</div>
);

export const Layer = ({ children }: { children?: ReactNode }) => (
  <div>{children}</div>
);

export const Rect = () => <div data-testid="rectangle" />;
export const Circle = () => <div data-testid="circle" />;
export const Line = () => <div data-testid="line" />;
export const Text = () => <div data-testid="text" />;
export const Transformer = () => <div />;
