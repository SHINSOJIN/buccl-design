import { FlexBox, Typography } from '@buccl-ui/core';
import { IconSearch } from '@buccl-ui/icon';

const SearchResultInitial = () => {
  return (
    <FlexBox flexDirection="column" flex="1" sx={{ minHeight: '280px' }}>
      <FlexBox
        alignItems="center"
        justifyContent="center"
        flex="1"
        flexDirection="column"
        gap="20px"
      >
        <IconSearch
          sx={(theme) => ({
            fontSize: 40,
            color: theme.semantic.foreground.neutral.quaternary,
          })}
        />
        <Typography
          variant="label1"
          weight="medium"
          color="semantic.foreground.neutral.quaternary"
        >
          Search Wanted Design System
        </Typography>
      </FlexBox>
    </FlexBox>
  );
};

export default SearchResultInitial;
