import { Children, Fragment, isValidElement, type ReactNode } from 'react';
import Faq from './Faq';

/** 본문을 h2 기준으로 구역(section)으로 나눠요. 구역마다 배경이 번갈아 바뀌고, 번호 라벨이 붙어요 */
function flat(nodes: ReactNode): ReactNode[] {
  const out: ReactNode[] = [];
  Children.toArray(nodes).forEach((n) => {
    if (isValidElement(n) && n.type === Fragment) out.push(...flat((n.props as { children?: ReactNode }).children));
    else out.push(n);
  });
  return out;
}

function isStart(n: ReactNode): boolean {
  if (!isValidElement(n)) return false;
  if (n.type === 'h2' || n.type === Faq) return true;
  if (n.type === 'div') {
    const p = n.props as { style?: { marginTop?: number }; children?: ReactNode };
    if (p.style?.marginTop === 40) {
      const kids = Children.toArray(p.children);
      return kids.length === 1 && isValidElement(kids[0]) && (kids[0].type === Faq || kids[0].type === 'h2');
    }
  }
  return false;
}

export default function Sections({ children }: { children: ReactNode }) {
  const groups: { start: boolean; nodes: ReactNode[] }[] = [];
  flat(children).forEach((n) => {
    if (isStart(n) || groups.length === 0) groups.push({ start: isStart(n), nodes: [n] });
    else groups[groups.length - 1].nodes.push(n);
  });
  return (
    <>
      {groups.map((g, i) => (
        <section key={i} className={`sec${g.start ? ' lb' : ''}${i % 2 === 1 ? ' alt' : ''}${i === 0 ? ' first' : ''}`}>
          {g.nodes.map((n, j) => <Fragment key={j}>{n}</Fragment>)}
        </section>
      ))}
    </>
  );
}
