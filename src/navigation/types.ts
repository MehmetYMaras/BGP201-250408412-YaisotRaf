import type { NavigatorScreenParams } from '@react-navigation/native';

export type TabParams = { Library: undefined; Discover: undefined; Wishlist: undefined };
export type StackParams = {
  Main: NavigatorScreenParams<TabParams> | undefined;
  AddGame: undefined;
  GameDetail: { gameId: string };
};
