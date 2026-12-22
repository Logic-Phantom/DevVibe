// 첫 화면 궤도와 아래 섹션이 같은 색을 씁니다. 가운데(나)에서 가까운 궤도일수록 매일 돌아가는 일입니다.
export const ORBIT = {
  publish: { label: '콘텐츠 자동 게시', color: '#d9a441' },
  ops: { label: '브리핑·운영 자동화', color: '#6f93d8' },
  released: { label: '토스에 출시한 앱', color: '#5fb88a' },
  building: { label: '검토·개발 중인 앱', color: '#9aa3ad' },
} as const;

// 오른쪽 항로 표시와 섹션 머리말이 같은 순서를 씁니다.
export const SECTORS = [
  { id: 'automation', no: '01', code: 'AUTOMATION', label: '자동화' },
  { id: 'rang', no: '02', code: 'RANG', label: '랭' },
  { id: 'work', no: '03', code: 'APPS', label: '앱' },
  { id: 'about', no: '04', code: 'FLIGHT RULES', label: '일하는 방식' },
  { id: 'stack', no: '05', code: 'CONSTELLATION', label: '스택' },
  { id: 'contact', no: '06', code: 'TRANSMISSION', label: '연락' },
] as const;
