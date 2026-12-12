// The archive is a short, always-visible work log.
const method = [
  '비슷한 게임을 직접 플레이하고, 반복한 행동과 손을 놓은 순간을 기록합니다.',
  '플레이어가 선택할 때 얻는 것과 포기하는 것을 정합니다.',
  '같은 구도에서 한 가지 조건을 바꿔 차이가 눈에 보이는지 비교합니다.',
  '판단에 필요한 장면부터 만들어 직접 조작합니다.',
  '기획 의도와 실제 행동이 다르면 조건을 바꾸고 같은 상황에서 다시 시험합니다.'
];
const practices = [
  ['기획과 구현','Claude Code · Codex · ChatGPT · Unity','가게 강화 시제품을 만들고 주민의 결제 시점을 정했습니다. 휴포리아에서는 회복 시간과 착지 판정을 직접 확인했습니다.'],
  ['그림과 동작','PixelLab · Aseprite · ComfyUI · Clip Studio Paint · Photoshop','아덴의 가면과 망토가 자세마다 달라지는 부분을 찾아 기준 도트를 고치고 달리기 여섯 프레임을 대조했습니다.'],
  ['공간과 화면','Gemini · Blender · Midjourney · Figma','콤마의 짐 배치와 피오니어의 마을 구도를 비교했습니다. 보스 체력바는 장식보다 잔량이 잘 보이는 안을 골랐습니다.'],
  ['기록과 공유','OBS · Google Drive · GitHub · InDesign','플레이 화면과 결정한 기준을 기록하고 프로젝트 파일과 검토 자료를 정리했습니다.'],
  ['음악과 음향','Suno · ElevenLabs · Freesound','Suno로 피오니어의 상황별 음악을 제작했습니다. ElevenLabs와 Freesound는 연결 시험까지 진행했습니다.']
];
const connections = [
  ['Aseprite','낙하·슬라이드 동작에서 망토를 고칠 방향을 선으로 표시해 Codex에 전달하고, 수정 전후의 픽셀을 비교했습니다.'],
  ['Unity','Claude Code와 Codex를 연결해 휴포리아의 씬 목록과 콘솔 오류를 확인했습니다.'],
  ['Blender','Claude Code를 연결해 피오니어 마을의 재질과 아이소메트릭 카메라 구도를 시험했습니다.']
];
