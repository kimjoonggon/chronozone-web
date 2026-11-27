import { hash } from './regionContent';

const pick = (arr: string[], slug: string) => arr[hash(slug) % arr.length];

/** 제목은 검색 키워드 + 클릭하고 싶은 문장. 과장, 최상급 표현은 쓰지 않아요 */
export const regionTitle = (name: string, slug: string) => pick([
  `${name} 롤렉스 매입, 사진 2~3장이면 시세 바로 확인`,
  `${name} 명품시계 팔기 전에, 시세부터 물어보세요`,
  `${name} 롤렉스 얼마 받을 수 있을까? 사진으로 바로 안내`,
  `${name} 시계 매입, 당일 현금 지급 보증서 없어도 가능`,
  `${name} 명품시계 매입, 박스 없어도 스크래치 있어도 괜찮아요`,
  `${name} 롤렉스 팔 때 꼭 확인할 것, 시세와 순서 정리`,
], slug);

export const brandTitle = (name: string, slug: string) => pick([
  `${name} 시계 얼마 받을 수 있을까? 사진 2~3장이면 바로 안내`,
  `${name} 매입 시세, 팔기 전에 먼저 확인하세요`,
  `${name} 매입, 보증서 없어도 박스 없어도 가능해요`,
  `${name} 시세 궁금하면 사진부터, 즉시 현금 지급`,
], slug);

export const modelTitleSeo = (full: string, slug: string) => pick([
  `${full} 매입 시세, 사진 2~3장이면 바로 확인`,
  `${full} 얼마에 팔 수 있을까? 사진 견적 받아보세요`,
  `${full} 팔기 전에 시세부터, 즉시 현금 지급`,
  `${full} 매입, 보증서 박스 없어도 문의 가능`,
], slug);
