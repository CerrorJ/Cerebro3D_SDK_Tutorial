# 交互与选择

用户点击模型时，SDK 会生成可序列化的命中快照。业务界面可以用它显示对象名称、属性与操作入口。

## 监听选择变化

```ts
const off = engine.events.on('selectionChanged', selected => {
  if (!selected) {
    console.log('当前没有选中对象')
    return
  }
  console.log(selected.name, selected.objectId, selected.point)
})
```

`selected` 可能为 `null`。模型节点也可能没有名称，界面需要提供“未命名对象”等备用文本。

## 读取当前选择

```ts
const selected = engine.selection.current
console.log(selected?.name)
```

这些状态是读取时的快照，不是 Vue 的响应式对象。需要在事件回调中更新自己的 `ref`，才能驱动页面更新。

## 按名称选择

教程模型包含一个名为 `Housing` 的部件：

```ts
const found = engine.selection.selectByName('Housing')
if (!found) console.log('没有找到指定节点')

engine.selection.clear()
```

名称由模型文件定义。接入业务模型前，应确认名称存在且能唯一标识目标部件，不能假设所有模型都有相同的节点名。

## 连接业务操作

```ts
const applied = engine.materials.applyColorToSelection('#c78c42')
if (!applied) console.log('请先选择一个可应用材质的对象')
```

这类方法使用布尔返回值表达是否实际完成操作。不要仅凭用户点击了按钮就显示“操作成功”。

## 清理监听

`on()` 返回取消订阅函数。组件卸载、替换实例或关闭面板时调用：

```ts
off()
```

完整交互可以在[在线示例](/examples/viewer)中体验。
