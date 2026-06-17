import Link from "next/link";
import { type ButtonHTMLAttributes, type ReactNode } from "react";
import styles from "./Button.module.scss";

type Variant = "primary" | "secondary" | "ghost";
type Size = "md" | "lg";

type BaseProps = {
  variant?: Variant;
  size?: Size;
  className?: string;
  children: ReactNode;
};

type AsLink = BaseProps & { href: string };
type AsButton = BaseProps & ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined };

function classes(variant: Variant, size: Size, className?: string) {
  return [styles.btn, styles[variant], styles[size], className].filter(Boolean).join(" ");
}

export function Button(props: AsLink | AsButton) {
  const { variant = "primary", size = "md", className, children } = props;
  if ("href" in props && props.href) {
    return (
      <Link href={props.href} className={classes(variant, size, className)}>
        {children}
      </Link>
    );
  }
  const { variant: _v, size: _s, className: _c, children: _ch, ...rest } = props as AsButton;
  return (
    <button className={classes(variant, size, className)} {...rest}>
      {children}
    </button>
  );
}
