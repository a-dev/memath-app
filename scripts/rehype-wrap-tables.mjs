/** Wrap Markdown tables in a scrollable container so `<table>` keeps native table layout. */
export default {
  name: 'wrap-tables',
  element: {
    filter: ['table'],
    visit(node, ctx) {
      const parent = ctx.parent(node);
      if (parent?.type === 'element' && 'data-table-wrap' in (parent.properties ?? {})) return;
      ctx.wrapNode(node, {
        type: 'element',
        tagName: 'div',
        properties: { 'data-table-wrap': '' },
        children: [],
      });
    },
  },
};
