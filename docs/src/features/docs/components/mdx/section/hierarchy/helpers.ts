export const makeSectionHierarchyCode = (
  components: Array<string>,
  render: string,
) => {
  return `import { ${components.join(', ')} } from 'buccl-ui';

  const Demo = () => {
    return (
      <>
      ${render}
      </>
    );
  };

  export default Demo;`;
};
