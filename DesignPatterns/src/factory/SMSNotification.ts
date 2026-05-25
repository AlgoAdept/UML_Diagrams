import { Notification } from './Notification';

export class SMSNotification implements Notification {
  send(recipient: string, message: string) {
    return `SMS sent to ${recipient}: ${message}`;
  }
}
