---
outline: [2, 2]
---

# engine.textures

本页由当前 SDK 源码的 TypeScript 声明生成；请通过包根入口 `@cerebro3d/core` 导入。源码更新后运行 `pnpm docs:sync`。

先阅读[纹理与媒体操作教程](/guide/textures)，再查阅下列签名。完整接口：[`TextureFacade`](/reference/core-facades#texturefacade)。

## state {#state}

当前纹理覆盖与缓存状态快照。

```ts
readonly state: Readonly<TextureState>;
```

输入/输出类型：[`TextureState`](/reference/textures-types#texturestate)。

这是读取时的状态快照；将需要展示的值保存到业务状态中，不要依赖修改快照来更新引擎。

## applyColorMapByName {#applycolormapbyname}

按名称对目标对象应用颜色贴图。

```ts
applyColorMapByName(name: string, url: string): Promise<boolean>;
```

## applyColorMapToSelection {#applycolormaptoselection}

对当前选中对象应用颜色贴图。

```ts
applyColorMapToSelection(url: string): Promise<boolean>;
```

## applyNormalMapByName {#applynormalmapbyname}

按名称对目标对象应用法线贴图。

```ts
applyNormalMapByName(name: string, url: string): Promise<boolean>;
```

## applyNormalMapToSelection {#applynormalmaptoselection}

对当前选中对象应用法线贴图。

```ts
applyNormalMapToSelection(url: string): Promise<boolean>;
```

## applyRoughnessMapByName {#applyroughnessmapbyname}

按名称对目标对象应用粗糙度贴图。

```ts
applyRoughnessMapByName(name: string, url: string): Promise<boolean>;
```

## applyRoughnessMapToSelection {#applyroughnessmaptoselection}

对当前选中对象应用粗糙度贴图。

```ts
applyRoughnessMapToSelection(url: string): Promise<boolean>;
```

## applyMetalnessMapByName {#applymetalnessmapbyname}

按名称对目标对象应用金属度贴图。

```ts
applyMetalnessMapByName(name: string, url: string): Promise<boolean>;
```

## applyMetalnessMapToSelection {#applymetalnessmaptoselection}

对当前选中对象应用金属度贴图。

```ts
applyMetalnessMapToSelection(url: string): Promise<boolean>;
```

## registerDataTexture {#registerdatatexture}

```ts
registerDataTexture(data: BufferSource, options: DataTextureRegistrationOptions): RegisteredTextureSnapshot;
```

输入/输出类型：[`DataTextureRegistrationOptions`](/reference/textures-types#datatextureregistrationoptions)、[`RegisteredTextureSnapshot`](/reference/textures-types#registeredtexturesnapshot)。

## registerCanvasTexture {#registercanvastexture}

```ts
registerCanvasTexture(canvas: HTMLCanvasElement | OffscreenCanvas, options?: MediaTextureRegistrationOptions): RegisteredTextureSnapshot;
```

输入/输出类型：[`MediaTextureRegistrationOptions`](/reference/textures-types#mediatextureregistrationoptions)、[`RegisteredTextureSnapshot`](/reference/textures-types#registeredtexturesnapshot)。

## registerVideoTexture {#registervideotexture}

```ts
registerVideoTexture(video: HTMLVideoElement, options?: MediaTextureRegistrationOptions): RegisteredTextureSnapshot;
```

输入/输出类型：[`MediaTextureRegistrationOptions`](/reference/textures-types#mediatextureregistrationoptions)、[`RegisteredTextureSnapshot`](/reference/textures-types#registeredtexturesnapshot)。

## clearRegisteredTexture {#clearregisteredtexture}

```ts
clearRegisteredTexture(id: string): boolean;
```

## clearRegisteredTextures {#clearregisteredtextures}

```ts
clearRegisteredTextures(): void;
```

## clearChannelByName {#clearchannelbyname}

按名称清理目标对象上的单个纹理通道覆盖。

```ts
clearChannelByName(name: string, channel: TextureChannel): boolean;
```

输入/输出类型：[`TextureChannel`](/reference/textures-types#texturechannel)。

## clearSelectionChannel {#clearselectionchannel}

清理当前选中对象上的单个纹理通道覆盖。

```ts
clearSelectionChannel(channel: TextureChannel): boolean;
```

输入/输出类型：[`TextureChannel`](/reference/textures-types#texturechannel)。

## clearByName {#clearbyname}

按名称清理目标对象上的纹理覆盖。

```ts
clearByName(name: string): boolean;
```

## clearSelection {#clearselection}

清理当前选中对象上的纹理覆盖。

```ts
clearSelection(): boolean;
```

## clearAll {#clearall}

清理当前全部纹理覆盖。

```ts
clearAll(): void;
```

