---
layout: default
permalink: /Sublime_Tricks
tags:
- snippets
title: Sublime Tricks
---
## New keyboard shortcuts

For example,

### Wrapping in a math tag

preferences - key binding (user)

 [
  { "keys": ["alt+shift+m"], "command": "insert_snippet", "args": { "name": "Packages/mediawiki/math-tag.sublime-snippet" } }
 ]

Packages/mediawiki/math-tag.sublime-snippet:

 &lt;snippet&gt;
     &lt;content&gt;&lt;|  [CDATA[&lt;math&gt;${2:$SELECTION}&lt;/math&gt;]]&gt;&lt;/content&gt; |     &lt;scope&gt;math&lt;/scope&gt; |     &lt;description&gt;Math Tag&lt;/description&gt;
 &lt;/snippet&gt;