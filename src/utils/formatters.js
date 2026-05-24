/**
 * Pure functions for formatting stipend and duration values.
 */

/**
 * Formats a stipend object into a clean readable string.
 * @param {Object} stipendObj - Stipend specification { type, amount, min, max }
 * @returns {string} Formatted stipend text
 */
export function formatStipend(stipendObj) {
  if (!stipendObj || stipendObj.type === 'unpaid') {
    return 'Unpaid';
  }

  const formatNumber = (num) => {
    return new Intl.NumberFormat('en-IN', {
      maximumFractionDigits: 0
    }).format(num);
  };

  if (stipendObj.type === 'fixed') {
    return `₹ ${formatNumber(stipendObj.amount)} /month`;
  }

  if (stipendObj.type === 'range') {
    return `₹ ${formatNumber(stipendObj.min)} - ${formatNumber(stipendObj.max)} /month`;
  }

  return 'Unpaid';
}

/**
 * Formats a duration in months.
 * @param {number} months - Duration in months
 * @returns {string} Formatted duration text
 */
export function formatDuration(months) {
  if (!months) return '';
  return months === 1 ? '1 Month' : `${months} Months`;
}
