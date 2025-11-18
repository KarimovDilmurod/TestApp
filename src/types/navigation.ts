export type TTabParams = {
  Home: undefined;
  Payments: undefined;
  History: undefined;
  Analytics: undefined;
  Chats: undefined;
};

export type TStackParams = {
  HomeScreen: undefined;
  NotificationsScreen: undefined;
};

export type TNavigationParams = TTabParams & TStackParams;
