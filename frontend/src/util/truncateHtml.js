export const truncateHtml = (html, max = 286) => {
    const text = html.replace(/<[^>]+>/g, ""); // strip HTML tags
    return text.length > max ? text.slice(0, max) + "……" : text;
  };
