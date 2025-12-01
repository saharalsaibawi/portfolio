// ...new file...
document.addEventListener('DOMContentLoaded', () => {
  const paragraphs = document.querySelectorAll('.text-content p'); // عدّل السيليكتور لو تريد تطبيقه على عناصر أخرى
  paragraphs.forEach(p => {
    // اعالج كل TextNode داخل الفقرة، مع الحفاظ على العناصر الداخلية
    Array.from(p.childNodes).forEach(node => {
      if (node.nodeType !== Node.TEXT_NODE) return;
      const parts = node.textContent.match(/(\S+|\s+)/g);
      if (!parts) return;
      const frag = document.createDocumentFragment();
      parts.forEach(part => {
        if (/\s+/.test(part)) {
          frag.appendChild(document.createTextNode(part));
        } else {
          const span = document.createElement('span');
          span.className = 'word';
          span.textContent = part;
          frag.appendChild(span);
        }
      });
      node.replaceWith(frag);
    });
  });
});