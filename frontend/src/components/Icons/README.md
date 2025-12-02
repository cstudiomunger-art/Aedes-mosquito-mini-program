# Icon Components Library

This directory contains SVG-based icon components for the application. All icons follow the green nature theme and are designed with a flat/outlined style.

## Available Icons

### Feature Icons
- `IconReport` - 上报孳生地 (Location marker with alert)
- `IconStats` - 数据统计 (Bar chart with arrow)
- `IconAchievement` - 我的成就 (Trophy with star)
- `IconTask` - 任务列表 (Checklist)
- `IconNotification` - 消息通知 (Bell with badge)
- `IconKnowledge` - 防蚊知识 (Book)
- `IconTeam` - 团队协作 (Multiple people)
- `IconSettings` - 设置 (Gear)

### Navigation Icons
- `IconHome` - 家庭防线 (House with heart)
- `IconPatrol` - 社区巡逻 (Walking person)

## Usage

### Basic Usage

```vue
<template>
  <view>
    <IconReport size="48" color="#7CB342" />
  </view>
</template>

<script>
import { IconReport } from '@/components/Icons';

export default {
  components: {
    IconReport
  }
};
</script>
```

### Props

All icon components accept the following props:

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| size | String | '48' | Icon size in pixels (width and height) |
| color | String | '#7CB342' | Primary color of the icon |

### Import Multiple Icons

```javascript
import { 
  IconReport, 
  IconStats, 
  IconAchievement 
} from '@/components/Icons';
```

## Design Guidelines

### Color Usage
- Primary color: `#7CB342` (main green)
- Accent colors: Use sparingly for highlights (e.g., red for alerts, orange for stars)
- Opacity: Use 0.6-0.9 for depth and layering

### Size Recommendations
- Quick action icons: `60rpx` (size="60")
- Navigation icons: `48rpx` (size="48")
- Small inline icons: `32rpx` (size="32")

### Style Consistency
- Use rounded stroke caps (`stroke-linecap="round"`)
- Maintain 2-4px stroke width for consistency
- Use opacity for depth rather than multiple colors
- Keep designs simple and recognizable

## Creating New Icons

When creating new icon components:

1. Use the same template structure as existing icons
2. Set viewBox to "0 0 100 100" for consistency
3. Accept `size` and `color` props
4. Use the primary color with opacity variations
5. Keep the design simple and clear at small sizes
6. Test at different sizes (32px, 48px, 60px)

### Template

```vue
<template>
  <svg :width="size" :height="size" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
    <!-- Your SVG paths here -->
  </svg>
</template>

<script>
export default {
  name: 'IconYourName',
  props: {
    size: {
      type: String,
      default: '48'
    },
    color: {
      type: String,
      default: '#7CB342'
    }
  }
};
</script>
```

## Notes

- Icons are designed to work well on both light and dark backgrounds
- SVG format ensures crisp rendering at any size
- Icons are optimized for mobile screens
- All icons follow the green nature theme of the application
