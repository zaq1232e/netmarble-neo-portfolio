// Each step pairs a design question with evidence from the work.
const method = [
  '규칙이 단순한 흥행작과 1인 개발작을 직접 해 봅니다. 반복한 행동과 손을 놓은 순간을 적고, 다시 해 보고 싶은 이유를 한 문장으로 정리합니다.',
  '선택마다 얻는 것과 잃는 것을 정합니다. 피오니어에서는 가게를 강화해 늘어나는 가치와 실패했을 때 잃는 자산을 비교했습니다.',
  '실제로 플레이할 크기에서 동작과 길이 보이는지 확인합니다. 아덴은 달리기 자세를, 콤마는 같은 방에서 짐의 위치를 바꿔 비교했습니다.',
  '판단에 필요한 장면부터 만듭니다. 피오니어는 첫 투자 결과가 바로 뜨는 웹 시제품으로, 휴포리아는 직접 뛰어 볼 수 있는 맵으로 시험했습니다.',
  '수치를 바꾼 뒤 같은 조건에서 다시 해 봅니다. 휴포리아는 같은 거리를 대시해 회복 중 피격을 확인했고, 피오니어는 첫 선택까지 오래 걸려 시작 규칙을 바꿨습니다.'
];
const practices = [
  ['기획과 구현','ChatGPT · Claude Code · Codex · Unity','ChatGPT로 카드 조합을 비교하고 Claude Code로 강화를 구현했습니다. Codex와 결제 시점을 정하고 Unity에서 전투와 착지 판정을 확인했습니다.'],
  ['캐릭터와 동작','PixelLab · ComfyUI · Aseprite · Clip Studio Paint','PixelLab API로 동작 후보를 만들고 ComfyUI로 자세별 외형을 비교했습니다. Aseprite에서 프레임을 대조하고 Clip Studio Paint로 캐릭터 그림을 고쳤습니다.'],
  ['공간과 화면','Gemini · Blender · Midjourney · Photoshop · Figma','Gemini로 짐 배치를, Blender로 마을 구도를 시험했습니다. Midjourney로 체력바 장식을 비교하고 Photoshop과 Figma로 화면을 편집했습니다.'],
  ['기록과 공유','OBS · Google Drive · GitHub · InDesign','OBS로 플레이를 녹화하고 Google Drive로 작업 기준을 공유했습니다. GitHub로 버전을 관리하고 InDesign으로 지면을 편집했습니다.'],
  ['음악과 음향','Suno · ElevenLabs · Freesound','Suno로 피오니어의 상황별 배경음악을 만들었습니다. ElevenLabs와 Freesound는 음성과 효과음 연결까지 시험했습니다.']
];
const connections = [
  ['Aseprite','아덴의 낙하·슬라이드 동작에서 망토를 고칠 방향을 선으로 그려 Codex에 전달했습니다. Aseprite MCP로 수정 전후 프레임의 픽셀을 대조했습니다.'],
  ['Unity','Claude Code에서 Codex에 기획 검토를 요청하고 두 도구를 Unity MCP에 연결해 휴포리아의 씬 목록과 콘솔 오류를 확인했습니다.'],
  ['Blender','Claude Code를 Blender MCP에 연결했습니다. 피오니어 마을의 건물 재질과 아이소메트릭 카메라 구도를 시험용 씬에서 비교했습니다.']
];
