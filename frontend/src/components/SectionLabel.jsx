import React from 'react';

const SectionLabel = ({ children, className = '', as: Tag = 'span' }) => (
  <Tag className={`section-label mono-label ${className}`}>{children}</Tag>
);

export default SectionLabel;
