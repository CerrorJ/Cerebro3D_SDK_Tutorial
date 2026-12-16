---
outline: [2, 2]
---

# engine.xr

本页由当前 SDK 源码的 TypeScript 声明生成；请通过包根入口 `@cerebro3d/core` 导入。源码更新后运行 `pnpm docs:sync`。

先阅读[XR 会话操作教程](/advanced/xr)，再查阅下列签名。完整接口：[`XRFacade`](/reference/core-facades#xrfacade)。

## state {#state}

当前 XR 状态快照。

```ts
readonly state: Readonly<XRState>;
```

输入/输出类型：[`XRState`](/reference/xr-types#xrstate)。

这是读取时的状态快照；将需要展示的值保存到业务状态中，不要依赖修改快照来更新引擎。

## registerCapability {#registercapability}

注册一个最小 XR capability 定义。

```ts
registerCapability(definition: XRCapabilityDefinition): boolean;
```

输入/输出类型：[`XRCapabilityDefinition`](/reference/xr-types#xrcapabilitydefinition)。

## registerSession {#registersession}

注册一个最小 XR session 定义。

```ts
registerSession(definition: XRSessionDefinition): boolean;
```

输入/输出类型：[`XRSessionDefinition`](/reference/xr-types#xrsessiondefinition)。

## unregisterCapability {#unregistercapability}

注销一个已注册的 XR capability。

```ts
unregisterCapability(capabilityId: string): boolean;
```

## unregisterSession {#unregistersession}

注销一个已注册的 XR session。

```ts
unregisterSession(sessionId: string): boolean;
```

## startSession {#startsession}

启动指定 XR session。

```ts
startSession(sessionId: string): Promise<void>;
```

## stopSession {#stopsession}

停止指定 XR session。

```ts
stopSession(sessionId: string): Promise<boolean>;
```

