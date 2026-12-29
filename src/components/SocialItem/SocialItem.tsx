import React from "react";

const SocialItem = ({
  link,
  children,
  title,
  onClick,
}: {
  children: React.ReactNode;
  link: string;
  title: string;
  onClick?: () => void;
}) => {
  const isMailTo = link.startsWith("mailto");

  const blankLinkProps = isMailTo
    ? {}
    : {
      target: "_blank",
      rel: "noopener noreferrer",
    };
  return (
    <a
      href={link}
      onClick={onClick}
      title={title}
      aria-label={title}
      {...blankLinkProps}
    >
      {children}
    </a>
  );
};

export default SocialItem;
