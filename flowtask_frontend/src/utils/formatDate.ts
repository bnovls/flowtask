export default function formatDate(date = new Date(), locale = 'es-AR') {
    if(!date) return '';

    const dateObj = date instanceof Date ? date: new Date(date);
    if (isNaN(dateObj.getTime())) return '';

    const formatter = new Intl.DateTimeFormat(locale, {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
    });
    return formatter.format(dateObj);
};