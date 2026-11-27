'use client';
import Link from 'next/link';
import { useState } from 'react';
import { GROUPS, REGIONS, type Group } from '@/lib/regions';

/** 모든 지역 링크는 HTML에 들어 있고, 탭은 보이는 구역만 바꿔요 */
export default function RegionTabs() {
  const [on, setOn] = useState<Group>('서울');
  return (
    <>
      <div className="seg" role="tablist">
        {GROUPS.map((g) => (
          <button key={g} role="tab" aria-selected={on === g} className={on === g ? 'on' : ''} onClick={() => setOn(g)}>{g}</button>
        ))}
      </div>
      {GROUPS.map((g) => {
        const list = REGIONS.filter((r) => r.group === g);
        return (
          <div key={g} hidden={on !== g}>
            <div className="rgt"><b>{g === '광역시' ? '광역시' : g === '기타' ? '강원, 충청, 전라, 경상, 제주' : `${g} 지역`}</b><span>{list.length}곳</span></div>
            <div className="rg">
              {list.map((r) => <Link key={r.slug} href={`/region/${r.slug}`}>{r.name}</Link>)}
            </div>
          </div>
        );
      })}
    </>
  );
}
