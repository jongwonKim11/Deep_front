import { css, type Interpolation, type Theme } from "@emotion/react";
import { palette } from "@styles/palette";
import { alphaToHex } from "@utils/commons";
import type { ReactNode } from "react";

interface BtnProps {
  children: ReactNode,
  type?: 'outline' | 'normal';
  color?: string,
  style?: Interpolation<Theme>,
}

const Button = ({children, type = 'normal', color, style}: BtnProps) => {
  return (
    <button css={[btnCss(type, color), style]}>
      {children}
    </button>
  );
}

const calcColor = (type: 'outline' | 'normal', style: 'background' | 'color' | 'border',color?: string): string => {
  switch (type) {
    case "normal":
      switch (style) {
        case "color":
          return color ? palette.text[50] : palette.text[900];
        case "background":
        case "border":
          return color || palette.gray[400];
      }
    case "outline":
      switch (style) {
        case "background":
          return palette.primary[50];
        case "color":
        case "border":
          return color ||  palette.text[900];
      }
  }
}

const btnCss = (type: 'outline' | 'normal', color?: string) => css`
  padding: 0.8rem 2rem;
  border-radius: 0.4rem;
  text-align: center;
  outline: none;
  color: ${calcColor(type, 'color', color)};
  background-color: ${calcColor(type, 'background', color)};
  border: 2px solid ${calcColor(type, 'border', color)};
  &:hover {
    outline: none;
    background-color: ${calcColor(type, 'background', color) + alphaToHex(0.8)};
    border: 2px solid ${calcColor(type, 'border', color) + alphaToHex(0.8)};
  }
`

export default Button