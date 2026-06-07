import { ILogger, INotifiable, INotificationChannel } from "../core/interfaces";

export class SMSNotification implements INotificationChannel {
  constructor(private readonly logger: ILogger) {}

  send(user: INotifiable, message: string): void {
    this.logger.log(`Sending SMS to ${user.phone}`);
    console.log(`SMS sent to ${user.phone}: ${message}`);
  }
}
