import type { ReactNode } from "react";
import Footer from "./Footer";
import Header from "./Header";
import { css } from "@emotion/react";

const header = () => {
  return (<header css={headerCss}><Header /></header>);
}

interface mainProps {
  children: ReactNode
}

const main = ({children}: mainProps) => {
  return (<main>{children}</main>);
}

const side = () => {
  return (<aside></aside>);
}

const footer = () => {
  return (<footer><Footer /></footer>);
}

const Layout = {
  header,
  main,
  side,
  footer
};

const headerCss = css`
  position: fixed;
  top: 0;
  width: 100%;
  z-index: 100;
`

export default Layout;