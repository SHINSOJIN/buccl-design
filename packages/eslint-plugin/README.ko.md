# `@buccl-ui/eslint-plugin`

[English](./README.md) | [한국어](./README.ko.md)

## 설치

저장소 안에서만 쓰는 내부 패키지이며 따로 배포하지 않습니다. 이 저장소 안에서 `"@buccl-ui/eslint-plugin": "workspace:*"`로 사용합니다.

규칙은 `buccl-ui`(와 내부 패키지 `@buccl-ui/core`)에서 가져온 컴포넌트를 검사합니다.

Legacy config

```json
  "extends": [
    "plugin:@buccl-ui/recommended"
  ]
```

또는

```json
  "extends": [
    "plugin:@buccl-ui/strict"
  ]
```

Flat config

```ts
import montagePlugin from '@buccl-ui/eslint-plugin';

export default [montagePlugin.flatConfig.recommended];
```

또는

```ts
import montagePlugin from '@buccl-ui/eslint-plugin';

export default [montagePlugin.flatConfig.strict];
```

## 규칙

### icon-button-uses-name

아이콘을 버튼으로 사용할 때 `aria-label` 옵션을 지정해야 합니다.

```tsx
<IconButton>
  <IconCheck />
</IconButton>
```

해당 옵션이 없는 경우 스크린리더가 해당 버튼이 어떤 버튼인지 알 수 없어 지정해 주어야 합니다.

```tsx
// good
<IconButton aria-label="Close modal">
  <IconCloseThick />
</IconButton>

<Button iconOnly aria-label="북마크 해제">
  <IconBookFill />
</Button>

// bad
<IconButton>
  <IconCloseThick />
</IconButton>

<Button iconOnly>
  <IconBookFill />
</Button>
```

### segmented-control-item-uses-name

`SegmentedControl`이 `iconOnly`일 때 각 `SegmentedControlItem`에 `aria-label`(또는 `aria-labelledby`) 속성을 지정해야 합니다.

```tsx
<SegmentedControl iconOnly defaultValue="0">
  <SegmentedControlItem value="0">
    <IconColumn />
  </SegmentedControlItem>
</SegmentedControl>
```

`iconOnly` 모드에서는 아이템의 텍스트 래퍼가 렌더되지 않아, 해당 속성이 없으면 스크린리더가 각 세그먼트가 무엇을 선택하는지 알 수 없습니다.

```tsx
// good
<SegmentedControl iconOnly defaultValue="0">
  <SegmentedControlItem value="0" aria-label="보드 보기">
    <IconColumn />
  </SegmentedControlItem>
  <SegmentedControlItem value="1" aria-label="목록 보기">
    <IconList />
  </SegmentedControlItem>
</SegmentedControl>

// bad
<SegmentedControl iconOnly defaultValue="0">
  <SegmentedControlItem value="0">
    <IconColumn />
  </SegmentedControlItem>
  <SegmentedControlItem value="1">
    <IconList />
  </SegmentedControlItem>
</SegmentedControl>
```

### image-uses-alt

아바타, 썸네일 등 시각적 이미지는 스크린리더를 위한 `alt` 속성을 반드시 제공해야 합니다.

```tsx
<Avatar src="https://example.com/user.png" />
```

`alt`가 없는 경우 스크린리더가 이미지를 적절히 인식하지 못하므로 대체 텍스트를 제공해야 합니다.

```tsx
// good
<Avatar alt="OOO님 프로필 이미지" src="https://example.com/user.png" />

<Thumbnail alt="about 페이지" src="/thumb.png" />

<CardThumbnail alt="원티드랩 프론트엔드 개발자 공고" src="/cover.png" />

<Box as="img" alt="하이파이브 이벤트" src="/banner.png" />

// bad
<Avatar src="https://example.com/user.png" />

<Thumbnail src="/thumb.png" />

<CardThumbnail src="/cover.png" />

<Box as="img" src="/banner.png" />
```
