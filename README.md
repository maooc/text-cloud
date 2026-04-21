# 文字云分析

## 项目介绍

文本数据云图展示，直观呈现词频分布和关键词。

## 功能特点

- 空间文字布局
- 词频大小映射
- 交互式文字选择
- 动态文字动画
- 支持中文字符

## Docker 部署

```bash
# 构建镜像
docker build -t text-cloud .

# 运行容器
docker run -d -p 8080:80 text-cloud
```

## 许可证

MIT
