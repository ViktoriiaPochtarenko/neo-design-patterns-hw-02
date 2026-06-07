export interface ILogger {
  log(message: string): void;
}

export interface INotificationChannel {
  send(user: INotifiable, message: string): void;
}

export interface INotifiable {
  email: string;
  phone: string;
  deviceToken: string;
}

export interface INotificationService {
  notify(user: INotifiable, message: string): void;
}
