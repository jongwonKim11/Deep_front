import styled from "@emotion/styled";
import { palette } from "@styles/palette";
import type { ComponentPropsWithoutRef, JSX } from "react"

interface baseTextProps {
  size?: textSize,
  color?: string,
  weight?: textWeight
}

type textWeight = 'bold' | 'normal' | '100'  | '200'  | '300'  | '400'  | '500'  | '600'  | '700'  | '800'  | '900'

type textSize = '3xs' | '2xs' | 'xs' | 's' | 'm' | 'l' | 'xl' | '2xl' | '3xl' | number

type textProps <T extends keyof JSX.IntrinsicElements = 'span'> = 
  baseTextProps & {
    as?: T;
  } & ComponentPropsWithoutRef<T>

const calcSize = (size: textSize) => {
  if (!isNaN(Number(size))) {
    return `${size}rem`
  } else {
    switch (size) {
      case "3xs":
        return '1rem';
      case "2xs":
        return '1.2rem';
      case "xs":
        return '1.4rem';
      case "s":
        return '1.6rem';
      case "m":
        return '1.8rem';
      case "l":
        return '2.4rem';
      case "xl":
        return '3rem';
      case "2xl":
        return '3.6rem';
      case "3xl":
        return '4.2rem';
      default:
        return "1.6rem";
    }
  }
}

const StyleText = styled.span<{
    size: textSize, weight: textWeight, color: string
}>`
  font-size: ${({size}) => calcSize(size)};
  font-weight: ${({weight}) => weight};
  color: ${({color}) => color};
`

const CustomText = <T extends keyof JSX.IntrinsicElements = "span">(
  {as, size = 'm', color = palette.text[500], weight = 'normal', ...rest}: textProps<T>
) => {
  return (
    <StyleText as={as} size={size} color={color} weight={weight} {...(rest as any)} />
  );
}

export default CustomText