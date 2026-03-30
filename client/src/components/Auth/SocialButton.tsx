import React from 'react';

const SocialButton = ({ id, enabled, serverDomain, oauthPath, Icon, label }) => {
  if (!enabled) {
    return null;
  }

  return (
    <div className="flex">
      <a
        aria-label={label}
        className="flex w-full items-center justify-center gap-3 rounded-lg border border-[#ddd0c0] bg-white px-5 py-3.5 text-sm font-medium text-[#2f2618] transition-colors duration-150 hover:bg-[#f9f3ec] dark:border-[#333] dark:bg-[#1e1e1e] dark:text-[#e0e0e0] dark:hover:bg-[#262626]"
        href={`${serverDomain}/oauth/${oauthPath}`}
        data-testid={id}
      >
        <Icon />
        <span>{label}</span>
      </a>
    </div>
  );
};

export default SocialButton;
