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
  return (
    <a
      href={link}
      onClick={onClick}
      title={title}
      target="_blank"
      rel="noopener noreferrer"
    >
      {children}
    </a>
  );
};

export default SocialItem;
