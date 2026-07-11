import React from 'react';

const styles = {
  High: 'bg-red-100 text-red-700 border-red-200',
  Medium: 'bg-yellow-100 text-yellow-700 border-yellow-200',
  Low: 'bg-green-100 text-green-700 border-green-200',
};

const PriorityBadge = ({ priority }) => (
  <span
    className={`text-xs font-semibold px-2 py-0.5 rounded-full border ${
      styles[priority] || styles.Medium
    }`}
  >
    {priority}
  </span>
);

export default PriorityBadge;
