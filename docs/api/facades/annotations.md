---
outline: [2, 2]
---

# engine.annotations

本页由当前 SDK 源码的 TypeScript 声明生成；请通过包根入口 `@cerebro3d/core` 导入。源码更新后运行 `pnpm docs:sync`。

先阅读[标注操作教程](/guide/annotations)，再查阅下列签名。完整接口：[`AnnotationFacade`](/reference/core-facades#annotationfacade)。

## state {#state}

```ts
readonly state: Readonly<AnnotationState>;
```

输入/输出类型：[`AnnotationState`](/reference/annotation-types#annotationstate)。

这是读取时的状态快照；将需要展示的值保存到业务状态中，不要依赖修改快照来更新引擎。

## addWorldLabel {#addworldlabel}

```ts
addWorldLabel(text: string, position: AnnotationPointInput, options?: AnnotationCreateOptions): AnnotationSnapshot;
```

输入/输出类型：[`AnnotationPointInput`](/reference/annotation-types#annotationpointinput)、[`AnnotationCreateOptions`](/reference/annotation-types#annotationcreateoptions)、[`AnnotationSnapshot`](/reference/annotation-types#annotationsnapshot)。

## addObjectLabel {#addobjectlabel}

```ts
addObjectLabel(objectName: string, text: string, options?: AnnotationCreateOptions): AnnotationSnapshot | null;
```

输入/输出类型：[`AnnotationCreateOptions`](/reference/annotation-types#annotationcreateoptions)、[`AnnotationSnapshot`](/reference/annotation-types#annotationsnapshot)。

## update {#update}

```ts
update(id: string, options: AnnotationUpdateOptions): AnnotationSnapshot | null;
```

输入/输出类型：[`AnnotationUpdateOptions`](/reference/annotation-types#annotationupdateoptions)、[`AnnotationSnapshot`](/reference/annotation-types#annotationsnapshot)。

## setVisible {#setvisible}

```ts
setVisible(id: string, visible: boolean): boolean;
```

## clear {#clear}

```ts
clear(id: string): boolean;
```

## clearAll {#clearall}

```ts
clearAll(): void;
```

