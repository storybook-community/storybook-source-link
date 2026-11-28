<h1 id="main">Storybook Addon Source Link</h1>

> [!NOTE]
> This is a fork maintained by the community to provide support for Storybook 9 and beyond. This addon was originally developed by Jonathan Sirrine.

------

[![Storybook](https://img.shields.io/badge/-Storybook-FF4785?&logo=storybook&logoColor=white)](https://storybook.js.org/addons/@storybook-community/storybook-source-link/) [![npm](https://img.shields.io/npm/v/@storybook-community/storybook-source-link?logo=npm)](https://www.npmjs.com/package/@storybook-community/storybook-source-link?activeTab=versions) [![npm](https://img.shields.io/npm/dt/@storybook-community/storybook-source-link)](https://www.npmjs.com/package/@storybook-community/storybook-source-link) [![npm](https://img.shields.io/npm/dm/@storybook-community/storybook-source-link)](https://www.npmjs.com/package/@storybook-community/storybook-source-link) [![npm](https://img.shields.io/npm/dw/@storybook-community/storybook-source-link)](https://www.npmjs.com/package/@storybook-community/storybook-source-link) [![npm](https://img.shields.io/npm/l/@storybook-community/storybook-source-link)](https://www.npmjs.com/package/@storybook-community/storybook-source-link?activeTab=license) [![Libraries.io dependency status for latest release](https://img.shields.io/librariesio/release/npm/@storybook-community/storybook-source-link?logo=libraries.io&logoColor=white)](https://libraries.io/npm/@storybook-community/storybook-source-link) [![Libraries.io SourceRank](https://img.shields.io/librariesio/sourcerank/npm/@storybook-community/storybook-source-link?logo=libraries.io&logoColor=white)](https://docs.libraries.io/overview.html#sourcerank)


Provides a link to the story's source in the toolbar.

## Install

This addon requires Storybook 11. For Storybook 10, use version 5.x.

Run the following command to install the addon and register it in your Storybook configuration:

```bash
npx storybook add @storybook-community/storybook-source-link
```

### Manual install

```bash
npm install -D @storybook-community/storybook-source-link
```

Then add it to the addons array in `.storybook/main.ts`:

```ts
// .storybook/main.ts

// Replace your-framework with the framework you are using (e.g., react-vite, nextjs-vite)
import { defineMain } from '@storybook/your-framework/node';

export default defineMain({
  // ...rest of config
  addons: [
    '@storybook/addon-docs',
    '@storybook-community/storybook-source-link', // <-- add it here
  ],
});
```

Without any additional configuration,  
you should see a new link in the toolbar like so:

<br>

![Screen Shot 2022-03-23 at 1 15 50 PM](https://user-images.githubusercontent.com/24869532/159789033-8aaa0813-9434-458d-ae2f-c2aae36da426.png)  

<h2 id="usage">Usage</h2>

Define a `sourceLink` parameter, or a `sourceLinkPrefix` parameter, both globally, at the component level, and/or at the story level.
See the [rules of parameter inheritance](https://storybook.js.org/docs/react/writing-stories/parameters#rules-of-parameter-inheritance). This allows you to control how the link is generated for each story.

Here's the relevant code which governs how the link gets generated:
```ts
  const getLink = (prefix: string | undefined, link: string | undefined) => {
    if (!link) return null;
    if (prefix) link = `${prefix}${link}`
    return link
  }
```
See [full source](https://github.com/storybook-community/storybook-source-link/blob/main/src/Tool.tsx) for how it's rendered.


<h3 id="global-level">Global level</h3>

You may set global parameters to define a default link in the `.storybook/preview.ts` file like so:

```ts
// .storybook/preview.ts

export const parameters = {
  sourceLink: '<link to source>'
  sourceLinkPrefix: '<prefix to link>'
}
```

A few examples might look like:

```ts
// .storybook/preview.ts

export const parameters = {
  // each story will link here, unless specified otherwise in either the component, or the story
  sourceLink: 'https://github.com/storybook-community/storybook-source-link/',
}
```

```ts
// .storybook/preview.ts

export const parameters = {
  // stories will link to https://github.com/storybook-community/storybook-source-link by default
  sourceLink: 'storybook-source-link/',
  // setting this here lets us define sourceLinks at the component and story level that use the same prefix 
  sourceLinkPrefix: 'https://github.com/storybook-community/'
}
```

```ts
// .storybook/preview.ts

export const parameters = {
  // stories with a `sourceLink` parameter defined at the story or component level will use this as a prefix,
  // unless a different prefix is defined at the component or story level as well
  sourceLinkPrefix: 'https://github.com/storybook-community/storybook-source-link/blob/main/stories/'
  // no sourceLink parameter is defined here, so any story missing a sourceLink parameter will have no link
  // unless a link is specified at the component level
}
```

<h3 id="component-level">Component level</h3>

For more fine tuning, inside each component you may define the same parameters to be used for every story inside the component.

`*.stories.js`

```js
export default {
  title: 'Example',
  component: Button,
  parameters: {
    sourceLink: '<link to source>'
    sourceLinkPrefix: '<prefix to link>'
  }
};
```

An example of this could be:

```js
export default {
  title: 'Example',
  component: Button,
  parameters: {
    sourceLink: 'https://github.com/storybook-community/storybook-source-link/blob/main/stories/Button.js',
    sourceLinkPrefix: '' // pass an empty string to disable the prefix set globally for stories for this component
  }
};
```

The params defined at the component level supersede those defined at the global level in the `.storybook/preview.js` file.

<h3 id="story-level">Story level</h3>

This can be done at the story level to override both the global settings and the component level settings.

For each story requiring more specific treatment, in each `*.stories.js` file define a `sourceLink` parameter  
or both a `sourceLinkPrefix` and a `sourceLink` parameter like so:

```js
export const PrimaryStory = () => (
  <Button>Primary</Button>
);
PrimaryStory.parameters = {
  sourceLink: '<link to source>'
  sourceLinkPrefix: '<prefix to link>'
};
```

<h2 id="outcomes">Outcomes of all parameter configurations</h2>

The tables below are to help you get an idea of what to expect when you click the icon.

Keep in mind that some of the possible configurations can result in links that may not have been intended.  
For example, if you set a `sourceLinkPrefix` param on the story but not a `sourceLink`, the prefix set on the story will be used with the next `sourceLink` param defined upwards in the hierarchy. You can end up with a link that doesn't make sense.  

***It almost always is the case that you want to set a sourceLink param wherever you are setting a sourceLinkPrefix at the component or story level.***

<br />

✅ &nbsp;&nbsp;sourceLinkPrefix  
✅ &nbsp;&nbsp;sourceLink  
```js
export const parameters = {
  // .storybook/preview.js
  sourceLink: '<link to source>'
  sourceLinkPrefix: '<prefix to link>'
}
```

| sourceLinkPrefix in component | sourceLink in component | sourceLinkPrefix in story | sourceLink in story |              link               |
| :---------------------------: | :---------------------: | :-----------------------: | :-----------------: | :-----------------------------: |
|               ✔               |            ✔            |             ✔             |          ✔          |     story-prefix:story-link     |
|               ✔               |            ✔            |             ✔             |                     |   story-prefix:component-link   |
|               ✔               |            ✔            |                           |          ✔          |   component-prefix:story-link   |
|               ✔               |            ✔            |                           |                     | component-prefix:component-link |
|               ✔               |                         |             ✔             |          ✔          |     story-prefix:story-link     |
|               ✔               |                         |             ✔             |                     |    story-prefix:preview-link    |
|               ✔               |                         |                           |          ✔          |   component-prefix:story-link   |
|               ✔               |                         |                           |                     |  component-prefix:preview-link  |
|                               |            ✔            |             ✔             |          ✔          |     story-prefix:story-link     |
|                               |            ✔            |             ✔             |                     |   story-prefix:component-link   |
|                               |            ✔            |                           |          ✔          |    preview-prefix:story-link    |
|                               |            ✔            |                           |                     |  preview-prefix:component-link  |
|                               |                         |             ✔             |          ✔          |     story-prefix:story-link     |
|                               |                         |             ✔             |                     |    story-prefix:preview-link    |
|                               |                         |                           |          ✔          |    preview-prefix:story-link    |
|                               |                         |                           |                     |   preview-prefix:preview-link   |

<br /> 

✅ &nbsp;&nbsp;sourceLinkPrefix  
❌ &nbsp;&nbsp;sourceLink  
```js
export const parameters = {
  // .storybook/preview.js
  sourceLink: '<link to source>'
}
```

| sourceLinkPrefix in component | sourceLink in component | sourceLinkPrefix in story | sourceLink in story |              link               |
| :---------------------------: | :---------------------: | :-----------------------: | :-----------------: | :-----------------------------: |
|               ✔               |            ✔            |             ✔             |          ✔          |     story-prefix:story-link     |
|               ✔               |            ✔            |             ✔             |                     |   story-prefix:component-link   |
|               ✔               |            ✔            |                           |          ✔          |   component-prefix:story-link   |
|               ✔               |            ✔            |                           |                     | component-prefix:component-link |
|               ✔               |                         |             ✔             |          ✔          |     story-prefix:story-link     |
|               ✔               |                         |             ✔             |                     |          link to info           |
|               ✔               |                         |                           |          ✔          |   component-prefix:story-link   |
|               ✔               |                         |                           |                     |          link to info           |
|                               |            ✔            |             ✔             |          ✔          |     story-prefix:story-link     |
|                               |            ✔            |             ✔             |                     |   story-prefix:component-link   |
|                               |            ✔            |                           |          ✔          |    preview-prefix:story-link    |
|                               |            ✔            |                           |                     |          link to info           |
|                               |                         |             ✔             |          ✔          |     story-prefix:story-link     |
|                               |                         |             ✔             |                     |          link to info           |
|                               |                         |                           |          ✔          |    preview-prefix:story-link    |
|                               |                         |                           |                     |          link to info           |

<br /> 

❌ &nbsp;&nbsp;sourceLinkPrefix  
✅ &nbsp;&nbsp;sourceLink  
```js
export const parameters = {
  // .storybook/preview.js
  sourceLinkPrefix: '<prefix to link>'
}
```

| sourceLinkPrefix in component | sourceLink in component | sourceLinkPrefix in story | sourceLink in story |              link               |
| :---------------------------: | :---------------------: | :-----------------------: | :-----------------: | :-----------------------------: |
|               ✔               |            ✔            |             ✔             |          ✔          |     story-prefix:story-link     |
|               ✔               |            ✔            |             ✔             |                     |   story-prefix:component-link   |
|               ✔               |            ✔            |                           |          ✔          |   component-prefix:story-link   |
|               ✔               |            ✔            |                           |                     | component-prefix:component-link |
|               ✔               |                         |             ✔             |          ✔          |     story-prefix:story-link     |
|               ✔               |                         |             ✔             |                     |   story-prefix:component-link   |
|               ✔               |                         |                           |          ✔          |   component-prefix:story-link   |
|               ✔               |                         |                           |                     |  component-prefix:preview-link  |
|                               |            ✔            |             ✔             |          ✔          |     story-prefix:story-link     |
|                               |            ✔            |             ✔             |                     |   story-prefix:component-link   |
|                               |            ✔            |                           |          ✔          |           story-link            |
|                               |            ✔            |                           |                     |         component-link          |
|                               |                         |             ✔             |          ✔          |     story-prefix:story-link     |
|                               |                         |             ✔             |                     |    story-prefix:preview-link    |
|                               |                         |                           |          ✔          |           story-link            |
|                               |                         |                           |                     |          preview-link           |

<br /> 

❌ &nbsp;&nbsp;sourceLinkPrefix  
❌ &nbsp;&nbsp;sourceLink  
```js
export const parameters = {
  // .storybook/preview.js
}
```

| sourceLinkPrefix in component | sourceLink in component | sourceLinkPrefix in story | sourceLink in story |              link               |
| :---------------------------: | :---------------------: | :-----------------------: | :-----------------: | :-----------------------------: |
|               ✔               |            ✔            |             ✔             |          ✔          |     story-prefix:story-link     |
|               ✔               |            ✔            |             ✔             |                     |   story-prefix:component-link   |
|               ✔               |            ✔            |                           |          ✔          |   component-prefix:story-link   |
|               ✔               |            ✔            |                           |                     | component-prefix:component-link |
|               ✔               |                         |             ✔             |          ✔          |     story-prefix:story-link     |
|               ✔               |                         |             ✔             |                     |          link to info           |
|               ✔               |                         |                           |          ✔          |   component-prefix:story-link   |
|               ✔               |                         |                           |                     |          link to info           |
|                               |            ✔            |             ✔             |          ✔          |     story-prefix:story-link     |
|                               |            ✔            |             ✔             |                     |   story-prefix:component-link   |
|                               |            ✔            |                           |          ✔          |           story-link            |
|                               |            ✔            |                           |                     |  preview-prefix:component-link  |
|                               |                         |             ✔             |          ✔          |     story-prefix:story-link     |
|                               |                         |             ✔             |                     |          link to info           |
|                               |                         |                           |          ✔          |           story-link            |
|                               |                         |                           |                     |          link to info           |


