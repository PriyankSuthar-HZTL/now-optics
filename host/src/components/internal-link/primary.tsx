import IconSVG from "../iconsvg/IconSVG";
import { InternalLink, Props } from "./internal-link";
import styles from "./internal-link.module.scss";

/**
 * Internal Link with Primary Button appearance, use it for internal page redirections, Nextjs's Link props are allowed
 */
export const InternalLinkPrimary = ({
  children,
  className,
  ...rest
}: Props): JSX.Element => (
  <InternalLink
    {...rest}
    className={`${styles["link--primary"]} ${className || ""}`}
  >
    {children}

    <IconSVG
      width="8"
      height="11"
      viewBox="0 0 10 15"
      fill="none"
      name="arrow_right"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </InternalLink>
);

InternalLinkPrimary.displayName = "InternalLinkPrimary";
