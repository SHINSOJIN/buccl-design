/**
 * @type {SectionConfig}
 */
module.exports = {
  variants: {
    components: ['Bubble'],
    variants: [
      {
        key: 'Sender',
        options: [
          {
            label: 'Me',
            value: { sender: 'me', children: 'Message' },
          },
          {
            label: 'Other',
            value: { sender: 'other', children: 'Message' },
          },
        ],
      },
      {
        key: 'Tail',
        options: [
          { label: 'True', value: { withTail: true } },
          { label: 'False', value: { withTail: false } },
        ],
      },
      {
        key: 'Time',
        options: [
          { label: 'False', value: {} },
          { label: 'True', value: { time: '오후 3:24' } },
        ],
      },
    ],
  },
  hierarchy: [
    {
      components: ['Bubble'],
      render: `<Bubble sender="me">Message</Bubble>`,
    },
    {
      components: ['Bubble'],
      render: `<Bubble sender="other">Message</Bubble>`,
    },
  ],
};
