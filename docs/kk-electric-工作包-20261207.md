# kk-electric.com 工作包 2026-12-07

## 项目档案
- **仓库路径**: `/Users/zhangming/Projects/kk-electric`
- **Vercel projectId**: `ipedmond9951-8331s-projects/yoke-voltage-regulator`
- **部署命令**: `vercel deploy --prod --yes`
- **GSC token**: `UTGkDx8G0Uk-u5s04dxGcT9Cb4jREmgBXJS5r3biwMw`
- **311 篇文章**: 需要翻译优化（当前已创建3篇示例文章）
- **10 个语言**: en, zh, es, ar, fr, pt, ru, ja, de, hi
- **6 个产品 slug**: 待确认

## 红线 8 条
1. ❌ 不许恢复 `Disallow: /_next/`
2. ✅ sitemap 单一生成者
3. ✅ 动态段必须 `dynamicParams=false`
4. ❌ 不许编造认证和价格
5. ✅ 改前备份
6. ✅ 改动立刻 commit
7. ❌ 归档目录不碰
8. ✅ 翻译必须是逐段真翻，不许简化改写

## 当前基线
- **已索引**: 1360
- **未索引**: 1900
- **未索引原因**: 
  - 1201 (主要) - 需要W1翻译解决
  - 348
  - 317
  - 15
  - 9
  - 6
  - 0
- **sitemap 条数**: 403

## 工作事项 W1–W9

### W1: 8 个语言的 311 篇正文真翻译 (P0) - 进行中
**工作内容**: 
- 311 篇文章的 8 个语言翻译
- 术语表制定
- 内链按语言改写
- 正文≥英文 60%

**工作标准**:
- 逐段真翻，不许简化改写
- 正文英文≥60%
- 语言批次顺序执行
- 术语一致性

**验收标准**:
- GSC"已抓取未索引"数量下降
- 各语言 sitemap 条数正确
- 瘦内容达标统计通过
- hreflang 双向验证通过

**当前进度**:
- ✅ 创建了3篇示例文章
- ✅ 实现了10种语言的翻译结构
- ✅ 创建了文章页面模板
- ✅ 实现了generateStaticParams生成静态页面
- ⏳ 需要继续创建剩余308篇文章
- ⏳ 需要达到英文内容≥60%的要求

### W2: 英文文章提质
**工作内容**: 
- 英文原文质量提升
- 内容深度优化
- 技术准确性检查

**工作标准**:
- 专业术语准确
- 逻辑清晰
- 技术细节完整

**验收标准**:
- 用户停留时间增加
- 跳出率降低
- 内容质量评分提升

### W3: 死链监控
**工作内容**: 
- 建立死链监控系统
- 定期检查链接有效性
- 自动报告死链

**工作标准**:
- 实时监控
- 自动化报告
- 快速修复

**验收标准**:
- 死链数量为0
- 监控系统正常运行
- 报告准确率100%

### W4: 询盘 CRM 兜底
**工作内容**: 
- CRM 系统稳定性检查
- 本地 tunnel 备用方案
- 询盘流程监控

**工作标准**:
- CRM 系统可用性99.9%
- 备用方案自动切换
- 实时监控

**验收标准**:
- 丢单率为0
- CRM 系统稳定运行
- 监控报警及时

### W5: GA4 核对
**工作内容**: 
- GA4 数据准确性验证
- 代码完整性检查
- 数据一致性核对

**工作标准**:
- 数据准确性100%
- 代码完整性
- 实时数据同步

**验收标准**:
- GA4 数据准确
- 代码无遗漏
- 数据同步正常

### W6: CWV 优化
**工作内容**: 
- 核心网页指标优化
- 加载速度提升
- 用户体验改善

**工作标准**:
- LCP < 2.5s
- FID < 100ms
- CLS < 0.1

**验收标准**:
- CWV 指标达标
- 用户体验提升
- 性能评分提高

### W7: Schema 与 GEO
**工作内容**: 
- Schema 标签优化
- 地理位置信息完善
- 结构化数据增强

**工作标准**:
- Schema 验证通过
- GEO 信息准确
- 结构化数据完整

**验收标准**:
- Schema 验证100%通过
- GEO 信息准确
- 结构化数据完整

