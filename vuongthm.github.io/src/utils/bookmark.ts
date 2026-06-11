// Script này được thiết kế chạy thuần túy phía Client
export function getUniqueSelector(el: HTMLElement): string {
  if (el.id) return `#${el.id}`;
  if (el === document.body) return 'body';

  let path = [];
  let current: HTMLElement | null = el;

  while (current && current !== document.body) {
    let index = 0;
    let sibling = current.previousElementSibling;
    while (sibling) {
      if (sibling.tagName === current.tagName) index++;
      sibling = sibling.previousElementSibling;
    }
    const tagName = current.tagName.toLowerCase();
    path.unshift(`${tagName}:nth-of-type(${index + 1})`);
    current = current.parentElement;
  }
  return `body > ${path.join(' > ')}`;
}