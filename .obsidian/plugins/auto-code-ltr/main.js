'use strict';
const {Plugin, Notice} = require('obsidian');
const {EditorView, ViewPlugin, Decoration, Direction} = require('@codemirror/view');
const {Prec} = require('@codemirror/state');

// Focus on mixed Arabic/RTL lines. The pattern deliberately avoids guessing
// the direction of all punctuation in ordinary Arabic prose.
const rtl = /[\u0590-\u08ff\ufb1d-\ufdff\ufe70-\ufefc]/;
function tokenRanges(text) {
  if (!rtl.test(text)) return [];
  // Inline-code spans are already handled by Content RTL; leave them alone.
  const pattern = /`+[^`\n]*`+|(?:[A-Za-z_][\w]*(?:::[A-Za-z_][\w]*)*)[ \t]+(?:\d*>>?|<<?|==|!=|&&|\|\|)[ \t]+[A-Za-z0-9_./~$-]+|(?:\d*>>?|<<?)[ \t]*[A-Za-z0-9_./~$-]+|(?:\\(?:[A-Za-z0-9]+|[^\s\u0590-\u08ff]))+|(?:[A-Za-z_][\w]*(?:::[A-Za-z_][\w]*)*)(?:\([A-Za-z0-9_., *&]*\)|\+\+|--|#)|(?:[A-Za-z_][\w]*::)+[A-Za-z_][\w]*|(?:\.{1,2}\/|\/)[A-Za-z0-9_./~-]+|(?:\d*>>?|<<|[<>]|&&|\|\||!=|==|->)/g;
  const out = [];
  for (const match of text.matchAll(pattern)) {
    const value = match[0];
    if (value.startsWith('`')) continue;
    // Avoid Markdown blockquote markers at the start of a line.
    if (/^\s*$/.test(text.slice(0, match.index)) && /^>/.test(value)) continue;
    out.push([match.index, match.index + value.length]);
  }
  return out;
}
const mark = Decoration.mark({attributes: {style: 'direction: ltr; unicode-bidi: isolate;', dir: 'ltr'}, bidiIsolate: Direction.LTR});
function compute(view) {
  const ranges = [], visited = new Set();
  const doc = view.state.doc;
  for (const {from, to} of view.visibleRanges) {
    let line = doc.lineAt(from);
    while (true) {
      if (!visited.has(line.number)) {
        visited.add(line.number);
        for (const [a,b] of tokenRanges(line.text)) ranges.push(mark.range(line.from+a,line.from+b));
      }
      if (line.to >= to || line.number >= doc.lines) break;
      line = doc.line(line.number+1);
    }
  }
  return Decoration.set(ranges, true);
}
module.exports = class AutoCodeLTR extends Plugin {
  onload() {
    if (!EditorView.bidiIsolatedRanges || !Direction || Direction.LTR === undefined) {
      new Notice('Auto Code LTR: this Obsidian version does not support bidi isolation. Please update Obsidian.');
      return;
    }
    const extension = ViewPlugin.fromClass(class {
      constructor(view) { this.ranges = compute(view); }
      update(update) { if (update.docChanged || update.viewportChanged) this.ranges = compute(update.view); }
    }, {
      provide: plugin => {
        const get = view => view.plugin(plugin)?.ranges ?? Decoration.none;
        return Prec.lowest([EditorView.decorations.of(get), EditorView.bidiIsolatedRanges.of(get)]);
      }
    });
    this.registerEditorExtension(extension);
  }
};