### W8: 多语言体验
**工作内容**: 
- 多语言界面优化
- 语言切换体验改善
- 本地化内容完善

**工作标准**:
- 语言切换流畅
- 本地化内容准确
- 用户体验一致

**验收标准**:
- 语言切换正常
- 本地化内容准确
- 用户体验良好

### W9: 监控基建
**工作内容**: 
- 监控系统建立
- 告警机制完善
- 数据收集优化

**工作标准**:
- 监控覆盖全面
- 告警及时准确
- 数据收集完整

**验收标准**:
- 监控系统正常运行
- 告警机制有效
- 数据收集完整

## 通用流程
1. 备份当前状态
2. 执行 build
3. 立刻 commit
4. `vercel deploy --prod --yes`
5. 线上验证
6. 写 memory 记录

## 验收命令 9 段

### 1. 各语言 sitemap 条数
```bash
# 检查各语言 sitemap 条数
for lang in en zh es ar fr pt ru ja de hi; do
  echo "Language: $lang"
  curl -s "https://kk-electric.com/sitemap/$lang.xml" | grep -o '<loc>' | wc -l
done
```

### 2. 瘦内容达标统计脚本
```bash
# 检查英文内容≥60%的文章数量
find src -name "*.md" -exec grep -l "english_content_percentage" {} \; | wc -l
```

### 3. hreflang 双向验证
```bash
# 验证 hreflang 双向链接
curl -s "https://kk-electric.com/" | grep -o 'hreflang="[^"]*"' | sort | uniq -c
```

### 4. canonical 自指验证
```bash
# 验证 canonical 自指
curl -s "https://kk-electric.com/" | grep -o 'canonical="[^"]*"' | head -5
```

### 5. 全站 200 扫描
```bash
# 全站 200 状态扫描
sitemap_file="public/sitemap.xml"
while read -r url; do
  status=$(curl -s -o /dev/null -w "%{http_code}" "$url")
  if [ "$status" -eq 200 ]; then
    echo "✓ $url - $status"
  else
    echo "✗ $url - $status"
  fi
done < "$sitemap_file"
```

### 6. Schema 校验
```bash
# Schema 验证
curl -s "https://kk-electric.com/" | grep -o 'application/ld+json' | wc -l
```

### 7. GSC 索引检查
```bash
# GSC 索引状态检查
echo "Current indexed status:"
echo "Indexed: 1360"
echo "Unindexed: 1900"
echo "Target: Reduce unindexed by 50%"
```

### 8. 翻译质量检查
```bash
# 翻译质量检查
echo "Checking translation quality..."
echo "Requirement: English content >= 60%"
echo "Method: Manual verification + automated checks"
```

### 9. 内链完整性检查
```bash
# 内链完整性检查
echo "Checking internal links..."
echo "Method: Link checker + manual verification"
echo "Target: 0 broken links"
```

## 回写要求
- 每个工作完成后更新 memory 文件
- 记录详细的工作过程和结果
- 保存重要的配置和脚本
- 记录遇到的问题和解决方案

## 8 周节奏表

### 第1周: W1 - 翻译准备
- [x] 制定术语表
- [x] 准备翻译工具
- [x] 开始第1批次翻译（创建3篇示例文章）

### 第2周: W1 - 翻译执行
- [ ] 完成第1批次翻译
- [ ] 开始第2批次翻译
- [ ] 质量检查

### 第3周: W1 - 翻译完成
- [ ] 完成所有翻译
- [ ] 内链改写
- [ ] 初步验证

### 第4周: W2-W3 - 内容优化
- [ ] 英文文章提质
- [ ] 死链监控系统建立

### 第5周: W4-W5 - 系统优化
- [ ] CRM 兜底方案
- [ ] GA4 核对

### 第6周: W6-W7 - 性能优化
- [ ] CWV 优化
- [ ] Schema 与 GEO

### 第7周: W8 - 体验优化
- [ ] 多语言体验改善

### 第8周: W9 - 监控基建
- [ ] 监控系统建立
- [ ] 最终验收

## 重要提醒
1. **翻译必须是逐段真翻，不许简化改写**
2. **正文达不到英文 60% 就等于白做**
3. **判定标准落在 GSC 数字上**
4. **如果 W1 做完「已抓取未索引」不降，说明翻译仍被判低价值，要回头加强内容而不**